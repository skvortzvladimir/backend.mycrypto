import type { Response } from 'express';
import ApiController from '../../../../../../ship/parents/controllers/api-controller.js';
import type Request from '../../../../../../ship/contracts/request.js';
import {HttpStatuses} from '../../../../../../ship/enums/http-statuses.js';
import ListReviewAction from '../../../actions/list-review-action.js';
import ListReviewTransformer from '../transformers/list-review-transformer.js';

export default class ListReviewController extends ApiController {
  public static async invoke(request: Request, response: Response): Promise<Response> {
    return response.status(HttpStatuses.OK).json(this.transform(await ListReviewAction.run(
      request.validator.input('exchanger_name'),
      request.validator.input('status'),
    ), ListReviewTransformer));
  }
};