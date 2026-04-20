import type { MigrationInterface, QueryRunner } from "typeorm";

export class CreateOauthClients0000000000006 implements MigrationInterface {

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE \`oauth_clients\` (
        \`id\` bigint(20) UNSIGNED NOT NULL,
        \`user_id\` bigint(20) UNSIGNED DEFAULT NULL,
        \`name\` varchar(191) NOT NULL,
        \`secret\` varchar(100) DEFAULT NULL,
        \`provider\` varchar(191) DEFAULT NULL,
        \`redirect\` text NOT NULL,
        \`personal_access_client\` tinyint(1) NOT NULL,
        \`password_client\` tinyint(1) NOT NULL,
        \`revoked\` tinyint(1) NOT NULL,
        \`created_at\` timestamp NULL DEFAULT NULL,
        \`updated_at\` timestamp NULL DEFAULT NULL
      );
    `);
    await queryRunner.query(`
      ALTER TABLE \`oauth_clients\`
        ADD PRIMARY KEY (\`id\`),
        ADD KEY \`oauth_clients_user_id_index\` (\`user_id\`);
    `);
    await queryRunner.query(`
      ALTER TABLE \`oauth_clients\`
        MODIFY \`id\` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=1;
    `);
  }
    
  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable('oauth_clients');
  }
  
}
