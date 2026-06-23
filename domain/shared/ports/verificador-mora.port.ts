/**
 * Puerto de dominio para verificar si un usuario tiene mora vigente.
 * La implementación concreta determina el criterio de mora (ej: créditos congelados).
 */
export interface VerificadorMoraPort {
  /** Retorna true si el usuario tiene al menos un indicador de mora activo. */
  tieneMora(usuarioId: string): Promise<boolean>;
}
