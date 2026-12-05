/* tslint:disable */
/* eslint-disable */
/**
 * Agravity OpenAPI Documentation - Private Functions
 *   <p>Agravity is a powerful, enterprise-grade Headless Digital Asset Management (DAM) system designed for organizations that need complete control over how they manage, organize, and distribute their digital assets.</p>    <h2>Key Features</h2>  <ul>  <li>Asset Management - Upload, organize, and manage all types of digital assets (images, videos, documents, etc.)</li>  <li>Collections &amp; Hierarchies - Create flexible folder structures and collection types with customizable metadata</li>  <li>Advanced Search - Powered by Azure Cognitive Search with AI-enhanced capabilities for intelligent discovery</li>  <li>AI Integration - Leverage AI to automatically generate metadata, tags, and descriptions for your assets</li>  <li>Versioning - Track and restore previous versions of your assets with complete version history</li>  <li>Publishing &amp; Distribution - Publish assets to various channels including Vimeo, CDN, and custom portals</li>  <li>Portal System - Create public-facing portals with granular permission controls and custom branding</li>  <li>Download Formats - Define custom download formats with image transformations and optimizations</li>  <li>Collaboration Features - Share collections, create quick shares, and manage team access with role-based permissions</li>  <li>Multi-Language Support - Full translation capabilities for all metadata and UI elements</li>  <li>API-First Architecture - Complete REST API for seamless integration with your applications</li>  </ul>    <h2>Headless DAM Benefits</h2>  <p>As a headless DAM solution, Agravity separates content management from presentation. This means:</p>  <ul>  <li>Flexibility - Use the same assets across multiple channels and applications without duplication</li>  <li>API-Driven - Access all functionality through powerful REST APIs for custom integrations</li>  <li>Framework Agnostic - Integrate with any frontend framework or technology stack</li>  <li>Scalability - Built on cloud-native architecture with Azure infrastructure for unlimited growth</li>  <li>Multi-Channel Distribution - Publish to web, mobile, social media, and custom portals from a single source</li>  </ul>    <h2>Core Entities</h2>  <p><strong>Assets</strong> - Your digital content (images, videos, documents). Each asset can have multiple versions, metadata, and be published to various targets.</p>  <p><strong>Collections</strong> - Logical groupings of assets organized hierarchically. Support custom metadata through collection types.</p>  <p><strong>Collection Types</strong> - Define the structure and metadata fields for collections, similar to database schemas.</p>  <p><strong>Workspaces</strong> - Organize collection types into workspaces for multi-project management.</p>  <p><strong>Download Formats</strong> - Define transformations and optimizations for assets when downloaded.</p>  <p><strong>Portals</strong> - Public-facing interfaces for sharing collections with external stakeholders.</p>    <h2>API Endpoints Overview</h2>  <p><strong>Asset Management</strong> - Create, read, update, delete, and search assets with full metadata support</p>  <p><strong>Collection Management</strong> - Organize assets into collections with hierarchical structures</p>  <p><strong>AI Operations</strong> - Automatically generate asset metadata using AI-powered field generation</p>  <p><strong>Publishing</strong> - Publish assets to Vimeo, CDN, or custom publishing targets</p>  <p><strong>Search &amp; Discovery</strong> - Full-text search with advanced filtering and AI-enhanced similarity search</p>  <p><strong>User &amp; Portal Management</strong> - Control access through roles, profiles, and custom portals</p>  <p><strong>Content Distribution</strong> - Share collections, create download packages, and generate secure links</p>    <h2>Security &amp; Permissions</h2>  <ul>  <li>OAuth 2.0 authentication with Azure AD integration</li>  <li>Role-based access control (RBAC) with custom profiles</li>  <li>Entity-level permissions for granular control</li>  <li>API key authentication for service-to-service communication</li>  <li>Secure sharing with password-protected links and expiration dates</li>  </ul>    <h2>Use Cases</h2>  <ul>  <li>E-commerce product image management and distribution</li>  <li>Marketing asset management across multiple channels</li>  <li>Brand asset library and governance</li>  <li>Video content management and publishing</li>  <li>Enterprise document management with searchability</li>  <li>Multi-tenant content management for agencies</li>  <li>AI-powered metadata generation at scale</li>  </ul>    <h2>Support</h2>  <p>For questions or support, contact <a href=\"mailto:support@agravity.io\">support@agravity.io</a> or visit <a href=\"https://agravity.io\">https://agravity.io</a>.</p>    < p>Agravity © 2026 - Enterprise Headless Digital Asset Management</p>  
 *
 * The version of the OpenAPI document: 12.0.3
 * Contact: support@agravity.io
 *
 * NOTE: This class is auto generated by OpenAPI Generator (https://openapi-generator.tech).
 * https://openapi-generator.tech
 * Do not edit the class manually.
 */

import * as runtime from '../runtime';
import { type AgravityErrorResponse, AgravityErrorResponseFromJSON, AgravityErrorResponseToJSON } from '../models/AgravityErrorResponse';
import { type AgravityInfoResponse, AgravityInfoResponseFromJSON, AgravityInfoResponseToJSON } from '../models/AgravityInfoResponse';
import { type Asset, AssetFromJSON, AssetToJSON } from '../models/Asset';
import { type AssetBulkUpdate, AssetBulkUpdateFromJSON, AssetBulkUpdateToJSON } from '../models/AssetBulkUpdate';
import { type AssetPageResult, AssetPageResultFromJSON, AssetPageResultToJSON } from '../models/AssetPageResult';

export interface HttpAssetUploadFileRequest {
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

export interface HttpAssetsBulkDeleteUpdateRequest {
	/**
	 *
	 */
	assetBulkUpdate: AssetBulkUpdate;
}

export interface HttpAssetsBulkPostUpdateRequest {
	/**
	 *
	 */
	assetBulkUpdate: AssetBulkUpdate;
	/**
	 * The requested language of the response. If not matching it falls back to default language.
	 */
	acceptLanguage?: string;
}

export interface HttpAssetsBulkPutUpdateRequest {
	/**
	 *
	 */
	assetBulkUpdate: AssetBulkUpdate;
	/**
	 * The requested language of the response. If not matching it falls back to default language.
	 */
	acceptLanguage?: string;
}

export interface HttpAssetsCreateRequest {
	/**
	 * The ID of the collection where this assets should be assigned.
	 */
	collectionid: string;
	/**
	 *
	 */
	asset: Asset;
	/**
	 * When default language should be returned and the translation dictionary is delivered. (Ignores the "Accept-Language" header)
	 */
	translations?: boolean;
	/**
	 * The requested language of the response. If not matching it falls back to default language.
	 */
	acceptLanguage?: string;
}

export interface HttpAssetsDeleteAllRequest {
	/**
	 * The filter of assets
	 */
	filter?: string;
	/**
	 * The ID of the collection.
	 */
	collectionId?: string;
}

export interface HttpAssetsDeleteByIdRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
}

export interface HttpAssetsGetRequest {
	/**
	 * The ID of the collection where these assets should come from. (Is not required when 'collectiontypeid' is set.)
	 */
	collectionid?: string;
	/**
	 * The ID of the collection type where these assets should come from. (Is not required when 'collectionid' is set.) CAUTION: The assets returned are not distinct => Duplicates are possible if assets are in multiple collections in this collection type!
	 */
	collectiontypeid?: string;
	/**
	 * This limits the fields which are returned, separated by comma (','). Blobs can be limited with '.' on their container. (i.e. fields=blobs.thumbnails). Only if 'thumbnails' is set, the placeholder of this asset type are returned if no thumbnail blob is found.
	 */
	fields?: string;
	/**
	 * This indicates if the given blobs should have URLs where these can be requested. (If not limited through 'fields' parameter it will expose all URLs of all blobs.)
	 */
	expose?: boolean;
	/**
	 * Each result returns the continous token if more results are available than requested. With this token, the next page could be fetched. (URL encoded!)
	 */
	continuationToken?: string;
	/**
	 * This number limits the page result of assets.
	 */
	limit?: number;
	/**
	 * How the return assets are sorted. Default is property: modified_date (newest first).
	 */
	orderby?: string;
	/**
	 * This will limit the output on specific parameters which are separated by ':', '!:', '>', '>=', '<', '<='
	 */
	filter?: string;
	/**
	 * The items can be extended to fully filled items.
	 */
	items?: boolean;
	/**
	 * When default language should be returned and the translation dictionary is delivered. (Ignores the "Accept-Language" header)
	 */
	translations?: boolean;
	/**
	 * The requested language of the response. If not matching it falls back to default language.
	 */
	acceptLanguage?: string;
}

export interface HttpAssetsGetByIdRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
	/**
	 * Which fields are need to be filled out with comma separated. If one is set all non mandatory fields are left out. No validation if field exist.
	 */
	fields?: string;
	/**
	 * This indicates if the given blobs should have URLs where these can be requested. It will expose placeholder blobs if no 'thumbnail' is found.)
	 */
	expose?: boolean;
	/**
	 * The items can be extended to fully filled items.
	 */
	items?: boolean;
	/**
	 * When default language should be returned and the translation dictionary is delivered. (Ignores the "Accept-Language" header)
	 */
	translations?: boolean;
	/**
	 * The requested language of the response. If not matching it falls back to default language.
	 */
	acceptLanguage?: string;
}

export interface HttpAssetsUpdateByIdRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
	/**
	 *
	 */
	asset: Asset;
	/**
	 * When default language should be returned and the translation dictionary is delivered. (Ignores the "Accept-Language" header)
	 */
	translations?: boolean;
	/**
	 * The requested language of the response. If not matching it falls back to default language.
	 */
	acceptLanguage?: string;
}

/**
 *
 */
export class AssetManagementApi extends runtime.BaseAPI {
	/**
	 * Creates request options for httpAssetUploadFile without sending the request
	 */
	async httpAssetUploadFileRequestOpts(requestParameters: HttpAssetUploadFileRequest): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (requestParameters['acceptLanguage'] != null) {
			headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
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

		let urlPath = `/assetsupload`;

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: formParams
		};
	}

	/**
	 * This endpoint allows to upload one asset which is put onto the storage (INBOX). Collection ID is mandatory on asset upload. Previewof can be used alone. The optional field \"id\" sets a custom asset id (\"a\" followed by 24 letters or digits); it must not belong to an existing asset and can not be combined with \"previewof\". The id of a deleted asset is reused: the deleted asset is purged and can no longer be restored.
	 */
	async httpAssetUploadFileRaw(requestParameters: HttpAssetUploadFileRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Asset>> {
		const requestOptions = await this.httpAssetUploadFileRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AssetFromJSON(jsonValue));
	}

	/**
	 * This endpoint allows to upload one asset which is put onto the storage (INBOX). Collection ID is mandatory on asset upload. Previewof can be used alone. The optional field \"id\" sets a custom asset id (\"a\" followed by 24 letters or digits); it must not belong to an existing asset and can not be combined with \"previewof\". The id of a deleted asset is reused: the deleted asset is purged and can no longer be restored.
	 */
	async httpAssetUploadFile(requestParameters: HttpAssetUploadFileRequest = {}, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Asset> {
		const response = await this.httpAssetUploadFileRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpAssetsBulkDeleteUpdate without sending the request
	 */
	async httpAssetsBulkDeleteUpdateRequestOpts(requestParameters: HttpAssetsBulkDeleteUpdateRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['assetBulkUpdate'] == null) {
			throw new runtime.RequiredError('assetBulkUpdate', 'Required parameter "assetBulkUpdate" was null or undefined when calling httpAssetsBulkDeleteUpdate().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assetsbulkupdate`;

		return {
			path: urlPath,
			method: 'DELETE',
			headers: headerParameters,
			query: queryParameters,
			body: AssetBulkUpdateToJSON(requestParameters['assetBulkUpdate'])
		};
	}

	/**
	 */
	async httpAssetsBulkDeleteUpdateRaw(
		requestParameters: HttpAssetsBulkDeleteUpdateRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<AgravityInfoResponse>> {
		const requestOptions = await this.httpAssetsBulkDeleteUpdateRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AgravityInfoResponseFromJSON(jsonValue));
	}

	/**
	 */
	async httpAssetsBulkDeleteUpdate(requestParameters: HttpAssetsBulkDeleteUpdateRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AgravityInfoResponse> {
		const response = await this.httpAssetsBulkDeleteUpdateRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpAssetsBulkPostUpdate without sending the request
	 */
	async httpAssetsBulkPostUpdateRequestOpts(requestParameters: HttpAssetsBulkPostUpdateRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['assetBulkUpdate'] == null) {
			throw new runtime.RequiredError('assetBulkUpdate', 'Required parameter "assetBulkUpdate" was null or undefined when calling httpAssetsBulkPostUpdate().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (requestParameters['acceptLanguage'] != null) {
			headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
		}

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assetsbulkupdate`;

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: AssetBulkUpdateToJSON(requestParameters['assetBulkUpdate'])
		};
	}

	/**
	 */
	async httpAssetsBulkPostUpdateRaw(
		requestParameters: HttpAssetsBulkPostUpdateRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<AgravityInfoResponse>> {
		const requestOptions = await this.httpAssetsBulkPostUpdateRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AgravityInfoResponseFromJSON(jsonValue));
	}

	/**
	 */
	async httpAssetsBulkPostUpdate(requestParameters: HttpAssetsBulkPostUpdateRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AgravityInfoResponse> {
		const response = await this.httpAssetsBulkPostUpdateRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpAssetsBulkPutUpdate without sending the request
	 */
	async httpAssetsBulkPutUpdateRequestOpts(requestParameters: HttpAssetsBulkPutUpdateRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['assetBulkUpdate'] == null) {
			throw new runtime.RequiredError('assetBulkUpdate', 'Required parameter "assetBulkUpdate" was null or undefined when calling httpAssetsBulkPutUpdate().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (requestParameters['acceptLanguage'] != null) {
			headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
		}

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assetsbulkupdate`;

		return {
			path: urlPath,
			method: 'PUT',
			headers: headerParameters,
			query: queryParameters,
			body: AssetBulkUpdateToJSON(requestParameters['assetBulkUpdate'])
		};
	}

	/**
	 */
	async httpAssetsBulkPutUpdateRaw(
		requestParameters: HttpAssetsBulkPutUpdateRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<AgravityInfoResponse>> {
		const requestOptions = await this.httpAssetsBulkPutUpdateRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AgravityInfoResponseFromJSON(jsonValue));
	}

	/**
	 */
	async httpAssetsBulkPutUpdate(requestParameters: HttpAssetsBulkPutUpdateRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AgravityInfoResponse> {
		const response = await this.httpAssetsBulkPutUpdateRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpAssetsCreate without sending the request
	 */
	async httpAssetsCreateRequestOpts(requestParameters: HttpAssetsCreateRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['collectionid'] == null) {
			throw new runtime.RequiredError('collectionid', 'Required parameter "collectionid" was null or undefined when calling httpAssetsCreate().');
		}

		if (requestParameters['asset'] == null) {
			throw new runtime.RequiredError('asset', 'Required parameter "asset" was null or undefined when calling httpAssetsCreate().');
		}

		const queryParameters: any = {};

		if (requestParameters['collectionid'] != null) {
			queryParameters['collectionid'] = requestParameters['collectionid'];
		}

		if (requestParameters['translations'] != null) {
			queryParameters['translations'] = requestParameters['translations'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (requestParameters['acceptLanguage'] != null) {
			headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
		}

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assets`;

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: AssetToJSON(requestParameters['asset'])
		};
	}

	/**
	 * This endpoint creates one asset entry in the database.
	 */
	async httpAssetsCreateRaw(requestParameters: HttpAssetsCreateRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Asset>> {
		const requestOptions = await this.httpAssetsCreateRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AssetFromJSON(jsonValue));
	}

	/**
	 * This endpoint creates one asset entry in the database.
	 */
	async httpAssetsCreate(requestParameters: HttpAssetsCreateRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Asset> {
		const response = await this.httpAssetsCreateRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpAssetsDeleteAll without sending the request
	 */
	async httpAssetsDeleteAllRequestOpts(requestParameters: HttpAssetsDeleteAllRequest): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assets`;
		urlPath = urlPath.replace('{filter}', encodeURIComponent(String(requestParameters['filter'])));
		urlPath = urlPath.replace('{collection_id}', encodeURIComponent(String(requestParameters['collectionId'])));

		return {
			path: urlPath,
			method: 'DELETE',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 */
	async httpAssetsDeleteAllRaw(requestParameters: HttpAssetsDeleteAllRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<void>> {
		const requestOptions = await this.httpAssetsDeleteAllRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.VoidApiResponse(response);
	}

	/**
	 */
	async httpAssetsDeleteAll(requestParameters: HttpAssetsDeleteAllRequest = {}, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<void> {
		await this.httpAssetsDeleteAllRaw(requestParameters, initOverrides);
	}

	/**
	 * Creates request options for httpAssetsDeleteById without sending the request
	 */
	async httpAssetsDeleteByIdRequestOpts(requestParameters: HttpAssetsDeleteByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpAssetsDeleteById().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assets/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'DELETE',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 */
	async httpAssetsDeleteByIdRaw(requestParameters: HttpAssetsDeleteByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<void>> {
		const requestOptions = await this.httpAssetsDeleteByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.VoidApiResponse(response);
	}

	/**
	 */
	async httpAssetsDeleteById(requestParameters: HttpAssetsDeleteByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<void> {
		await this.httpAssetsDeleteByIdRaw(requestParameters, initOverrides);
	}

	/**
	 * Creates request options for httpAssetsGet without sending the request
	 */
	async httpAssetsGetRequestOpts(requestParameters: HttpAssetsGetRequest): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		if (requestParameters['collectionid'] != null) {
			queryParameters['collectionid'] = requestParameters['collectionid'];
		}

		if (requestParameters['collectiontypeid'] != null) {
			queryParameters['collectiontypeid'] = requestParameters['collectiontypeid'];
		}

		if (requestParameters['fields'] != null) {
			queryParameters['fields'] = requestParameters['fields'];
		}

		if (requestParameters['expose'] != null) {
			queryParameters['expose'] = requestParameters['expose'];
		}

		if (requestParameters['continuationToken'] != null) {
			queryParameters['continuation_token'] = requestParameters['continuationToken'];
		}

		if (requestParameters['limit'] != null) {
			queryParameters['limit'] = requestParameters['limit'];
		}

		if (requestParameters['orderby'] != null) {
			queryParameters['orderby'] = requestParameters['orderby'];
		}

		if (requestParameters['filter'] != null) {
			queryParameters['filter'] = requestParameters['filter'];
		}

		if (requestParameters['items'] != null) {
			queryParameters['items'] = requestParameters['items'];
		}

		if (requestParameters['translations'] != null) {
			queryParameters['translations'] = requestParameters['translations'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		if (requestParameters['acceptLanguage'] != null) {
			headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
		}

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assets`;

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 */
	async httpAssetsGetRaw(requestParameters: HttpAssetsGetRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<AssetPageResult>> {
		const requestOptions = await this.httpAssetsGetRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AssetPageResultFromJSON(jsonValue));
	}

	/**
	 */
	async httpAssetsGet(requestParameters: HttpAssetsGetRequest = {}, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AssetPageResult> {
		const response = await this.httpAssetsGetRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpAssetsGetById without sending the request
	 */
	async httpAssetsGetByIdRequestOpts(requestParameters: HttpAssetsGetByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpAssetsGetById().');
		}

		const queryParameters: any = {};

		if (requestParameters['fields'] != null) {
			queryParameters['fields'] = requestParameters['fields'];
		}

		if (requestParameters['expose'] != null) {
			queryParameters['expose'] = requestParameters['expose'];
		}

		if (requestParameters['items'] != null) {
			queryParameters['items'] = requestParameters['items'];
		}

		if (requestParameters['translations'] != null) {
			queryParameters['translations'] = requestParameters['translations'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		if (requestParameters['acceptLanguage'] != null) {
			headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
		}

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assets/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint returns one single asset (from ID). If the returned asset is from a special asset type (e.g. \"AssetImage\") it returns the full entity.
	 */
	async httpAssetsGetByIdRaw(requestParameters: HttpAssetsGetByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Asset>> {
		const requestOptions = await this.httpAssetsGetByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AssetFromJSON(jsonValue));
	}

	/**
	 * This endpoint returns one single asset (from ID). If the returned asset is from a special asset type (e.g. \"AssetImage\") it returns the full entity.
	 */
	async httpAssetsGetById(requestParameters: HttpAssetsGetByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Asset> {
		const response = await this.httpAssetsGetByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpAssetsUpdateById without sending the request
	 */
	async httpAssetsUpdateByIdRequestOpts(requestParameters: HttpAssetsUpdateByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpAssetsUpdateById().');
		}

		if (requestParameters['asset'] == null) {
			throw new runtime.RequiredError('asset', 'Required parameter "asset" was null or undefined when calling httpAssetsUpdateById().');
		}

		const queryParameters: any = {};

		if (requestParameters['translations'] != null) {
			queryParameters['translations'] = requestParameters['translations'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (requestParameters['acceptLanguage'] != null) {
			headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
		}

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assets/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: AssetToJSON(requestParameters['asset'])
		};
	}

	/**
	 * This endpoint updates one single asset (from ID)
	 */
	async httpAssetsUpdateByIdRaw(requestParameters: HttpAssetsUpdateByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Asset>> {
		const requestOptions = await this.httpAssetsUpdateByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AssetFromJSON(jsonValue));
	}

	/**
	 * This endpoint updates one single asset (from ID)
	 */
	async httpAssetsUpdateById(requestParameters: HttpAssetsUpdateByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Asset> {
		const response = await this.httpAssetsUpdateByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}
}
