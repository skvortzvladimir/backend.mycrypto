import type { HashMap } from '../../contracts/hash-map.js';
import {In, Repository} from 'typeorm';
import {PaginationKeys} from '../../enums/pagination-keys.js';

export default class BaseRepository {
  
  public static defaults(repository: Repository<any>): { [key: string]: Function } {
    return {
      updateOrCreate: this.updateOrCreate(repository),
      firstOrCreate: this.firstOrCreate(repository),
      loadWith: this.loadWith(repository),
      lastBy: this.lastBy(repository),
      firstBy: this.firstBy(repository),
      paginateBy: this.paginateBy(repository),
      existsById: this.existsById(repository),
      findWhereIn: this.findWhereIn(repository),
    };
  }
  
  public static findWhereIn(repository: Repository<any>): Function {
    return async function (field: string, values: Array<string | number>, relations: HashMap = {}): Promise<Array<any>> {
      return await repository.find({
        where: {
          [field]: In(values),
        },
        relations: relations as any,
      } as any);
    };
  }
  
  public static lastBy(repository: Repository<any>): Function {
    return async function (column: string): Promise<void> {
      return repository
      .createQueryBuilder()
      .orderBy(column)
      .limit(1)
      .getOne();
    };
  }
  
  public static existsById(repository: Repository<any>): Function {
    return async function (id: number): Promise<boolean> {
      return await repository.createQueryBuilder()
      .where('id = :id', {id: id})
      .getExists();
    }
  }
  
  public static firstBy(repository: Repository<any>): Function {
    return async function (column: string): Promise<any> {
      return repository
      .createQueryBuilder()
      .orderBy(column, 'DESC')
      .limit(1)
      .getOne();
    };
  }
  
  public static loadWith(repository: Repository<any>): Function {
    return async function (recordId: number, relations: string | string[]): Promise<void> {
      const relationOptions: HashMap = {};
      
      if (typeof relations === 'string') {
        relations = [relations];
      }
      
      for (const relation of relations) {
        relationOptions[relation] = true;
      }
      
      return repository.findOne({
        where: {id: recordId},
        relations: relationOptions as any,
      });
    };
  }
  
  public static firstOrCreate(repository: Repository<any>): Function {
    return async function (findByParameters: HashMap, createParameters: HashMap): Promise<any> {
      let record = await repository.findOneBy(findByParameters as any);
      
      if (!record) {
        record = repository.create({
          ...findByParameters,
          ...createParameters,
        });
        
        await repository.save(record);
      }
      
      return record;
    };
  }
  
  public static updateOrCreate(repository: Repository<any>): Function {
    return async function (findByParameters: HashMap, updateParameters: HashMap): Promise<any> {
      let record = await repository.findOneBy(findByParameters as any);
      
      if (!record) {
        record = repository.create({
          ...findByParameters,
          ...updateParameters,
        });
        
        await repository.save(record);
      } else {
        Object.assign(record, updateParameters);
        await repository.save(record);
      }
      
      return record;
    };
  }
  
  public static paginateBy(repository: Repository<any>): Function {
    return async function paginateBy(
      findByParameters: HashMap,
      page: number = 1,
      limit: number = 10,
      relations: HashMap = {},
      order: any = {},
    ) {
      const [data, count] = await repository.findAndCount({
        where: { ...findByParameters },
        relations: relations as any,
        skip: (page - 1) * limit,
        take: limit,
        order: order,
      });
      
      return {
        [PaginationKeys.DATA]: data,
        [PaginationKeys.PAGE]: page,
        [PaginationKeys.TOTAL]: Math.ceil(count / limit),
        [PaginationKeys.LIMIT]: limit,
      };
    }
  }
  
};