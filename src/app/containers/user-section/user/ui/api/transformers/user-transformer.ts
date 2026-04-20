import Transformer from '../../../../../../ship/parents/transformers/transformer.js';
import {User} from '../../../models/user.js';

export default class UserTransformer extends Transformer {
  public transform(record: User): object {
    return record;
  }
};