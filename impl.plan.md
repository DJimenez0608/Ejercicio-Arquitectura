Entidades involucradas: 
- Cliente
- linea de credito

Valuer objects: 
Desenbolso: 
  - PENDING   = 'PENDING',
  - COMPLETED = 'COMPLETED',
  - FAILED    = 'FAILED',


Credito: 
- PENDING_EVALUATION = 'PENDING_EVALUATION', // recién creada
  - UNDER_REVIEW = 'UNDER_REVIEW',             // riesgo medio → revisión manual
  - APPROVED = 'APPROVED',                     // aprobada (auto o manual)
  - REJECTED = 'REJECTED',                     // rechazada
  - FROZEN = 'FROZEN',                         // congelada por mora
  - DISBURSED = 'DISBURSED',                   // tiene al menos un desembolso


Casos de uso involucrados: 
    - SolicitarCreditoUseCase — crea la solicitud y dispara la evaluación automática
    - AprobarCreditoManualUseCase — un analista aprueba una solicitud en revisión
    - RechazarCreditoUseCase — rechaza con motivo
    - DesembolsarCreditoUseCase — crea un desembolso parcial contra el crédito aprobado
    - CongelarCreditoUseCase — congela el crédito (bloqueando nuevos desembolsos)


Plan de implementacion de caso de uso: 
    