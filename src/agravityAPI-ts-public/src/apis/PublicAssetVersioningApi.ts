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
import { type AssetBlob, AssetBlobFromJSON, AssetBlobToJSON } from '../models/AssetBlob';
import { type VersionEntity, VersionEntityFromJSON, VersionEntityToJSON } from '../models/VersionEntity';
import { type VersionedAsset, VersionedAssetFromJSON, VersionedAssetToJSON } from '../models/VersionedAsset';

export interface HttpAssetCreateUploadVersionRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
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
	id2?: string;
}

export interface HttpAssetCreateVersionRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
	/**
	 *
	 */
	versionedAsset: VersionedAsset;
}

export interface HttpDeleteVersionedAssetsByIdRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
	/**
	 * The version number of the asset.
	 */
	vNr: string;
}

export interface HttpGetVersionedAssetBlobByIdRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
	/**
	 * The version number of the asset.
	 */
	vNr: number;
	/**
	 * "t" for thumbnail (default); "o" for optimized
	 */
	c?: string;
}

export interface HttpRestoreVersionedAssetsByIdRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
	/**
	 * The version number of the asset.
	 */
	vNr: string;
	/**
	 *
	 */
	versionedAsset: VersionedAsset;
}

export interface HttpUpdateVersionedAssetsByIdRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
	/**
	 * The version number of the asset.
	 */
	vNr: string;
}

export interface HttpVersionedAssetsGetRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
}

/**
 *
 */
export class PublicAssetVersioningApi extends runtime.BaseAPI {
	/**
	 * Creates request options for httpAssetCreateUploadVersion without sending the request
	 */
	async httpAssetCreateUploadVersionRequestOpts(requestParameters: HttpAssetCreateUploadVersionRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpAssetCreateUploadVersion().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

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

		if (requestParameters['id2'] != null) {
			formParams.append('id', requestParameters['id2'] as any);
		}

		let urlPath = `/assets/{id}/versionsupload`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: formParams
		};
	}

	/**
	 * This endpoint allows to upload one asset which replaces the asset with given id and creates a version which is returned.
	 */
	async httpAssetCreateUploadVersionRaw(
		requestParameters: HttpAssetCreateUploadVersionRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<VersionedAsset>> {
		const requestOptions = await this.httpAssetCreateUploadVersionRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => VersionedAssetFromJSON(jsonValue));
	}

	/**
	 * This endpoint allows to upload one asset which replaces the asset with given id and creates a version which is returned.
	 */
	async httpAssetCreateUploadVersion(requestParameters: HttpAssetCreateUploadVersionRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<VersionedAsset> {
		const response = await this.httpAssetCreateUploadVersionRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpAssetCreateVersion without sending the request
	 */
	async httpAssetCreateVersionRequestOpts(requestParameters: HttpAssetCreateVersionRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpAssetCreateVersion().');
		}

		if (requestParameters['versionedAsset'] == null) {
			throw new runtime.RequiredError('versionedAsset', 'Required parameter "versionedAsset" was null or undefined when calling httpAssetCreateVersion().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (this.configuration && this.configuration.apiKey) {
			headerParameters['x-functions-key'] = await this.configuration.apiKey('x-functions-key'); // function_key authentication
		}

		let urlPath = `/assets/{id}/versions`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: VersionedAssetToJSON(requestParameters['versionedAsset'])
		};
	}

	/**
	 * This endpoint allows to create empty version or upload one asset which replaces the asset with given id and creates version.
	 */
	async httpAssetCreateVersionRaw(requestParameters: HttpAssetCreateVersionRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<VersionedAsset>> {
		const requestOptions = await this.httpAssetCreateVersionRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => VersionedAssetFromJSON(jsonValue));
	}

	/**
	 * This endpoint allows to create empty version or upload one asset which replaces the asset with given id and creates version.
	 */
	async httpAssetCreateVersion(requestParameters: HttpAssetCreateVersionRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<VersionedAsset> {
		const response = await this.httpAssetCreateVersionRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpDeleteVersionedAssetsById without sending the request
	 */
	async httpDeleteVersionedAssetsByIdRequestOpts(requestParameters: HttpDeleteVersionedAssetsByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpDeleteVersionedAssetsById().');
		}

		if (requestParameters['vNr'] == null) {
			throw new runtime.RequiredError('vNr', 'Required parameter "vNr" was null or undefined when calling httpDeleteVersionedAssetsById().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.apiKey) {
			headerParameters['x-functions-key'] = await this.configuration.apiKey('x-functions-key'); // function_key authentication
		}

		let urlPath = `/assets/{id}/versions/{vNr}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));
		urlPath = urlPath.replace('{vNr}', encodeURIComponent(String(requestParameters['vNr'])));

		return {
			path: urlPath,
			method: 'DELETE',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint deletes a version of an asset.
	 */
	async httpDeleteVersionedAssetsByIdRaw(requestParameters: HttpDeleteVersionedAssetsByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<void>> {
		const requestOptions = await this.httpDeleteVersionedAssetsByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.VoidApiResponse(response);
	}

	/**
	 * This endpoint deletes a version of an asset.
	 */
	async httpDeleteVersionedAssetsById(requestParameters: HttpDeleteVersionedAssetsByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<void> {
		await this.httpDeleteVersionedAssetsByIdRaw(requestParameters, initOverrides);
	}

	/**
	 * Creates request options for httpGetVersionedAssetBlobById without sending the request
	 */
	async httpGetVersionedAssetBlobByIdRequestOpts(requestParameters: HttpGetVersionedAssetBlobByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpGetVersionedAssetBlobById().');
		}

		if (requestParameters['vNr'] == null) {
			throw new runtime.RequiredError('vNr', 'Required parameter "vNr" was null or undefined when calling httpGetVersionedAssetBlobById().');
		}

		const queryParameters: any = {};

		if (requestParameters['c'] != null) {
			queryParameters['c'] = requestParameters['c'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.apiKey) {
			headerParameters['x-functions-key'] = await this.configuration.apiKey('x-functions-key'); // function_key authentication
		}

		let urlPath = `/assets/{id}/versions/{vNr}/blobs`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));
		urlPath = urlPath.replace('{vNr}', encodeURIComponent(String(requestParameters['vNr'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint checks if assets and version exists and returns the url for the requested blob.
	 */
	async httpGetVersionedAssetBlobByIdRaw(
		requestParameters: HttpGetVersionedAssetBlobByIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<AssetBlob>> {
		const requestOptions = await this.httpGetVersionedAssetBlobByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AssetBlobFromJSON(jsonValue));
	}

	/**
	 * This endpoint checks if assets and version exists and returns the url for the requested blob.
	 */
	async httpGetVersionedAssetBlobById(requestParameters: HttpGetVersionedAssetBlobByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AssetBlob> {
		const response = await this.httpGetVersionedAssetBlobByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpRestoreVersionedAssetsById without sending the request
	 */
	async httpRestoreVersionedAssetsByIdRequestOpts(requestParameters: HttpRestoreVersionedAssetsByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpRestoreVersionedAssetsById().');
		}

		if (requestParameters['vNr'] == null) {
			throw new runtime.RequiredError('vNr', 'Required parameter "vNr" was null or undefined when calling httpRestoreVersionedAssetsById().');
		}

		if (requestParameters['versionedAsset'] == null) {
			throw new runtime.RequiredError('versionedAsset', 'Required parameter "versionedAsset" was null or undefined when calling httpRestoreVersionedAssetsById().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (this.configuration && this.configuration.apiKey) {
			headerParameters['x-functions-key'] = await this.configuration.apiKey('x-functions-key'); // function_key authentication
		}

		let urlPath = `/assets/{id}/versions/{vNr}/restore`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));
		urlPath = urlPath.replace('{vNr}', encodeURIComponent(String(requestParameters['vNr'])));

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: VersionedAssetToJSON(requestParameters['versionedAsset'])
		};
	}

	/**
	 * This endpoint restores a version nr to be the current version and saves the current asset as version.
	 */
	async httpRestoreVersionedAssetsByIdRaw(
		requestParameters: HttpRestoreVersionedAssetsByIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<VersionedAsset>> {
		const requestOptions = await this.httpRestoreVersionedAssetsByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => VersionedAssetFromJSON(jsonValue));
	}

	/**
	 * This endpoint restores a version nr to be the current version and saves the current asset as version.
	 */
	async httpRestoreVersionedAssetsById(requestParameters: HttpRestoreVersionedAssetsByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<VersionedAsset> {
		const response = await this.httpRestoreVersionedAssetsByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpUpdateVersionedAssetsById without sending the request
	 */
	async httpUpdateVersionedAssetsByIdRequestOpts(requestParameters: HttpUpdateVersionedAssetsByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpUpdateVersionedAssetsById().');
		}

		if (requestParameters['vNr'] == null) {
			throw new runtime.RequiredError('vNr', 'Required parameter "vNr" was null or undefined when calling httpUpdateVersionedAssetsById().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.apiKey) {
			headerParameters['x-functions-key'] = await this.configuration.apiKey('x-functions-key'); // function_key authentication
		}

		let urlPath = `/assets/{id}/versions/{vNr}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));
		urlPath = urlPath.replace('{vNr}', encodeURIComponent(String(requestParameters['vNr'])));

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint updates a version of an asset.
	 */
	async httpUpdateVersionedAssetsByIdRaw(
		requestParameters: HttpUpdateVersionedAssetsByIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<VersionedAsset>> {
		const requestOptions = await this.httpUpdateVersionedAssetsByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => VersionedAssetFromJSON(jsonValue));
	}

	/**
	 * This endpoint updates a version of an asset.
	 */
	async httpUpdateVersionedAssetsById(
		requestParameters: HttpUpdateVersionedAssetsByIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<VersionedAsset | null | undefined> {
		const response = await this.httpUpdateVersionedAssetsByIdRaw(requestParameters, initOverrides);
		switch (response.raw.status) {
			case 200:
				return await response.value();
			case 204:
				return null;
			default:
				return await response.value();
		}
	}

	/**
	 * Creates request options for httpVersionedAssetsGet without sending the request
	 */
	async httpVersionedAssetsGetRequestOpts(requestParameters: HttpVersionedAssetsGetRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpVersionedAssetsGet().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.apiKey) {
			headerParameters['x-functions-key'] = await this.configuration.apiKey('x-functions-key'); // function_key authentication
		}

		let urlPath = `/assets/{id}/versions`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint lists all the versioned assets which are stored in the database if asset is still valid.
	 */
	async httpVersionedAssetsGetRaw(requestParameters: HttpVersionedAssetsGetRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<VersionEntity>> {
		const requestOptions = await this.httpVersionedAssetsGetRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => VersionEntityFromJSON(jsonValue));
	}

	/**
	 * This endpoint lists all the versioned assets which are stored in the database if asset is still valid.
	 */
	async httpVersionedAssetsGet(requestParameters: HttpVersionedAssetsGetRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<VersionEntity> {
		const response = await this.httpVersionedAssetsGetRaw(requestParameters, initOverrides);
		return await response.value();
	}
}
