import type { Response } from 'express';
import ApiController from '../../../../../../ship/parents/controllers/api-controller.js';
import type Request from '../../../../../../ship/contracts/request.js';
import {HttpStatuses} from '../../../../../../ship/enums/http-statuses.js';
import ListExchangerAction from '../../../actions/list-exchanger-action.js';
import ListExchangerTransformer from '../transformers/list-exchanger-transformer.js';

export default class ListExchangerController extends ApiController {
  public static async invoke(request: Request, response: Response): Promise<Response> {
    return response.status(HttpStatuses.OK).json(this.transform(await ListExchangerAction.run(
      request.validator.input('type'),
    ), ListExchangerTransformer));
  }
};