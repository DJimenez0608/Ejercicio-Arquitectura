import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EventEmitterModule } from '@nestjs/event-emitter';

import { CreditoEntity } from './user-credit/entity/credito.entity';
import { CreditoRepositoryImpl } from './user-credit/repositories/credito.repository.impl';
import { CreditoController } from './user-credit/controller/credito.controller';
import { NotificacionService } from './user-credit/services/notificacion.service';
import { EvaluacionRiesgoService } from './user-credit/services/evaluacion-riesgo.service';
import { CreditoEventListener } from './user-credit/listeners/credito-event.listener';

import { DesembolsoEntity } from './user-disbursement/entity/desembolso.entity';
import { DesembolsoRepositoryImpl } from './user-disbursement/repositories/desembolso.repository.impl';
import { DesembolsoController } from './user-disbursement/controller/desembolso.controller';

import { SolicitarCreditoService, AprobarCreditoManualService, RechazarCreditoService, CongelarCreditoService } from '../application/user-credit/usecases';
import { DesembolsarCreditoService } from '../application/user-disbursement/usecases';

import { VerificadorMoraService } from './shared/services/verificador-mora.service';

import { CREDIT_REPOSITORY_TOKEN, DISBURSEMENT_REPOSITORY_TOKEN, NOTIFICACION_PORT_TOKEN, EVALUACION_RIESGO_PORT_TOKEN, VERIFICADOR_MORA_PORT_TOKEN } from './tokens';

/**
 * Módulo principal que registra todos los proveedores, controladores y
 * configuración de eventos para los dominios de crédito y desembolso.
 */
@Module({
  imports: [
    TypeOrmModule.forFeature([CreditoEntity, DesembolsoEntity]),
    EventEmitterModule.forRoot(),
  ],
  controllers: [CreditoController, DesembolsoController],
  providers: [
    { provide: CREDIT_REPOSITORY_TOKEN,       useClass: CreditoRepositoryImpl },
    { provide: DISBURSEMENT_REPOSITORY_TOKEN, useClass: DesembolsoRepositoryImpl },
    { provide: NOTIFICACION_PORT_TOKEN,       useClass: NotificacionService },
    { provide: EVALUACION_RIESGO_PORT_TOKEN,  useClass: EvaluacionRiesgoService },
    { provide: VERIFICADOR_MORA_PORT_TOKEN,   useClass: VerificadorMoraService },

    SolicitarCreditoService,
    AprobarCreditoManualService,
    RechazarCreditoService,
    DesembolsarCreditoService,
    CongelarCreditoService,

    CreditoEventListener,
  ],
})
export class CreditoModule {}
