/** Datos requeridos para solicitar un nuevo crédito. */
interface SolicitudCreditoRequest {
  usuarioId: string;
  montoSolicitado: number;
  plazoMeses: number;
  tasaInteres: number;
  proposito: string;
}

/** Resultado de la solicitud de crédito con el estado asignado tras la evaluación. */
interface SolicitudCreditoResponse {
  creditoId: string;
  estado: string;
  montoAprobado: number;
  fechaCreacion: Date;
}

/**
 * Caso de uso: Solicitar Crédito.
 * Crea la solicitud y dispara la evaluación automática de riesgo.
 * Si el usuario tiene mora, rechaza la solicitud.
 */
interface SolicitarCreditoUseCase {
  execute(request: SolicitudCreditoRequest): Promise<SolicitudCreditoResponse>;
}

export { SolicitarCreditoUseCase, SolicitudCreditoRequest, SolicitudCreditoResponse };
