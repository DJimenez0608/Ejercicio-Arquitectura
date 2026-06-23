/** Datos requeridos para congelar un crédito por mora. */
interface CongelarCreditoRequest {
  creditoId: string;
  motivo: string;
  detalles?: string;
}

/** Resultado de la congelación con la fecha en que se aplicó. */
interface CongelarCreditoResponse {
  creditoId: string;
  estado: string;
  motivo: string;
  fechaCongelacion: Date;
}

/**
 * Caso de uso: Congelar Crédito.
 * Congela un crédito aprobado o desembolsado, bloqueando nuevos desembolsos.
 * Estado terminal.
 */
interface CongelarCreditoUseCase {
  execute(request: CongelarCreditoRequest): Promise<CongelarCreditoResponse>;
}

export { CongelarCreditoUseCase, CongelarCreditoRequest, CongelarCreditoResponse };
