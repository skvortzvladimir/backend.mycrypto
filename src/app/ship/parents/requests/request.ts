import Joi, {type ObjectSchema} from 'joi';
import type {HashMap} from '../../contracts/hash-map.js';
import PortoBaseParent from '../porto-base-parent.js';

export default abstract class Request extends PortoBaseParent {
  abstract rules(): ObjectSchema;
  public paginationRules(): HashMap {
    return {
      page: Joi.number().min(1),
    }
  }
}