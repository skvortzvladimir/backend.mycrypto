import {DataSource, EntitySchema, type EntityTarget, Repository} from 'typeorm';
import mariadb from '../data-sources/mariadb.js';
import {asyncSleep} from '../helpers/helpers.js';

export default class DB {
  private static repositories: { [key: string]: Repository<any> } = {};
  
  public static async repository(model: EntityTarget<any>): Promise<Repository<any>> {
    const entityName = this.getEntityName(model);
    
    if (entityName in this.repositories) {
      return this.repositories[entityName] as Repository<any>;
    }
    
    const connection = await DB.connectionQuery();
    const repository = connection.getRepository(model);
    
    while (!mariadb.hasMetadata(model)) {
      await asyncSleep(0.1);
    }
    
    this.repositories[entityName] = repository;
    return repository;
  }
  
  public static async connectionQuery(): Promise<DataSource> {
    if (!mariadb.isInitialized) {
      await mariadb.initialize();
    }
    
    return mariadb;
  }
  
  private static getEntityName<Entity>(target: EntityTarget<Entity>): string {
    if (typeof target === 'string') {
      return target;
    }
    
    if (target instanceof EntitySchema) {
      return target.options.name;
    }
    
    if (typeof target === 'object' && 'name' in target) {
      return target.name;
    }
    
    if (typeof target === 'function') {
      return target.name;
    }
    
    throw new Error('Cannot get entity name from the provided target');
  }
};