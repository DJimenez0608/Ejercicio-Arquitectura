/**
 * Puerto de salida para el envío de notificaciones relacionadas con créditos.
 * La implementación concreta vive en la capa de infraestructura.
 */
interface NotificacionPort {
  /** Notifica al usuario que su crédito fue aprobado. */
  notificarCreditoAprobado(usuarioId: string, creditoId: string, montoAprobado: number): void;

  /** Notifica al usuario que su crédito fue rechazado. */
  notificarCreditoRechazado(usuarioId: string, creditoId: string, motivo: string): void;
}

export { NotificacionPort };
