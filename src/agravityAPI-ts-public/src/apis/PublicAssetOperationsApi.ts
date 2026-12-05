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
import { type AssetAvailability, AssetAvailabilityFromJSON, AssetAvailabilityToJSON } from '../models/AssetAvailability';
import { type AssetBlob, AssetBlobFromJSON, AssetBlobToJSON } from '../models/AssetBlob';
import { type AssetRelation, AssetRelationFromJSON, AssetRelationToJSON } from '../models/AssetRelation';
import { type Collection, CollectionFromJSON, CollectionToJSON } from '../models/Collection';
import { type DynamicImageOperation, DynamicImageOperationFromJSON, DynamicImageOperationToJSON } from '../models/DynamicImageOperation';
import { type MoveCollectionBody, MoveCollectionBodyFromJSON, MoveCollectionBodyToJSON } from '../models/MoveCollectionBody';

export interface HttpAssetImageEditRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
	/**
	 * The width of the final image.
	 */
	width?: number;
	/**
	 * The height of the final image.
	 */
	height?: number;
	/**
	 * The supported modes: contain (default), cover, fill, crop, none
	 */
	mode?: string;
	/**
	 * The file type which the image should be (i.e. webp, png, jpg, gif)
	 */
	target?: string;
	/**
	 * The color of the background color if background is visible (crop outside, png). RGB(A) in hex code (i.e. 00FFAA or with alpha channel: 44AABB77) and color names (i.e. lightgray) supported - default: transparent
	 */
	bgcolor?: string;
	/**
	 * The density (counts for X and Y) of the target image.
	 */
	dpi?: number;
	/**
	 * The bit depth of the target image.
	 */
	depth?: number;
	/**
	 * The quality of the target image (1-100).
	 */
	quality?: number;
	/**
	 * The color space of the image (Default: sRGB).
	 */
	colorspace?: string;
	/**
	 * If mode is crop: The x coordinate of the point (if image is extended (outside) it is negative)
	 */
	cropX?: number;
	/**
	 * If mode is crop: The y coordinate of the point (if image is extended (outside) it is negative)
	 */
	cropY?: number;
	/**
	 * If mode=crop: The width of the cropping rectangle (from original pixel)
	 */
	cropWidth?: number;
	/**
	 * If mode=crop: The height of the cropping rectangle (from original pixel)
	 */
	cropHeight?: number;
	/**
	 * Which filter should be applied. To get all filters available use: /api/helper/imageeditfilters
	 */
	filter?: string;
	/**
	 * If set to true the internal image is used instead of the default original
	 */
	original?: boolean;
}

export interface HttpAssetResizeRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
}

export interface HttpAssetToCollectionRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
	/**
	 *
	 */
	moveCollectionBody: MoveCollectionBody;
}

export interface HttpGetAssetBlobRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
	/**
	 * "t" for thumbnail (default); "op" for optimized; "os" for original size; "o" for original.
	 */
	c: string;
	/**
	 * If the request comes from portal this is the indicator. If used the "key" param becomes mandatory.
	 */
	portalId?: string;
	/**
	 * The key is the MD5 hash of the original blob of the asset.
	 */
	key?: string;
}

export interface HttpGetAssetCollectionsByIdRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
	/**
	 * This limits the fields which are returned, separated by comma (',').
	 */
	fields?: string;
	/**
	 * When default language should be returned and the translation dictionary is delivered. (Ignores the "Accept-Language" header)
	 */
	translations?: boolean;
	/**
	 * The requested language of the response. If not matching it falls back to default language.
	 */
	acceptLanguage?: string;
}

export interface HttpGetAssetDownloadRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
	/**
	 * "t" for thumbnail (default); "op" for optimized; "os" for original size; "o" for original.
	 */
	c?: string;
	/**
	 * (optional) provide the id of any valid download format.
	 */
	f?: string;
	/**
	 * If the request comes from portal this is the indicator. It will be checked if the requested blob is valid for the portal.
	 */
	portalId?: string;
	/**
	 * The key is the MD5 hash of the original blob of the asset.
	 */
	key?: string;
}

export interface HttpGetAssetRelationsByIdRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
}

export interface HttpGetAssetViewRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
	/**
	 * (optional) provide the id of any valid download format. Otherwise the original is returned.
	 */
	format?: string;
	/**
	 * If the request comes from portal this is the indicator. It will be checked if the requested blob is valid for the portal.
	 */
	portalId?: string;
	/**
	 * Returns assets on permissions which are locked and accessable (User needs editor permissions). Default: true
	 */
	locked?: boolean;
	/**
	 * Returns assets which are not in state ACTIVE (User needs editor permissions). Default: true
	 */
	uncompleted?: boolean;
}

export interface HttpGetSharedAssetBlobRequest {
	/**
	 * This share ID is like an API key. Check on validy (format, expire, collection still availabe). Otherwise StatusCode 403 (Forbidden) is returned.
	 */
	shareId: string;
	/**
	 * The ID of the asset.
	 */
	id: string;
	/**
	 * Which download format the blob is requested.
	 */
	format: string;
	/**
	 * If shared collection has a password, this header is mandatory. Otherwise StatusCode 403 (Forbidden) is returned.
	 */
	ayPassword?: string;
}

export interface HttpImageDynamicEditRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
	/**
	 *
	 */
	dynamicImageOperation: Array<DynamicImageOperation>;
	/**
	 * If the file should have a specific naming.
	 */
	targetFilename?: string;
}

export interface HttpImageDynamicGetFromDownloadIdRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
	/**
	 * The ID of the download format.
	 */
	downloadFormatId: string;
}

export interface HttpPutAssetAvailabilityRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
	/**
	 *
	 */
	assetAvailability: AssetAvailability;
}

/**
 *
 */
export class PublicAssetOperationsApi extends runtime.BaseAPI {
	/**
	 * Creates request options for httpAssetImageEdit without sending the request
	 */
	async httpAssetImageEditRequestOpts(requestParameters: HttpAssetImageEditRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpAssetImageEdit().');
		}

		const queryParameters: any = {};

		if (requestParameters['width'] != null) {
			queryParameters['width'] = requestParameters['width'];
		}

		if (requestParameters['height'] != null) {
			queryParameters['height'] = requestParameters['height'];
		}

		if (requestParameters['mode'] != null) {
			queryParameters['mode'] = requestParameters['mode'];
		}

		if (requestParameters['target'] != null) {
			queryParameters['target'] = requestParameters['target'];
		}

		if (requestParameters['bgcolor'] != null) {
			queryParameters['bgcolor'] = requestParameters['bgcolor'];
		}

		if (requestParameters['dpi'] != null) {
			queryParameters['dpi'] = requestParameters['dpi'];
		}

		if (requestParameters['depth'] != null) {
			queryParameters['depth'] = requestParameters['depth'];
		}

		if (requestParameters['quality'] != null) {
			queryParameters['quality'] = requestParameters['quality'];
		}

		if (requestParameters['colorspace'] != null) {
			queryParameters['colorspace'] = requestParameters['colorspace'];
		}

		if (requestParameters['cropX'] != null) {
			queryParameters['crop_x'] = requestParameters['cropX'];
		}

		if (requestParameters['cropY'] != null) {
			queryParameters['crop_y'] = requestParameters['cropY'];
		}

		if (requestParameters['cropWidth'] != null) {
			queryParameters['crop_width'] = requestParameters['cropWidth'];
		}

		if (requestParameters['cropHeight'] != null) {
			queryParameters['crop_height'] = requestParameters['cropHeight'];
		}

		if (requestParameters['filter'] != null) {
			queryParameters['filter'] = requestParameters['filter'];
		}

		if (requestParameters['original'] != null) {
			queryParameters['original'] = requestParameters['original'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.apiKey) {
			headerParameters['x-functions-key'] = await this.configuration.apiKey('x-functions-key'); // function_key authentication
		}

		let urlPath = `/assets/{id}/imageedit`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint lets you resize/modify the image asset according to the given parameter(s).
	 */
	async httpAssetImageEditRaw(requestParameters: HttpAssetImageEditRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Blob>> {
		const requestOptions = await this.httpAssetImageEditRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.BlobApiResponse(response);
	}

	/**
	 * This endpoint lets you resize/modify the image asset according to the given parameter(s).
	 */
	async httpAssetImageEdit(requestParameters: HttpAssetImageEditRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Blob> {
		const response = await this.httpAssetImageEditRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpAssetResize without sending the request
	 */
	async httpAssetResizeRequestOpts(requestParameters: HttpAssetResizeRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpAssetResize().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.apiKey) {
			headerParameters['x-functions-key'] = await this.configuration.apiKey('x-functions-key'); // function_key authentication
		}

		let urlPath = `/assets/{id}/resize`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint lets you resize/modify the image asset according to the given parameter(s).
	 */
	async httpAssetResizeRaw(requestParameters: HttpAssetResizeRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Blob>> {
		const requestOptions = await this.httpAssetResizeRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.BlobApiResponse(response);
	}

	/**
	 * This endpoint lets you resize/modify the image asset according to the given parameter(s).
	 */
	async httpAssetResize(requestParameters: HttpAssetResizeRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Blob> {
		const response = await this.httpAssetResizeRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpAssetToCollection without sending the request
	 */
	async httpAssetToCollectionRequestOpts(requestParameters: HttpAssetToCollectionRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpAssetToCollection().');
		}

		if (requestParameters['moveCollectionBody'] == null) {
			throw new runtime.RequiredError('moveCollectionBody', 'Required parameter "moveCollectionBody" was null or undefined when calling httpAssetToCollection().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (this.configuration && this.configuration.apiKey) {
			headerParameters['x-functions-key'] = await this.configuration.apiKey('x-functions-key'); // function_key authentication
		}

		let urlPath = `/assets/{id}/tocollection`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: MoveCollectionBodyToJSON(requestParameters['moveCollectionBody'])
		};
	}

	/**
	 * This endpoint allows to move/assign from/to another collection with the given operation parameter.
	 */
	async httpAssetToCollectionRaw(requestParameters: HttpAssetToCollectionRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<void>> {
		const requestOptions = await this.httpAssetToCollectionRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.VoidApiResponse(response);
	}

	/**
	 * This endpoint allows to move/assign from/to another collection with the given operation parameter.
	 */
	async httpAssetToCollection(requestParameters: HttpAssetToCollectionRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<void> {
		await this.httpAssetToCollectionRaw(requestParameters, initOverrides);
	}

	/**
	 * Creates request options for httpGetAssetBlob without sending the request
	 */
	async httpGetAssetBlobRequestOpts(requestParameters: HttpGetAssetBlobRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpGetAssetBlob().');
		}

		if (requestParameters['c'] == null) {
			throw new runtime.RequiredError('c', 'Required parameter "c" was null or undefined when calling httpGetAssetBlob().');
		}

		const queryParameters: any = {};

		if (requestParameters['c'] != null) {
			queryParameters['c'] = requestParameters['c'];
		}

		if (requestParameters['portalId'] != null) {
			queryParameters['portal_id'] = requestParameters['portalId'];
		}

		if (requestParameters['key'] != null) {
			queryParameters['key'] = requestParameters['key'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.apiKey) {
			headerParameters['x-functions-key'] = await this.configuration.apiKey('x-functions-key'); // function_key authentication
		}

		let urlPath = `/assets/{id}/blobs`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint checks, if an asset exists and returns the url for the requested blob.
	 */
	async httpGetAssetBlobRaw(requestParameters: HttpGetAssetBlobRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<AssetBlob>> {
		const requestOptions = await this.httpGetAssetBlobRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AssetBlobFromJSON(jsonValue));
	}

	/**
	 * This endpoint checks, if an asset exists and returns the url for the requested blob.
	 */
	async httpGetAssetBlob(requestParameters: HttpGetAssetBlobRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AssetBlob> {
		const response = await this.httpGetAssetBlobRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpGetAssetCollectionsById without sending the request
	 */
	async httpGetAssetCollectionsByIdRequestOpts(requestParameters: HttpGetAssetCollectionsByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpGetAssetCollectionsById().');
		}

		const queryParameters: any = {};

		if (requestParameters['fields'] != null) {
			queryParameters['fields'] = requestParameters['fields'];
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

		let urlPath = `/assets/{id}/collections`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * Returns all collections of a specific asset.
	 */
	async httpGetAssetCollectionsByIdRaw(
		requestParameters: HttpGetAssetCollectionsByIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<Array<Collection>>> {
		const requestOptions = await this.httpGetAssetCollectionsByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => jsonValue.map(CollectionFromJSON));
	}

	/**
	 * Returns all collections of a specific asset.
	 */
	async httpGetAssetCollectionsById(requestParameters: HttpGetAssetCollectionsByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Array<Collection>> {
		const response = await this.httpGetAssetCollectionsByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpGetAssetDownload without sending the request
	 */
	async httpGetAssetDownloadRequestOpts(requestParameters: HttpGetAssetDownloadRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpGetAssetDownload().');
		}

		const queryParameters: any = {};

		if (requestParameters['c'] != null) {
			queryParameters['c'] = requestParameters['c'];
		}

		if (requestParameters['f'] != null) {
			queryParameters['f'] = requestParameters['f'];
		}

		if (requestParameters['portalId'] != null) {
			queryParameters['portal_id'] = requestParameters['portalId'];
		}

		if (requestParameters['key'] != null) {
			queryParameters['key'] = requestParameters['key'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.apiKey) {
			headerParameters['x-functions-key'] = await this.configuration.apiKey('x-functions-key'); // function_key authentication
		}

		let urlPath = `/assets/{id}/download`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint is similar to GetAssetBlob but with ContentDistribution and filename to let browser download the content.
	 */
	async httpGetAssetDownloadRaw(requestParameters: HttpGetAssetDownloadRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<AssetBlob>> {
		const requestOptions = await this.httpGetAssetDownloadRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AssetBlobFromJSON(jsonValue));
	}

	/**
	 * This endpoint is similar to GetAssetBlob but with ContentDistribution and filename to let browser download the content.
	 */
	async httpGetAssetDownload(requestParameters: HttpGetAssetDownloadRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AssetBlob> {
		const response = await this.httpGetAssetDownloadRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpGetAssetRelationsById without sending the request
	 */
	async httpGetAssetRelationsByIdRequestOpts(requestParameters: HttpGetAssetRelationsByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpGetAssetRelationsById().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.apiKey) {
			headerParameters['x-functions-key'] = await this.configuration.apiKey('x-functions-key'); // function_key authentication
		}

		let urlPath = `/assets/{id}/relations`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint returns the asset relations
	 */
	async httpGetAssetRelationsByIdRaw(
		requestParameters: HttpGetAssetRelationsByIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<Array<AssetRelation>>> {
		const requestOptions = await this.httpGetAssetRelationsByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => jsonValue.map(AssetRelationFromJSON));
	}

	/**
	 * This endpoint returns the asset relations
	 */
	async httpGetAssetRelationsById(requestParameters: HttpGetAssetRelationsByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Array<AssetRelation>> {
		const response = await this.httpGetAssetRelationsByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpGetAssetView without sending the request
	 */
	async httpGetAssetViewRequestOpts(requestParameters: HttpGetAssetViewRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpGetAssetView().');
		}

		const queryParameters: any = {};

		if (requestParameters['format'] != null) {
			queryParameters['format'] = requestParameters['format'];
		}

		if (requestParameters['portalId'] != null) {
			queryParameters['portal_id'] = requestParameters['portalId'];
		}

		if (requestParameters['locked'] != null) {
			queryParameters['locked'] = requestParameters['locked'];
		}

		if (requestParameters['uncompleted'] != null) {
			queryParameters['uncompleted'] = requestParameters['uncompleted'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.apiKey) {
			headerParameters['x-functions-key'] = await this.configuration.apiKey('x-functions-key'); // function_key authentication
		}

		let urlPath = `/assets/{id}/view`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint returns the binary directly to the endpoint
	 */
	async httpGetAssetViewRaw(requestParameters: HttpGetAssetViewRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<AssetBlob>> {
		const requestOptions = await this.httpGetAssetViewRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AssetBlobFromJSON(jsonValue));
	}

	/**
	 * This endpoint returns the binary directly to the endpoint
	 */
	async httpGetAssetView(requestParameters: HttpGetAssetViewRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AssetBlob> {
		const response = await this.httpGetAssetViewRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpGetSharedAssetBlob without sending the request
	 */
	async httpGetSharedAssetBlobRequestOpts(requestParameters: HttpGetSharedAssetBlobRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['shareId'] == null) {
			throw new runtime.RequiredError('shareId', 'Required parameter "shareId" was null or undefined when calling httpGetSharedAssetBlob().');
		}

		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpGetSharedAssetBlob().');
		}

		if (requestParameters['format'] == null) {
			throw new runtime.RequiredError('format', 'Required parameter "format" was null or undefined when calling httpGetSharedAssetBlob().');
		}

		const queryParameters: any = {};

		if (requestParameters['shareId'] != null) {
			queryParameters['share_id'] = requestParameters['shareId'];
		}

		if (requestParameters['format'] != null) {
			queryParameters['format'] = requestParameters['format'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		if (requestParameters['ayPassword'] != null) {
			headerParameters['ay-password'] = String(requestParameters['ayPassword']);
		}

		let urlPath = `/assets/{id}/blob`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint checks, if an asset exists, is an image, has original blob, is status active, is part of the shared collection and returns the requested asset blob.
	 */
	async httpGetSharedAssetBlobRaw(requestParameters: HttpGetSharedAssetBlobRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<AssetBlob>> {
		const requestOptions = await this.httpGetSharedAssetBlobRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AssetBlobFromJSON(jsonValue));
	}

	/**
	 * This endpoint checks, if an asset exists, is an image, has original blob, is status active, is part of the shared collection and returns the requested asset blob.
	 */
	async httpGetSharedAssetBlob(requestParameters: HttpGetSharedAssetBlobRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AssetBlob> {
		const response = await this.httpGetSharedAssetBlobRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpImageDynamicEdit without sending the request
	 */
	async httpImageDynamicEditRequestOpts(requestParameters: HttpImageDynamicEditRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpImageDynamicEdit().');
		}

		if (requestParameters['dynamicImageOperation'] == null) {
			throw new runtime.RequiredError('dynamicImageOperation', 'Required parameter "dynamicImageOperation" was null or undefined when calling httpImageDynamicEdit().');
		}

		const queryParameters: any = {};

		if (requestParameters['targetFilename'] != null) {
			queryParameters['target_filename'] = requestParameters['targetFilename'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (this.configuration && this.configuration.apiKey) {
			headerParameters['x-functions-key'] = await this.configuration.apiKey('x-functions-key'); // function_key authentication
		}

		let urlPath = `/assets/{id}/imageedit`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: requestParameters['dynamicImageOperation']!.map(DynamicImageOperationToJSON)
		};
	}

	/**
	 * This endpoint lets you use the entire api of Imagemagick to edit the image.
	 */
	async httpImageDynamicEditRaw(requestParameters: HttpImageDynamicEditRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Blob>> {
		const requestOptions = await this.httpImageDynamicEditRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.BlobApiResponse(response);
	}

	/**
	 * This endpoint lets you use the entire api of Imagemagick to edit the image.
	 */
	async httpImageDynamicEdit(requestParameters: HttpImageDynamicEditRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Blob> {
		const response = await this.httpImageDynamicEditRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpImageDynamicGetFromDownloadId without sending the request
	 */
	async httpImageDynamicGetFromDownloadIdRequestOpts(requestParameters: HttpImageDynamicGetFromDownloadIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpImageDynamicGetFromDownloadId().');
		}

		if (requestParameters['downloadFormatId'] == null) {
			throw new runtime.RequiredError('downloadFormatId', 'Required parameter "downloadFormatId" was null or undefined when calling httpImageDynamicGetFromDownloadId().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.apiKey) {
			headerParameters['x-functions-key'] = await this.configuration.apiKey('x-functions-key'); // function_key authentication
		}

		let urlPath = `/assets/{id}/imageedit/{download_format_id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));
		urlPath = urlPath.replace('{download_format_id}', encodeURIComponent(String(requestParameters['downloadFormatId'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint returns an image with the requested download format applied.
	 */
	async httpImageDynamicGetFromDownloadIdRaw(
		requestParameters: HttpImageDynamicGetFromDownloadIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<Blob>> {
		const requestOptions = await this.httpImageDynamicGetFromDownloadIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.BlobApiResponse(response);
	}

	/**
	 * This endpoint returns an image with the requested download format applied.
	 */
	async httpImageDynamicGetFromDownloadId(requestParameters: HttpImageDynamicGetFromDownloadIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Blob> {
		const response = await this.httpImageDynamicGetFromDownloadIdRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpPutAssetAvailability without sending the request
	 */
	async httpPutAssetAvailabilityRequestOpts(requestParameters: HttpPutAssetAvailabilityRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpPutAssetAvailability().');
		}

		if (requestParameters['assetAvailability'] == null) {
			throw new runtime.RequiredError('assetAvailability', 'Required parameter "assetAvailability" was null or undefined when calling httpPutAssetAvailability().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (this.configuration && this.configuration.apiKey) {
			headerParameters['x-functions-key'] = await this.configuration.apiKey('x-functions-key'); // function_key authentication
		}

		let urlPath = `/assets/{id}/availability`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'PUT',
			headers: headerParameters,
			query: queryParameters,
			body: AssetAvailabilityToJSON(requestParameters['assetAvailability'])
		};
	}

	/**
	 * This endpoint sets the availability of the asset. All properties are put on the asset and replace previous values.To make an asset unavailable set the `availability` property to \'locked\' or set the `available_from` property below the current date. To make it available set empty string to `availability` property or `available_to` property into past.
	 */
	async httpPutAssetAvailabilityRaw(requestParameters: HttpPutAssetAvailabilityRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<AssetAvailability>> {
		const requestOptions = await this.httpPutAssetAvailabilityRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AssetAvailabilityFromJSON(jsonValue));
	}

	/**
	 * This endpoint sets the availability of the asset. All properties are put on the asset and replace previous values.To make an asset unavailable set the `availability` property to \'locked\' or set the `available_from` property below the current date. To make it available set empty string to `availability` property or `available_to` property into past.
	 */
	async httpPutAssetAvailability(requestParameters: HttpPutAssetAvailabilityRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AssetAvailability> {
		const response = await this.httpPutAssetAvailabilityRaw(requestParameters, initOverrides);
		return await response.value();
	}
}
