import type { Response } from 'express';
import type Request from '../../../../../../ship/contracts/request.js';
import ApiController from '../../../../../../ship/parents/controllers/api-controller.js';
import OAuth2Server from '@node-oauth/oauth2-server';
import oauthServer from '../../../../authentication/services/oauth-server.js';
import RegisterUserTransformer from '../transformers/register-user-transformer.js';
import {HttpStatuses} from '../../../../../../ship/enums/http-statuses.js';
import AssignRolesToUserTask from '../../../../authorization/tasks/assign-roles-to-user-task.js';
import CreateUserSubAction from '../../../sub-actions/create-user-sub-action.js';
import CreateUserConfirmationSubAction from '../../../../authorization/sub-actions/create-user-confirmation-sub-action.js';
import authConfig from '../../../../../../../configs/auth-config.js';

export default class RegisterUserController extends ApiController {
  public static async invoke(request: Request, response: Response): Promise<Response> {
    const user = await CreateUserSubAction.run(
      request.body.email,
      request.body.username,
      request.body.password
    );
    
    delete user.password;
    
    await AssignRolesToUserTask.run(user, ['user']);
    
    const userConfirmation = await CreateUserConfirmationSubAction.run(user);
    
    // await SendRegisterMailAction.run(user.email, userConfirmation.code);
    
    request.body = {
      client_id: authConfig.clientId.toString(),
      client_secret: authConfig.clientSecret,
      grant_type: 'password',
      username: request.body.email,
      password: request.body.password,
    };
    
    const oauthRequest = new OAuth2Server.Request(request);
    const oauthResponse = new OAuth2Server.Response(response);
    
    const token = await oauthServer.token(oauthRequest, oauthResponse);
    const result = this.transform(user, new RegisterUserTransformer(token));
    
    return response
    .status(HttpStatuses.CREATED)
    .json(result);
  }
};