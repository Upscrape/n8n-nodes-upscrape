import type { IAuthenticateGeneric, ICredentialTestRequest, ICredentialType, INodeProperties } from 'n8n-workflow';

export class UpscrapeApi implements ICredentialType {
  name = 'upscrapeApi';
  displayName = 'Upscrape API';
  documentationUrl = 'https://upscrape.com/docs';
  properties: INodeProperties[] = [
    {
      displayName: 'API Key',
      name: 'apiKey',
      type: 'string',
      typeOptions: { password: true },
      default: '',
      required: true,
      description: 'Your Upscrape API key from https://upscrape.com',
    },
  ];
  authenticate: IAuthenticateGeneric = {
    type: 'generic',
    properties: { headers: { 'X-API-Key': '={{$credentials.apiKey}}' } },
  };
  test: ICredentialTestRequest = {
    request: { baseURL: 'https://data.upscrape.com', url: '/v1/health', method: 'GET' },
  };
}
