import Transformer from '../../../../../../ship/parents/transformers/transformer.js';
import type { Review } from '../../../models/review.js';

export default class ListReviewTransformer extends Transformer {
  public transform(review: Review): object {
    return {
      description: review.description,
      status: review.status,
      username: review.user.username,
    };
  }
};
