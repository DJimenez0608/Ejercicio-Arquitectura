/** Datos requeridos para rechazar un crédito. */
interface RechazarCreditoRequest {
  creditoId: string;
  motivo: string;
  detalles?: string;
}

/** Resultado del rechazo con el motivo registrado. */
interface RechazarCreditoResponse {
  creditoId: string;
  estado: string;
  motivo: string;
  fechaRechazo: Date;
}

/**
 * Caso de uso: Rechazar Crédito.
 * Rechaza un crédito con un motivo especificado. Estado terminal.
 */
interface RechazarCreditoUseCase {
  execute(request: RechazarCreditoRequest): Promise<RechazarCreditoResponse>;
}

export { RechazarCreditoUseCase, RechazarCreditoRequest, RechazarCreditoResponse };
