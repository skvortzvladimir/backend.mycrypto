import type { MigrationInterface, QueryRunner } from "typeorm";

export class CreateOauthAuthCodes0000000000002 implements MigrationInterface {
  
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE \`oauth_auth_codes\` (
        \`id\` varchar(100) NOT NULL,
        \`user_id\` bigint(20) UNSIGNED NOT NULL,
        \`client_id\` bigint(20) UNSIGNED NOT NULL,
        \`scopes\` text DEFAULT NULL,
        \`revoked\` tinyint(1) NOT NULL,
        \`expires_at\` datetime DEFAULT NULL
      );
    `);
    await queryRunner.query(`
      ALTER TABLE \`oauth_auth_codes\`
        ADD PRIMARY KEY (\`id\`),
        ADD KEY \`oauth_auth_codes_user_id_index\` (\`user_id\`);
    `);
  }
      
  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable('oauth_auth_codes');
  }
      
}
    