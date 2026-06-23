import { Injectable } from '@nestjs/common';
import { EvaluacionRiesgoPort } from '../../../domain/user-credit/repository/evaluacion-riesgo.port';
import { NivelRiesgo } from '../../../domain/user-credit/value-objects/nivel-riesgo.enum';

@Injectable()
export class EvaluacionRiesgoService implements EvaluacionRiesgoPort {
  async evaluar(_usuarioId: string): Promise<NivelRiesgo> {
    const rand = Math.random();
    if (rand < 0.6) return NivelRiesgo.BAJO;
    if (rand < 0.9) return NivelRiesgo.MEDIO;
    return NivelRiesgo.ALTO;
  }
}
