Necesitamos que cuando un cliente solicite una línea de crédito, el sistema evalúe su perfil automáticamente. Si el cliente tiene buen historial, se aprueba directo. Si es riesgo medio, va a revisión manual. Si es alto riesgo, se rechaza. Cuando se aprueba (automático o manual), hay que notificar al cliente. Además, un crédito aprobado puede ser desembolsado parcialmente — o sea, el cliente puede pedir plata varias veces siempre que no supere su límite. Cada desembolso también tiene estados. Y necesitamos poder congelar un crédito si el cliente tiene mora."
 
Restricciones técnicas del ejercicio
Implementar en NestJS con arquitectura limpia (Domain / Application / Infrastructure / Presentation)
Usar TypeORM con PostgreSQL
El módulo de crédito no debe importar nada del módulo de usuarios — solo recibe un userId como referencia externa
Las notificaciones se envían de forma asíncrona (simular con un event emitter interno— lo importante es que el caso de uso no espere la notificación)
Todos los estados deben ser enumerables tipados
Las reglas de negocio deben vivir en entidades de dominio, no en servicios de aplicación.
estos son los estados del credito:
 
TypeScript
PENDING_EVALUATION = 'PENDING_EVALUATION', // recién creada
  UNDER_REVIEW = 'UNDER_REVIEW',             // riesgo medio → revisión manual
  APPROVED = 'APPROVED',                     // aprobada (auto o manual)
  REJECTED = 'REJECTED',                     // rechazada
  FROZEN = 'FROZEN',                         // congelada por mora
  DISBURSED = 'DISBURSED',                   // tiene al menos un desembolso
 
 
 
y estos los estados del desembolso
 
TypeScript
  PENDING   = 'PENDING',
  COMPLETED = 'COMPLETED',
  FAILED    = 'FAILED',
 
 
Casos de uso a implementar
SolicitarCreditoUseCase — crea la solicitud y dispara la evaluación automática
AprobarCreditoManualUseCase — un analista aprueba una solicitud en revisión
RechazarCreditoUseCase — rechaza con motivo
DesembolsarCreditoUseCase — crea un desembolso parcial contra el crédito aprobado
CongelarCreditoUseCase — congela el crédito (bloqueando nuevos desembolsos)
 
Las siguientes son las transiciones posibles de estado, por ejemplo (de pendiente por evaluación solo puede pasar a bajo revisión o aprobado)
TypeScript
// Mapa de transiciones válidas — regla de dominio documentada
export const VALID_CREDIT_TRANSITIONS: Record<CreditStatus, CreditStatus[]> = {
  [CreditStatus.PENDING_EVALUATION]: [CreditStatus.UNDER_REVIEW, CreditStatus.APPROVED, CreditStatus.REJECTED],
  [CreditStatus.UNDER_REVIEW]:       [CreditStatus.APPROVED, CreditStatus.REJECTED],
  [CreditStatus.APPROVED]:           [CreditStatus.DISBURSED, CreditStatus.FROZEN],
  [CreditStatus.DISBURSED]:          [CreditStatus.FROZEN],
  [CreditStatus.REJECTED]:           [],  // estado terminal
  [CreditStatus.FROZEN]:             [],  // estado terminal (en este modelo)
};