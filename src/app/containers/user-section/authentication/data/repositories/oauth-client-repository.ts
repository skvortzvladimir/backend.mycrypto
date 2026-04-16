import OauthClient from '../../models/oauth-client.js';
import {randomHex} from '../../helpers/helpers.js';
import {abort} from '../../../../../ship/helpers/helpers.js';
import {OauthErrorMessagesEnum} from '../../enums/oauth-error-messages-enum.js';
import { HttpStatuses } from '../../../../../ship/enums/http-statuses.js';
import DB from '../../../../../ship/support/db.js';
import appConfig from '../../../../../../configs/app-config.js';

export default async function getOauthClientRepository(): Promise<any> {
  const repository = await DB.repository(OauthClient);
  
  return repository.extend({
    
    async installClient(): Promise<OauthClient> {
      const token = randomHex(100);
      
      const record = repository.create({
        user_id: null,
        name: appConfig.name,
        secret: token,
        provider: 'users',
        redirect: appConfig.frontUrl,
        personal_access_client: false,
        password_client: true,
        revoked: false,
      });
      
      await repository.save(record);
      
      return record;
    },
    
    async getClient(clientId: string, clientSecret: string): Promise<OauthClient> {
      if (typeof clientId === 'undefined' || typeof clientSecret === 'undefined') {
        abort(HttpStatuses.UNAUTHORIZED, OauthErrorMessagesEnum.WRONG_CLIENT_ID_OR_SECRET);
      }
      
      const client = await this.findOneBy({
        id: clientId,
        secret: clientSecret,
      });
      
      if (!client) {
        abort(HttpStatuses.UNAUTHORIZED, OauthErrorMessagesEnum.WRONG_CLIENT_ID_OR_SECRET);
      }
      
      return client;
    },
    
  });
};