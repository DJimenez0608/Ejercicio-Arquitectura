import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CongelarCreditoRequestDto {
  @IsString()
  @IsNotEmpty()
  motivo: string;

  @IsString()
  @IsOptional()
  detalles?: string;
}
