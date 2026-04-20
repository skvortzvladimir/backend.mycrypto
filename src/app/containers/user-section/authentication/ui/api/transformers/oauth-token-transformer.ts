import Transformer from '../../../../../../ship/parents/transformers/transformer.js';
import OAuth2Server from '@node-oauth/oauth2-server';
import DateTimeService from '../../../../../../ship/services/date-time-service.js';

export default class OAuthTokenTransformer extends Transformer {
  public transform(record: OAuth2Server.Token): object {
    return {
      access_token: record.accessToken,
      access_token_expires_at: DateTimeService.from(record.accessTokenExpiresAt).toDateTimeString(),
    };
  }
};