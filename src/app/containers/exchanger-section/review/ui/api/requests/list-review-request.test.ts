import { describe, expect, test } from "vitest";
import ListReviewRequest from "./list-review-request.js";

describe('ListReviewRequest', () => {
  const request = new ListReviewRequest();
  const schema = request.rules();

  test('Валидация корректного payload', () => {
    const payload = {
      exchanger_name: 'asd',
      status: 'positive',
    };

    const { error, value } = schema.validate(payload);

    expect(error).toBeUndefined();
    expect(value).toEqual(payload);
  });

  test('Выдает ошибку - отсутствует exchanger_name', () => {
    const payload = {
      status: 'positive',
    };

    const { error } = schema.validate(payload);

    expect(error).toBeDefined();
    expect(error?.details[0]?.path).toEqual(['exchanger_name']);
  });

  test('Выдает ошибку - отсутствует не тот status', () => {
    const payload = {
      exchanger_name: 'asd',
      status: 'neutral',
    };

    const { error } = schema.validate(payload);

    expect(error).toBeDefined();
    expect(error?.details[0]?.path).toEqual(['status']);
  });
});