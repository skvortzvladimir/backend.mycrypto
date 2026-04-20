import type { MigrationInterface, QueryRunner } from 'typeorm';
import Schema from '../../../../../ship/support/schema.js';

export class CreateRolesTable1729431018773 implements MigrationInterface {
  
  public async up(queryRunner: QueryRunner): Promise<void> {
    await Schema.createTable(queryRunner, 'roles', [
      Schema.id(),
      Schema.string('name'),
      Schema.string('display_name'),
      Schema.string('description'),
      Schema.createdAt(),
      Schema.updatedAt(),
    ]);
  }
  
  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable('roles');
  }
  
}
