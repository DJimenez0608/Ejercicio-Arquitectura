import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { CreditDomain } from '../../../domain/user-credit/entity/credit.domain';
import { CreditRepository } from '../../../domain/user-credit/repository/credit.repository';
import { CreditoEntity } from '../entity/credito.entity';

@Injectable()
export class CreditoRepositoryImpl implements CreditRepository {
  constructor(
    @InjectRepository(CreditoEntity) private readonly repo: Repository<CreditoEntity>,
  ) {}

  async crear(credito: CreditDomain): Promise<CreditDomain> {
    return this.toDomain(await this.repo.save(this.toEntity(credito)));
  }

  async actualizar(credito: CreditDomain): Promise<CreditDomain> {
    return this.toDomain(await this.repo.save(this.toEntity(credito)));
  }

  async obtenerPorId(creditoId: string): Promise<CreditDomain> {
    const entity = await this.repo.findOne({ where: { id: creditoId } });
    if (!entity) throw new NotFoundException(`Crédito ${creditoId} no encontrado`);
    return this.toDomain(entity);
  }

  async obtenerPorIdUsuario(usuarioId: string): Promise<CreditDomain[]> {
    const entities = await this.repo.find({ where: { usuarioId } });
    return entities.map((e) => this.toDomain(e));
  }

  private toEntity(c: CreditDomain): CreditoEntity {
    const e = new CreditoEntity();
    e.id = c.getId(); e.usuarioId = c.getUsuarioId();
    e.montoSolicitado = c.getMontoSolicitado(); e.montoAprobado = c.getMontoAprobado();
    e.montoDesembolsado = c.getMontoDesembolsado(); e.tasaInteres = c.getTasaInteres();
    e.plazoMeses = c.getPlazoMeses(); e.proposito = c.getProposito();
    e.estado = c.getEstado(); e.cantidadDesembolsos = c.getCantidadDesembolsos();
    e.fechaCreacion = c.getFechaCreacion();
    e.fechaAprobacion = c.getFechaAprobacion() ?? null;
    e.motivo = c.getMotivo() ?? null;
    return e;
  }

  private toDomain(e: CreditoEntity): CreditDomain {
    return CreditDomain.reconstituir({
      id: e.id, usuarioId: e.usuarioId,
      montoSolicitado: Number(e.montoSolicitado), montoAprobado: Number(e.montoAprobado),
      montoDesembolsado: Number(e.montoDesembolsado), tasaInteres: Number(e.tasaInteres),
      plazoMeses: e.plazoMeses, proposito: e.proposito, estado: e.estado,
      cantidadDesembolsos: e.cantidadDesembolsos, fechaCreacion: e.fechaCreacion,
      fechaAprobacion: e.fechaAprobacion ?? undefined, motivo: e.motivo ?? undefined,
    });
  }
}
