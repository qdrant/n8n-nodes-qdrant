import type { INodeProperties, INodePropertyOptions } from 'n8n-workflow';
import {
	jsonParam,
	collectionNameField,
	filterField,
	orderingField,
	pointIdsField,
	shardKeyField,
	waitField,
} from './Commons';

export const setPayloadOperation: INodePropertyOptions = {
	name: 'Set Payload',
	value: 'setPayload',
	action: 'Set Payload',
	description: 'Sets payload values for specified points',
	routing: {
		request: {
			method: 'POST',
			url: '=/collections/{{$parameter.collectionName}}/points/payload',
			body: {
				payload: jsonParam('payload'),
				points: jsonParam('points'),
				filter: jsonParam('filter'),
				shard_key: jsonParam('shardKey'),
				key: '={{$parameter.key ? $parameter.key : null}}',
			},
			qs: {
				wait: '={{$parameter.wait}}',
				ordering: '={{$parameter.ordering}}',
			},
		},
	},
};

export const setPayloadFields: INodeProperties[] = [
	collectionNameField('setPayload'),
	{
		displayName: 'Payload',
		name: 'payload',
		description: 'Payload values to set for the points',
		default: '{}',
		type: 'json',
		required: true,
		displayOptions: {
			show: {
				operation: ['setPayload'],
			},
		},
	},
	pointIdsField('setPayload'),
	filterField('setPayload'),
	{
		displayName: 'Key',
		name: 'key',
		description: 'Assigns payload to each point that satisfy this path of property',
		default: '',
		type: 'string',
		displayOptions: {
			show: {
				operation: ['setPayload'],
			},
		},
	},
	shardKeyField('setPayload'),
	waitField('setPayload'),
	orderingField('setPayload'),
];
