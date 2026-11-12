import type { Environment } from './environment.model';

export const environment: Environment = {
  production: true,
  useMockApi: true, // TODO: auf false setzen, sobald das Backend bereit ist
  apiBaseUrl: '/api',
};
