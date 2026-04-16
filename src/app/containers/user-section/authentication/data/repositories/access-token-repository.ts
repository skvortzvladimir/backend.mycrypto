import OauthAccessToken from '../../models/oauth-access-token.js';
import authConfig from '../../../../../../configs/auth-config.js';
import DateTimeService from '../../../../../ship/services/date-time-service.js';
import DB from '../../../../../ship/support/db.js';

export default async function getOauthAccessTokenRepository(): Promise<any> {
  const repository = await DB.repository(OauthAccessToken);
  
  return repository.extend({
    
    async saveToken(token: string, userId: number): Promise<OauthAccessToken> {
      const record = await repository.create({
        id: token,
        user_id: userId,
        client_id: authConfig.clientId,
        name: null,
        scopes: null,
        revoked: false,
        expires_at: DateTimeService.now()
        .addMinutes(authConfig.accessTokenLifetime),
      });
      
      await repository.save(record);
      
      return record;
    },
    
  });
};