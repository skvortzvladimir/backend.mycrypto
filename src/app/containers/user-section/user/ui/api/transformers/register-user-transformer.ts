import Transformer from '../../../../../../ship/parents/transformers/transformer.js';
import {User} from '../../../models/user.js';
import OAuth2Server from '@node-oauth/oauth2-server';
import UserTransformer from './user-transformer.js';
import OAuthTokenTransformer from '../../../../authentication/ui/api/transformers/oauth-token-transformer.js';

export default class RegisterUserTransformer extends Transformer {
  private readonly token: OAuth2Server.Token;
  
  constructor(token: OAuth2Server.Token) {
    super();
    this.token = token;
  }
  
  public transform(record: User): object {
    const oauthToken = new OAuthTokenTransformer().transform(this.token);
    const user = new UserTransformer().transform(record);
    
    return {
      token: oauthToken,
      user: user,
    };
  }
};