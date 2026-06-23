import { Body, Controller, HttpCode, HttpStatus, Param, Post } from '@nestjs/common';

import { DesembolsarCreditoService } from '../../../application/user-disbursement/usecases';
import { DesembolsarCreditoRequestDto } from '../../../application/user-disbursement/dtos';
import { DesembolsoMapper } from '../../../application/user-disbursement/mappers';

@Controller('creditos/:creditoId/desembolsos')
export class DesembolsoController {
  constructor(private readonly desembolsarCredito: DesembolsarCreditoService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async desembolsar(@Param('creditoId') creditoId: string, @Body() dto: DesembolsarCreditoRequestDto) {
    const resultado = await this.desembolsarCredito.execute({ creditoId, ...dto });
    return DesembolsoMapper.desembolsoResponse(resultado);
  }
}
