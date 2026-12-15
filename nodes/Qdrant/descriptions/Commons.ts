import {
	IExecuteSingleFunctions,
	IHttpRequestOptions,
	IN8nHttpFullResponse,
	INodeExecutionData,
	INodeProperties,
	INodePropertyOptions,
	JsonObject,
	NodeApiError,
	NodeOperationError,
} from 'n8n-workflow';

/**
 * Routing expression for a JSON parameter. A JSON string typed in the field is parsed;
 * a value an expression already resolved to an object, array or number (for example
 * `{{ $json.embedding }}`) is sent as it is.
 */
export const jsonParam = (name: string): string =>
	`={{typeof $parameter.${name} === 'string' ? JSON.parse($parameter.${name}) : $parameter.${name}}}`;

/**
 * The reason Qdrant gives for a failed request. Qdrant answers most errors with
 * `{"status": {"error": "..."}}` and authentication errors with plain text.
 */
export const qdrantErrorReason = (body: unknown, statusCode: number): string => {
	let parsed = body;
	if (typeof body === 'string') {
		try {
			parsed = JSON.parse(body);
		} catch {
			return body.trim() || `Qdrant responded with HTTP ${statusCode}`;
		}
	}
	const status = (parsed as { status?: unknown } | null)?.status;
	if (status && typeof status === 'object' && 'error' in status) {
		return String((status as { error: unknown }).error);
	}
	return `Qdrant responded with HTTP ${statusCode}`;
};

/**
 * Adds the per-operation request handling to an operation:
 * - a preSend hook that checks every JSON field of the operation. Without it, n8n drops a
 *   field whose JSON fails to parse and sends the request anyway.
 * - a postReceive hook that fails with Qdrant's own reason for an error response, which
 *   n8n would otherwise replace with a generic message such as "Bad request".
 */
export const withRequestHandling = (
	operation: INodePropertyOptions,
	fields: INodeProperties[],
): INodePropertyOptions => {
	const jsonFields = fields.filter((field) => field.type === 'json');

	async function validateJsonFields(
		this: IExecuteSingleFunctions,
		requestOptions: IHttpRequestOptions,
	): Promise<IHttpRequestOptions> {
		for (const field of jsonFields) {
			const value = this.getNodeParameter(field.name, null);
			if (typeof value !== 'string') continue;
			try {
				JSON.parse(value);
			} catch (error) {
				throw new NodeOperationError(this.getNode(), `'${field.displayName}' is not valid JSON`, {
					description: (error as Error).message,
					itemIndex: this.getItemIndex(),
				});
			}
		}
		return requestOptions;
	}

	async function throwOnQdrantError(
		this: IExecuteSingleFunctions,
		items: INodeExecutionData[],
		response: IN8nHttpFullResponse,
	): Promise<INodeExecutionData[]> {
		const { statusCode, body } = response;
		if (statusCode < 400) return items;
		const reason = qdrantErrorReason(body, statusCode);
		throw new NodeApiError(
			this.getNode(),
			(body && typeof body === 'object' ? body : { message: reason }) as JsonObject,
			{
				message: reason,
				description: `Qdrant responded with HTTP ${statusCode}`,
				httpCode: String(statusCode),
				itemIndex: this.getItemIndex(),
			},
		);
	}

	return {
		...operation,
		routing: {
			...operation.routing,
			request: { ...operation.routing?.request, ignoreHttpStatusErrors: true },
			send: {
				...operation.routing?.send,
				preSend: [
					...(operation.routing?.send?.preSend ?? []),
					...(jsonFields.length ? [validateJsonFields] : []),
				],
			},
			output: {
				...operation.routing?.output,
				postReceive: [...(operation.routing?.output?.postReceive ?? []), throwOnQdrantError],
			},
		},
	};
};

export const collectionNameField = (showOperation: string): INodeProperties => {
	return {
		displayName: 'Collection Name',
		description: 'Name of the collection',
		name: 'collectionName',
		type: 'resourceLocator',
		default: { mode: 'list', value: null },
		displayOptions: {
			show: {
				operation: [showOperation],
			},
		},
		modes: [
			{
				displayName: 'From List',
				name: 'list',
				type: 'list',
				typeOptions: {
					searchListMethod: 'listCollections',
					searchable: true,
				},
			},
			{
				displayName: 'By Name',
				name: 'name',
				type: 'string',
			},
		],
		required: true,
	};
};

export const orderingField = (showOperation: string): INodeProperties => {
	return {
		displayName: 'Ordering',
		name: 'ordering',
		description: 'Defines ordering guarantees for the operation',
		type: 'options',
		options: [
			{
				name: 'Weak',
				value: 'weak',
			},
			{
				name: 'Medium',
				value: 'medium',
			},
			{
				name: 'Strong',
				value: 'strong',
			},
		],
		default: 'weak',
		displayOptions: {
			show: {
				operation: [showOperation],
			},
		},
	};
};

export const filterField = (showOperation: string): INodeProperties => {
	return {
		displayName: 'Filter',
		name: 'filter',
		description: 'Only select points that satisfy these conditions',
		default: 'null',
		type: 'json',
		displayOptions: {
			show: {
				operation: [showOperation],
			},
		},
	};
};

export const pointIdsField = (showOperation: string, defaultValue = 'null'): INodeProperties => {
	return {
		displayName: 'Point IDs',
		name: 'points',
		description: 'List of point IDs to select',
		default: defaultValue,
		type: 'json',
		displayOptions: {
			show: {
				operation: [showOperation],
			},
		},
	};
};
export const withPayloadField = (showOperation: string): INodeProperties => {
	return {
		displayName: 'With Payload',
		name: 'withPayload',
		description: 'Whether to include payload in the response',
		default: true,
		type: 'boolean',
		displayOptions: {
			show: {
				operation: [showOperation],
			},
		},
	};
};

export const withVectorField = (showOperation: string): INodeProperties => {
	return {
		displayName: 'With Vector',
		name: 'withVector',
		description: 'Whether to include vectors in the response',
		default: false,
		type: 'boolean',
		displayOptions: {
			show: {
				operation: [showOperation],
			},
		},
	};
};

export const shardKeyField = (showOperation: string): INodeProperties => {
	return {
		displayName: 'Shard Key',
		name: 'shardKey',
		description:
			'Specify in which shards to look for the points, if not specified - look in all shards',
		default: 'null',
		type: 'json',
		displayOptions: {
			show: {
				operation: [showOperation],
			},
		},
	};
};

export const consistencyField = (showOperation: string): INodeProperties => {
	return {
		displayName: 'Consistency',
		name: 'consistency',
		description: 'Define read consistency guarantees for the operation',
		type: 'options',
		options: [
			{
				name: 'Majority',
				value: 'majority',
			},
			{
				name: 'Quorum',
				value: 'quorum',
			},
			{
				name: 'All',
				value: 'all',
			},
		],
		default: 'majority',
		displayOptions: {
			show: {
				operation: [showOperation],
			},
		},
	};
};

export const timeoutField = (showOperation: string): INodeProperties => {
	return {
		displayName: 'Timeout',
		name: 'timeout',
		description: 'If set, overrides global timeout for this request. Unit is seconds.',
		default: 100,
		type: 'number',
		displayOptions: {
			show: {
				operation: [showOperation],
			},
		},
	};
};

export const waitField = (showOperation: string): INodeProperties => {
	return {
		displayName: 'Wait',
		name: 'wait',
		description: 'Whether to wait for changes to actually happen',
		default: true,
		type: 'boolean',
		displayOptions: {
			show: {
				operation: [showOperation],
			},
		},
	};
};
