import Joi from 'joi';
import Request from '../../../../../../ship/parents/requests/request.js';
import { ReviewStatusEnum } from '../../../enums/review-status-enum.js';

export default class ListReviewRequest extends Request {
  public rules(): Joi.ObjectSchema {
    const reviewStatusEnum = [...Object.values(ReviewStatusEnum), 'all'];
    
    return Joi.object({
      exchanger_name: Joi.string().required(),
      status: Joi.string().valid(...reviewStatusEnum).optional(),
    });
  }
};