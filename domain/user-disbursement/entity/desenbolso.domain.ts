import { DesenbolsoStateEnum } from '../value-objects/desenbolsostate.enum';
import { MontoInvalidoException } from '../exceptions/monto-invalido.exception';
import { TransicionDesembolsoInvalidaException } from '../exceptions/transicion-desembolso-invalida.exception';

/**
 * Entidad de dominio que representa un desembolso parcial contra un crédito aprobado.
 * Gestiona su propio ciclo de vida con estados PENDING → COMPLETED | FAILED.
 */
class DesenbolsoDomain {
  private id: string;
  private creditoId: string;
  private monto: number;
  private concepto: string;
  private estado: DesenbolsoStateEnum;
  private fechaCreacion: Date;
  private fechaActualizacion: Date;

  constructor(id: string, creditoId: string, monto: number, concepto: string) {
    if (monto <= 0) {
      throw new MontoInvalidoException(monto);
    }
    this.id = id;
    this.creditoId = creditoId;
    this.monto = monto;
    this.concepto = concepto;
    this.estado = DesenbolsoStateEnum.PENDING;
    this.fechaCreacion = new Date();
    this.fechaActualizacion = new Date();
  }

  /** Reconstituye un desembolso desde datos persistidos sin disparar validaciones de creación. */
  static reconstituir(params: {
    id: string; creditoId: string; monto: number; concepto: string;
    estado: DesenbolsoStateEnum; fechaCreacion: Date; fechaActualizacion: Date;
  }): DesenbolsoDomain {
    const d = new DesenbolsoDomain(params.id, params.creditoId, params.monto, params.concepto);
    d.estado = params.estado;
    d.fechaCreacion = params.fechaCreacion;
    d.fechaActualizacion = params.fechaActualizacion;
    return d;
  }

  getId(): string { return this.id; }
  getCreditoId(): string { return this.creditoId; }
  getMonto(): number { return this.monto; }
  getConcepto(): string { return this.concepto; }
  getEstado(): DesenbolsoStateEnum { return this.estado; }
  getFechaCreacion(): Date { return this.fechaCreacion; }
  getFechaActualizacion(): Date { return this.fechaActualizacion; }

  /** Marca el desembolso como completado. Solo válido desde estado PENDING. */
  completar(): void {
    if (this.estado !== DesenbolsoStateEnum.PENDING) {
      throw new TransicionDesembolsoInvalidaException(this.estado, 'completar');
    }
    this.estado = DesenbolsoStateEnum.COMPLETED;
    this.fechaActualizacion = new Date();
  }

  /** Marca el desembolso como fallido. Solo válido desde estado PENDING. */
  fallar(): void {
    if (this.estado !== DesenbolsoStateEnum.PENDING) {
      throw new TransicionDesembolsoInvalidaException(this.estado, 'marcar como fallido');
    }
    this.estado = DesenbolsoStateEnum.FAILED;
    this.fechaActualizacion = new Date();
  }
}

export { DesenbolsoDomain };
