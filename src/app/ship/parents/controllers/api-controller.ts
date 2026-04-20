import type { Request, Response } from 'express';
import {abort} from '../../helpers/helpers.js';
import {HttpStatuses} from '../../enums/http-statuses.js';
import Transformer from '../transformers/transformer.js';
import HandleServerErrorResponseTask from '../../tasks/handle-server-error-response-task.js';
import type PortoBaseParentInterface from '../../contracts/porto-base-parent-interface.js';
import Transformable from '../../mixins/transformable.js';

export default abstract class ApiController extends Transformable {
  public static async run(request: Request, response: Response): Promise<Response> {
    try {
      return await this.invoke(request, response);
      
    } catch (e: any) {
      return await HandleServerErrorResponseTask.run(e, response);
    }
  }
  
  public static async invoke(request: Request, response: Response): Promise<Response> {
    abort(HttpStatuses.INTERNAL_SERVER_ERROR, 'Not implemented');
  }
  
  protected static transform<T extends Transformer>(
    record: Array<any> | any,
    transformer: PortoBaseParentInterface<T> | Transformer
  ): object | Array<object> {
    return this.staticTransformUsing(record, transformer);
  }
}