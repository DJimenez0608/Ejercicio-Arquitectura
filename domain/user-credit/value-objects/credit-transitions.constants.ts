import { CreditoStateEnum } from './creditstate.enum';

export const VALID_CREDIT_TRANSITIONS: Record<CreditoStateEnum, CreditoStateEnum[]> = {
  [CreditoStateEnum.PENDING_EVALUATION]: [CreditoStateEnum.UNDER_REVIEW, CreditoStateEnum.APPROVED, CreditoStateEnum.REJECTED],
  [CreditoStateEnum.UNDER_REVIEW]:       [CreditoStateEnum.APPROVED, CreditoStateEnum.REJECTED],
  [CreditoStateEnum.APPROVED]:           [CreditoStateEnum.DISBURSED, CreditoStateEnum.FROZEN],
  [CreditoStateEnum.DISBURSED]:          [CreditoStateEnum.FROZEN],
  [CreditoStateEnum.REJECTED]:           [],
  [CreditoStateEnum.FROZEN]:             [],
};
