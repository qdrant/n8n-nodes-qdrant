/* eslint-disable n8n-nodes-base/node-param-operation-option-action-miscased */
import { INodeType, INodeTypeDescription } from 'n8n-workflow';
import {
	deleteCollectionOperation,
	retrievePointOperation,
	retrievePointFields,
	deleteCollectionFields,
	listCollectionsOperation,
	getCollectionOperation,
	getCollectionFields,
	listCollectionsFields,
	collectionExistsOperation,
	collectionExistsFields,
	createCollectionOperation,
	createCollectionFields,
	updateCollectionOperation,
	updateCollectionFields,
	queryPointsOperation,
	queryPointsFields,
	queryBatchPointsOperation,
	queryBatchPointsFields,
	queryPointsGroupsOperation,
	queryPointsGroupsFields,
	matrixPairsOperation,
	matrixPairsFields,
	matrixOffsetsOperation,
	matrixOffsetsFields,
	retrievePointsOperation,
	retrievePointsFields,
	upsertPointsOperation,
	upsertPointsFields,
	deletePointsOperation,
	deletePointsFields,
	updateVectorsOperation,
	updateVectorsFields,
	deleteVectorsOperation,
	deleteVectorsFields,
	setPayloadOperation,
	setPayloadFields,
	overwritePayloadOperation,
	overwritePayloadFields,
	deletePayloadOperation,
	deletePayloadFields,
	clearPayloadOperation,
	clearPayloadFields,
	batchUpdatePointsOperation,
	batchUpdatePointsFields,
	scrollPointsOperation,
	scrollPointsFields,
	countPointsOperation,
	countPointsFields,
	payloadFacetsOperation,
	payloadFacetsFields,
	createPayloadIndexOperation,
	createPayloadIndexFields,
	deletePayloadIndexOperation,
	deletePayloadIndexFields,
} from './descriptions';
import { listSearch } from './descriptions/utils';
import { withRequestHandling } from './descriptions/Commons';

export class Qdrant implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Qdrant',
		name: 'qdrant',
		icon: 'file:qdrant.svg',
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"]}}',
		description: 'Official n8n node to interface with Qdrant - https://qdrant.tech',
		defaults: {
			name: 'Qdrant',
		},
		usableAsTool: true,
		inputs: ['main'],
		outputs: ['main'],
		credentials: [
			{
				name: 'qdrantRestApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{$credentials.url}}',
			headers: {
				'Content-Type': 'application/json',
			},
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Collection',
						value: 'collection',
					},
					{
						name: 'Payload',
						value: 'payload',
					},
					{
						name: 'Point',
						value: 'point',
					},
					{
						name: 'Search',
						value: 'search',
					},
					{
						name: 'Vector',
						value: 'vector',
					},
				],
				default: 'collection',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['collection'],
					},
				},
				options: [
					withRequestHandling(listCollectionsOperation, listCollectionsFields),
					withRequestHandling(createCollectionOperation, createCollectionFields),
					withRequestHandling(updateCollectionOperation, updateCollectionFields),
					withRequestHandling(getCollectionOperation, getCollectionFields),
					withRequestHandling(collectionExistsOperation, collectionExistsFields),
					withRequestHandling(deleteCollectionOperation, deleteCollectionFields),
				],
				default: '',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['point'],
					},
				},
				options: [
					withRequestHandling(upsertPointsOperation, upsertPointsFields),
					withRequestHandling(retrievePointOperation, retrievePointFields),
					withRequestHandling(retrievePointsOperation, retrievePointsFields),
					withRequestHandling(deletePointsOperation, deletePointsFields),
					withRequestHandling(countPointsOperation, countPointsFields),
					withRequestHandling(scrollPointsOperation, scrollPointsFields),
					withRequestHandling(batchUpdatePointsOperation, batchUpdatePointsFields),
				],
				default: '',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['vector'],
					},
				},
				options: [
					withRequestHandling(updateVectorsOperation, updateVectorsFields),
					withRequestHandling(deleteVectorsOperation, deleteVectorsFields),
				],
				default: '',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['payload'],
					},
				},
				options: [
					withRequestHandling(setPayloadOperation, setPayloadFields),
					withRequestHandling(overwritePayloadOperation, overwritePayloadFields),
					withRequestHandling(deletePayloadOperation, deletePayloadFields),
					withRequestHandling(clearPayloadOperation, clearPayloadFields),
					withRequestHandling(payloadFacetsOperation, payloadFacetsFields),
					withRequestHandling(createPayloadIndexOperation, createPayloadIndexFields),
					withRequestHandling(deletePayloadIndexOperation, deletePayloadIndexFields),
				],
				default: '',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['search'],
					},
				},
				options: [
					withRequestHandling(queryPointsOperation, queryPointsFields),
					withRequestHandling(queryBatchPointsOperation, queryBatchPointsFields),
					withRequestHandling(queryPointsGroupsOperation, queryPointsGroupsFields),
					withRequestHandling(matrixPairsOperation, matrixPairsFields),
					withRequestHandling(matrixOffsetsOperation, matrixOffsetsFields),
				],
				default: '',
			},
			// Collection Fields
			...listCollectionsFields,
			...createCollectionFields,
			...updateCollectionFields,
			...getCollectionFields,
			...collectionExistsFields,
			...deleteCollectionFields,
			// Point Fields
			...upsertPointsFields,
			...retrievePointFields,
			...retrievePointsFields,
			...deletePointsFields,
			...countPointsFields,
			...scrollPointsFields,
			...batchUpdatePointsFields,
			// Vector Fields
			...updateVectorsFields,
			...deleteVectorsFields,
			// Payload Fields
			...setPayloadFields,
			...overwritePayloadFields,
			...deletePayloadFields,
			...clearPayloadFields,
			...payloadFacetsFields,
			...createPayloadIndexFields,
			...deletePayloadIndexFields,
			// Search Fields
			...queryPointsFields,
			...queryBatchPointsFields,
			...queryPointsGroupsFields,
			...matrixPairsFields,
			...matrixOffsetsFields,
		],
	};

	methods = {
		listSearch,
	};
}
