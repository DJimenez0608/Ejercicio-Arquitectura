import { DomainException } from '../../shared/exceptions/domain.exception';

/** Se lanza cuando un usuario con mora vigente intenta realizar un desembolso. */
class UsuarioMoraDesembolsoException extends DomainException {
  constructor(usuarioId: string) {
    super(`El usuario con ID ${usuarioId} tiene mora y no puede realizar desembolsos`);
  }
}

export { UsuarioMoraDesembolsoException };
