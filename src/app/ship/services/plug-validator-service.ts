import type ValidatorServiceInterface from '../contracts/validator-service-interface.js';
import ValidationRequest from '../parents/requests/request.js';
import Joi from 'joi';

export default class PlugValidatorService implements ValidatorServiceInterface {
  public readonly all: { [key: string]: any } = {};

  public validate(by: ValidationRequest): Joi.ValidationError | undefined {
    return undefined;
  }

  public array(name: string): any {
    return null;
  }

  public input(name: string): any {
    return null;
  }

  public integer(name: string): number | undefined {
    return undefined;
  }

  public float(name: string): number | undefined {
    return undefined;
  }

  public boolean(name: string): boolean | undefined {
    return undefined;
  }
}
