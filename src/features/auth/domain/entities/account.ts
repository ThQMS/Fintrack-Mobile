import { UUID, ISODate } from '../../../../core/types/common';

/** A financial account (wallet, bank, card) owned by the user. */
export interface Account {
  readonly id: UUID;
  readonly name: string;
  readonly currency: string;
  readonly balanceCents: number;
  readonly updatedAt: ISODate;
}
