import { Entity, Column, PrimaryColumn, ManyToOne, JoinColumn, Index } from 'typeorm';
import { CreditTypeOrmEntity } from './credit.typeorm-entity';

@Entity('status_history')
@Index(['creditId', 'changedAt'])
export class StatusHistoryTypeOrmEntity {
  @PrimaryColumn('uuid')
  id: string;

  @Column({ name: 'application_id', type: 'uuid' })
  @Index()
  creditId: string;

  @Column({ name: 'previous_status', type: 'varchar', length: 20 })
  previousStatus: string;

  @Column({ name: 'new_status', type: 'varchar', length: 20 })
  newStatus: string;

  @Column({ type: 'varchar', length: 500, nullable: true })
  reason: string | null;

  @Column({ name: 'changed_by', type: 'varchar', length: 100, nullable: true })
  changedBy: string | null;

  @Column({ name: 'changed_at', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  changedAt: Date;

  @ManyToOne(() => CreditTypeOrmEntity, (credit) => credit.statusHistory, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'application_id' })
  application: CreditTypeOrmEntity;
}
