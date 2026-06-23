import { DesenbolsoDomain } from '../entity/desenbolso.domain';

/** Repositorio de dominio para la persistencia de entidades de desembolso. */
interface DisbursementRepository {
  /** Persiste un nuevo desembolso. */
  crear(desenbolso: DesenbolsoDomain): Promise<DesenbolsoDomain>;

  /** Actualiza un desembolso existente. */
  actualizar(desenbolso: DesenbolsoDomain): Promise<DesenbolsoDomain>;

  /** Obtiene todos los desembolsos asociados a un crédito. */
  obtenerPorCreditoId(creditoId: string): Promise<DesenbolsoDomain[]>;

  /** Obtiene un desembolso por su identificador único. */
  obtenerPorId(desembolsoId: string): Promise<DesenbolsoDomain>;
}

export { DisbursementRepository };
