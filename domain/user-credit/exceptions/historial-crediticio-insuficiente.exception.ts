import { DomainException } from '../../shared/exceptions/domain.exception';

/** Se lanza cuando el usuario no cumple con el historial crediticio mínimo requerido. */
class HistorialCrediticioInsuficienteException extends DomainException {
  constructor(usuarioId: string) {
    super(`El usuario con ID ${usuarioId} no tiene un buen historial crediticio`);
  }
}

export { HistorialCrediticioInsuficienteException };
