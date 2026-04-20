import type { NextFunction, Response } from 'express';
import type Request from '../../../../ship/contracts/request.js';
import {Repository} from 'typeorm';
import {UserConfirmation} from '../../authorization/models/UserConfirmation.js';
import getUserConfirmationRepository from '../../authorization/data/repositories/user-confirmation-repository.js';
import {HttpStatuses} from '../../../../ship/enums/http-statuses.js';
import {OauthErrorMessagesEnum} from '../enums/oauth-error-messages-enum.js';

const userConfirmationMiddleware = async (request: Request, response: Response, next: NextFunction) => {
  if (!request.user) {
    return response.status(HttpStatuses.UNAUTHORIZED).json({
      message: OauthErrorMessagesEnum.UNAUTHORIZED,
    });
  }
  
  const repositoryUserConfirmation: Repository<UserConfirmation> = await getUserConfirmationRepository();
  
  const userConfirmation = await repositoryUserConfirmation.findOneBy({
    user_id: request.user.id,
  });
  
  if (!userConfirmation || !userConfirmation.is_confirmed) {
    return response.status(HttpStatuses.FORBIDDEN).json({
      message: 'User account is not confirmed',
    });
  }
  
  next();
};

export default userConfirmationMiddleware;
