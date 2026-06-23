import { Body, Controller, HttpCode, HttpStatus, Param, Post } from '@nestjs/common';

import { SolicitarCreditoService, AprobarCreditoManualService, RechazarCreditoService, CongelarCreditoService } from '../../../application/user-credit/usecases';
import { SolicitarCreditoRequestDto, AprobarCreditoManualRequestDto, RechazarCreditoRequestDto, CongelarCreditoRequestDto } from '../../../application/user-credit/dtos';
import { CreditoMapper } from '../../../application/user-credit/mappers';

@Controller('creditos')
export class CreditoController {
  constructor(
    private readonly solicitarCredito: SolicitarCreditoService,
    private readonly aprobarCreditoManual: AprobarCreditoManualService,
    private readonly rechazarCredito: RechazarCreditoService,
    private readonly congelarCredito: CongelarCreditoService,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async solicitar(@Body() dto: SolicitarCreditoRequestDto) {
    const resultado = await this.solicitarCredito.execute(dto);
    return CreditoMapper.solicitudResponse(resultado);
  }

  @Post(':id/aprobar')
  @HttpCode(HttpStatus.OK)
  async aprobar(@Param('id') creditoId: string, @Body() dto: AprobarCreditoManualRequestDto) {
    const resultado = await this.aprobarCreditoManual.execute({ creditoId, ...dto });
    return CreditoMapper.aprobacionResponse(resultado);
  }

  @Post(':id/rechazar')
  @HttpCode(HttpStatus.OK)
  async rechazar(@Param('id') creditoId: string, @Body() dto: RechazarCreditoRequestDto) {
    const resultado = await this.rechazarCredito.execute({ creditoId, ...dto });
    return CreditoMapper.rechazoResponse(resultado);
  }

  @Post(':id/congelar')
  @HttpCode(HttpStatus.OK)
  async congelar(@Param('id') creditoId: string, @Body() dto: CongelarCreditoRequestDto) {
    const resultado = await this.congelarCredito.execute({ creditoId, ...dto });
    return CreditoMapper.congelacionResponse(resultado);
  }
}
