import { DomainException } from '../../shared/exceptions/domain.exception';

/** Se lanza cuando el monto solicitado supera el valor total del crédito. */
class MontoSuperaCreditoException extends DomainException {
  constructor(monto: number, montoCredito: number) {
    super(`El monto solicitado (${monto}) supera el valor del crédito (${montoCredito})`);
  }
}

export { MontoSuperaCreditoException };
