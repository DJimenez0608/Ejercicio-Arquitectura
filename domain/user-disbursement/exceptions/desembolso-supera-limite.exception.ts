import { DomainException } from '../../shared/exceptions/domain.exception';

/** Se lanza cuando el monto del desembolso más los anteriores superan el límite del crédito. */
class DesembolsoSuperaLimiteException extends DomainException {
  constructor(montoActual: number, montoAnterior: number, limiteCredito: number) {
    const total = montoActual + montoAnterior;
    super(
      `El desembolso solicitado (${montoActual}) más los desembolsos anteriores (${montoAnterior}) ` +
      `suman (${total}), superando el límite del crédito (${limiteCredito})`,
    );
  }
}

export { DesembolsoSuperaLimiteException };
