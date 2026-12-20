import type {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class EvitaAmenziApi implements ICredentialType {
	name = 'evitaAmenziApi';

	displayName = 'Evita Amenzi API';

	icon = {
		light: 'file:../nodes/EvitaAmenzi/evitaAmenzi.svg',
		dark: 'file:../nodes/EvitaAmenzi/evitaAmenzi.dark.svg',
	} as const;

	documentationUrl =
		'https://github.com/gondas33/n8n-nodes-evita-amenzi?tab=readme-ov-file#credentials';

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			required: true,
			default: '',
			description:
				'Your key from https://api.evita-amenzi.ro/portal (Settings). Create an account at https://api.evita-amenzi.ro/portal/signup?src=n8n. The test plate B123ABC is free.',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				'X-API-Key': '={{$credentials.apiKey}}',
			},
		},
	};

	// Listing open documents checks is free: it checks the key without using credits.
	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://api.evita-amenzi.ro',
			url: '/api/v2/cars/list',
			method: 'GET',
		},
	};
}
