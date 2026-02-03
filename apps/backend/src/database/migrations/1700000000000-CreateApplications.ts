import { MigrationInterface, QueryRunner, Table, TableIndex } from 'typeorm';

export class CreateApplications1700000000000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'applications',
        columns: [
          {
            name: 'id',
            type: 'uuid',
            isPrimary: true,
          },
          {
            name: 'country',
            type: 'varchar',
            length: '2',
          },
          {
            name: 'full_name',
            type: 'varchar',
            length: '100',
          },
          {
            name: 'email',
            type: 'varchar',
            length: '255',
          },
          {
            name: 'phone',
            type: 'varchar',
            length: '20',
          },
          {
            name: 'document_type',
            type: 'varchar',
            length: '10',
          },
          {
            name: 'document_number',
            type: 'varchar',
            length: '20',
          },
          {
            name: 'requested_amount',
            type: 'decimal',
            precision: 12,
            scale: 2,
          },
          {
            name: 'monthly_income',
            type: 'decimal',
            precision: 12,
            scale: 2,
          },
          {
            name: 'currency',
            type: 'varchar',
            length: '3',
          },
          {
            name: 'employment_type',
            type: 'varchar',
            length: '20',
          },
          {
            name: 'employment_months',
            type: 'int',
          },
          {
            name: 'status',
            type: 'varchar',
            length: '20',
            default: "'PENDING'",
          },
          {
            name: 'risk_score',
            type: 'float',
            isNullable: true,
          },
          {
            name: 'risk_level',
            type: 'varchar',
            length: '10',
            isNullable: true,
          },
          {
            name: 'risk_factors',
            type: 'jsonb',
            isNullable: true,
          },
          {
            name: 'bank_data',
            type: 'jsonb',
            isNullable: true,
          },
          {
            name: 'rejection_reason',
            type: 'varchar',
            length: '500',
            isNullable: true,
          },
          {
            name: 'created_at',
            type: 'timestamp',
            default: 'CURRENT_TIMESTAMP',
          },
          {
            name: 'updated_at',
            type: 'timestamp',
            default: 'CURRENT_TIMESTAMP',
          },
          {
            name: 'processed_at',
            type: 'timestamp',
            isNullable: true,
          },
        ],
      }),
      true,
    );

    await queryRunner.createIndex(
      'applications',
      new TableIndex({
        name: 'IDX_applications_country',
        columnNames: ['country'],
      }),
    );

    await queryRunner.createIndex(
      'applications',
      new TableIndex({
        name: 'IDX_applications_status',
        columnNames: ['status'],
      }),
    );

    await queryRunner.createIndex(
      'applications',
      new TableIndex({
        name: 'IDX_applications_country_status_created',
        columnNames: ['country', 'status', 'created_at'],
      }),
    );

    await queryRunner.createIndex(
      'applications',
      new TableIndex({
        name: 'IDX_applications_document_country',
        columnNames: ['document_number', 'country'],
        isUnique: true,
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable('applications');
  }
}
