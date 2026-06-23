import { DomainException } from '../../shared/exceptions/domain.exception';

/** Se lanza cuando el monto de un desembolso es menor o igual a cero. */
class MontoInvalidoException extends DomainException {
  constructor(monto: number) {
    super(`El monto del desembolso debe ser mayor a 0. Recibido: ${monto}`);
  }
}

export { MontoInvalidoException };
