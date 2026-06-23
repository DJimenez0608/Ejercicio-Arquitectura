import { CreditDomain } from '../../../domain/user-credit/entity/credit.domain';
import { CreditoStateEnum } from '../../../domain/user-credit/value-objects/creditstate.enum';
import { SolicitudCreditoResponse } from '../../../domain/user-credit/usecases/solicitar-credito.usecase';
import { AprobarCreditoManualResponse } from '../../../domain/user-credit/usecases/aprobar-credito-manual.usecase';
import { RechazarCreditoResponse } from '../../../domain/user-credit/usecases/rechazar-credito.usecase';
import { CongelarCreditoResponse } from '../../../domain/user-credit/usecases/congelar-credito.usecase';

export interface CreditoDto {
  id: string;
  usuarioId: string;
  montoSolicitado: number;
  montoAprobado: number;
  montoDesembolsado: number;
  montoDisponible: number;
  tasaInteres: number;
  plazoMeses: number;
  proposito: string;
  estado: CreditoStateEnum;
  cantidadDesembolsos: number;
  fechaCreacion: Date;
  fechaAprobacion?: Date;
  motivo?: string;
}

export class CreditoMapper {
  static toDto(credito: CreditDomain): CreditoDto {
    return {
      id: credito.getId(),
      usuarioId: credito.getUsuarioId(),
      montoSolicitado: credito.getMontoSolicitado(),
      montoAprobado: credito.getMontoAprobado(),
      montoDesembolsado: credito.getMontoDesembolsado(),
      montoDisponible: credito.obtenerMontoDisponible(),
      tasaInteres: credito.getTasaInteres(),
      plazoMeses: credito.getPlazoMeses(),
      proposito: credito.getProposito(),
      estado: credito.getEstado(),
      cantidadDesembolsos: credito.getCantidadDesembolsos(),
      fechaCreacion: credito.getFechaCreacion(),
      fechaAprobacion: credito.getFechaAprobacion(),
      motivo: credito.getMotivo(),
    };
  }

  static solicitudResponse(r: SolicitudCreditoResponse) {
    return { creditoId: r.creditoId, estado: r.estado, montoAprobado: r.montoAprobado, fechaCreacion: r.fechaCreacion };
  }

  static aprobacionResponse(r: AprobarCreditoManualResponse) {
    return { creditoId: r.creditoId, estado: r.estado, montoAprobado: r.montoAprobado, fechaAprobacion: r.fechaAprobacion, analistaId: r.analistaId };
  }

  static rechazoResponse(r: RechazarCreditoResponse) {
    return { creditoId: r.creditoId, estado: r.estado, motivo: r.motivo, fechaRechazo: r.fechaRechazo };
  }

  static congelacionResponse(r: CongelarCreditoResponse) {
    return { creditoId: r.creditoId, estado: r.estado, motivo: r.motivo, fechaCongelacion: r.fechaCongelacion };
  }
}
