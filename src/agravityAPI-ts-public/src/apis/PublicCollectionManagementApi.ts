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
import { type Collection, CollectionFromJSON, CollectionToJSON } from '../models/Collection';
import { type EntityListResult, EntityListResultFromJSON, EntityListResultToJSON } from '../models/EntityListResult';
import { type EntityNamesRequest, EntityNamesRequestFromJSON, EntityNamesRequestToJSON } from '../models/EntityNamesRequest';

export interface HttpCollectionsCreateRequest {
	/**
	 * The ID of the collection type where this collections should be assigned.
	 */
	collectiontypeid: string;
	/**
	 *
	 */
	collection: Collection;
	/**
	 * The requested language of the response. If not matching it falls back to default language.
	 */
	acceptLanguage?: string;
}

export interface HttpCollectionsGetRequest {
	/**
	 * The ID of the collection type where these collections should come from.
	 */
	collectiontypeid: string;
	/**
	 * The hierarchy level of collections which should be returned.
	 */
	level?: number;
	/**
	 * The ID of the parent collection which should be queried. (No collectiontypeid is required)
	 */
	parentid?: string;
	/**
	 * This limits the fields which are returned, separated by comma (',').
	 */
	fields?: string;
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

export interface HttpCollectionsGetByIdRequest {
	/**
	 * The ID of the collection.
	 */
	id: string;
	/**
	 * This limits the fields which are returned, separated by comma (',').
	 */
	fields?: string;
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

export interface HttpCollectionsGetDescendantsTreeOfIdRequest {
	/**
	 * The ID of the collection.
	 */
	id: string;
	/**
	 * When default language should be returned and the translation dictionary is delivered. (Ignores the "Accept-Language" header)
	 */
	translations?: boolean;
	/**
	 * The requested language of the response. If not matching it falls back to default language.
	 */
	acceptLanguage?: string;
}

export interface HttpCollectionsGetTreeAncestorsOfIdRequest {
	/**
	 * The ID of the collection.
	 */
	id: string;
	/**
	 * When default language should be returned and the translation dictionary is delivered. (Ignores the "Accept-Language" header)
	 */
	translations?: boolean;
	/**
	 * The requested language of the response. If not matching it falls back to default language.
	 */
	acceptLanguage?: string;
}

export interface HttpGetCollectionPreviewsByIdRequest {
	/**
	 * The ID of the collection.
	 */
	id: string;
}

export interface HttpPublicCollectionsDeleteByIdRequest {
	/**
	 * The ID of the collection.
	 */
	id: string;
	/**
	 * If this is true the assigned assets are set to delete as well.
	 */
	deleteassets?: boolean;
}

export interface HttpPublicCollectionsUpdateByIdRequest {
	/**
	 * The ID of the collection.
	 */
	id: string;
	/**
	 *
	 */
	collection: Collection;
	/**
	 * The requested language of the response. If not matching it falls back to default language.
	 */
	acceptLanguage?: string;
}

export interface HttpPublicPostCollectionsGetByNamesRequest {
	/**
	 *
	 */
	entityNamesRequest: EntityNamesRequest;
}

/**
 *
 */
export class PublicCollectionManagementApi extends runtime.BaseAPI {
	/**
	 * Creates request options for httpCollectionsCreate without sending the request
	 */
	async httpCollectionsCreateRequestOpts(requestParameters: HttpCollectionsCreateRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['collectiontypeid'] == null) {
			throw new runtime.RequiredError('collectiontypeid', 'Required parameter "collectiontypeid" was null or undefined when calling httpCollectionsCreate().');
		}

		if (requestParameters['collection'] == null) {
			throw new runtime.RequiredError('collection', 'Required parameter "collection" was null or undefined when calling httpCollectionsCreate().');
		}

		const queryParameters: any = {};

		if (requestParameters['collectiontypeid'] != null) {
			queryParameters['collectiontypeid'] = requestParameters['collectiontypeid'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (requestParameters['acceptLanguage'] != null) {
			headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
		}

		if (this.configuration && this.configuration.apiKey) {
			headerParameters['x-functions-key'] = await this.configuration.apiKey('x-functions-key'); // function_key authentication
		}

		let urlPath = `/collections`;

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: CollectionToJSON(requestParameters['collection'])
		};
	}

	/**
	 * This endpoint creates a unique collection ID and adds the information to the database.
	 */
	async httpCollectionsCreateRaw(requestParameters: HttpCollectionsCreateRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Collection>> {
		const requestOptions = await this.httpCollectionsCreateRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => CollectionFromJSON(jsonValue));
	}

	/**
	 * This endpoint creates a unique collection ID and adds the information to the database.
	 */
	async httpCollectionsCreate(requestParameters: HttpCollectionsCreateRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Collection> {
		const response = await this.httpCollectionsCreateRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpCollectionsGet without sending the request
	 */
	async httpCollectionsGetRequestOpts(requestParameters: HttpCollectionsGetRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['collectiontypeid'] == null) {
			throw new runtime.RequiredError('collectiontypeid', 'Required parameter "collectiontypeid" was null or undefined when calling httpCollectionsGet().');
		}

		const queryParameters: any = {};

		if (requestParameters['collectiontypeid'] != null) {
			queryParameters['collectiontypeid'] = requestParameters['collectiontypeid'];
		}

		if (requestParameters['level'] != null) {
			queryParameters['level'] = requestParameters['level'];
		}

		if (requestParameters['parentid'] != null) {
			queryParameters['parentid'] = requestParameters['parentid'];
		}

		if (requestParameters['fields'] != null) {
			queryParameters['fields'] = requestParameters['fields'];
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

		let urlPath = `/collections`;

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This lists all the collections which are stored in the database and not deleted (status \"A\"). This will include all specific properties from collection type.
	 */
	async httpCollectionsGetRaw(requestParameters: HttpCollectionsGetRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Array<Collection>>> {
		const requestOptions = await this.httpCollectionsGetRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => jsonValue.map(CollectionFromJSON));
	}

	/**
	 * This lists all the collections which are stored in the database and not deleted (status \"A\"). This will include all specific properties from collection type.
	 */
	async httpCollectionsGet(requestParameters: HttpCollectionsGetRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Array<Collection>> {
		const response = await this.httpCollectionsGetRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpCollectionsGetById without sending the request
	 */
	async httpCollectionsGetByIdRequestOpts(requestParameters: HttpCollectionsGetByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpCollectionsGetById().');
		}

		const queryParameters: any = {};

		if (requestParameters['fields'] != null) {
			queryParameters['fields'] = requestParameters['fields'];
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

		let urlPath = `/collections/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * Returns one single collection (from ID). This will include all specific properties from collection type.
	 */
	async httpCollectionsGetByIdRaw(requestParameters: HttpCollectionsGetByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Collection>> {
		const requestOptions = await this.httpCollectionsGetByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => CollectionFromJSON(jsonValue));
	}

	/**
	 * Returns one single collection (from ID). This will include all specific properties from collection type.
	 */
	async httpCollectionsGetById(requestParameters: HttpCollectionsGetByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Collection> {
		const response = await this.httpCollectionsGetByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpCollectionsGetDescendantsTreeOfId without sending the request
	 */
	async httpCollectionsGetDescendantsTreeOfIdRequestOpts(requestParameters: HttpCollectionsGetDescendantsTreeOfIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpCollectionsGetDescendantsTreeOfId().');
		}

		const queryParameters: any = {};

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

		let urlPath = `/collections/{id}/descendants`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * Get the complete tree of descendants from a single collection.
	 */
	async httpCollectionsGetDescendantsTreeOfIdRaw(
		requestParameters: HttpCollectionsGetDescendantsTreeOfIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<Array<Collection>>> {
		const requestOptions = await this.httpCollectionsGetDescendantsTreeOfIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => jsonValue.map(CollectionFromJSON));
	}

	/**
	 * Get the complete tree of descendants from a single collection.
	 */
	async httpCollectionsGetDescendantsTreeOfId(
		requestParameters: HttpCollectionsGetDescendantsTreeOfIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<Array<Collection>> {
		const response = await this.httpCollectionsGetDescendantsTreeOfIdRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpCollectionsGetTreeAncestorsOfId without sending the request
	 */
	async httpCollectionsGetTreeAncestorsOfIdRequestOpts(requestParameters: HttpCollectionsGetTreeAncestorsOfIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpCollectionsGetTreeAncestorsOfId().');
		}

		const queryParameters: any = {};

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

		let urlPath = `/collections/{id}/ancestors`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * Get the complete tree of ancestors from a single collection.
	 */
	async httpCollectionsGetTreeAncestorsOfIdRaw(
		requestParameters: HttpCollectionsGetTreeAncestorsOfIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<Array<Collection>>> {
		const requestOptions = await this.httpCollectionsGetTreeAncestorsOfIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => jsonValue.map(CollectionFromJSON));
	}

	/**
	 * Get the complete tree of ancestors from a single collection.
	 */
	async httpCollectionsGetTreeAncestorsOfId(requestParameters: HttpCollectionsGetTreeAncestorsOfIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Array<Collection>> {
		const response = await this.httpCollectionsGetTreeAncestorsOfIdRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpGetCollectionPreviewsById without sending the request
	 */
	async httpGetCollectionPreviewsByIdRequestOpts(requestParameters: HttpGetCollectionPreviewsByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpGetCollectionPreviewsById().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.apiKey) {
			headerParameters['x-functions-key'] = await this.configuration.apiKey('x-functions-key'); // function_key authentication
		}

		let urlPath = `/collections/{id}/previews`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint returns a generated thumbnail as a preview of the containing assets.
	 */
	async httpGetCollectionPreviewsByIdRaw(requestParameters: HttpGetCollectionPreviewsByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<string>> {
		const requestOptions = await this.httpGetCollectionPreviewsByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		if (this.isJsonMime(response.headers.get('content-type'))) {
			return new runtime.JSONApiResponse<string>(response);
		} else {
			return new runtime.TextApiResponse(response) as any;
		}
	}

	/**
	 * This endpoint returns a generated thumbnail as a preview of the containing assets.
	 */
	async httpGetCollectionPreviewsById(requestParameters: HttpGetCollectionPreviewsByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<string> {
		const response = await this.httpGetCollectionPreviewsByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpPublicCollectionsDeleteById without sending the request
	 */
	async httpPublicCollectionsDeleteByIdRequestOpts(requestParameters: HttpPublicCollectionsDeleteByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpPublicCollectionsDeleteById().');
		}

		const queryParameters: any = {};

		if (requestParameters['deleteassets'] != null) {
			queryParameters['deleteassets'] = requestParameters['deleteassets'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.apiKey) {
			headerParameters['x-functions-key'] = await this.configuration.apiKey('x-functions-key'); // function_key authentication
		}

		let urlPath = `/collections/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'DELETE',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint deletes the collection with the given ID (and their siblings).
	 */
	async httpPublicCollectionsDeleteByIdRaw(
		requestParameters: HttpPublicCollectionsDeleteByIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<void>> {
		const requestOptions = await this.httpPublicCollectionsDeleteByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.VoidApiResponse(response);
	}

	/**
	 * This endpoint deletes the collection with the given ID (and their siblings).
	 */
	async httpPublicCollectionsDeleteById(requestParameters: HttpPublicCollectionsDeleteByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<void> {
		await this.httpPublicCollectionsDeleteByIdRaw(requestParameters, initOverrides);
	}

	/**
	 * Creates request options for httpPublicCollectionsUpdateById without sending the request
	 */
	async httpPublicCollectionsUpdateByIdRequestOpts(requestParameters: HttpPublicCollectionsUpdateByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpPublicCollectionsUpdateById().');
		}

		if (requestParameters['collection'] == null) {
			throw new runtime.RequiredError('collection', 'Required parameter "collection" was null or undefined when calling httpPublicCollectionsUpdateById().');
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

		let urlPath = `/collections/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: CollectionToJSON(requestParameters['collection'])
		};
	}

	/**
	 * This endpoint updates the collection. Specific properties could be updated.
	 */
	async httpPublicCollectionsUpdateByIdRaw(
		requestParameters: HttpPublicCollectionsUpdateByIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<Collection>> {
		const requestOptions = await this.httpPublicCollectionsUpdateByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => CollectionFromJSON(jsonValue));
	}

	/**
	 * This endpoint updates the collection. Specific properties could be updated.
	 */
	async httpPublicCollectionsUpdateById(requestParameters: HttpPublicCollectionsUpdateByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Collection> {
		const response = await this.httpPublicCollectionsUpdateByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpPublicPostCollectionsGetByNames without sending the request
	 */
	async httpPublicPostCollectionsGetByNamesRequestOpts(requestParameters: HttpPublicPostCollectionsGetByNamesRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['entityNamesRequest'] == null) {
			throw new runtime.RequiredError('entityNamesRequest', 'Required parameter "entityNamesRequest" was null or undefined when calling httpPublicPostCollectionsGetByNames().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (this.configuration && this.configuration.apiKey) {
			headerParameters['x-functions-key'] = await this.configuration.apiKey('x-functions-key'); // function_key authentication
		}

		let urlPath = `/collectionsbynames`;

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: EntityNamesRequestToJSON(requestParameters['entityNamesRequest'])
		};
	}

	/**
	 * This endpoint fetches all collections based on names which comes from an array inside the POST request body and return another list of EntityIdName objects and an array of strings with the names which could not be found.
	 */
	async httpPublicPostCollectionsGetByNamesRaw(
		requestParameters: HttpPublicPostCollectionsGetByNamesRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<EntityListResult>> {
		const requestOptions = await this.httpPublicPostCollectionsGetByNamesRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => EntityListResultFromJSON(jsonValue));
	}

	/**
	 * This endpoint fetches all collections based on names which comes from an array inside the POST request body and return another list of EntityIdName objects and an array of strings with the names which could not be found.
	 */
	async httpPublicPostCollectionsGetByNames(requestParameters: HttpPublicPostCollectionsGetByNamesRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<EntityListResult> {
		const response = await this.httpPublicPostCollectionsGetByNamesRaw(requestParameters, initOverrides);
		return await response.value();
	}
}
