/** Clase base para todas las excepciones de dominio. Permite distinguirlas de errores genéricos. */
export class DomainException extends Error {
  constructor(message: string) {
    super(message);
    this.name = this.constructor.name;
  }
}
