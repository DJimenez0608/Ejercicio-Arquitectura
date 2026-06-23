import { Column, CreateDateColumn, Entity, PrimaryColumn } from 'typeorm';
import { CreditoStateEnum } from '../../../domain/user-credit/value-objects/creditstate.enum';

@Entity('creditos')
export class CreditoEntity {
  @PrimaryColumn('uuid') id: string;
  @Column('uuid') usuarioId: string;
  @Column('decimal', { precision: 15, scale: 2 }) montoSolicitado: number;
  @Column('decimal', { precision: 15, scale: 2, default: 0 }) montoAprobado: number;
  @Column('decimal', { precision: 15, scale: 2, default: 0 }) montoDesembolsado: number;
  @Column('decimal', { precision: 5, scale: 4 }) tasaInteres: number;
  @Column('int') plazoMeses: number;
  @Column('varchar', { length: 500 }) proposito: string;
  @Column({ type: 'enum', enum: CreditoStateEnum, default: CreditoStateEnum.PENDING_EVALUATION }) estado: CreditoStateEnum;
  @Column('int', { default: 0 }) cantidadDesembolsos: number;
  @CreateDateColumn() fechaCreacion: Date;
  @Column({ type: 'timestamptz', nullable: true }) fechaAprobacion: Date | null;
  @Column({ type: 'text', nullable: true }) motivo: string | null;
}
