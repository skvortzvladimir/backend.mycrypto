import {applyMixins} from '../../helpers/helpers.js';
import {AfterInsert, AfterLoad, AfterUpdate, BaseEntity, BeforeInsert, BeforeUpdate} from 'typeorm';
import type { HashMap } from '../../contracts/hash-map.js';

abstract class Model extends BaseEntity {
  protected casts: HashMap = {};
  
  @AfterLoad()
  applyCastsAfterLoad() {
    this.applyGetCasts();
  }
  
  @BeforeInsert()
  applyCastsBeforeInsert() {
    this.applySetCasts();
  }
  
  @BeforeUpdate()
  applyCastsBeforeUpdate() {
    this.applySetCasts();
  }
  
  @AfterInsert()
  applyCastsAfterInsert() {
    this.applyGetCasts();
  }
  
  @AfterUpdate()
  applyCastsAfterUpdate() {
    this.applyGetCasts();
  }
  
  public static className(): string {
    return this.name;
  }
  
  protected applySetCasts(from: null | HashMap = null): void {
    const iterable = from ?? this.casts;
    
    for (const [fieldName, castClass] of Object.entries(iterable)) {
      const value = (this as any)[fieldName];
      if (value) {
        (this as any)[fieldName] = castClass.set(this, fieldName, value);
      }
    }
  }
  
  protected applyGetCasts(from: null | HashMap = null): void {
    const iterable = from ?? this.casts;
    
    for (const [fieldName, castClass] of Object.entries(iterable)) {
      const value = (this as any)[fieldName];
      if (value) {
        (this as any)[fieldName] = castClass.get(this, fieldName, value);
      }
    }
  }
}

applyMixins(Model, [BaseEntity]);

export default Model;