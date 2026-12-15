import {
	IN8nHttpFullResponse,
	ILoadOptionsFunctions,
	INodeListSearchItems,
	INodeListSearchResult,
} from 'n8n-workflow';
import { qdrantErrorReason } from './Commons';

interface Collection {
	name: string;
}

interface Result {
	collections: Collection[];
}

interface QdrantCollectionsResponse {
	result: Result;
}

export const listSearch = {
	async listCollections(
		this: ILoadOptionsFunctions,
		filter?: string,
	): Promise<INodeListSearchResult> {
		try {
			const creds = await this.getCredentials('qdrantRestApi');

			const fullResponse = (await this.helpers.httpRequest.call(this, {
				method: 'GET',
				baseURL: creds.url as string,
				url: 'collections',
				headers: {
					'api-key': creds.apiKey as string,
				},
				returnFullResponse: true,
				ignoreHttpStatusErrors: true,
			})) as IN8nHttpFullResponse;

			if (fullResponse.statusCode >= 400) {
				throw new Error(qdrantErrorReason(fullResponse.body, fullResponse.statusCode));
			}
			const response = fullResponse.body as QdrantCollectionsResponse;

			if (!response || !response.result || !Array.isArray(response.result.collections)) {
				throw new Error('Invalid response from the Qdrant API');
			}

			const search = filter?.trim().toLowerCase();
			const collections: INodeListSearchItems[] = response.result.collections
				.filter((collection) => !search || collection.name.toLowerCase().includes(search))
				.map((collection) => ({
					name: collection.name,
					value: collection.name,
				}));

			return {
				results: collections,
			};
		} catch (error) {
			const errorMessage = error instanceof Error ? error.message : String(error);
			throw new Error(`Failed to list collections: ${errorMessage}`);
		}
	},
};
