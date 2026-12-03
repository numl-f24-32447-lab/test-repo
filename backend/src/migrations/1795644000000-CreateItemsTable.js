export class CreateItemsTable1795644000000 {
  name = "CreateItemsTable1795644000000";

  async up(queryRunner) {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "items" (
        "id" SERIAL PRIMARY KEY,
        "name" character varying NOT NULL
      )
    `);
  }

  async down(queryRunner) {
    await queryRunner.query('DROP TABLE IF EXISTS "items"');
  }
}
