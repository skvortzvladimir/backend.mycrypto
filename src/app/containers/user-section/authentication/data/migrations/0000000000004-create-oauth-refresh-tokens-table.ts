import { TableForeignKey, type MigrationInterface, type QueryRunner } from "typeorm";

export class CreateOauthRefreshTokens0000000000004 implements MigrationInterface {

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE \`oauth_refresh_tokens\` (
        \`id\` varchar(100) NOT NULL,
        \`access_token_id\` varchar(100) NOT NULL,
        \`revoked\` tinyint(1) NOT NULL,
        \`expires_at\` datetime DEFAULT NULL
      );
    `);
    await queryRunner.query(`
      ALTER TABLE \`oauth_refresh_tokens\`
        ADD PRIMARY KEY (\`id\`),
        ADD KEY \`oauth_refresh_tokens_access_token_id_index\` (\`access_token_id\`);
    `);
    await queryRunner.createForeignKey(
      'oauth_refresh_tokens',
      new TableForeignKey({
        columnNames: ['access_token_id'],
        referencedColumnNames: ['id'],
        referencedTableName: 'oauth_access_tokens',
      }),
    );
  }
    
  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable('oauth_refresh_tokens');
  }
    
}
