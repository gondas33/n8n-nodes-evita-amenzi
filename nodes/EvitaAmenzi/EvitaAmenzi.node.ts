import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';

const plate = '={{ $parameter.plate.replace(/[\\s-]+/g, "").toUpperCase() }}';

export class EvitaAmenzi implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Evita Amenzi',
		name: 'evitaAmenzi',
		icon: { light: 'file:evitaAmenzi.svg', dark: 'file:evitaAmenzi.dark.svg' },
		group: ['transform'],
		version: 1,
		subtitle:
			'={{$parameter["operation"] + ($parameter["plate"] ? ": " + $parameter["plate"] : "")}}',
		description:
			'Romanian vehicle data by plate number: VIN, make, model, engine; RCA insurance, ITP and rovinieta expiry dates',
		defaults: {
			name: 'Evita Amenzi',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'evitaAmenziApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: 'https://api.evita-amenzi.ro',
			headers: {
				Accept: 'application/json',
				'User-Agent': 'n8n-nodes-evita-amenzi',
			},
			timeout: 60000,
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{ name: 'Vehicle', value: 'vehicle' },
					{ name: 'Documents Check', value: 'documents' },
				],
				default: 'vehicle',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { resource: ['vehicle'] } },
				options: [
					{
						name: 'Get by Plate',
						value: 'getByPlate',
						action: 'Get vehicle data by plate number',
						description:
							'VIN, make, model, year, engine size, power, weight, seats and fuel for a Romanian plate. 1 credit when found, free when not; B123ABC is free.',
						routing: {
							request: {
								method: 'POST',
								url: '/api/v1/car-details',
								body: { plate_number: plate },
							},
						},
					},
				],
				default: 'getByPlate',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { resource: ['documents'] } },
				options: [
					{
						name: 'Cancel',
						value: 'cancel',
						action: 'Cancel an open documents check',
						description: 'Free. The credit is not returned.',
						routing: {
							request: { method: 'DELETE', url: '/api/v2/cars/delete', body: { plate_number: plate } },
						},
					},
					{
						name: 'Get Result',
						value: 'get',
						action: 'Get the result of a documents check',
						description:
							'Free. Status "processing" until ready, then "completed" with RCA (rez_aid, aid_insurer), ITP (rez_rar), rovinieta (rez_rov) and ARR (rez_arr). The result is delivered once.',
						routing: {
							request: { method: 'GET', url: '/api/v2/cars/get', qs: { plate } },
						},
					},
					{
						name: 'List Open',
						value: 'list',
						action: 'List open documents checks',
						description: 'Open checks and the v2 credit balance. Free.',
						routing: { request: { method: 'GET', url: '/api/v2/cars/list' } },
					},
					{
						name: 'Start',
						value: 'start',
						action: 'Start a documents check',
						description:
							'Starts an RCA, ITP, rovinieta and ARR check for a plate and VIN. 1 v2 credit. Then use Get Result (free) until the status is "completed".',
						routing: {
							request: {
								method: 'POST',
								url: '/api/v2/cars/add',
								body: {
									plate_number: plate,
									vin: '={{ $parameter.vin.trim().toUpperCase() }}',
								},
							},
						},
					},
				],
				default: 'start',
			},
			{
				displayName: 'Plate Number',
				name: 'plate',
				type: 'string',
				required: true,
				displayOptions: {
					show: { operation: ['getByPlate', 'start', 'get', 'cancel'] },
				},
				default: '',
				placeholder: 'B123ABC',
				description:
					'Romanian plate number. Spaces and hyphens are ignored. B123ABC is a free test plate.',
			},
			{
				displayName: 'VIN',
				name: 'vin',
				type: 'string',
				required: true,
				displayOptions: { show: { resource: ['documents'], operation: ['start'] } },
				default: '',
				placeholder: 'VF1CB0A0F20507251',
				description: 'Vehicle identification number, 17 characters',
			},
		],
	};
}
