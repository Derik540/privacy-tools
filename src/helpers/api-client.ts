import { APIRequestContext, APIResponse } from '@playwright/test';
import { AssetPayload } from '../types/assets';

export class AssetsAPI {
  readonly request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  //  Cadastrar Asset
  async create(payload: AssetPayload): Promise<APIResponse> {
    return await this.request.post('/assets', { data: payload });
  }

  // Listar com filtros opcionais
  async list(filters?: { status?: string; tag?: string; taxonomy?: string; q?: string }): Promise<APIResponse> {
    return await this.request.get('/assets', { params: filters });
  }

  //  Buscar por ID
  async getById(id: string): Promise<APIResponse> {
    return await this.request.get(`/assets/${id}`);
  }
}