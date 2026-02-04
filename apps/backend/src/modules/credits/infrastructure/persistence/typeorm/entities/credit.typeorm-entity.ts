import { Entity, Column, PrimaryColumn, CreateDateColumn, UpdateDateColumn, Index, OneToMany } from 'typeorm';
import { StatusHistoryTypeOrmEntity } from './status-history.typeorm-entity';

@Entity('applications')
@Index(['country', 'status', 'createdAt'])
@Index(['documentNumber', 'country'], { unique: true })
export class CreditTypeOrmEntity {
  @PrimaryColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 2 })
  @Index()
  country: string;

  @Column({ name: 'full_name', type: 'varchar', length: 100 })
  fullName: string;

  @Column({ type: 'varchar', length: 255 })
  email: string;

  @Column({ type: 'varchar', length: 20 })
  phone: string;

  @Column({ name: 'document_type', type: 'varchar', length: 10 })
  documentType: string;

  @Column({ name: 'document_number', type: 'varchar', length: 20 })
  documentNumber: string;

  @Column({
    type: 'decimal',
    precision: 12,
    scale: 2,
    name: 'requested_amount',
  })
  requestedAmount: string;

  @Column({
    type: 'decimal',
    precision: 12,
    scale: 2,
    name: 'monthly_income',
  })
  monthlyIncome: string;

  @Column({ type: 'varchar', length: 3 })
  currency: string;

  @Column({ name: 'employment_type', type: 'varchar', length: 20 })
  employmentType: string;

  @Column({ name: 'employment_months', type: 'int' })
  employmentMonths: number;

  @Column({ type: 'varchar', length: 20, default: 'PENDING' })
  @Index()
  status: string;

  @Column({
    type: 'float',
    nullable: true,
    name: 'risk_score',
  })
  riskScore: number | null;

  @Column({
    type: 'varchar',
    length: 10,
    nullable: true,
    name: 'risk_level',
  })
  riskLevel: string | null;

  @Column({
    type: 'jsonb',
    nullable: true,
    name: 'risk_factors',
  })
  riskFactors: Record<string, number> | null;

  @Column({
    type: 'jsonb',
    nullable: true,
    name: 'bank_data',
  })
  bankData: Record<string, unknown> | null;

  @Column({
    type: 'varchar',
    length: 500,
    nullable: true,
    name: 'rejection_reason',
  })
  rejectionReason: string | null;

  @Column({
    type: 'varchar',
    length: 50,
    nullable: true,
    name: 'timezone',
  })
  timezone: string | null;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @Column({
    type: 'timestamp',
    nullable: true,
    name: 'processed_at',
  })
  processedAt: Date | null;

  @OneToMany(() => StatusHistoryTypeOrmEntity, (history) => history.application, { cascade: true })
  statusHistory: StatusHistoryTypeOrmEntity[];
}
