/** Evento de dominio emitido cuando un crédito es aprobado (automática o manualmente). */
export class CreditoAprobadoEvent {
  constructor(
    public readonly usuarioId: string,
    public readonly creditoId: string,
    public readonly montoAprobado: number,
  ) {}
}
