/**
 * API клиент для общего использования по проекту
 * Содержит базовую логику запросов с обработкой ошибок и токенов
 */

export interface ApiResponse<T = unknown> {
  data?: T;
  error?: string;
  statusCode: number;
}

export interface ApiClientConfig {
  baseURL: string;
  timeout?: number;
  headers?: Record<string, string>;
}

export class ApiClient {
  private baseURL: string;
  private timeout: number;
  private headers: Record<string, string>;

  constructor(config: ApiClientConfig) {
    this.baseURL = config.baseURL;
    this.timeout = config.timeout || 30000;
    this.headers = {
      'Content-Type': 'application/json',
      ...config.headers,
    };
  }

  async get<T = unknown>(endpoint: string): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${this.baseURL}${endpoint}`, {
        method: 'GET',
        headers: this.headers,
      });
      return this.handleResponse<T>(response);
    } catch (error) {
      return this.handleError<T>(error);
    }
  }

  async post<T = unknown>(
    endpoint: string,
    data: Record<string, unknown>
  ): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${this.baseURL}${endpoint}`, {
        method: 'POST',
        headers: this.headers,
        body: JSON.stringify(data),
      });
      return this.handleResponse<T>(response);
    } catch (error) {
      return this.handleError<T>(error);
    }
  }

  private async handleResponse<T>(response: Response): Promise<ApiResponse<T>> {
    const data = await response.json();
    return {
      data: data as T,
      statusCode: response.status,
    };
  }

  private handleError<T = unknown>(error: unknown): ApiResponse<T> {
    console.error('API error:', error);
    return {
      error: error instanceof Error ? error.message : 'Unknown error',
      statusCode: 0,
    };
  }

  setAuthToken(token: string) {
    this.headers['Authorization'] = `Bearer ${token}`;
  }

  clearAuthToken() {
    delete this.headers['Authorization'];
  }
}

export const createApiClient = (baseURL: string): ApiClient => {
  return new ApiClient({ baseURL });
};
