import { Inject, Injectable } from '@nestjs/common';

import { CreditRepository } from '../../../domain/user-credit/repository/credit.repository';
import { CreditoNoEncontradoException } from '../../../domain/user-credit/exceptions/credito-no-encontrado.exception';
import { CongelarCreditoUseCase, CongelarCreditoRequest, CongelarCreditoResponse } from '../../../domain/user-credit/usecases/congelar-credito.usecase';

import { CREDIT_REPOSITORY_TOKEN } from '../../../infra/tokens';

/**
 * Servicio de aplicación que orquesta la congelación de un crédito por mora.
 * Bloquea nuevos desembolsos sobre el crédito congelado.
 */
@Injectable()
export class CongelarCreditoService implements CongelarCreditoUseCase {
  constructor(
    @Inject(CREDIT_REPOSITORY_TOKEN) private readonly creditRepo: CreditRepository,
  ) {}

  /** Ejecuta la congelación de un crédito. Valida existencia y delega al dominio. */
  async execute(request: CongelarCreditoRequest): Promise<CongelarCreditoResponse> {
    const credito = await this.creditRepo.obtenerPorId(request.creditoId);
    if (!credito) throw new CreditoNoEncontradoException(request.creditoId);

    const motivo = request.detalles ? `${request.motivo}: ${request.detalles}` : request.motivo;
    credito.congelar(motivo);
    const actualizado = await this.creditRepo.actualizar(credito);

    return {
      creditoId: actualizado.getId(), estado: actualizado.getEstado(),
      motivo: actualizado.getMotivo()!, fechaCongelacion: new Date(),
    };
  }
}
