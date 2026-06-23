import { AuthSession, AuthUser } from '../../domain/entities/auth-user';
import { toUUID, toISODate } from '../../../../core/types/common';

/** Wire format returned by the backend. */
export interface AuthUserDto {
  id: string;
  name: string;
  email: string;
  active_workspace_id: string | null;
  created_at: string;
}

export interface AuthSessionDto {
  user: AuthUserDto;
  access_token: string;
  refresh_token: string;
  expires_at: string;
}

export const mapUser = (dto: AuthUserDto): AuthUser => ({
  id: toUUID(dto.id),
  name: dto.name,
  email: dto.email,
  activeWorkspaceId: dto.active_workspace_id
    ? toUUID(dto.active_workspace_id)
    : null,
  createdAt: toISODate(dto.created_at),
});

export const mapSession = (dto: AuthSessionDto): AuthSession => ({
  user: mapUser(dto.user),
  accessToken: dto.access_token,
  refreshToken: dto.refresh_token,
  expiresAt: toISODate(dto.expires_at),
});
