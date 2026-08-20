import { rest } from 'msw';
import { dashboardData } from './dashboardData';
import { auth } from './auth';
import { billing } from './billing';
import { users } from './users';
import { settings } from './settings';

export const handlers = [
  rest.get('/api/dashboard', (req, res, ctx) => {
    return res(
      ctx.status(200),
      ctx.json(dashboardData)
    );
  }),
  rest.post('/api/auth/login', (req, res, ctx) => {
    return res(
      ctx.status(200),
      ctx.json(auth.login)
    );
  }),
  rest.post('/api/auth/register', (req, res, ctx) => {
    return res(
      ctx.status(200),
      ctx.json(auth.register)
    );
  }),
  rest.get('/api/billing', (req, res, ctx) => {
    return res(
      ctx.status(200),
      ctx.json(billing)
    );
  }),
  rest.get('/api/users', (req, res, ctx) => {
    return res(
      ctx.status(200),
      ctx.json(users)
    );
  }),
  rest.get('/api/settings', (req, res, ctx) => {
    return res(
      ctx.status(200),
      ctx.json(settings)
    );
  }),
];
