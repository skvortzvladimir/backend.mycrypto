import type { Response } from 'express';
import ApiController from '../../../../../../ship/parents/controllers/api-controller.js';
import type Request from '../../../../../../ship/contracts/request.js';
import {HttpStatuses} from '../../../../../../ship/enums/http-statuses.js';
import CheckChainabuseAction from '../../../actions/check-chainabuse-action.js';
import CheckChainabuseTransformer from '../transformers/check-chainabuse-transformer.js';

export default class CheckChainabuseController extends ApiController {
  public static async invoke(request: Request, response: Response): Promise<Response> {
    return response.status(HttpStatuses.OK).json(this.transform(await CheckChainabuseAction.run(
      request.validator.input('address'),
      request.validator.input('chain'),
      request.validator.boolean('checked'),
      request.validator.boolean('trusted'),
      request.validator.integer('perPage'),
    ), CheckChainabuseTransformer));
  }
};