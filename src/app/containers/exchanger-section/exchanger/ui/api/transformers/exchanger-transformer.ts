import Transformer from '../../../../../../ship/parents/transformers/transformer.js';
import type { Exchanger } from '../../../models/exchanger.js';

export default class ExchangerTransformer extends Transformer {
  public transform(exchanger: Exchanger): object {
    return {
      id: exchanger.id,
      name: exchanger.name,
      description: exchanger.description,
      you_pay_in_rub: exchanger.you_pay_in_rub,
      you_receive_in_usdt: exchanger.you_receive_in_usdt,
      min_limit: exchanger.min_limit,
      max_limit: exchanger.max_limit,
    };
  }
};
