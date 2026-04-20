import type { Response } from 'express';
import OAuth2Server from '@node-oauth/oauth2-server';
import oauthServer from '../../../services/oauth-server.js';
import ApiController from '../../../../../../ship/parents/controllers/api-controller.js';
import OAuthTokenTransformer from '../transformers/oauth-token-transformer.js';
import OverloadOauthServerActivityAction from '../../../actions/overload-oauth-server-activity-action.js';
import { HttpStatuses } from '../../../../../../ship/enums/http-statuses.js';

export default class OauthTokenController extends ApiController {
  public static async invoke(request: any, response: Response): Promise<Response> {
    return await OverloadOauthServerActivityAction.run(async () => {
      const oauthRequest = new OAuth2Server.Request(request);
      const oauthResponse = new OAuth2Server.Response(response);
      
      const token = await oauthServer.token(oauthRequest, oauthResponse);
      
      const result = this.transform(token, new OAuthTokenTransformer());
      
      return response.status(HttpStatuses.OK).json(result);
    });
  }
};