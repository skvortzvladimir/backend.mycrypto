import type Request from '../contracts/request.js';
import {parseBooleans} from 'xml2js/lib/processors.js';
import dayjs from 'dayjs';
import ValidationRequest from '../parents/requests/request.js';
import Joi from 'joi';
import {abort, arrayFromString, hasKey} from '../helpers/helpers.js';
import {HttpStatuses} from '../enums/http-statuses.js';
import HasClassName from '../mixins/has-class-name.js';
import DateTimeService from './date-time-service.js';
import type ValidatorServiceInterface from '../contracts/validator-service-interface.js';

export default class ValidatorService extends HasClassName implements ValidatorServiceInterface {
  private requestBody: { [key: string]: any };
  private requestQuery: { [key: string]: any };
  private requestParams: { [key: string]: any };
  public readonly all: { [key: string]: any };
  
  constructor(request: Request) {
    super();
    this.requestBody = request.body;
    this.requestQuery = request.query;
    this.requestParams = request.params;
    this.all = {
      ...(request.body ?? {}),
      ...(request.query ?? {}),
      ...(request.params ?? {}),
    };
  }
  
  public static checkKey(key: string, object: Object, message: string): void | never {
    this.check(!hasKey(key, object), message);
  }
  
  public static check(condition: boolean, message: string): void | never {
    if (condition) {
      abort(HttpStatuses.UNPROCESSABLE_ENTITY, message);
    }
  }
  
  public validate(by: ValidationRequest): Joi.ValidationError | undefined {
    const schema = by.rules();
    const {error} = schema.validate(this.all);
    return error;
  }
  
  public array(name: string): any {
    const data = this.input(name);
    
    if (typeof data === 'string') {
      return arrayFromString(data);
    }
    else if (Array.isArray(data)) {
      return data;
    }
    
    return null;
  }
  
  public input(name: string): any {
    return this.all[name];
  }
  
  public integer(name: string): number | undefined {
    const data = this.input(name);
    return data ? parseInt(data) : undefined;
  }
  
  public float(name: string): number | undefined {
    const data = this.input(name);
    return data ? parseFloat(data) : undefined;
  }
  
  public boolean(name: string): boolean | undefined {
    const data = this.input(name);
    return data ? parseBooleans(data) : undefined;
  }
  
  public date(name: string): dayjs.Dayjs | undefined {
    const data = this.input(name);
    const date = data ? dayjs(data) : undefined;
    
    if (date && !date.isValid()) {
      throw new Error('Invalid date format');
    }
    
    return date;
  }
  
  public dateTimeServiceInstance(name: string): DateTimeService | undefined {
    const date = this.date(name);
    
    if (date) {
      return DateTimeService.from(date);
    }
    
    return date;
  }
};