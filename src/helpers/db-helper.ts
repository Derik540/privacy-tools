import { Client } from 'pg';

export class DbHelper {
  private client: Client;

  constructor() {
    this.client = new Client({
      connectionString: process.env.DB_CONNECTION,
    });
  }

  async connect() { await this.client.connect(); }
  async close() { await this.client.end(); }

  async getAsset(id: string) {
    const query = `SELECT * FROM catalog_assets WHERE id = $1`;
    const res = await this.client.query(query, [id]);
    return res.rows[0];
  }

  async countByStatus(status: string): Promise<number> {
    const query = `SELECT COUNT(*) FROM catalog_assets WHERE status = $1`;
    const res = await this.client.query(query, [status]);
    return parseInt(res.rows[0].count);
  }
}