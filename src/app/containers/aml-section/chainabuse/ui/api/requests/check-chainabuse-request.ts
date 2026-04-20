import Joi from 'joi';
import Request from '../../../../../../ship/parents/requests/request.js';
import { SUPPORTED_CHAIN_CHAINABUSE } from '../../../../chainabuse-api-service/types/supported-chain-chainabuse.js';

export default class CheckChainabuseRequest extends Request {
  public rules(): Joi.ObjectSchema {
    return Joi.object({
      address: Joi.string().required(),
      chain: Joi.string().valid(...SUPPORTED_CHAIN_CHAINABUSE).required(),
      checked: Joi.boolean().optional(),
      trusted: Joi.boolean().optional(),
      perPage: Joi.number().optional(),
    });
  }
};