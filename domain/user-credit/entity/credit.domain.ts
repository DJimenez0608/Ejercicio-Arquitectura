import { CreditoStateEnum } from '../value-objects/creditstate.enum';
import { VALID_CREDIT_TRANSITIONS } from '../value-objects/credit-transitions.constants';
import { TransicionInvalidaException } from '../exceptions/transicion-invalida.exception';
import { MontoInvalidoException } from '../../user-disbursement/exceptions/monto-invalido.exception';
import { DesembolsoSuperaLimiteException } from '../../user-disbursement/exceptions/desembolso-supera-limite.exception';

/**
 * Entidad de dominio que representa una línea de crédito.
 * Contiene todas las reglas de negocio para transiciones de estado,
 * aprobación, rechazo, congelamiento y registro de desembolsos parciales.
 */
class CreditDomain {
  private id: string;
  private usuarioId: string;
  private montoSolicitado: number;
  private montoAprobado: number;
  private montoDesembolsado: number;
  private tasaInteres: number;
  private plazoMeses: number;
  private proposito: string;
  private estado: CreditoStateEnum;
  private cantidadDesembolsos: number;
  private fechaCreacion: Date;
  private fechaAprobacion?: Date;
  private motivo?: string;

  constructor(
    id: string,
    usuarioId: string,
    montoSolicitado: number,
    tasaInteres: number,
    plazoMeses: number,
    proposito: string,
  ) {
    this.id = id;
    this.usuarioId = usuarioId;
    this.montoSolicitado = montoSolicitado;
    this.montoAprobado = 0;
    this.montoDesembolsado = 0;
    this.tasaInteres = tasaInteres;
    this.plazoMeses = plazoMeses;
    this.proposito = proposito;
    this.estado = CreditoStateEnum.PENDING_EVALUATION;
    this.cantidadDesembolsos = 0;
    this.fechaCreacion = new Date();
  }

  /** Reconstituye una entidad de crédito desde datos persistidos sin disparar reglas de creación. */
  static reconstituir(params: {
    id: string;
    usuarioId: string;
    montoSolicitado: number;
    montoAprobado: number;
    montoDesembolsado: number;
    tasaInteres: number;
    plazoMeses: number;
    proposito: string;
    estado: CreditoStateEnum;
    cantidadDesembolsos: number;
    fechaCreacion: Date;
    fechaAprobacion?: Date;
    motivo?: string;
  }): CreditDomain {
    const credito = new CreditDomain(
      params.id, params.usuarioId, params.montoSolicitado,
      params.tasaInteres, params.plazoMeses, params.proposito,
    );
    credito.restaurar(params);
    return credito;
  }

  private restaurar(params: {
    montoAprobado: number;
    montoDesembolsado: number;
    estado: CreditoStateEnum;
    cantidadDesembolsos: number;
    fechaCreacion: Date;
    fechaAprobacion?: Date;
    motivo?: string;
  }): void {
    this.montoAprobado = params.montoAprobado;
    this.montoDesembolsado = params.montoDesembolsado;
    this.estado = params.estado;
    this.cantidadDesembolsos = params.cantidadDesembolsos;
    this.fechaCreacion = params.fechaCreacion;
    this.fechaAprobacion = params.fechaAprobacion;
    this.motivo = params.motivo;
  }

  getId(): string { return this.id; }
  getUsuarioId(): string { return this.usuarioId; }
  getMontoSolicitado(): number { return this.montoSolicitado; }
  getMontoAprobado(): number { return this.montoAprobado; }
  getMontoDesembolsado(): number { return this.montoDesembolsado; }
  getTasaInteres(): number { return this.tasaInteres; }
  getPlazoMeses(): number { return this.plazoMeses; }
  getProposito(): string { return this.proposito; }
  getEstado(): CreditoStateEnum { return this.estado; }
  getCantidadDesembolsos(): number { return this.cantidadDesembolsos; }
  getFechaCreacion(): Date { return this.fechaCreacion; }
  getFechaAprobacion(): Date | undefined { return this.fechaAprobacion; }
  getMotivo(): string | undefined { return this.motivo; }

  /** Calcula el monto disponible para nuevos desembolsos. */
  obtenerMontoDisponible(): number {
    return this.montoAprobado - this.montoDesembolsado;
  }

  /** Valida que la transición al nuevo estado sea permitida según las reglas de dominio. */
  private validarTransicion(nuevoEstado: CreditoStateEnum): void {
    const permitidos = VALID_CREDIT_TRANSITIONS[this.estado];
    if (!permitidos.includes(nuevoEstado)) {
      throw new TransicionInvalidaException(this.estado, nuevoEstado);
    }
  }

  /** Aprueba el crédito con el monto indicado. Solo válido desde PENDING_EVALUATION o UNDER_REVIEW. */
  aprobar(montoAprobado: number): void {
    this.validarTransicion(CreditoStateEnum.APPROVED);
    this.montoAprobado = montoAprobado;
    this.estado = CreditoStateEnum.APPROVED;
    this.fechaAprobacion = new Date();
  }

  /** Rechaza el crédito con un motivo. Estado terminal. */
  rechazar(motivo: string): void {
    this.validarTransicion(CreditoStateEnum.REJECTED);
    this.estado = CreditoStateEnum.REJECTED;
    this.motivo = motivo;
  }

  /** Congela el crédito por mora, bloqueando nuevos desembolsos. Estado terminal. */
  congelar(motivo: string): void {
    this.validarTransicion(CreditoStateEnum.FROZEN);
    this.estado = CreditoStateEnum.FROZEN;
    this.motivo = motivo;
  }

  /** Envía el crédito a revisión manual. Solo válido desde PENDING_EVALUATION. */
  pasarARevision(): void {
    this.validarTransicion(CreditoStateEnum.UNDER_REVIEW);
    this.estado = CreditoStateEnum.UNDER_REVIEW;
  }

  /**
   * Registra un desembolso parcial contra el crédito.
   * Valida que el estado permita desembolsos, que el monto sea positivo
   * y que no supere el monto disponible.
   */
  registrarDesembolso(monto: number): void {
    if (this.estado !== CreditoStateEnum.APPROVED && this.estado !== CreditoStateEnum.DISBURSED) {
      throw new TransicionInvalidaException(this.estado, CreditoStateEnum.DISBURSED);
    }
    if (monto <= 0) {
      throw new MontoInvalidoException(monto);
    }
    const disponible = this.obtenerMontoDisponible();
    if (monto > disponible) {
      throw new DesembolsoSuperaLimiteException(monto, this.montoDesembolsado, this.montoAprobado);
    }
    this.montoDesembolsado += monto;
    this.cantidadDesembolsos++;
    this.estado = CreditoStateEnum.DISBURSED;
  }
}

export { CreditDomain };
