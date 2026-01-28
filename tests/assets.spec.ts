import { APIRequestContext, APIResponse } from '@playwright/test';
import { AssetPayload } from '../src/types/assets';

export class AssetsAPI {
  constructor(private request: APIRequestContext) {}

  async create(payload: AssetPayload): Promise<APIResponse> {
    return this.request.post('/assets', {
      data: payload
    });
  }

  async createRaw(payload: any): Promise<APIResponse> {
    return this.request.post('/assets', {
      data: payload
    });
  }

  async list(params?: Record<string, any>): Promise<APIResponse> {
    return this.request.get('/assets', { params });
  }
}
