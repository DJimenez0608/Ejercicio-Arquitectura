import { IsNotEmpty, IsNumber, IsPositive, IsString, IsUUID, MaxLength, Min } from 'class-validator';

export class SolicitarCreditoRequestDto {
  @IsUUID() 
  @IsNotEmpty() 
  usuarioId: string;
  
  @IsNumber() 
  @IsPositive() 
  montoSolicitado: number;
  
  @IsNumber() 
  @Min(1) 
  plazoMeses: number;
  
  @IsNumber() 
  @IsPositive() 
  tasaInteres: number;
  
  @IsString() 
  @IsNotEmpty() @MaxLength(500) 
  proposito: string;
}
