import Joi from 'joi';
import Request from '../../../../../../ship/parents/requests/request.js';
import { ExchangerTypesEnum } from '../../../enums/exchanger-types-enum.js';

export default class ListExchangerRequest extends Request {
  public rules(): Joi.ObjectSchema {
    const exchangerTypesEnum = Object.values(ExchangerTypesEnum);
    
    return Joi.object({
      type: Joi.string().valid(...exchangerTypesEnum).optional(),
    });
  }
};