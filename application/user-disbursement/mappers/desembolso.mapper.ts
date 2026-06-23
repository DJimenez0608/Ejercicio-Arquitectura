import { DesenbolsoDomain } from '../../../domain/user-disbursement/entity/desenbolso.domain';
import { DesenbolsoStateEnum } from '../../../domain/user-disbursement/value-objects/desenbolsostate.enum';
import { DesembolsarCreditoResponse } from '../../../domain/user-disbursement/usecases/desembolsar-credito.usecase';

export interface DesembolsoDto {
  id: string;
  creditoId: string;
  monto: number;
  concepto: string;
  estado: DesenbolsoStateEnum;
  fechaCreacion: Date;
  fechaActualizacion: Date;
}

export class DesembolsoMapper {
  static toDto(desembolso: DesenbolsoDomain): DesembolsoDto {
    return {
      id: desembolso.getId(), creditoId: desembolso.getCreditoId(),
      monto: desembolso.getMonto(), concepto: desembolso.getConcepto(),
      estado: desembolso.getEstado(), fechaCreacion: desembolso.getFechaCreacion(),
      fechaActualizacion: desembolso.getFechaActualizacion(),
    };
  }

  static desembolsoResponse(r: DesembolsarCreditoResponse) {
    return { desembolsoId: r.desembolsoId, creditoId: r.creditoId, monto: r.monto, estado: r.estado, fechaDesembolso: r.fechaDesembolso };
  }
}
