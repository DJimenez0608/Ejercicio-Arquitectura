import { Injectable, Logger } from '@nestjs/common';
import { NotificacionPort } from '../../../domain/user-credit/repository/notificacion.port';

@Injectable()
export class NotificacionService implements NotificacionPort {
  private readonly logger = new Logger(NotificacionService.name);

  notificarCreditoAprobado(usuarioId: string, creditoId: string, montoAprobado: number): void {
    this.logger.log(`[NOTIFICACION] Usuario ${usuarioId}: crédito ${creditoId} APROBADO por $${montoAprobado}`);
  }

  notificarCreditoRechazado(usuarioId: string, creditoId: string, motivo: string): void {
    this.logger.warn(`[NOTIFICACION] Usuario ${usuarioId}: crédito ${creditoId} RECHAZADO. Motivo: ${motivo}`);
  }
}
