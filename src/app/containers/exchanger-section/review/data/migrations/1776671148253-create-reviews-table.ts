import type { MigrationInterface, QueryRunner } from "typeorm";
import Schema from "../../../../../ship/support/schema.js";

export class CreateReviewsTable1776671148253 implements MigrationInterface {

  public async up(queryRunner: QueryRunner): Promise<void> {
    await Schema.createTable(queryRunner, 'reviews', [
      Schema.id(),
      Schema.text('description'),
      Schema.string('status'),
      Schema.unsignedBigInt('user_id'),
      Schema.unsignedBigInt('exchanger_id'),
      Schema.createdAt(),
      Schema.updatedAt(),
    ]);

    await Schema.createForeignKey(queryRunner, {
      table: 'reviews',
      columnName: 'user_id',
      foreignTable: 'users',
      foreignColumnName: 'id',
    });

    await Schema.createForeignKey(queryRunner, {
      table: 'reviews',
      columnName: 'exchanger_id',
      foreignTable: 'exchangers',
      foreignColumnName: 'id',
    });

    await queryRunner.query(`
      CREATE UNIQUE INDEX reviews_user_id_exchanger_id_unique
      ON reviews (user_id, exchanger_id)
    `);
  }
  
  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP INDEX reviews_user_id_exchanger_id_unique ON reviews
    `);

    await queryRunner.dropTable('reviews');
  }

}
