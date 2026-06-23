import { DomainException } from '../../shared/exceptions/domain.exception';

/** Se lanza cuando un usuario con mora vigente intenta solicitar un nuevo crédito. */
class UsuarioConMoraException extends DomainException {
  constructor(usuarioId: string) {
    super(`El usuario con ID ${usuarioId} tiene mora y no puede crear un crédito`);
  }
}

export { UsuarioConMoraException };
