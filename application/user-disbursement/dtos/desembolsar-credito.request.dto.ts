import { IsNotEmpty, IsNumber, IsPositive, IsString, MaxLength } from 'class-validator';

export class DesembolsarCreditoRequestDto {
  @IsNumber() @IsPositive() monto: number;
  @IsString() @IsNotEmpty() @MaxLength(500) concepto: string;
}
