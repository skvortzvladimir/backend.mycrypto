import PortoBaseParent from '../porto-base-parent.js';
import Model from '../models/model.js';

export default abstract class Cast extends PortoBaseParent {
  public static get(record: Model, key: string, value: any): any {
    throw Error('Cast@get: not implemented');
  };
  
  public static set(record: Model, key: string, value: any): any {
    throw Error('Cast@set: not implemented');
  };
};