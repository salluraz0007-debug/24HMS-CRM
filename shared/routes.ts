import { z } from 'zod';
export * from './schema';
import { insertUserSchema, insertWorkerSchema, insertClientSchema, insertVideoAccessSchema } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  unauthorized: z.object({
    message: z.string(),
  }),
};

export const api = {
  auth: {
    login: {
      method: 'POST' as const,
      path: '/api/auth/login',
      input: z.object({ username: z.string(), password: z.string() }),
      responses: {
        200: z.object({ id: z.number(), role: z.string(), username: z.string() }),
        401: errorSchemas.unauthorized,
      },
    },
    logout: {
      method: 'POST' as const,
      path: '/api/auth/logout',
      responses: { 200: z.void() },
    },
    register: {
      method: 'POST' as const,
      path: '/api/auth/register',
      input: insertUserSchema,
      responses: {
        201: z.object({ id: z.number(), username: z.string() }),
        400: errorSchemas.validation,
      },
    },
    me: {
      method: 'GET' as const,
      path: '/api/user',
      responses: {
        200: z.any(), // Returns User object
        401: errorSchemas.unauthorized,
      },
    }
  },
  workers: {
    list: {
      method: 'GET' as const,
      path: '/api/workers',
      responses: { 200: z.array(z.any()) },
    },
    create: {
      method: 'POST' as const,
      path: '/api/workers',
      input: insertWorkerSchema,
      responses: { 201: z.any() },
    },
    update: {
      method: 'PATCH' as const,
      path: '/api/workers/:id',
      input: insertWorkerSchema.partial(),
      responses: { 200: z.any() },
    },
  },
  video: {
    create: {
      method: 'POST' as const,
      path: '/api/video/access',
      input: insertVideoAccessSchema,
      responses: { 201: z.any() },
    },
    list: {
      method: 'GET' as const,
      path: '/api/video/access',
      responses: { 200: z.array(z.any()) },
    },
  },
  logs: {
    list: {
      method: 'GET' as const,
      path: '/api/logs',
      responses: { 200: z.array(z.any()) },
    },
  }
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
