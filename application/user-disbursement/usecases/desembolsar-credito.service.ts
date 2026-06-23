import { Inject, Injectable } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';

import { CreditRepository } from '../../../domain/user-credit/repository/credit.repository';
import { CreditoNoEncontradoException } from '../../../domain/user-credit/exceptions/credito-no-encontrado.exception';
import { DesenbolsoDomain } from '../../../domain/user-disbursement/entity/desenbolso.domain';
import { DisbursementRepository } from '../../../domain/user-disbursement/repository/disbursement.repository';
import { VerificadorMoraPort } from '../../../domain/shared/ports/verificador-mora.port';
import { UsuarioMoraDesembolsoException } from '../../../domain/user-disbursement/exceptions/usuario-mora-desembolso.exception';
import { DesembolsarCreditoUseCase, DesembolsarCreditoRequest, DesembolsarCreditoResponse } from '../../../domain/user-disbursement/usecases/desembolsar-credito.usecase';

import { CREDIT_REPOSITORY_TOKEN, DISBURSEMENT_REPOSITORY_TOKEN, VERIFICADOR_MORA_PORT_TOKEN } from '../../../infra/tokens';

/**
 * Servicio de aplicación que orquesta la creación de un desembolso parcial.
 * Valida mora del usuario, registra el desembolso en el crédito y lo persiste.
 */
@Injectable()
export class DesembolsarCreditoService implements DesembolsarCreditoUseCase {
  constructor(
    @Inject(CREDIT_REPOSITORY_TOKEN) private readonly creditRepo: CreditRepository,
    @Inject(DISBURSEMENT_REPOSITORY_TOKEN) private readonly disbursementRepo: DisbursementRepository,
    @Inject(VERIFICADOR_MORA_PORT_TOKEN) private readonly verificadorMora: VerificadorMoraPort,
  ) {}

  /** Ejecuta el desembolso parcial. Verifica mora, valida montos y persiste los cambios. */
  async execute(request: DesembolsarCreditoRequest): Promise<DesembolsarCreditoResponse> {
    const credito = await this.creditRepo.obtenerPorId(request.creditoId);
    if (!credito) throw new CreditoNoEncontradoException(request.creditoId);

    const tieneMora = await this.verificadorMora.tieneMora(credito.getUsuarioId());
    if (tieneMora) {
      throw new UsuarioMoraDesembolsoException(credito.getUsuarioId());
    }

    const desembolso = new DesenbolsoDomain(uuidv4(), credito.getId(), request.monto, request.concepto);

    credito.registrarDesembolso(request.monto);
    desembolso.completar();

    await this.creditRepo.actualizar(credito);
    const guardado = await this.disbursementRepo.crear(desembolso);

    return {
      desembolsoId: guardado.getId(), creditoId: guardado.getCreditoId(),
      monto: guardado.getMonto(), estado: guardado.getEstado(),
      fechaDesembolso: guardado.getFechaCreacion(),
    };
  }
}
