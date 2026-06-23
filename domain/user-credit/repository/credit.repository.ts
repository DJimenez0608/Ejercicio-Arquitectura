import { CreditDomain } from '../entity/credit.domain';

/** Repositorio de dominio para la persistencia de entidades de crédito. */
interface CreditRepository {
  /** Obtiene todos los créditos asociados a un usuario. */
  obtenerPorIdUsuario(usuarioId: string): Promise<CreditDomain[]>;

  /** Persiste un nuevo crédito. */
  crear(credito: CreditDomain): Promise<CreditDomain>;

  /** Actualiza un crédito existente. */
  actualizar(credito: CreditDomain): Promise<CreditDomain>;

  /** Obtiene un crédito por su identificador único. */
  obtenerPorId(creditoId: string): Promise<CreditDomain>;
}

export { CreditRepository };
