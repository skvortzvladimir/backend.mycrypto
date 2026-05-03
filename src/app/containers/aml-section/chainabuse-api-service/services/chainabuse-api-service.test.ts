import { afterEach, describe, expect, test, vi } from 'vitest';
import ChainabuseApiService from './chainabuse-api-service.js';
import Http from '../../../../ship/support/http.js';

afterEach(() => {
  vi.clearAllMocks();
});

describe('ChainabuseApiService', () => {
  test('Возврат чистого адреса', async () => {
    vi.spyOn(Http, 'get').mockResolvedValue(
      JSON.stringify({ reports: [] })
    );

    const service = new ChainabuseApiService();

    const result = await service.checkCryptoAddress({ address: '0x123', chain: 'ETC' });

    expect(result).toEqual({
      reports: [],
    });
  });

  test('Возврат репорт адреса', async () => {
    vi.spyOn(Http, 'get').mockResolvedValue(
      JSON.stringify({ reports: [{ id: 1 }] })
    );

    const service = new ChainabuseApiService();

    const result = await service.checkCryptoAddress({ address: '0x123', chain: 'ETC' });

    expect(result).toEqual({
      reports: [{ id: 1 }],
    });
  });
});