/** Datos requeridos para realizar un desembolso parcial contra un crédito. */
interface DesembolsarCreditoRequest {
  creditoId: string;
  monto: number;
  concepto: string;
}

/** Resultado del desembolso con su estado y fecha de creación. */
interface DesembolsarCreditoResponse {
  desembolsoId: string;
  creditoId: string;
  monto: number;
  estado: string;
  fechaDesembolso: Date;
}

/**
 * Caso de uso: Desembolsar Crédito.
 * Crea un desembolso parcial contra un crédito aprobado.
 * Valida mora del usuario y que el monto no supere el disponible.
 */
interface DesembolsarCreditoUseCase {
  execute(request: DesembolsarCreditoRequest): Promise<DesembolsarCreditoResponse>;
}

export { DesembolsarCreditoUseCase, DesembolsarCreditoRequest, DesembolsarCreditoResponse };
