import OAuth2Server from '@node-oauth/oauth2-server';
import type { NextFunction, RequestHandler, Response } from 'express';
import oauthServer from '../services/oauth-server.js';
import type Request from '../../../../ship/contracts/request.js';
import {User} from '../../user/models/user.js';
import OverloadOauthServerActivityAction from '../actions/overload-oauth-server-activity-action.js';
import HandleServerErrorResponseTask from '../../../../ship/tasks/handle-server-error-response-task.js';

const authMiddleware: RequestHandler = async (request: Request, response: Response, next: NextFunction) => {
  const oauthRequest = new OAuth2Server.Request(request);
  const oauthResponse = new OAuth2Server.Response(response);
  
  try {
    await OverloadOauthServerActivityAction.run(async () => {
      const token = await oauthServer.authenticate(oauthRequest, oauthResponse);
      
      request.user = token.user as User;
      next();
    });
    
  } catch (e: any) {
    await HandleServerErrorResponseTask.run(e, response);
  }
};

export default authMiddleware;