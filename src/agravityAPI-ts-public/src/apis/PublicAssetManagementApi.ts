/* tslint:disable */
/* eslint-disable */
/**
 * Agravity OpenAPI Documentation - Public Functions
 * <p>The Agravity Public API provides comprehensive access to digital asset management functionality for technical integrations, portals, and third-party applications. These endpoints are designed for programmatic access with API key authentication.</p><br/><h2>Access &amp; Security</h2><br/><b>API key is required to access these endpoints.</b><br/><ul><li>API Key Authentication - Each request requires a valid API key in headers or parameters</li><li>Portal-Aware - Many endpoints support portal context for multi-tenant scenarios</li><li>Service-to-Service Communication - Designed for backend-to-backend integrations</li><li>Stable &amp; Versioned - Public API versioning ensures backward compatibility</li></ul><h2>Core Features &amp; Operations</h2><ul><li><strong>Asset Management</strong> - Create, retrieve, update assets with full metadata support; manage versions and publish assets</li><li><strong>Collection Management</strong> - Create and organize collections hierarchically; retrieve collection type definitions and structures</li><li><strong>Asset Operations</strong> - Retrieve asset blobs (thumbnails, optimized, original); rotate and resize images; find similar assets using AI reverse search</li><li><strong>Image Editing</strong> - Apply transformations to images with advanced parameters (resize, crop, filter, color space, DPI, quality, depth)</li><li><strong>Asset Publishing</strong> - Publish assets to various targets (Vimeo, CDN); manage published asset information</li><li><strong>Asset Versioning</strong> - Create, restore, and manage asset versions; track version history with descriptions</li><li><strong>Asset Relations</strong> - Create and manage relationships between assets with hierarchical or standard relations; organize assets into logical groups</li><li><strong>Asset Relation Types</strong> - Retrieve relation type definitions including hierarchical, sequential, and unique-per-asset configurations</li><li><strong>Full-Text Search</strong> - Search assets and collections with advanced filtering, facets, and sorting capabilities</li><li><strong>Collection Sharing</strong> - Create shared collections with expiration dates, password protection, and download limits</li><li><strong>Quick Shares</strong> - Create quick share links for rapid asset sharing with expiration management</li><li><strong>Portals</strong> - Full portal management with authentication, custom theming, and asset filtering</li><li><strong>Secure Upload</strong> - Secure file upload endpoints with validation and SAS token generation</li><li><strong>Download Management</strong> - Create ZIP packages of assets with format specifications; track download progress</li><li><strong>Download Formats</strong> - Define and apply custom image transformations and optimizations for downloads</li><li><strong>Authentication</strong> - Generate SAS tokens for container write access; retrieve user information</li><li><strong>Configuration</strong> - Access frontend configuration values and system settings</li><li><strong>Helper Tools</strong> - Get searchable items, filterable items, user-defined lists, and static defined lists</li><li><strong>Translations</strong> - Retrieve translations for all entities in multiple languages</li><li><strong>Deleted Entities Tracking</strong> - Track deleted assets, collections, and other entities by date</li></ul><h2>Available Endpoints by Category</h2><ul><li><strong>Asset Management</strong> - /assets, /assets/{id}, /assetsupload</li><li><strong>Asset Relations</strong> - /assetrelations, /assetrelations/{id} (create, read, update, delete asset relationships)</li><li><strong>Asset Relation Types</strong> - /assetrelationtypes, /assetrelationtypes/{id} (retrieve relation type definitions and configurations)</li><li><strong>Asset Operations</strong> - /assets/{id}/blobs, /assets/{id}/collections, /assets/{id}/tocollection, /assets/{id}/download, /assets/{id}/resize, /assets/{id}/imageedit, /assets/{id}/availability</li><li><strong>Asset Publishing</strong> - /assets/{id}/publish, /assets/{id}/publish/{pid}</li><li><strong>Asset Versioning</strong> - /assets/{id}/versions, /assets/{id}/versionsupload, /assets/{id}/versions/{vNr}/restore</li><li><strong>AI Operations</strong> - /ai/reverseassetsearch (find similar assets using image)</li><li><strong>Collection Management</strong> - /collections, /collections/{id}, /collections/{id}/ancestors, /collections/{id}/descendants, /collections/{id}/previews, /collectionsbynames</li><li><strong>Collection Types</strong> - /collectiontypes, /collectiontypes/{id}, /collectiontypesitems</li><li><strong>Search</strong> - /search, /search/facet, /searchadmin/status</li><li><strong>Saved Searches</strong> - /savedsearches</li><li><strong>Collection Sharing</strong> - /shared/{id}, /shared/{id}/zip, /quickshares/{id}</li><li><strong>Secure Upload</strong> - /secureupload/{id}, /secureupload/{id}/upload</li><li><strong>Portal Management</strong> - /portals/{id}, /portals/{id}/config, /portals/{id}/zip, /portals/{id}/assetids, /portalsenhancetoken, /portalssaveuserattributes</li><li><strong>Authentication</strong> - /auth/containerwrite/{containerName}, /auth/inbox, /auth/users/{id}</li><li><strong>Download Formats</strong> - /downloadformats, /downloadformats-shared</li><li><strong>Configuration</strong> - /config/frontend</li><li><strong>Static Defined Lists</strong> - /staticdefinedlists, /staticdefinedlists/{id}</li><li><strong>User-Defined Lists</strong> - /helper/userdefinedlists</li><li><strong>Helper Tools</strong> - /helper/searchableitemnames, /helper/searchableitems, /helper/filterableitems</li><li><strong>Translations</strong> - /translations/{id}, /translations/{id}/{property}, /translations/{id}/custom/{customField}</li><li><strong>Web App Data</strong> - /webappdata/{id}, /data/collectiontype/{id}</li><li><strong>Workspace Management</strong> - /workspaces, /workspaces/{id}</li><li><strong>General</strong> - /version, /deleted, /durable/{instanceId}, /public/view, /signalr/negotiate</li></ul><h2>Typical Use Cases</h2><ul><li>E-commerce platforms - Product image management and dynamic optimization</li><li>Marketing automation - Asset distribution across channels with version control</li><li>Portal systems - Multi-tenant asset galleries with custom theming and permissions</li><li>Headless CMS integration - Content delivery with dynamic transformations</li><li>Mobile applications - Asset retrieval with mobile-optimized formats</li><li>AI-powered workflows - Reverse image search and automatic metadata generation</li><li>Asset sharing platforms - Secure sharing with expiration and password protection</li><li>Digital distribution - ZIP creation and bulk download management</li><li>Multi-language content - Translation management across all assets and collections</li><li>Real-time monitoring - Deletion tracking and version history auditing</li></ul><h2>Key Capabilities</h2><ul><li>Full CRUD operations on assets, collections, and related entities</li><li>Asset relationship management with hierarchical and standard relations</li><li>Advanced image transformation with ImageMagick integration</li><li>AI-powered reverse image search for asset discovery</li><li>Multi-language support with translation dictionaries</li><li>Granular permission control and role-based access</li><li>Portal creation with custom authentication and theming</li><li>Hierarchical collection organization with dynamic filtering</li><li>Real-time search with faceted navigation and advanced filtering</li><li>Secure sharing with expiration and password protection</li><li>Blob storage integration with SAS token generation</li><li>Comprehensive asset versioning and restoration</li><li>SignalR support for real-time notifications</li></ul><h2>Authentication &amp; Authorization</h2><p>All endpoints (except public share endpoints) require API key authentication. The API key can be provided:</p><ul><li>As query parameter: ?code=YOUR_API_KEY</li><li>As header: x-functions-key: YOUR_API_KEY</li></ul><p>Portal endpoints may have additional authentication methods (OAuth, Azure AD, Auth0, password) depending on portal configuration.</p><h2>Support</h2><p>For technical support or integration questions, contact <a href=\"mailto:support@agravity.io\">support@agravity.io</a> or visit <a href=\"https://agravity.io\">https://agravity.io</a>.</p><br/><p>Copyright © Agravity GmbH 2026. All Rights Reserved</p>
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
	 * This indicates if the given blobs should have URLs where these can be requested. It will expose placeholder blobs if no 'thumbnail' is found.
	 */
	expose?: boolean;
	/**
	 * When default language should be returned and the translation dictionary is delivered. (Ignores the "Accept-Language" header)
	 */
	translations?: boolean;
	/**
	 * The requested language of the response. If not matching it falls back to default language.
	 */
	acceptLanguage?: string;
}

export interface HttpPublicAssetsUpdateByIdRequest {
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
export class PublicAssetManagementApi extends runtime.BaseAPI {
	/**
	 * Creates request options for httpAssetUploadFile without sending the request
	 */
	async httpAssetUploadFileRequestOpts(requestParameters: HttpAssetUploadFileRequest): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (requestParameters['acceptLanguage'] != null) {
			headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
		}

		if (this.configuration && this.configuration.apiKey) {
			headerParameters['x-functions-key'] = await this.configuration.apiKey('x-functions-key'); // function_key authentication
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
	 * This endpoint allows to upload one asset which is put onto the storage (INBOX). Collection ID is mandatory! The optional field \"id\" sets a custom asset id (\"a\" followed by 24 letters or digits); it must not belong to an existing asset and can not be combined with \"previewof\". The id of a deleted asset is reused: the deleted asset is purged and can no longer be restored.
	 */
	async httpAssetUploadFileRaw(requestParameters: HttpAssetUploadFileRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Asset>> {
		const requestOptions = await this.httpAssetUploadFileRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AssetFromJSON(jsonValue));
	}

	/**
	 * This endpoint allows to upload one asset which is put onto the storage (INBOX). Collection ID is mandatory! The optional field \"id\" sets a custom asset id (\"a\" followed by 24 letters or digits); it must not belong to an existing asset and can not be combined with \"previewof\". The id of a deleted asset is reused: the deleted asset is purged and can no longer be restored.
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

		if (this.configuration && this.configuration.apiKey) {
			headerParameters['x-functions-key'] = await this.configuration.apiKey('x-functions-key'); // function_key authentication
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

		if (this.configuration && this.configuration.apiKey) {
			headerParameters['x-functions-key'] = await this.configuration.apiKey('x-functions-key'); // function_key authentication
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

		if (this.configuration && this.configuration.apiKey) {
			headerParameters['x-functions-key'] = await this.configuration.apiKey('x-functions-key'); // function_key authentication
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

		if (this.configuration && this.configuration.apiKey) {
			headerParameters['x-functions-key'] = await this.configuration.apiKey('x-functions-key'); // function_key authentication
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
	 * Creates request options for httpAssetsDeleteById without sending the request
	 */
	async httpAssetsDeleteByIdRequestOpts(requestParameters: HttpAssetsDeleteByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpAssetsDeleteById().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.apiKey) {
			headerParameters['x-functions-key'] = await this.configuration.apiKey('x-functions-key'); // function_key authentication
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

		if (this.configuration && this.configuration.apiKey) {
			headerParameters['x-functions-key'] = await this.configuration.apiKey('x-functions-key'); // function_key authentication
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
	 * This endpoint lists all the assets, which are stored in the database and not deleted (status \"A\")
	 */
	async httpAssetsGetRaw(requestParameters: HttpAssetsGetRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<AssetPageResult>> {
		const requestOptions = await this.httpAssetsGetRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AssetPageResultFromJSON(jsonValue));
	}

	/**
	 * This endpoint lists all the assets, which are stored in the database and not deleted (status \"A\")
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

		if (requestParameters['translations'] != null) {
			queryParameters['translations'] = requestParameters['translations'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		if (requestParameters['acceptLanguage'] != null) {
			headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
		}

		if (this.configuration && this.configuration.apiKey) {
			headerParameters['x-functions-key'] = await this.configuration.apiKey('x-functions-key'); // function_key authentication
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
	 * Creates request options for httpPublicAssetsUpdateById without sending the request
	 */
	async httpPublicAssetsUpdateByIdRequestOpts(requestParameters: HttpPublicAssetsUpdateByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpPublicAssetsUpdateById().');
		}

		if (requestParameters['asset'] == null) {
			throw new runtime.RequiredError('asset', 'Required parameter "asset" was null or undefined when calling httpPublicAssetsUpdateById().');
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

		if (this.configuration && this.configuration.apiKey) {
			headerParameters['x-functions-key'] = await this.configuration.apiKey('x-functions-key'); // function_key authentication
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
	async httpPublicAssetsUpdateByIdRaw(requestParameters: HttpPublicAssetsUpdateByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Asset>> {
		const requestOptions = await this.httpPublicAssetsUpdateByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AssetFromJSON(jsonValue));
	}

	/**
	 * This endpoint updates one single asset (from ID)
	 */
	async httpPublicAssetsUpdateById(requestParameters: HttpPublicAssetsUpdateByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Asset> {
		const response = await this.httpPublicAssetsUpdateByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}
}
