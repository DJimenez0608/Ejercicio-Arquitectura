import { Inject, Injectable } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';

import { CreditRepository } from '../../../domain/user-credit/repository/credit.repository';
import { CreditoNoEncontradoException } from '../../../domain/user-credit/exceptions/credito-no-encontrado.exception';
import { CreditoAprobadoEvent } from '../../../domain/user-credit/events/credito-aprobado.event';
import { AprobarCreditoManualUseCase, AprobarCreditoManualRequest, AprobarCreditoManualResponse } from '../../../domain/user-credit/usecases/aprobar-credito-manual.usecase';

import { CREDIT_REPOSITORY_TOKEN } from '../../../infra/tokens';

/**
 * Servicio de aplicación que orquesta la aprobación manual de un crédito
 * por parte de un analista. Emite un evento de dominio para notificar
 * al usuario de forma asíncrona.
 */
@Injectable()
export class AprobarCreditoManualService implements AprobarCreditoManualUseCase {
  constructor(
    @Inject(CREDIT_REPOSITORY_TOKEN) private readonly creditRepo: CreditRepository,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  /**
   * Ejecuta la aprobación manual de un crédito en estado UNDER_REVIEW.
   * Valida que el crédito exista, lo aprueba y emite el evento de aprobación.
   */
  async execute(request: AprobarCreditoManualRequest): Promise<AprobarCreditoManualResponse> {
    const credito = await this.creditRepo.obtenerPorId(request.creditoId);
    if (!credito) throw new CreditoNoEncontradoException(request.creditoId);

    credito.aprobar(request.montoAprobado);
    const actualizado = await this.creditRepo.actualizar(credito);

    this.eventEmitter.emit('credito.aprobado', new CreditoAprobadoEvent(
      actualizado.getUsuarioId(), actualizado.getId(), actualizado.getMontoAprobado(),
    ));

    return {
      creditoId: actualizado.getId(), estado: actualizado.getEstado(),
      montoAprobado: actualizado.getMontoAprobado(), fechaAprobacion: actualizado.getFechaAprobacion()!,
      analistaId: request.analistaId,
    };
  }
}
