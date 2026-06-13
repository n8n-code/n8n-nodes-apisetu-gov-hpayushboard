import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class ApisetuGovHpayushboardApi implements ICredentialType {
        name = 'N8nDevApisetuGovHpayushboardApi';

        displayName = 'Apisetu Gov Hpayushboard API';

        icon: Icon = { light: 'file:../nodes/ApisetuGovHpayushboard/apisetu-gov-hpayushboard.svg', dark: 'file:../nodes/ApisetuGovHpayushboard/apisetu-gov-hpayushboard.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://apisetu.gov.in/hpayushboard/v3',
                        required: true,
                        placeholder: 'https://apisetu.gov.in/hpayushboard/v3',
                        description: 'The base URL of your Apisetu Gov Hpayushboard API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'X-APISETU-APIKEY': '={{$credentials.apiKey}}',
                        },
                },
        };


}
