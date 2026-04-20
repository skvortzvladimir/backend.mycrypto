import Transformer from '../parents/transformers/transformer.js';
import {singleton} from '../helpers/helpers.js';
import {PaginationKeys} from '../enums/pagination-keys.js';
import type { HashMap } from '../contracts/hash-map.js';
import PortoBaseParent from '../parents/porto-base-parent.js';
import type PortoBaseParentInterface from '../contracts/porto-base-parent-interface.js';

export default abstract class Transformable extends PortoBaseParent {
  public static staticTransformUsing<T extends Transformer>(
    record: Array<any> | any,
    transformer: PortoBaseParentInterface<T> | Transformer
  ): object | Array<object> {
    if (!(transformer instanceof Transformer)) {
      transformer = singleton(transformer);
    }
    
    if (this.isPaginated(record)) {
      record[PaginationKeys.DATA] = this.transformArrayWith(record.data, function (item: any) {
        return (transformer as Transformer).transform(item);
      });
      return record;
    }
    
    if (record instanceof Array) {
      return this.transformArrayWith(record, function (item: any) {
        return (transformer as Transformer).transform(item);
      });
    }
    
    return transformer.transform(record);
  }
  
  private static isPaginated(data: HashMap): boolean {
    return (
      PaginationKeys.DATA in data &&
      PaginationKeys.PAGE in data &&
      PaginationKeys.TOTAL in data
    );
  }
  
  private static transformArrayWith(records: Array<any>, closure: Function): Array<any> {
    let result = [];
    
    for (const record of records) {
      const transformed = closure(record);
      result.push(transformed);
    }
    
    return result;
  }
};