import { z } from 'zod';
import { request } from './apiClient';

export const uuidNameEmailSchema = z.object({
  uuid: z.string(),
  email: z.string(),
  name: z.string(),
});

export const profileUserSchema = uuidNameEmailSchema;

export const profileResponseSchema = z.object({
  user: profileUserSchema,
});

export const updateNameSchema = z.object({
  name: z.string().min(1, 'Name is required'),
});

export const updatePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required'),
  newPassword: z.string().min(8, 'New password must be at least 8 characters'),
});

export type ProfileUser = z.infer<typeof profileUserSchema>;
export type ProfileResponse = z.infer<typeof profileResponseSchema>;
export type UpdateNameInput = z.infer<typeof updateNameSchema>;
export type UpdatePasswordInput = z.infer<typeof updatePasswordSchema>;

export const apiClient = {
  pending_user: {
    create: async (users: Record<string, unknown>): Promise<unknown> => {
      const rawData = await request<unknown>('api/pending_user', {
        method: 'POST',
        body: JSON.stringify(users),
      });

      return rawData;
    },
    register: async (users: Record<string, unknown>): Promise<unknown> => {
      const rawData = await request<unknown>('api/pending_user/register', {
        method: 'POST',
        body: JSON.stringify(users),
        credentials: 'include',
      });

      return rawData;
    },
    logIn: async (users: Record<string, unknown>): Promise<unknown> => {
      const rawData = await request<unknown>('api/pending_user/login', {
        method: 'POST',
        body: JSON.stringify(users),
        credentials: 'include',
      });

      return rawData;
    },
    logOut: async (): Promise<unknown> => {
      const rawData = await request<unknown>('api/pending_user/logout', {
        method: 'POST',
        credentials: 'include',
      });
      return rawData;
    },
    getProfile: async (): Promise<ProfileResponse> => {
      const rawData = await request<unknown>('api/pending_user/profile', {
        method: 'GET',
        credentials: 'include',
      });

      return profileResponseSchema.parse(rawData);
    },
    updateName: async (payload: UpdateNameInput): Promise<unknown> => {
      const rawData = await request<unknown>('api/pending_user/profile/name', {
        method: 'PATCH',
        body: JSON.stringify(payload),
        credentials: 'include',
      });
      return rawData;
    },
    updatePassword: async (payload: UpdatePasswordInput): Promise<unknown> => {
      const rawData = await request<unknown>('api/pending_user/profile/password', {
        method: 'PATCH',
        body: JSON.stringify(payload),
        credentials: 'include',
      });
      return rawData;
    },
    sendEmail:async(payload:ProfileUser ):Promise<unknown>=>{
      const rawData = await request<unknown>('api/products/email', {
        method: 'POST',
        body: JSON.stringify(payload),
    });
    return rawData
  },
}
}
