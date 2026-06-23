import { NivelRiesgo } from '../value-objects/nivel-riesgo.enum';

/**
 * Puerto de salida para la evaluación de riesgo crediticio de un usuario.
 * La implementación concreta vive en la capa de infraestructura.
 */
interface EvaluacionRiesgoPort {
  /** Evalúa el nivel de riesgo crediticio del usuario. */
  evaluar(usuarioId: string): Promise<NivelRiesgo>;
}

export { EvaluacionRiesgoPort };
