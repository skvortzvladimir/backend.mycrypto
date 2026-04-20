import OAuth2Server, {type PasswordModel} from '@node-oauth/oauth2-server';
import OauthClient from '../models/oauth-client.js';
import getOauthClientRepository from '../data/repositories/oauth-client-repository.js';
import getUserRepository from '../../user/data/repositories/user-repository.js';
import getOauthAccessTokenRepository from '../data/repositories/access-token-repository.js';
import {Repository} from 'typeorm';
import OauthAccessToken from '../models/oauth-access-token.js';
import {abort, bcryptCheck} from '../../../../ship/helpers/helpers.js';
import {User} from '../../user/models/user.js';
import {OauthErrorMessagesEnum} from '../enums/oauth-error-messages-enum.js';
import authConfig from '../../../../../configs/auth-config.js';
import appConfig from '../../../../../configs/app-config.js';
import { HttpStatuses } from '../../../../ship/enums/http-statuses.js';
import DateTimeService from '../../../../ship/services/date-time-service.js';

/**
* Связующий класс между пакетом @node-oauth/oauth2-server и базой данных.
* В методах ниже валидируются данные из request body запроса.
* При вызове маршрута oauth/token и последующем вызове метода
* oauthServer.token(request, response) срабатывает данный коннектор в следующем порядке:
*  1. getClient - валидация client_id и client_secret
*  2. getUser - валидация данных пользователя - username и password
*  3. saveToken - логика сохранения сгенерированного токена в базу данных после всех проверок
*  4. getAccessToken - получение всех данных уже из базы
*/
export default class OauthClientConnector implements PasswordModel {
  async getClient(
    clientId: string,
    clientSecret: string
  ): Promise<OAuth2Server.Client | OAuth2Server.Falsey> {
    const repository = await getOauthClientRepository();
    const client: OauthClient = await repository.getClient(clientId, clientSecret);
    
    return {
      id: client.id.toString(),
      accessTokenLifetime: authConfig.accessTokenLifetime,
      grants: ['password'],
      redirectUris: [appConfig.frontUrl],
      refreshTokenLifetime: authConfig.refreshTokenLifetime,
    };
  }
  
  async getUser(
    username: string,
    password: string,
    client: OAuth2Server.Client
  ): Promise<OAuth2Server.User | OAuth2Server.Falsey> {
    const userRepository = await getUserRepository();
    const oauthClientRepository: Repository<OauthClient> = await getOauthClientRepository();
    
    const user = await userRepository.findOneByWithPassword({
      email: username,
    });
    
    this.abortIncorrectCredentialsIfNot(user);
    
    const isMatched = await bcryptCheck(password, user.password);
    
    this.abortIncorrectCredentialsIfNot(isMatched);
    
    const oauthClient = await oauthClientRepository.findOneBy({
      id: parseInt(client.id),
    }) as OauthClient;
    
    this.abortUnauthorizedIfNot(oauthClient);
    
    return user;
  }
  
  async saveToken(
    token: OAuth2Server.Token,
    client: OAuth2Server.Client,
    user: OAuth2Server.User
  ): Promise<OAuth2Server.Token | OAuth2Server.Falsey> {
    const repository = await getOauthAccessTokenRepository();
    
    const accessTokenRecord: OauthAccessToken = await repository.saveToken(token.accessToken, user.id);
    
    return {
      accessToken: token.accessToken,
      accessTokenExpiresAt: DateTimeService.from(accessTokenRecord.expires_at).toDate(),
      client: client,
      user: user,
    };
  }
  
  async getAccessToken(
    accessToken: string
  ): Promise<OAuth2Server.Token | OAuth2Server.Falsey> {
    const oauthTokenRepository: Repository<OauthAccessToken> = await getOauthAccessTokenRepository();
    const oauthClientRepository: Repository<OauthClient> = await getOauthClientRepository();
    const userRepository = await getUserRepository();
    
    const tokenRecord = await oauthTokenRepository.findOneBy({
      id: accessToken,
    }) as OauthAccessToken;
    
    this.abortUnauthorizedIfNot(tokenRecord);
    
    if (!tokenRecord.expires_at) {
      abort(HttpStatuses.INTERNAL_SERVER_ERROR, '[authentication]: Token lifetime is undefined');
    }
    
    const tokenExpiresAt: DateTimeService = tokenRecord.expires_at as any;
    
    if (DateTimeService.now().isAfterOrEqual(tokenExpiresAt)) {
      if (!tokenRecord.expires_at) {
        abort(HttpStatuses.UNAUTHORIZED, OauthErrorMessagesEnum.UNAUTHORIZED);
      }
    }
    
    const oauthClient = await oauthClientRepository.findOneBy({
      id: tokenRecord.client_id,
    }) as OauthClient;
    
    this.abortUnauthorizedIfNot(oauthClient);
    
    const user = await userRepository.findById(tokenRecord.user_id) as User;
    
    this.abortUnauthorizedIfNot(user);
    
    return {
      accessToken: accessToken,
      accessTokenExpiresAt: tokenExpiresAt.toDate(),
      client: {
        id: oauthClient.id.toString(),
        redirectUris: appConfig.frontUrl,
        grants: ['password'],
        accessTokenLifetime: authConfig.accessTokenLifetime,
      },
      user: user,
    };
  }
  
  private abortUnauthorizedIfNot(value: any): void {
    if (!value) {
      abort(HttpStatuses.UNAUTHORIZED, OauthErrorMessagesEnum.UNAUTHORIZED);
    }
  }
  
  private abortIncorrectCredentialsIfNot(value: any): void {
    if (!value) {
      abort(HttpStatuses.BAD_REQUEST, OauthErrorMessagesEnum.INCORRECT_USER_CREDENTIALS);
    }
  }
}