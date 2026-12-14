/* tslint:disable */
/* eslint-disable */
/**
 * Agravity OpenAPI Documentation - Private Functions
 *   <p>Agravity is a powerful, enterprise-grade Headless Digital Asset Management (DAM) system designed for organizations that need complete control over how they manage, organize, and distribute their digital assets.</p>    <h2>Key Features</h2>  <ul>  <li>Asset Management - Upload, organize, and manage all types of digital assets (images, videos, documents, etc.)</li>  <li>Collections &amp; Hierarchies - Create flexible folder structures and collection types with customizable metadata</li>  <li>Advanced Search - Powered by Azure Cognitive Search with AI-enhanced capabilities for intelligent discovery</li>  <li>AI Integration - Leverage AI to automatically generate metadata, tags, and descriptions for your assets</li>  <li>Versioning - Track and restore previous versions of your assets with complete version history</li>  <li>Publishing &amp; Distribution - Publish assets to various channels including Vimeo, CDN, and custom portals</li>  <li>Portal System - Create public-facing portals with granular permission controls and custom branding</li>  <li>Download Formats - Define custom download formats with image transformations and optimizations</li>  <li>Collaboration Features - Share collections, create quick shares, and manage team access with role-based permissions</li>  <li>Multi-Language Support - Full translation capabilities for all metadata and UI elements</li>  <li>API-First Architecture - Complete REST API for seamless integration with your applications</li>  </ul>    <h2>Headless DAM Benefits</h2>  <p>As a headless DAM solution, Agravity separates content management from presentation. This means:</p>  <ul>  <li>Flexibility - Use the same assets across multiple channels and applications without duplication</li>  <li>API-Driven - Access all functionality through powerful REST APIs for custom integrations</li>  <li>Framework Agnostic - Integrate with any frontend framework or technology stack</li>  <li>Scalability - Built on cloud-native architecture with Azure infrastructure for unlimited growth</li>  <li>Multi-Channel Distribution - Publish to web, mobile, social media, and custom portals from a single source</li>  </ul>    <h2>Core Entities</h2>  <p><strong>Assets</strong> - Your digital content (images, videos, documents). Each asset can have multiple versions, metadata, and be published to various targets.</p>  <p><strong>Collections</strong> - Logical groupings of assets organized hierarchically. Support custom metadata through collection types.</p>  <p><strong>Collection Types</strong> - Define the structure and metadata fields for collections, similar to database schemas.</p>  <p><strong>Workspaces</strong> - Organize collection types into workspaces for multi-project management.</p>  <p><strong>Download Formats</strong> - Define transformations and optimizations for assets when downloaded.</p>  <p><strong>Portals</strong> - Public-facing interfaces for sharing collections with external stakeholders.</p>    <h2>API Endpoints Overview</h2>  <p><strong>Asset Management</strong> - Create, read, update, delete, and search assets with full metadata support</p>  <p><strong>Collection Management</strong> - Organize assets into collections with hierarchical structures</p>  <p><strong>AI Operations</strong> - Automatically generate asset metadata using AI-powered field generation</p>  <p><strong>Publishing</strong> - Publish assets to Vimeo, CDN, or custom publishing targets</p>  <p><strong>Search &amp; Discovery</strong> - Full-text search with advanced filtering and AI-enhanced similarity search</p>  <p><strong>User &amp; Portal Management</strong> - Control access through roles, profiles, and custom portals</p>  <p><strong>Content Distribution</strong> - Share collections, create download packages, and generate secure links</p>    <h2>Security &amp; Permissions</h2>  <ul>  <li>OAuth 2.0 authentication with Azure AD integration</li>  <li>Role-based access control (RBAC) with custom profiles</li>  <li>Entity-level permissions for granular control</li>  <li>API key authentication for service-to-service communication</li>  <li>Secure sharing with password-protected links and expiration dates</li>  </ul>    <h2>Use Cases</h2>  <ul>  <li>E-commerce product image management and distribution</li>  <li>Marketing asset management across multiple channels</li>  <li>Brand asset library and governance</li>  <li>Video content management and publishing</li>  <li>Enterprise document management with searchability</li>  <li>Multi-tenant content management for agencies</li>  <li>AI-powered metadata generation at scale</li>  </ul>    <h2>Support</h2>  <p>For questions or support, contact <a href=\"mailto:support@agravity.io\">support@agravity.io</a> or visit <a href=\"https://agravity.io\">https://agravity.io</a>.</p>    < p>Agravity © 2026 - Enterprise Headless Digital Asset Management</p>  
 *
 * Contact: support@agravity.io
 *
 * NOTE: This class is auto generated by OpenAPI Generator (https://openapi-generator.tech).
 * https://openapi-generator.tech
 * Do not edit the class manually.
 */

import * as runtime from '../runtime';
import { type AgravityErrorResponse, AgravityErrorResponseFromJSON, AgravityErrorResponseToJSON } from '../models/AgravityErrorResponse';
import { type AiAsset, AiAssetFromJSON, AiAssetToJSON } from '../models/AiAsset';
import { type AiAssetStatus, AiAssetStatusFromJSON, AiAssetStatusToJSON } from '../models/AiAssetStatus';
import { type AiFieldGenerationTryOutResult, AiFieldGenerationTryOutResultFromJSON, AiFieldGenerationTryOutResultToJSON } from '../models/AiFieldGenerationTryOutResult';
import { type AiModelDeployment, AiModelDeploymentFromJSON, AiModelDeploymentToJSON } from '../models/AiModelDeployment';
import { type AiSettings, AiSettingsFromJSON, AiSettingsToJSON } from '../models/AiSettings';
import { type SearchResult, SearchResultFromJSON, SearchResultToJSON } from '../models/SearchResult';
import { type TranscriptItem, TranscriptItemFromJSON, TranscriptItemToJSON } from '../models/TranscriptItem';

export interface HttpAISettingsPutRequest {
	/**
	 *
	 */
	aiSettings: AiSettings;
}

export interface HttpDeleteAssetAIFieldGenerationRequest {
	/**
	 *
	 */
	requestBody: { [key: string]: Array<string> };
}

export interface HttpGetAIAssetByIdRequest {
	/**
	 * The ID of the Asset.
	 */
	id: string;
}

export interface HttpGetAIAssetStatusByIdRequest {
	/**
	 * The ID of the Asset.
	 */
	id: string;
}

export interface HttpGetAIAssetTranscriptTranslationByIdRequest {
	/**
	 * The ID of the Asset.
	 */
	id: string;
	/**
	 * The language of the AI Asset transcription.
	 */
	language: string;
}

export interface HttpPatchAiAssetsRequest {
	/**
	 *
	 */
	requestBody: Array<string>;
}

export interface HttpReverseAssetSearchRequest {
	/**
	 * The requested language of the response. If not matching it falls back to default language.
	 */
	acceptLanguage?: string;
	/**
	 *
	 */
	name?: string;
	/**
	 *
	 */
	collectionid?: string;
	/**
	 *
	 */
	file?: Blob;
	/**
	 *
	 */
	filename?: string;
	/**
	 *
	 */
	previewof?: string;
	/**
	 *
	 */
	id?: string;
}

export interface HttpSimilarAssetsRequest {
	/**
	 * The ID of the Asset.
	 */
	id: string;
}

export interface HttpTryAIFieldGenerationPostRequest {
	/**
	 * The ID of the asset, which should be tried out.
	 */
	id: string;
	/**
	 * The name of the field
	 */
	fieldName: string;
	/**
	 *
	 */
	aiSettings: AiSettings;
}

export interface HttpUpdateAIAssetRequest {
	/**
	 * The ID of the Asset.
	 */
	id: string;
	/**
	 *
	 */
	aiAsset: AiAsset;
}

/**
 *
 */
export class AIOperationsApi extends runtime.BaseAPI {
	/**
	 * Creates request options for httpAISettingsGet without sending the request
	 */
	async httpAISettingsGetRequestOpts(): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/aisettings`;

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint lists all AI settings in database.
	 */
	async httpAISettingsGetRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<AiSettings>> {
		const requestOptions = await this.httpAISettingsGetRequestOpts();
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AiSettingsFromJSON(jsonValue));
	}

	/**
	 * This endpoint lists all AI settings in database.
	 */
	async httpAISettingsGet(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AiSettings> {
		const response = await this.httpAISettingsGetRaw(initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpAISettingsPut without sending the request
	 */
	async httpAISettingsPutRequestOpts(requestParameters: HttpAISettingsPutRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['aiSettings'] == null) {
			throw new runtime.RequiredError('aiSettings', 'Required parameter "aiSettings" was null or undefined when calling httpAISettingsPut().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/aisettings`;

		return {
			path: urlPath,
			method: 'PUT',
			headers: headerParameters,
			query: queryParameters,
			body: AiSettingsToJSON(requestParameters['aiSettings'])
		};
	}

	/**
	 * This endpoint creates one AI settings entry in the database.
	 */
	async httpAISettingsPutRaw(requestParameters: HttpAISettingsPutRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<AiSettings>> {
		const requestOptions = await this.httpAISettingsPutRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AiSettingsFromJSON(jsonValue));
	}

	/**
	 * This endpoint creates one AI settings entry in the database.
	 */
	async httpAISettingsPut(requestParameters: HttpAISettingsPutRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AiSettings> {
		const response = await this.httpAISettingsPutRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpDeleteAssetAIFieldGeneration without sending the request
	 */
	async httpDeleteAssetAIFieldGenerationRequestOpts(requestParameters: HttpDeleteAssetAIFieldGenerationRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['requestBody'] == null) {
			throw new runtime.RequiredError('requestBody', 'Required parameter "requestBody" was null or undefined when calling httpDeleteAssetAIFieldGeneration().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/ai/fieldgeneration`;

		return {
			path: urlPath,
			method: 'DELETE',
			headers: headerParameters,
			query: queryParameters,
			body: requestParameters['requestBody']
		};
	}

	/**
	 * This endpoint deletes the corresponding AI fields of Assets
	 */
	async httpDeleteAssetAIFieldGenerationRaw(
		requestParameters: HttpDeleteAssetAIFieldGenerationRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<void>> {
		const requestOptions = await this.httpDeleteAssetAIFieldGenerationRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.VoidApiResponse(response);
	}

	/**
	 * This endpoint deletes the corresponding AI fields of Assets
	 */
	async httpDeleteAssetAIFieldGeneration(requestParameters: HttpDeleteAssetAIFieldGenerationRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<void> {
		await this.httpDeleteAssetAIFieldGenerationRaw(requestParameters, initOverrides);
	}

	/**
	 * Creates request options for httpGetAIAssetById without sending the request
	 */
	async httpGetAIAssetByIdRequestOpts(requestParameters: HttpGetAIAssetByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpGetAIAssetById().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/ai/assets/{id}/aiasset`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint returns the AI Asset
	 */
	async httpGetAIAssetByIdRaw(requestParameters: HttpGetAIAssetByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<AiAsset>> {
		const requestOptions = await this.httpGetAIAssetByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AiAssetFromJSON(jsonValue));
	}

	/**
	 * This endpoint returns the AI Asset
	 */
	async httpGetAIAssetById(requestParameters: HttpGetAIAssetByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AiAsset> {
		const response = await this.httpGetAIAssetByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpGetAIAssetStatusById without sending the request
	 */
	async httpGetAIAssetStatusByIdRequestOpts(requestParameters: HttpGetAIAssetStatusByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpGetAIAssetStatusById().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/ai/assetsstatus/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint returns the AI Asset Status
	 */
	async httpGetAIAssetStatusByIdRaw(requestParameters: HttpGetAIAssetStatusByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<AiAssetStatus>> {
		const requestOptions = await this.httpGetAIAssetStatusByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AiAssetStatusFromJSON(jsonValue));
	}

	/**
	 * This endpoint returns the AI Asset Status
	 */
	async httpGetAIAssetStatusById(requestParameters: HttpGetAIAssetStatusByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AiAssetStatus> {
		const response = await this.httpGetAIAssetStatusByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpGetAIAssetTranscriptTranslationById without sending the request
	 */
	async httpGetAIAssetTranscriptTranslationByIdRequestOpts(requestParameters: HttpGetAIAssetTranscriptTranslationByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpGetAIAssetTranscriptTranslationById().');
		}

		if (requestParameters['language'] == null) {
			throw new runtime.RequiredError('language', 'Required parameter "language" was null or undefined when calling httpGetAIAssetTranscriptTranslationById().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/ai/assets/{id}/transcript/translation/{language}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));
		urlPath = urlPath.replace('{language}', encodeURIComponent(String(requestParameters['language'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint returns the Transcript Translation for a given Asset ID
	 */
	async httpGetAIAssetTranscriptTranslationByIdRaw(
		requestParameters: HttpGetAIAssetTranscriptTranslationByIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<Array<TranscriptItem>>> {
		const requestOptions = await this.httpGetAIAssetTranscriptTranslationByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => jsonValue.map(TranscriptItemFromJSON));
	}

	/**
	 * This endpoint returns the Transcript Translation for a given Asset ID
	 */
	async httpGetAIAssetTranscriptTranslationById(
		requestParameters: HttpGetAIAssetTranscriptTranslationByIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<Array<TranscriptItem>> {
		const response = await this.httpGetAIAssetTranscriptTranslationByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpGetAIModels without sending the request
	 */
	async httpGetAIModelsRequestOpts(): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/ai/models`;

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint returns all deployed multimodal AI Models
	 */
	async httpGetAIModelsRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Array<AiModelDeployment>>> {
		const requestOptions = await this.httpGetAIModelsRequestOpts();
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => jsonValue.map(AiModelDeploymentFromJSON));
	}

	/**
	 * This endpoint returns all deployed multimodal AI Models
	 */
	async httpGetAIModels(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Array<AiModelDeployment>> {
		const response = await this.httpGetAIModelsRaw(initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpPatchAiAssets without sending the request
	 */
	async httpPatchAiAssetsRequestOpts(requestParameters: HttpPatchAiAssetsRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['requestBody'] == null) {
			throw new runtime.RequiredError('requestBody', 'Required parameter "requestBody" was null or undefined when calling httpPatchAiAssets().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/ai/assets`;

		return {
			path: urlPath,
			method: 'PATCH',
			headers: headerParameters,
			query: queryParameters,
			body: requestParameters['requestBody']
		};
	}

	/**
	 * This endpoint applies the AI on a specific asset. It uses the AI settings from the database for all the fields to generate AI content.
	 */
	async httpPatchAiAssetsRaw(requestParameters: HttpPatchAiAssetsRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Array<AiAssetStatus>>> {
		const requestOptions = await this.httpPatchAiAssetsRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => jsonValue.map(AiAssetStatusFromJSON));
	}

	/**
	 * This endpoint applies the AI on a specific asset. It uses the AI settings from the database for all the fields to generate AI content.
	 */
	async httpPatchAiAssets(requestParameters: HttpPatchAiAssetsRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Array<AiAssetStatus>> {
		const response = await this.httpPatchAiAssetsRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpReverseAssetSearch without sending the request
	 */
	async httpReverseAssetSearchRequestOpts(requestParameters: HttpReverseAssetSearchRequest): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (requestParameters['acceptLanguage'] != null) {
			headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
		}

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		const consumes: runtime.Consume[] = [{ contentType: 'multipart/form-data' }];
		// @ts-ignore: canConsumeForm may be unused
		const canConsumeForm = runtime.canConsumeForm(consumes);

		let formParams: { append(param: string, value: any): any };
		let useForm = false;
		// use FormData to transmit files using content-type "multipart/form-data"
		useForm = canConsumeForm;
		if (useForm) {
			formParams = new FormData();
		} else {
			formParams = new URLSearchParams();
		}

		if (requestParameters['name'] != null) {
			formParams.append('name', requestParameters['name'] as any);
		}

		if (requestParameters['collectionid'] != null) {
			formParams.append('collectionid', requestParameters['collectionid'] as any);
		}

		if (requestParameters['file'] != null) {
			formParams.append('file', requestParameters['file'] as any);
		}

		if (requestParameters['filename'] != null) {
			formParams.append('filename', requestParameters['filename'] as any);
		}

		if (requestParameters['previewof'] != null) {
			formParams.append('previewof', requestParameters['previewof'] as any);
		}

		if (requestParameters['id'] != null) {
			formParams.append('id', requestParameters['id'] as any);
		}

		let urlPath = `/ai/reverseassetsearch`;

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: formParams
		};
	}

	/**
	 * This endpoint allows to use one asset which is used for searching similar assets.
	 */
	async httpReverseAssetSearchRaw(requestParameters: HttpReverseAssetSearchRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<SearchResult>> {
		const requestOptions = await this.httpReverseAssetSearchRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => SearchResultFromJSON(jsonValue));
	}

	/**
	 * This endpoint allows to use one asset which is used for searching similar assets.
	 */
	async httpReverseAssetSearch(requestParameters: HttpReverseAssetSearchRequest = {}, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<SearchResult> {
		const response = await this.httpReverseAssetSearchRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpSimilarAssets without sending the request
	 */
	async httpSimilarAssetsRequestOpts(requestParameters: HttpSimilarAssetsRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpSimilarAssets().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/ai/assets/{id}/similar`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint returns a list of similar assets based on an Asset ID.
	 */
	async httpSimilarAssetsRaw(requestParameters: HttpSimilarAssetsRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<SearchResult>> {
		const requestOptions = await this.httpSimilarAssetsRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => SearchResultFromJSON(jsonValue));
	}

	/**
	 * This endpoint returns a list of similar assets based on an Asset ID.
	 */
	async httpSimilarAssets(requestParameters: HttpSimilarAssetsRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<SearchResult> {
		const response = await this.httpSimilarAssetsRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpTryAIFieldGenerationPost without sending the request
	 */
	async httpTryAIFieldGenerationPostRequestOpts(requestParameters: HttpTryAIFieldGenerationPostRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpTryAIFieldGenerationPost().');
		}

		if (requestParameters['fieldName'] == null) {
			throw new runtime.RequiredError('fieldName', 'Required parameter "fieldName" was null or undefined when calling httpTryAIFieldGenerationPost().');
		}

		if (requestParameters['aiSettings'] == null) {
			throw new runtime.RequiredError('aiSettings', 'Required parameter "aiSettings" was null or undefined when calling httpTryAIFieldGenerationPost().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/ai/fieldgeneration/{id}/{fieldName}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));
		urlPath = urlPath.replace('{fieldName}', encodeURIComponent(String(requestParameters['fieldName'])));

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: AiSettingsToJSON(requestParameters['aiSettings'])
		};
	}

	/**
	 * This endpoint tries out an AI Field generation on one asset and returns the result.
	 */
	async httpTryAIFieldGenerationPostRaw(
		requestParameters: HttpTryAIFieldGenerationPostRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<AiFieldGenerationTryOutResult>> {
		const requestOptions = await this.httpTryAIFieldGenerationPostRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AiFieldGenerationTryOutResultFromJSON(jsonValue));
	}

	/**
	 * This endpoint tries out an AI Field generation on one asset and returns the result.
	 */
	async httpTryAIFieldGenerationPost(requestParameters: HttpTryAIFieldGenerationPostRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AiFieldGenerationTryOutResult> {
		const response = await this.httpTryAIFieldGenerationPostRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpUpdateAIAsset without sending the request
	 */
	async httpUpdateAIAssetRequestOpts(requestParameters: HttpUpdateAIAssetRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpUpdateAIAsset().');
		}

		if (requestParameters['aiAsset'] == null) {
			throw new runtime.RequiredError('aiAsset', 'Required parameter "aiAsset" was null or undefined when calling httpUpdateAIAsset().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/ai/assets/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: AiAssetToJSON(requestParameters['aiAsset'])
		};
	}

	/**
	 * This endpoint updates the corresponding AI Asset entry in the database.
	 */
	async httpUpdateAIAssetRaw(requestParameters: HttpUpdateAIAssetRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<AiAsset>> {
		const requestOptions = await this.httpUpdateAIAssetRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AiAssetFromJSON(jsonValue));
	}

	/**
	 * This endpoint updates the corresponding AI Asset entry in the database.
	 */
	async httpUpdateAIAsset(requestParameters: HttpUpdateAIAssetRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AiAsset> {
		const response = await this.httpUpdateAIAssetRaw(requestParameters, initOverrides);
		return await response.value();
	}
}
