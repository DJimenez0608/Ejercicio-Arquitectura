import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { DesenbolsoDomain } from '../../../domain/user-disbursement/entity/desenbolso.domain';
import { DisbursementRepository } from '../../../domain/user-disbursement/repository/disbursement.repository';
import { DesembolsoEntity } from '../entity/desembolso.entity';

@Injectable()
export class DesembolsoRepositoryImpl implements DisbursementRepository {
  constructor(
    @InjectRepository(DesembolsoEntity) private readonly repo: Repository<DesembolsoEntity>,
  ) {}

  async crear(d: DesenbolsoDomain): Promise<DesenbolsoDomain> {
    return this.toDomain(await this.repo.save(this.toEntity(d)));
  }

  async actualizar(d: DesenbolsoDomain): Promise<DesenbolsoDomain> {
    return this.toDomain(await this.repo.save(this.toEntity(d)));
  }

  async obtenerPorId(desembolsoId: string): Promise<DesenbolsoDomain> {
    const entity = await this.repo.findOne({ where: { id: desembolsoId } });
    if (!entity) throw new NotFoundException(`Desembolso ${desembolsoId} no encontrado`);
    return this.toDomain(entity);
  }

  async obtenerPorCreditoId(creditoId: string): Promise<DesenbolsoDomain[]> {
    const entities = await this.repo.find({ where: { creditoId } });
    return entities.map((e) => this.toDomain(e));
  }

  private toEntity(d: DesenbolsoDomain): DesembolsoEntity {
    const e = new DesembolsoEntity();
    e.id = d.getId(); e.creditoId = d.getCreditoId();
    e.monto = d.getMonto(); e.concepto = d.getConcepto();
    e.estado = d.getEstado(); e.fechaCreacion = d.getFechaCreacion();
    e.fechaActualizacion = d.getFechaActualizacion();
    return e;
  }

  private toDomain(e: DesembolsoEntity): DesenbolsoDomain {
    return DesenbolsoDomain.reconstituir({
      id: e.id, creditoId: e.creditoId, monto: Number(e.monto),
      concepto: e.concepto, estado: e.estado,
      fechaCreacion: e.fechaCreacion, fechaActualizacion: e.fechaActualizacion,
    });
  }
}
