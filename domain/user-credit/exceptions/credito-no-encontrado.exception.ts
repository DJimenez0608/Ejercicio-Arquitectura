import { DomainException } from '../../shared/exceptions/domain.exception';

/** Se lanza cuando se intenta operar sobre un crédito que no existe en el sistema. */
class CreditoNoEncontradoException extends DomainException {
  constructor(creditoId: string) {
    super(`El crédito con ID ${creditoId} no fue encontrado`);
  }
}

export { CreditoNoEncontradoException };
