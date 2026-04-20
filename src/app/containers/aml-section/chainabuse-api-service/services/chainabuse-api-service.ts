import Service from '../../../../ship/parents/services/service.js';
import Http from '../../../../ship/support/http.js';
import chainabuseApiServiceConfig from '../configs/chainabuse-api-service-config.js';
import type { ChainabuseApiResponseDto } from '../dto/chainabuse-api-response-dto.js';
import type { ChainabuseCheckCryptoAddressParametersDto } from '../dto/chainabuse-check-crypto-address-parameters-dto.js';
import { ChainabuseEndpointsEnum } from '../enums/chainabuse-endpoints-enum.js';

export default class ChainabuseApiService extends Service {
  protected apiUrl: string;
  protected apiKey: string;

  constructor() {
    super();
    this.apiUrl = chainabuseApiServiceConfig.apiUrl;
    this.apiKey = chainabuseApiServiceConfig.apiKey;
  }

  public async checkCryptoAddress(params: ChainabuseCheckCryptoAddressParametersDto): Promise<ChainabuseApiResponseDto> {
    const endpoint = ChainabuseEndpointsEnum.REPORTS;

    const response = await Http.get(`${ this.apiUrl }${ endpoint }`, params, {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
      'Authorization': await this.getBasicAuthHeader(this.apiKey),
    });

    const json = JSON.parse(response);

    return json;
  }

  private async getBasicAuthHeader(apiKey: string): Promise<string> {
    const token = Buffer.from(`${ apiKey }:${ apiKey }`).toString('base64');

    return `Basic ${ token }`;
  }
};