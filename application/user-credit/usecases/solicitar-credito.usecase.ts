import { Inject, Injectable } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { v4 as uuidv4 } from 'uuid';

import { CreditDomain } from '../../../domain/user-credit/entity/credit.domain';
import { NivelRiesgo } from '../../../domain/user-credit/value-objects/nivel-riesgo.enum';
import { CreditRepository } from '../../../domain/user-credit/repository/credit.repository';
import { EvaluacionRiesgoPort } from '../../../domain/user-credit/repository/evaluacion-riesgo.port';
import { VerificadorMoraPort } from '../../../domain/shared/ports/verificador-mora.port';
import { UsuarioConMoraException } from '../../../domain/user-credit/exceptions/usuario-con-mora.exception';
import { CreditoAprobadoEvent } from '../../../domain/user-credit/events/credito-aprobado.event';
import { CreditoRechazadoEvent } from '../../../domain/user-credit/events/credito-rechazado.event';
import { SolicitarCreditoUseCase, SolicitudCreditoRequest, SolicitudCreditoResponse } from '../../../domain/user-credit/usecases/solicitar-credito.usecase';

import { CREDIT_REPOSITORY_TOKEN, EVALUACION_RIESGO_PORT_TOKEN, VERIFICADOR_MORA_PORT_TOKEN } from '../../../infra/tokens';

/**
 * Servicio de aplicación que orquesta la solicitud de un nuevo crédito.
 * Valida mora del usuario, evalúa su riesgo crediticio y emite eventos
 * de dominio para las notificaciones asíncronas.
 */
@Injectable()
export class SolicitarCreditoService implements SolicitarCreditoUseCase {
  constructor(
    @Inject(CREDIT_REPOSITORY_TOKEN) private readonly creditRepo: CreditRepository,
    @Inject(EVALUACION_RIESGO_PORT_TOKEN) private readonly evaluador: EvaluacionRiesgoPort,
    @Inject(VERIFICADOR_MORA_PORT_TOKEN) private readonly verificadorMora: VerificadorMoraPort,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  /**
   * Ejecuta el caso de uso de solicitar crédito.
   * Verifica mora, evalúa riesgo y según el resultado aprueba, envía a revisión o rechaza.
   * Emite eventos de dominio para notificaciones asíncronas.
   */
  async execute(request: SolicitudCreditoRequest): Promise<SolicitudCreditoResponse> {
    const tieneMora = await this.verificadorMora.tieneMora(request.usuarioId);
    if (tieneMora) {
      throw new UsuarioConMoraException(request.usuarioId);
    }

    const riesgo = await this.evaluador.evaluar(request.usuarioId);

    const credito = new CreditDomain(
      uuidv4(), request.usuarioId, request.montoSolicitado,
      request.tasaInteres, request.plazoMeses, request.proposito,
    );

    if (riesgo === NivelRiesgo.BAJO) {
      credito.aprobar(request.montoSolicitado);
      this.eventEmitter.emit('credito.aprobado', new CreditoAprobadoEvent(
        credito.getUsuarioId(), credito.getId(), credito.getMontoAprobado(),
      ));
    } else if (riesgo === NivelRiesgo.MEDIO) {
      credito.pasarARevision();
    } else {
      credito.rechazar('Perfil de alto riesgo crediticio');
      this.eventEmitter.emit('credito.rechazado', new CreditoRechazadoEvent(
        credito.getUsuarioId(), credito.getId(), credito.getMotivo()!,
      ));
    }

    const guardado = await this.creditRepo.crear(credito);
    return {
      creditoId: guardado.getId(), estado: guardado.getEstado(),
      montoAprobado: guardado.getMontoAprobado(), fechaCreacion: guardado.getFechaCreacion(),
    };
  }
}
