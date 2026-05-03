import type { Response } from 'express';
import ApiController from '../../../../../../ship/parents/controllers/api-controller.js';
import type Request from '../../../../../../ship/contracts/request.js';
import {HttpStatuses} from '../../../../../../ship/enums/http-statuses.js';
import CreateReviewAction from '../../../actions/create-review-action.js';
import type { User } from '../../../../../user-section/user/models/user.js';

export default class CreateReviewController extends ApiController {
  public static async invoke(request: Request, response: Response): Promise<Response> {
    await CreateReviewAction.run(
      request.user as User,
      request.validator.input('exchanger_name'),
      request.validator.input('description'),
      request.validator.input('status'),
    );

    return response.status(HttpStatuses.OK).send();
  }
};