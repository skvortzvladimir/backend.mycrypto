import type { Response } from 'express';
import ApiController from '../../../../../../ship/parents/controllers/api-controller.js';
import type Request from '../../../../../../ship/contracts/request.js';
import { HttpStatuses } from '../../../../../../ship/enums/http-statuses.js';
import CreateConfirmationAction from '../../../actions/create-confirmation-action.js';
import type { User } from '../../../models/user.js';

export default class CreateConfirmationUserController extends ApiController {
  public static async invoke(request: Request, response: Response): Promise<any> {
    await CreateConfirmationAction.run(request.user as User);

    response.status(HttpStatuses.NO_CONTENT).send();
  }
};