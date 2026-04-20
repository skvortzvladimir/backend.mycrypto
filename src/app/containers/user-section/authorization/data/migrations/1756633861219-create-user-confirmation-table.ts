import type { MigrationInterface, QueryRunner } from "typeorm";
import Schema from "../../../../../ship/support/schema.js";

export class CreateUserConfirmationTable1756633861219 implements MigrationInterface {
  
  public async up(queryRunner: QueryRunner): Promise<void> {
    await Schema.createTable(queryRunner, 'user_confirmation', [
      Schema.id(),
      Schema.unsignedBigInt('user_id'),
      Schema.unsignedBigInt('code'),
      Schema.bool('is_confirmed', { default: false }),
    ]);
    
    await Schema.createForeignKey(queryRunner, {
      table: 'user_confirmation',
      columnName: 'user_id',
      foreignTable: 'users',
      foreignColumnName: 'id',
    });
  }
  
  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable('user_confirmation');
  }
  
}
