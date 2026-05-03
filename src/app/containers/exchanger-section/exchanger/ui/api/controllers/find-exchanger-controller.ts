import type { Response } from 'express';
import ApiController from '../../../../../../ship/parents/controllers/api-controller.js';
import type Request from '../../../../../../ship/contracts/request.js';
import {HttpStatuses} from '../../../../../../ship/enums/http-statuses.js';
import ExchangerTransformer from '../transformers/exchanger-transformer.js';
import FindExchangerAction from '../../../actions/find-exchanger-action.js';

export default class FindExchangerController extends ApiController {
  public static async invoke(request: Request, response: Response): Promise<Response> {
    return response.status(HttpStatuses.OK).json(this.transform(await FindExchangerAction.run(
      request.validator.input('type'),
    ), ExchangerTransformer));
  }
};