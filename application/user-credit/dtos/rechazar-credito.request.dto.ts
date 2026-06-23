import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class RechazarCreditoRequestDto {
  @IsString()
   @IsNotEmpty() 
  motivo: string;
  
  @IsString() 
  @IsOptional() 
  detalles?: string;
}
