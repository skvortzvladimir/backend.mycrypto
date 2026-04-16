import type PortoBaseParentInterface from '../contracts/porto-base-parent-interface.js';
import PortoBaseParent from '../parents/porto-base-parent.js';

export default class Singleton {
  private static instances: { [key: string]: PortoBaseParent } = {};
  
  public static instance<T extends PortoBaseParent>(cls: PortoBaseParentInterface<T>): T {
    const className = cls.className();
    const existing = this.instances[className];
    
    if (!existing) {
      this.instances[className] = new cls();
    }
    
    return this.instances[className] as T;
  }
};