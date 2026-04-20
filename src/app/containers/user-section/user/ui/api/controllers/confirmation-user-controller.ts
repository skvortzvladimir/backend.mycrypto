import type { Response } from 'express';
import ApiController from '../../../../../../ship/parents/controllers/api-controller.js';
import type Request from '../../../../../../ship/contracts/request.js';
import UserConfirmationStrictlyAction from '../../../../authorization/actions/user-confirmation-strictly-action.js';
import { HttpStatuses } from '../../../../../../ship/enums/http-statuses.js';
import type { User } from '../../../models/user.js';

export default class ConfirmationUserController extends ApiController {
  public static async invoke(request: Request, response: Response): Promise<any> {    
    await UserConfirmationStrictlyAction.run(request.user as User, request.body.code);
    
    response.status(HttpStatuses.NO_CONTENT).send();
  }
};