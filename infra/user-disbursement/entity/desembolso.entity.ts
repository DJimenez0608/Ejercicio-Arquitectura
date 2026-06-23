import { Column, CreateDateColumn, Entity, PrimaryColumn, UpdateDateColumn } from 'typeorm';
import { DesenbolsoStateEnum } from '../../../domain/user-disbursement/value-objects/desenbolsostate.enum';

@Entity('desembolsos')
export class DesembolsoEntity {
  @PrimaryColumn('uuid') id: string;
  @Column('uuid') creditoId: string;
  @Column('decimal', { precision: 15, scale: 2 }) monto: number;
  @Column('varchar', { length: 500 }) concepto: string;
  @Column({ type: 'enum', enum: DesenbolsoStateEnum, default: DesenbolsoStateEnum.PENDING }) estado: DesenbolsoStateEnum;
  @CreateDateColumn() fechaCreacion: Date;
  @UpdateDateColumn() fechaActualizacion: Date;
}
