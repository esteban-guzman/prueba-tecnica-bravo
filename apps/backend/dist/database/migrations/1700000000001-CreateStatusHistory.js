"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateStatusHistory1700000000001 = void 0;
const typeorm_1 = require("typeorm");
class CreateStatusHistory1700000000001 {
    constructor() {
        this.name = 'CreateStatusHistory1700000000001';
    }
    async up(queryRunner) {
        await queryRunner.createTable(new typeorm_1.Table({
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
        }), true);
        await queryRunner.createIndex('status_history', new typeorm_1.TableIndex({
            name: 'IDX_status_history_application',
            columnNames: ['application_id'],
        }));
        await queryRunner.createIndex('status_history', new typeorm_1.TableIndex({
            name: 'IDX_status_history_app_changed',
            columnNames: ['application_id', 'changed_at'],
        }));
        await queryRunner.createForeignKey('status_history', new typeorm_1.TableForeignKey({
            name: 'FK_status_history_application',
            columnNames: ['application_id'],
            referencedColumnNames: ['id'],
            referencedTableName: 'applications',
            onDelete: 'CASCADE',
        }));
    }
    async down(queryRunner) {
        await queryRunner.dropForeignKey('status_history', 'FK_status_history_application');
        await queryRunner.dropTable('status_history');
    }
}
exports.CreateStatusHistory1700000000001 = CreateStatusHistory1700000000001;
//# sourceMappingURL=1700000000001-CreateStatusHistory.js.map