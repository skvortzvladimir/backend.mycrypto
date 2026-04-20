import type { MigrationInterface, QueryRunner } from "typeorm";

export class CreateOauthPersonalAccessClients0000000000005 implements MigrationInterface {

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE \`oauth_personal_access_clients\` (
        \`id\` bigint(20) UNSIGNED NOT NULL,
        \`client_id\` bigint(20) UNSIGNED NOT NULL,
        \`created_at\` timestamp NULL DEFAULT NULL,
        \`updated_at\` timestamp NULL DEFAULT NULL
      );
    `);
    await queryRunner.query(`
      ALTER TABLE \`oauth_personal_access_clients\`
        ADD PRIMARY KEY (\`id\`);
    `);
    await queryRunner.query(`
      ALTER TABLE \`oauth_personal_access_clients\`
        MODIFY \`id\` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=1;
    `);
  }
  
  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable('oauth_personal_access_clients');
  }
  
}
