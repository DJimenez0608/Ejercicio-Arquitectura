/** Datos requeridos para la aprobación manual de un crédito por un analista. */
interface AprobarCreditoManualRequest {
  creditoId: string;
  analistaId: string;
  montoAprobado: number;
  comentarios?: string;
}

/** Resultado de la aprobación manual con datos del analista responsable. */
interface AprobarCreditoManualResponse {
  creditoId: string;
  estado: string;
  montoAprobado: number;
  fechaAprobacion: Date;
  analistaId: string;
}

/**
 * Caso de uso: Aprobar Crédito Manual.
 * Un analista aprueba una solicitud que se encuentra en revisión (UNDER_REVIEW).
 */
interface AprobarCreditoManualUseCase {
  execute(request: AprobarCreditoManualRequest): Promise<AprobarCreditoManualResponse>;
}

export { AprobarCreditoManualUseCase, AprobarCreditoManualRequest, AprobarCreditoManualResponse };
