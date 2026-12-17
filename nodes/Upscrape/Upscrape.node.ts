import type { IExecuteFunctions, INodeExecutionData, INodeType, INodeTypeDescription } from 'n8n-workflow';

export class Upscrape implements INodeType {
  description: INodeTypeDescription = {
    displayName: 'Upscrape',
    name: 'upscrape',
    group: ['transform'],
    version: 1,
    subtitle: '={{$parameter["platform"]}}',
    description: 'Fetch real-time commerce, grocery, food delivery, social, and maps data via Upscrape',
    defaults: { name: 'Upscrape' },
    inputs: ['main'],
    outputs: ['main'],
    credentials: [{ name: 'upscrapeApi', required: true }],
    properties: [
      {
        displayName: 'Platform',
        name: 'platform',
        type: 'options',
        options: [
          { name: 'Swiggy (India Food Delivery)', value: 'swiggy/restaurants' },
          { name: 'Zomato (India Food Delivery)', value: 'zomato/restaurants' },
          { name: 'Blinkit (India Quick Commerce)', value: 'blinkit/products' },
          { name: 'Zepto (India Quick Commerce)', value: 'zepto/products' },
          { name: 'Flipkart (India E-Commerce)', value: 'flipkart/products' },
          { name: 'Tesco (UK Grocery)', value: 'tesco/products' },
          { name: 'Ocado (UK Grocery)', value: 'ocado/products' },
          { name: 'Talabat (UAE Food Delivery)', value: 'talabat/restaurants' },
          { name: 'Agoda (Global Hotels)', value: 'agoda/hotels' },
          { name: 'IKEA (Global Retail)', value: 'ikea/products' },
          { name: 'ZipRecruiter (US Jobs)', value: 'ziprecruiter/jobs' },
          { name: 'Google Maps (Local Places)', value: 'google-maps/places' },
        ],
        default: 'tesco/products',
        required: true,
      },
      { displayName: 'Search Query', name: 'query', type: 'string', default: '', required: true },
      { displayName: 'Location / City (Optional)', name: 'location', type: 'string', default: '' },
    ],
  };

  async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
    const items = this.getInputData();
    const returnData: INodeExecutionData[] = [];
    for (let i = 0; i < items.length; i++) {
      const platform = this.getNodeParameter('platform', i) as string;
      const query = this.getNodeParameter('query', i) as string;
      const location = this.getNodeParameter('location', i, '') as string;
      const qs: Record<string, string> = { query };
      if (location) qs.location = location;
      const response = await this.helpers.httpRequestWithAuthentication.call(this, 'upscrapeApi', {
        method: 'GET',
        url: `https://data.upscrape.com/v1/${platform}`,
        qs,
        json: true,
      });
      returnData.push({ json: response });
    }
    return [returnData];
  }
}
