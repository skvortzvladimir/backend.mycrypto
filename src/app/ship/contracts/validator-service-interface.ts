import ValidationRequest from '../parents/requests/request.js';
import Joi from 'joi';

export default interface ValidatorServiceInterface {
  readonly all: { [key: string]: any };

  validate(by: ValidationRequest): Joi.ValidationError | undefined;
  array(name: string): any;
  input(name: string): any;
  integer(name: string): number | undefined;
  float(name: string): number | undefined;
  boolean(name: string): boolean | undefined;
}
