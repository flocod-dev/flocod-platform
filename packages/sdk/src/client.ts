export type FlocodClientOptions = {
  endpoint: string;
  apiKey?: string;
};

export class FlocodClient {
  private endpoint: string;

  constructor(options: FlocodClientOptions) {
    this.endpoint = options.endpoint;
  }

  async health(): Promise<boolean> {
    return true;
  }
}
