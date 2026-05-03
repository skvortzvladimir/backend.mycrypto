import { describe, expect, test } from "vitest";
import ListExchangerRequest from "./list-exchanger-request.js";

describe('ListExchangerRequest', () => {
  const request = new ListExchangerRequest();
  const schema = request.rules();

  test('Валидация корректного payload', () => {
    const payload = {};

    const { error, value } = schema.validate(payload);

    expect(error).toBeUndefined();
    expect(value).toEqual(payload);
  });

  test('Выдает ошибку - не тот type', () => {
    const payload = {
      type: 'monit',
    };

    const { error } = schema.validate(payload);

    expect(error).toBeDefined();
    expect(error?.details[0]?.path).toEqual(['type']);
  });
});