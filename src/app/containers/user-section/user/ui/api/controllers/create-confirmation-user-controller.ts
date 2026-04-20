import type { Response } from 'express';
import ApiController from '../../../../../../ship/parents/controllers/api-controller.js';
import type Request from '../../../../../../ship/contracts/request.js';
import { HttpStatuses } from '../../../../../../ship/enums/http-statuses.js';
import { OauthErrorMessagesEnum } from '../../../../authentication/enums/oauth-error-messages-enum.js';
import CreateConfirmationAction from '../../../actions/create-confirmation-action.js';

export default class CreateConfirmationUserController extends ApiController {
  public static async invoke(request: Request, response: Response): Promise<any> {
    if (!request.user) {
      return response.status(HttpStatuses.UNAUTHORIZED).json({
        message: OauthErrorMessagesEnum.UNAUTHORIZED,
      });
    }

    await CreateConfirmationAction.run(request.user);

    response.status(HttpStatuses.NO_CONTENT).send();
  }
};