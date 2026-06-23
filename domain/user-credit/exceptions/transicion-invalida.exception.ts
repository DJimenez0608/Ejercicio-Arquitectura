import { DomainException } from '../../shared/exceptions/domain.exception';
import { CreditoStateEnum } from '../value-objects/creditstate.enum';

/** Se lanza cuando se intenta una transición de estado no permitida en un crédito. */
class TransicionInvalidaException extends DomainException {
  constructor(estadoActual: CreditoStateEnum, estadoDestino: CreditoStateEnum) {
    super(`Transición inválida: ${estadoActual} → ${estadoDestino}`);
  }
}

export { TransicionInvalidaException };
