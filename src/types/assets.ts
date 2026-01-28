export interface AssetPayload {
    name: string;
    type: string;
    tags: string[];
    taxonomy: string;
    status?: 'ACTIVE' | 'INACTIVE'; 
  }
  
  export interface AssetResponse extends AssetPayload {
    id: string;
    createdAt: string;
  }