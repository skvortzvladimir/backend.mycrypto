import type { MigrationInterface, QueryRunner } from "typeorm";
import Schema from "../../../../../ship/support/schema.js";

export class CreateExchangersTable1776670803155 implements MigrationInterface {

  public async up(queryRunner: QueryRunner): Promise<void> {
    await Schema.createTable(queryRunner, 'exchangers', [
      Schema.id(),
      Schema.string('name', {isUnique: true}),
      Schema.text('description'),
      Schema.unsignedBigInt('you_pay_in_rub'),
      Schema.unsignedBigInt('you_receive_in_usdt'),
      Schema.unsignedBigInt('min_limit'),
      Schema.unsignedBigInt('max_limit'),
      Schema.bool('is_monitoring', { default: false }),
      Schema.createdAt(),
      Schema.updatedAt(),
    ]);
  }
  
  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable('exchangers');
  }

}
