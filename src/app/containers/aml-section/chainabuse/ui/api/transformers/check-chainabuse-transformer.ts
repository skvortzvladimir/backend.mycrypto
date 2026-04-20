import Transformer from '../../../../../../ship/parents/transformers/transformer.js';
import type { ChainabuseApiResponseDto } from '../../../../chainabuse-api-service/dto/chainabuse-api-response-dto.js';

export default class CheckChainabuseTransformer extends Transformer {
  public transform(response: ChainabuseApiResponseDto): object {
    return {
      isFlagged: response.reports?.length ? response.reports.length > 0 : false,
    };
  }
};
