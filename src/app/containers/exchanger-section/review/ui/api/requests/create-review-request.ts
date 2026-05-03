import Joi from 'joi';
import Request from '../../../../../../ship/parents/requests/request.js';
import { ReviewStatusEnum } from '../../../enums/review-status-enum.js';

export default class CreateReviewRequest extends Request {
  public rules(): Joi.ObjectSchema {
    const reviewStatusEnum = Object.values(ReviewStatusEnum);
    
    return Joi.object({
      exchanger_name: Joi.string().required(),
      description: Joi.string().min(10).max(500).required(),
      status: Joi.string().valid(...reviewStatusEnum).required(),
    });
  }
};