export interface Environment {
  readonly production: boolean;
  /** true: Mock-Repositories, false: Http-Repositories */
  readonly useMockApi: boolean;
  readonly apiBaseUrl: string;
}
