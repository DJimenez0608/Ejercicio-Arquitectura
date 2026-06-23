import { Inject, Injectable } from '@nestjs/common';
import { VerificadorMoraPort } from '../../../domain/shared/ports/verificador-mora.port';
import { CreditRepository } from '../../../domain/user-credit/repository/credit.repository';
import { CreditoStateEnum } from '../../../domain/user-credit/value-objects/creditstate.enum';
import { CREDIT_REPOSITORY_TOKEN } from '../../tokens';

/**
 * Implementación concreta del verificador de mora.
 * Un usuario tiene mora si posee al menos un crédito en estado FROZEN.
 */
@Injectable()
export class VerificadorMoraService implements VerificadorMoraPort {
  constructor(
    @Inject(CREDIT_REPOSITORY_TOKEN) private readonly creditRepo: CreditRepository,
  ) {}

  /** Consulta los créditos del usuario y retorna true si alguno está congelado. */
  async tieneMora(usuarioId: string): Promise<boolean> {
    const creditos = await this.creditRepo.obtenerPorIdUsuario(usuarioId);
    return creditos.some(c => c.getEstado() === CreditoStateEnum.FROZEN);
  }
}
