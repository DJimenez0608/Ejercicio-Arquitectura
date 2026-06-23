import { IsNotEmpty, IsNumber, IsOptional, IsPositive, IsString, IsUUID } from 'class-validator';

export class AprobarCreditoManualRequestDto {
  @IsUUID()
  @IsNotEmpty()
  analistaId: string;

  @IsNumber()
  @IsPositive()
  montoAprobado: number;

  @IsString()
  @IsOptional()
  comentarios?: string;
}
