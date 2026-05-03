import { describe, expect, test } from "vitest";
import FindExchangerRequest from "./find-exchanger-request.js";

describe('FindExchangerRequest', () => {
  const request = new FindExchangerRequest();
  const schema = request.rules();

  test('Валидация корректного payload', () => {
    const payload = {
      name: 'Обменник',
    };

    const { error, value } = schema.validate(payload);

    expect(error).toBeUndefined();
    expect(value).toEqual(payload);
  });

  test('Выдает ошибку - пустой payload', () => {
    const payload = {};

    const { error } = schema.validate(payload);

    expect(error).toBeDefined();

    expect(error?.details[0]?.path).toContain('name');
  });
});