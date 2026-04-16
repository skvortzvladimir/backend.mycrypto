import type { Response } from 'express';
import type Request from '../../../../../../ship/contracts/request.js';
import ApiController from '../../../../../../ship/parents/controllers/api-controller.js';
import OauthTokenController from '../../../../authentication/ui/api/controllers/oauth-token-controller.js';
import authConfig from '../../../../../../../configs/auth-config.js';

export default class LoginUserController extends ApiController {
  public static async invoke(request: Request, response: Response): Promise<any> {
    request.body = {
      client_id: authConfig.clientId.toString(),
      client_secret: authConfig.clientSecret,
      grant_type: 'password',
      username: request.body.email,
      password: request.body.password,
    };
    
    await OauthTokenController.run(request, response);
  }
};