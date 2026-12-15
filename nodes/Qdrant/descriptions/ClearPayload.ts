import type { INodeProperties, INodePropertyOptions } from 'n8n-workflow';
import {
	jsonParam,
	collectionNameField,
	filterField,
	shardKeyField,
	waitField,
	orderingField,
	pointIdsField,
} from './Commons';

export const clearPayloadOperation: INodePropertyOptions = {
	name: 'Clear Payload',
	value: 'clearPayload',
	action: 'Clear Payload',
	description: 'Removes the entire payload for specified points',
	routing: {
		request: {
			method: 'POST',
			url: '=/collections/{{$parameter.collectionName}}/points/payload/clear',
			body: {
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

export const clearPayloadFields: INodeProperties[] = [
	collectionNameField('clearPayload'),
	pointIdsField('clearPayload'),
	filterField('clearPayload'),
	shardKeyField('clearPayload'),
	waitField('clearPayload'),
	orderingField('clearPayload'),
];
