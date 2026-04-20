import { singleton } from "../../../../ship/helpers/helpers.js";
import Action from "../../../../ship/parents/actions/action.js";
import type { ChainabuseApiResponseDto } from "../../chainabuse-api-service/dto/chainabuse-api-response-dto.js";
import ChainabuseApiService from "../../chainabuse-api-service/services/chainabuse-api-service.js";

export default class CheckChainabuseAction extends Action {
  public static async run(
    address: string,
    chain: string,
    checked?: boolean,
    trusted?: boolean,
    perPage?: number,
  ): Promise<ChainabuseApiResponseDto> {
    return await singleton(ChainabuseApiService).checkCryptoAddress({
      address,
      chain,
      checked,
      trusted,
      // Нам не нужен полный список репортов - достаточно понять,
      // есть ли хотя бы одно совпадение. Так уменьшаем размер ответа.
      perPage: 1,
    });
  }
};