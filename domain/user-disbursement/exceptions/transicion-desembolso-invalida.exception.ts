import { DomainException } from '../../shared/exceptions/domain.exception';
import { DesenbolsoStateEnum } from '../value-objects/desenbolsostate.enum';

/** Se lanza cuando se intenta una transición de estado no permitida en un desembolso. */
class TransicionDesembolsoInvalidaException extends DomainException {
  constructor(estadoActual: DesenbolsoStateEnum, accion: string) {
    super(`No se puede ${accion} un desembolso en estado ${estadoActual}`);
  }
}

export { TransicionDesembolsoInvalidaException };
