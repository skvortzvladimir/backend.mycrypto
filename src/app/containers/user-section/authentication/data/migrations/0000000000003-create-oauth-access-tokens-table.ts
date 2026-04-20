import type { MigrationInterface, QueryRunner } from "typeorm";

export class CreateOauthAccessTokens0000000000003 implements MigrationInterface {

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE \`oauth_access_tokens\` (
        \`id\` varchar(100) NOT NULL,
        \`user_id\` bigint(20) UNSIGNED DEFAULT NULL,
        \`client_id\` bigint(20) UNSIGNED NOT NULL,
        \`name\` varchar(191) DEFAULT NULL,
        \`scopes\` text DEFAULT NULL,
        \`revoked\` tinyint(1) NOT NULL,
        \`created_at\` timestamp NULL DEFAULT NULL,
        \`updated_at\` timestamp NULL DEFAULT NULL,
        \`expires_at\` datetime DEFAULT NULL
      );
    `);
    await queryRunner.query(`
      ALTER TABLE \`oauth_access_tokens\`
        ADD PRIMARY KEY (\`id\`),
        ADD KEY \`oauth_access_tokens_user_id_index\` (\`user_id\`);
    `);
  }
  
  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable('oauth_access_tokens');
  }
  
}
