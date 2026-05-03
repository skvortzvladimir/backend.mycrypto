import { describe, expect, test } from "vitest";
import CheckChainabuseRequest from "./check-chainabuse-request.js";

describe('CheckChainabuseRequest', () => {
  const request = new CheckChainabuseRequest();
  const schema = request.rules();

  test('Валидация корректного payload', () => {
    const payload = {
      address: '0x123',
      chain: 'ETH',
      checked: true,
      trusted: false,
      perPage: 10,
    };

    const { error, value } = schema.validate(payload);

    expect(error).toBeUndefined();
    expect(value).toEqual(payload);
  });

  test('Выдает ошибку - отсутствует address', () => {
    const payload = {
      chain: 'ETH',
    };

    const { error } = schema.validate(payload);

    expect(error).toBeDefined();
    expect(error?.details[0]?.path).toEqual(['address']);
  });

  test('Выдает ошибку - отсутствует chain', () => {
    const payload = {
      address: '0x123',
    };

    const { error } = schema.validate(payload);

    expect(error).toBeDefined();
    expect(error?.details[0]?.path).toEqual(['chain']);
  });

  test('Выдает ошибку - chain не поддерживается', () => {
    const payload = {
      address: '0x123',
      chain: 'ETC',
    };

    const { error } = schema.validate(payload);

    expect(error).toBeDefined();
    expect(error?.details[0]?.path).toEqual(['chain']);
  });
});