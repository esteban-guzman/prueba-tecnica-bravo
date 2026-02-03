import { MigrationInterface, QueryRunner } from 'typeorm';
export declare class CreateStatusHistory1700000000001 implements MigrationInterface {
    name: string;
    up(queryRunner: QueryRunner): Promise<void>;
    down(queryRunner: QueryRunner): Promise<void>;
}
