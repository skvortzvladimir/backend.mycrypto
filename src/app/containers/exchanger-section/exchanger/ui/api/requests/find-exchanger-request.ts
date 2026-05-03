import Joi from 'joi';
import Request from '../../../../../../ship/parents/requests/request.js';

export default class FindExchangerRequest extends Request {
  public rules(): Joi.ObjectSchema {
    return Joi.object({
      name: Joi.string().required(),
    });
  }
};