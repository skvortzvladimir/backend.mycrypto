import type PortoBaseParentInterface from '../../contracts/porto-base-parent-interface.js';
import Transformable from '../../mixins/transformable.js';
import PortoBaseParent from '../porto-base-parent.js';

export default abstract class Transformer extends PortoBaseParent {
  public abstract transform(record: any): object;
  
  protected transformUsing<T extends Transformer>(
    record: Array<any> | any,
    transformer: PortoBaseParentInterface<T> | Transformer
  ): object | Array<object> {
    return Transformable.staticTransformUsing(record, transformer);
  }
};