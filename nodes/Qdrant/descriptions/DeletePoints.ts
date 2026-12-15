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

export const deletePointsOperation: INodePropertyOptions = {
	name: 'Delete Points',
	value: 'deletePoints',
	action: 'Delete Points',
	description: 'Delete specified points from the collection',
	routing: {
		request: {
			method: 'POST',
			url: '=/collections/{{$parameter.collectionName}}/points/delete',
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

export const deletePointsFields: INodeProperties[] = [
	collectionNameField('deletePoints'),
	pointIdsField('deletePoints'),
	filterField('deletePoints'),
	shardKeyField('deletePoints'),
	waitField('deletePoints'),
	orderingField('deletePoints'),
];
