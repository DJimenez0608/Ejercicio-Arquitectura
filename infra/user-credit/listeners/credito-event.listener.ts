import { Inject, Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { NotificacionPort } from '../../../domain/user-credit/repository/notificacion.port';
import { CreditoAprobadoEvent } from '../../../domain/user-credit/events/credito-aprobado.event';
import { CreditoRechazadoEvent } from '../../../domain/user-credit/events/credito-rechazado.event';
import { NOTIFICACION_PORT_TOKEN } from '../../tokens';

/**
 * Listener de eventos de crédito en la capa de infraestructura.
 * Escucha eventos de dominio y delega las notificaciones al puerto correspondiente.
 * Los handlers se ejecutan de forma asíncrona para no bloquear el caso de uso emisor.
 */
@Injectable()
export class CreditoEventListener {
  constructor(
    @Inject(NOTIFICACION_PORT_TOKEN) private readonly notificacion: NotificacionPort,
  ) {}

  /** Maneja el evento de crédito aprobado enviando la notificación al usuario. */
  @OnEvent('credito.aprobado', { async: true })
  handleCreditoAprobado(event: CreditoAprobadoEvent): void {
    this.notificacion.notificarCreditoAprobado(event.usuarioId, event.creditoId, event.montoAprobado);
  }

  /** Maneja el evento de crédito rechazado enviando la notificación al usuario. */
  @OnEvent('credito.rechazado', { async: true })
  handleCreditoRechazado(event: CreditoRechazadoEvent): void {
    this.notificacion.notificarCreditoRechazado(event.usuarioId, event.creditoId, event.motivo);
  }
}
