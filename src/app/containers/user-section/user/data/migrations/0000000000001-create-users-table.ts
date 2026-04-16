import type { MigrationInterface, QueryRunner } from 'typeorm';
import Schema from '../../../../../ship/support/schema.js';

export class CreateUsersTable0000000000001 implements MigrationInterface {
  
  public async up(queryRunner: QueryRunner): Promise<void> {
    await Schema.createTable(queryRunner, 'users', [
      Schema.id(),
      Schema.string('email', {isUnique: true}),
      Schema.string('username', {isUnique: true}),
      Schema.string('password'),
      Schema.createdAt(),
      Schema.updatedAt(),
    ]);
  }
  
  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable('users');
  }
  
}
