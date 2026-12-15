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

export const deletePayloadOperation: INodePropertyOptions = {
	name: 'Delete Payload',
	value: 'deletePayload',
	action: 'Delete Payload',
	description: 'Deletes specified payload keys from points',
	routing: {
		request: {
			method: 'POST',
			url: '=/collections/{{$parameter.collectionName}}/points/payload/delete',
			body: {
				keys: jsonParam('keys'),
				points: jsonParam('points'),
				filter: jsonParam('filter'),
				shard_key: jsonParam('shardKey'),
			},
			qs: {
				wait: '={{$parameter.wait}}',
				ordering: '={{$parameter.ordering}}',
			},
		},
	},
};

export const deletePayloadFields: INodeProperties[] = [
	collectionNameField('deletePayload'),
	{
		displayName: 'Keys',
		name: 'keys',
		description: 'List of payload keys to remove from payload',
		default: '[]',
		type: 'json',
		required: true,
		displayOptions: {
			show: {
				operation: ['deletePayload'],
			},
		},
	},
	pointIdsField('deletePayload'),
	filterField('deletePayload'),
	shardKeyField('deletePayload'),
	waitField('deletePayload'),
	orderingField('deletePayload'),
];
