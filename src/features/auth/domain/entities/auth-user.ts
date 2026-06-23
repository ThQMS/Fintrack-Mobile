import { UUID, ISODate } from '../../../../core/types/common';

/** An authenticated user of the app. */
export interface AuthUser {
  readonly id: UUID;
  readonly name: string;
  readonly email: string;
  readonly activeWorkspaceId: UUID | null;
  readonly createdAt: ISODate;
}

/** Auth session: the user plus the tokens issued by the backend. */
export interface AuthSession {
  readonly user: AuthUser;
  readonly accessToken: string;
  readonly refreshToken: string;
  readonly expiresAt: ISODate;
}
