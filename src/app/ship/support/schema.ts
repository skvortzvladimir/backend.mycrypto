import {type QueryRunner, Table, type TableColumnOptions, TableForeignKey, type TableForeignKeyOptions, TableIndex} from 'typeorm';
import type ForeignKeyOptions from '../contracts/schema/foreign-key-options.js';
import type DefaultOptions from '../contracts/schema/default-options.js';
import type StringOptions from '../contracts/schema/string-options.js';
import type DateOptions from '../contracts/schema/date-options.js';


export default class Schema {
  public static async createTable(
    queryRunner: QueryRunner,
    name: string,
    columns: TableColumnOptions[],
  ): Promise<void> {
    await queryRunner.createTable(new Table({
      name: name,
      columns: columns,
    }),
    true,
  );
}

public static async dropForeignKey(queryRunner: QueryRunner, table: string, column: string): Promise<void> {
  const fkResult = await queryRunner.query(`
            SELECT CONSTRAINT_NAME
            FROM information_schema.KEY_COLUMN_USAGE
            WHERE TABLE_SCHEMA = DATABASE()
              AND TABLE_NAME = '${table}'
              AND COLUMN_NAME = '${column}'
              AND CONSTRAINT_NAME != 'PRIMARY'
              AND REFERENCED_TABLE_NAME IS NOT NULL
            LIMIT 1
        `);
    
    if (fkResult && fkResult.length > 0) {
      const fkName = fkResult[0].CONSTRAINT_NAME;
      await queryRunner.query(`ALTER TABLE ${table} DROP FOREIGN KEY ${fkName}`);
    }
    
    await this.dropIndex(queryRunner, table, column);
  }
  
  public static async dropIndex(queryRunner: QueryRunner, table: string, column: string): Promise<void> {
    await queryRunner.query(`DROP INDEX IDX_${column.toUpperCase()} ON ${table}`);
  }
  
  public static async createForeignKey(
    queryRunner: QueryRunner,
    options: ForeignKeyOptions,
  ): Promise<void> {
    await Schema.createIndex(queryRunner, options.table, options.columnName);
    
    let foreignKeyOptions: TableForeignKeyOptions = {
      columnNames: [options.columnName],
      referencedColumnNames: [options.foreignColumnName],
      referencedTableName: options.foreignTable,
    };
    
    if (options.cascadeOnDelete) foreignKeyOptions.onDelete = 'CASCADE';
    if (options.cascadeOnUpdate) foreignKeyOptions.onUpdate = 'CASCADE';
    if (options.setNullOnDelete) foreignKeyOptions.onDelete = 'SET NULL';
    
    await queryRunner.createForeignKey(
      options.table,
      new TableForeignKey(foreignKeyOptions),
    );
  }
  
  public static async createIndex(queryRunner: QueryRunner, table: string, column: string): Promise<void> {
    await queryRunner.createIndex(
      table,
      new TableIndex({
        name: `IDX_${column.toUpperCase()}`,
        columnNames: [column]
      })
    );
  }
  
  public static id(): TableColumnOptions {
    return {
      name: 'id',
      type: 'bigint',
      unsigned: true,
      isPrimary: true,
      isGenerated: true,
      generationStrategy: 'increment',
    };
  }
  
  public static bool(name: string, extendedOptions?: DefaultOptions): TableColumnOptions {
    const options = {
      name: name,
      type: 'tinyint(1)',
    };
    
    return this.extendWithDefaultOptions(options, extendedOptions);
  }
  
  public static tinyInt(name: string, extendedOptions?: DefaultOptions): TableColumnOptions {
    let options: TableColumnOptions = {
      name: name,
      type: 'tinyint',
    };
    
    return this.extendWithDefaultOptions(options, extendedOptions);
  }
  
  public static unsignedTinyInt(name: string, extendedOptions?: DefaultOptions): TableColumnOptions {
    let options: TableColumnOptions = {
      name: name,
      type: 'tinyint',
      unsigned: true,
    };
    
    return this.extendWithDefaultOptions(options, extendedOptions);
  }
  
  public static unsignedBigInt(name: string, extendedOptions?: DefaultOptions): TableColumnOptions {
    let options: TableColumnOptions = {
      name: name,
      type: 'bigint',
      unsigned: true,
    };
    
    return this.extendWithDefaultOptions(options, extendedOptions);
  }
  
  public static decimal(
    name: string,
    precision: number,
    scale: number,
    extendedOptions?: DefaultOptions
  ): TableColumnOptions {
    let options: TableColumnOptions = {
      name: name,
      type: 'decimal',
      precision: precision,
      scale: scale,
    };
    
    return this.extendWithDefaultOptions(options, extendedOptions);
  }
  
  public static bigInt(name: string, extendedOptions?: DefaultOptions): TableColumnOptions {
    let options: TableColumnOptions = {
      name: name,
      type: 'bigint',
    };
    
    return this.extendWithDefaultOptions(options, extendedOptions);
  }
  
  public static string(name: string, extendedOptions?: StringOptions): TableColumnOptions {
    const size = extendedOptions?.size || 255;
    
    let options: TableColumnOptions = {
      name: name,
      type: `varchar(${size})`,
    };
    
    return this.extendWithDefaultOptions(options, extendedOptions);
  }
  
  public static text(name: string, extendedOptions?: StringOptions): TableColumnOptions {
    let options: TableColumnOptions = {
      name: name,
      type: `text`,
    };
    
    return this.extendWithDefaultOptions(options, extendedOptions);
  }
  
  public static longtext(name: string, extendedOptions?: StringOptions): TableColumnOptions {
    let options: TableColumnOptions = {
      name: name,
      type: `longtext`,
    };
    
    return this.extendWithDefaultOptions(options, extendedOptions);
  }
  
  public static createdAt(extendedOptions?: DateOptions): TableColumnOptions {
    return this.timestamp('created_at', extendedOptions);
  }
  
  public static updatedAt(): TableColumnOptions {
    return this.timestamp('updated_at');
  }
  
  public static finallyAt(extendedOptions?: DateOptions): TableColumnOptions {
    return this.timestamp('finally_at', extendedOptions);
  }
  
  public static timestamp(name: string, extendedOptions?: DateOptions): TableColumnOptions {
    let options: TableColumnOptions = {
      name: name,
      type: 'timestamp',
      default: null,
    };
    
    if (extendedOptions?.isNullable) {
      options.isNullable = true;
    }
    
    return options;
  }
  
  public static datetime(name: string, extendedOptions?: DateOptions): TableColumnOptions {
    let options: TableColumnOptions = {
      name: name,
      type: 'datetime',
    };
    
    if (extendedOptions?.isNullable) {
      options.isNullable = true;
    }
    
    return options;
  }
  
  private static extendWithDefaultOptions(
    options: TableColumnOptions,
    extendedOptions?: DefaultOptions
  ): TableColumnOptions {
    if (extendedOptions?.isUnique !== undefined) {
      options.isUnique = extendedOptions.isUnique;
    }
    
    if (extendedOptions?.isNullable !== undefined) {
      options.isNullable = extendedOptions.isNullable;
    }
    
    if (extendedOptions?.default !== undefined) {
      options.default = extendedOptions.default;
    }
    
    return options;
  }
};