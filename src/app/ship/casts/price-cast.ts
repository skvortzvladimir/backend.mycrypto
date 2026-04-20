import Model from '../parents/models/model.js';
import {roundWithPrecision} from '../helpers/helpers.js';
import Cast from '../parents/casts/cast.js';

export default class PriceCast extends Cast {
  public static get(record: Model, key: string, value: any): any {
    return this.transformAfterSelect(value);
  };
  
  public static set(record: Model, key: string, value: any): any {
    return this.transformBeforeSave(value);
  };
  
  public static transformAfterSelect(value: any): any {
    return roundWithPrecision(value / 100, 2);
  }
  
  public static transformBeforeSave(value: any): any {
    return Math.round(value * 100);
  }
};