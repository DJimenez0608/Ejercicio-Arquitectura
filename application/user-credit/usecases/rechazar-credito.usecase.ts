import { Inject, Injectable } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';

import { CreditRepository } from '../../../domain/user-credit/repository/credit.repository';
import { CreditoNoEncontradoException } from '../../../domain/user-credit/exceptions/credito-no-encontrado.exception';
import { CreditoRechazadoEvent } from '../../../domain/user-credit/events/credito-rechazado.event';
import { RechazarCreditoUseCase, RechazarCreditoRequest, RechazarCreditoResponse } from '../../../domain/user-credit/usecases/rechazar-credito.usecase';

import { CREDIT_REPOSITORY_TOKEN } from '../../../infra/tokens';

/**
 * Servicio de aplicación que orquesta el rechazo de un crédito.
 * Emite un evento de dominio para notificar al usuario de forma asíncrona.
 */
@Injectable()
export class RechazarCreditoService implements RechazarCreditoUseCase {
  constructor(
    @Inject(CREDIT_REPOSITORY_TOKEN) private readonly creditRepo: CreditRepository,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  /**
   * Ejecuta el rechazo de un crédito con un motivo especificado.
   * Valida que el crédito exista, lo rechaza y emite el evento de rechazo.
   */
  async execute(request: RechazarCreditoRequest): Promise<RechazarCreditoResponse> {
    const credito = await this.creditRepo.obtenerPorId(request.creditoId);
    if (!credito) throw new CreditoNoEncontradoException(request.creditoId);

    const motivo = request.detalles ? `${request.motivo}: ${request.detalles}` : request.motivo;
    credito.rechazar(motivo);
    const actualizado = await this.creditRepo.actualizar(credito);

    this.eventEmitter.emit('credito.rechazado', new CreditoRechazadoEvent(
      actualizado.getUsuarioId(), actualizado.getId(), motivo,
    ));

    return {
      creditoId: actualizado.getId(), estado: actualizado.getEstado(),
      motivo: actualizado.getMotivo()!, fechaRechazo: new Date(),
    };
  }
}
