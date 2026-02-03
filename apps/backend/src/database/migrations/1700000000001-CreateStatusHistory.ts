import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableIndex,
  TableForeignKey,
} from 'typeorm';

export class CreateStatusHistory1700000000001 implements MigrationInterface {
  name = 'CreateStatusHistory1700000000001';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'status_history',
        columns: [
          {
            name: 'id',
            type: 'uuid',
            isPrimary: true,
          },
          {
            name: 'application_id',
            type: 'uuid',
          },
          {
            name: 'previous_status',
            type: 'varchar',
            length: '20',
          },
          {
            name: 'new_status',
            type: 'varchar',
            length: '20',
          },
          {
            name: 'reason',
            type: 'varchar',
            length: '500',
            isNullable: true,
          },
          {
            name: 'changed_by',
            type: 'varchar',
            length: '100',
            isNullable: true,
          },
          {
            name: 'changed_at',
            type: 'timestamp',
            default: 'CURRENT_TIMESTAMP',
          },
        ],
      }),
      true,
    );

    await queryRunner.createIndex(
      'status_history',
      new TableIndex({
        name: 'IDX_status_history_application',
        columnNames: ['application_id'],
      }),
    );

    await queryRunner.createIndex(
      'status_history',
      new TableIndex({
        name: 'IDX_status_history_app_changed',
        columnNames: ['application_id', 'changed_at'],
      }),
    );

    await queryRunner.createForeignKey(
      'status_history',
      new TableForeignKey({
        name: 'FK_status_history_application',
        columnNames: ['application_id'],
        referencedColumnNames: ['id'],
        referencedTableName: 'applications',
        onDelete: 'CASCADE',
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropForeignKey(
      'status_history',
      'FK_status_history_application',
    );
    await queryRunner.dropTable('status_history');
  }
}
