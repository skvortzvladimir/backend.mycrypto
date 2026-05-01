import { describe, expect, test } from "vitest";
import ListReviewRequest from "./list-review-request.js";

describe('ListReviewRequest', () => {
  const request = new ListReviewRequest();
  const schema = request.rules();

  test('Валидация корректного payload', () => {
    const payload = {
      exchanger_id: 1,
      status: 'positive',
    };

    const { error, value } = schema.validate(payload);

    expect(error).toBeUndefined();
    expect(value).toEqual(payload);
  });

  test('Выдает ошибку - отсутствует exchanger_id', () => {
    const payload = {
      status: 'positive',
    };

    const { error } = schema.validate(payload);

    expect(error).toBeDefined();
    expect(error?.details[0]?.path).toEqual(['exchanger_id']);
  });
});