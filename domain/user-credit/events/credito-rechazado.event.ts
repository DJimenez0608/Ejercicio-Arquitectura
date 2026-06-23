/** Evento de dominio emitido cuando un crédito es rechazado. */
export class CreditoRechazadoEvent {
  constructor(
    public readonly usuarioId: string,
    public readonly creditoId: string,
    public readonly motivo: string,
  ) {}
}
