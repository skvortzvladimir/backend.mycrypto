import type { MigrationInterface, QueryRunner } from 'typeorm';
import Schema from '../../../../../ship/support/schema.js';

export class CreateUsersRolesTable1729431018774 implements MigrationInterface {
  
  public async up(queryRunner: QueryRunner): Promise<void> {
    await Schema.createTable(queryRunner, 'users_roles', [
      Schema.id(),
      Schema.unsignedBigInt('user_id'),
      Schema.unsignedBigInt('role_id'),
      Schema.createdAt({ isNullable: true }),
      Schema.finallyAt({ isNullable: true }),
    ]);
    
    await Schema.createForeignKey(queryRunner, {
      table: 'users_roles',
      columnName: 'user_id',
      foreignTable: 'users',
      foreignColumnName: 'id',
      cascadeOnUpdate: true,
    });
    
    await Schema.createForeignKey(queryRunner, {
      table: 'users_roles',
      columnName: 'role_id',
      foreignTable: 'roles',
      foreignColumnName: 'id',
      cascadeOnUpdate: true,
    });
  }
  
  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable('users_roles');
  }
  
}
