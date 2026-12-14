/* tslint:disable */
/* eslint-disable */
/**
 * Agravity OpenAPI Documentation - Public Functions
 * <p>The Agravity Public API provides comprehensive access to digital asset management functionality for technical integrations, portals, and third-party applications. These endpoints are designed for programmatic access with API key authentication.</p><br/><h2>Access &amp; Security</h2><br/><b>API key is required to access these endpoints.</b><br/><ul><li>API Key Authentication - Each request requires a valid API key in headers or parameters</li><li>Portal-Aware - Many endpoints support portal context for multi-tenant scenarios</li><li>Service-to-Service Communication - Designed for backend-to-backend integrations</li><li>Stable &amp; Versioned - Public API versioning ensures backward compatibility</li></ul><h2>Core Features &amp; Operations</h2><ul><li><strong>Asset Management</strong> - Create, retrieve, update assets with full metadata support; manage versions and publish assets</li><li><strong>Collection Management</strong> - Create and organize collections hierarchically; retrieve collection type definitions and structures</li><li><strong>Asset Operations</strong> - Retrieve asset blobs (thumbnails, optimized, original); rotate and resize images; find similar assets using AI reverse search</li><li><strong>Image Editing</strong> - Apply transformations to images with advanced parameters (resize, crop, filter, color space, DPI, quality, depth)</li><li><strong>Asset Publishing</strong> - Publish assets to various targets (Vimeo, CDN); manage published asset information</li><li><strong>Asset Versioning</strong> - Create, restore, and manage asset versions; track version history with descriptions</li><li><strong>Asset Relations</strong> - Create and manage relationships between assets with hierarchical or standard relations; organize assets into logical groups</li><li><strong>Asset Relation Types</strong> - Retrieve relation type definitions including hierarchical, sequential, and unique-per-asset configurations</li><li><strong>Full-Text Search</strong> - Search assets and collections with advanced filtering, facets, and sorting capabilities</li><li><strong>Collection Sharing</strong> - Create shared collections with expiration dates, password protection, and download limits</li><li><strong>Quick Shares</strong> - Create quick share links for rapid asset sharing with expiration management</li><li><strong>Portals</strong> - Full portal management with authentication, custom theming, and asset filtering</li><li><strong>Secure Upload</strong> - Secure file upload endpoints with validation and SAS token generation</li><li><strong>Download Management</strong> - Create ZIP packages of assets with format specifications; track download progress</li><li><strong>Download Formats</strong> - Define and apply custom image transformations and optimizations for downloads</li><li><strong>Authentication</strong> - Generate SAS tokens for container write access; retrieve user information</li><li><strong>Configuration</strong> - Access frontend configuration values and system settings</li><li><strong>Helper Tools</strong> - Get searchable items, filterable items, user-defined lists, and static defined lists</li><li><strong>Translations</strong> - Retrieve translations for all entities in multiple languages</li><li><strong>Deleted Entities Tracking</strong> - Track deleted assets, collections, and other entities by date</li></ul><h2>Available Endpoints by Category</h2><ul><li><strong>Asset Management</strong> - /assets, /assets/{id}, /assetsupload</li><li><strong>Asset Relations</strong> - /assetrelations, /assetrelations/{id} (create, read, update, delete asset relationships)</li><li><strong>Asset Relation Types</strong> - /assetrelationtypes, /assetrelationtypes/{id} (retrieve relation type definitions and configurations)</li><li><strong>Asset Operations</strong> - /assets/{id}/blobs, /assets/{id}/collections, /assets/{id}/tocollection, /assets/{id}/download, /assets/{id}/resize, /assets/{id}/imageedit, /assets/{id}/availability</li><li><strong>Asset Publishing</strong> - /assets/{id}/publish, /assets/{id}/publish/{pid}</li><li><strong>Asset Versioning</strong> - /assets/{id}/versions, /assets/{id}/versionsupload, /assets/{id}/versions/{vNr}/restore</li><li><strong>AI Operations</strong> - /ai/reverseassetsearch (find similar assets using image)</li><li><strong>Collection Management</strong> - /collections, /collections/{id}, /collections/{id}/ancestors, /collections/{id}/descendants, /collections/{id}/previews, /collectionsbynames</li><li><strong>Collection Types</strong> - /collectiontypes, /collectiontypes/{id}, /collectiontypesitems</li><li><strong>Search</strong> - /search, /search/facet, /searchadmin/status</li><li><strong>Saved Searches</strong> - /savedsearches</li><li><strong>Collection Sharing</strong> - /shared/{id}, /shared/{id}/zip, /quickshares/{id}</li><li><strong>Secure Upload</strong> - /secureupload/{id}, /secureupload/{id}/upload</li><li><strong>Portal Management</strong> - /portals/{id}, /portals/{id}/config, /portals/{id}/zip, /portals/{id}/assetids, /portalsenhancetoken, /portalssaveuserattributes</li><li><strong>Authentication</strong> - /auth/containerwrite/{containerName}, /auth/inbox, /auth/users/{id}</li><li><strong>Download Formats</strong> - /downloadformats, /downloadformats-shared</li><li><strong>Configuration</strong> - /config/frontend</li><li><strong>Static Defined Lists</strong> - /staticdefinedlists, /staticdefinedlists/{id}</li><li><strong>User-Defined Lists</strong> - /helper/userdefinedlists</li><li><strong>Helper Tools</strong> - /helper/searchableitemnames, /helper/searchableitems, /helper/filterableitems</li><li><strong>Translations</strong> - /translations/{id}, /translations/{id}/{property}, /translations/{id}/custom/{customField}</li><li><strong>Web App Data</strong> - /webappdata/{id}, /data/collectiontype/{id}</li><li><strong>Workspace Management</strong> - /workspaces, /workspaces/{id}</li><li><strong>General</strong> - /version, /deleted, /durable/{instanceId}, /public/view, /signalr/negotiate</li></ul><h2>Typical Use Cases</h2><ul><li>E-commerce platforms - Product image management and dynamic optimization</li><li>Marketing automation - Asset distribution across channels with version control</li><li>Portal systems - Multi-tenant asset galleries with custom theming and permissions</li><li>Headless CMS integration - Content delivery with dynamic transformations</li><li>Mobile applications - Asset retrieval with mobile-optimized formats</li><li>AI-powered workflows - Reverse image search and automatic metadata generation</li><li>Asset sharing platforms - Secure sharing with expiration and password protection</li><li>Digital distribution - ZIP creation and bulk download management</li><li>Multi-language content - Translation management across all assets and collections</li><li>Real-time monitoring - Deletion tracking and version history auditing</li></ul><h2>Key Capabilities</h2><ul><li>Full CRUD operations on assets, collections, and related entities</li><li>Asset relationship management with hierarchical and standard relations</li><li>Advanced image transformation with ImageMagick integration</li><li>AI-powered reverse image search for asset discovery</li><li>Multi-language support with translation dictionaries</li><li>Granular permission control and role-based access</li><li>Portal creation with custom authentication and theming</li><li>Hierarchical collection organization with dynamic filtering</li><li>Real-time search with faceted navigation and advanced filtering</li><li>Secure sharing with expiration and password protection</li><li>Blob storage integration with SAS token generation</li><li>Comprehensive asset versioning and restoration</li><li>SignalR support for real-time notifications</li></ul><h2>Authentication &amp; Authorization</h2><p>All endpoints (except public share endpoints) require API key authentication. The API key can be provided:</p><ul><li>As query parameter: ?code=YOUR_API_KEY</li><li>As header: x-functions-key: YOUR_API_KEY</li></ul><p>Portal endpoints may have additional authentication methods (OAuth, Azure AD, Auth0, password) depending on portal configuration.</p><h2>Support</h2><p>For technical support or integration questions, contact <a href=\"mailto:support@agravity.io\">support@agravity.io</a> or visit <a href=\"https://agravity.io\">https://agravity.io</a>.</p><br/><p>Copyright © Agravity GmbH 2026. All Rights Reserved</p>
 *
 * Contact: support@agravity.io
 *
 * NOTE: This class is auto generated by OpenAPI Generator (https://openapi-generator.tech).
 * https://openapi-generator.tech
 * Do not edit the class manually.
 */

import * as runtime from '../runtime';
import { type AgravityErrorResponse, AgravityErrorResponseFromJSON, AgravityErrorResponseToJSON } from '../models/AgravityErrorResponse';
import { type AzSearchOptions, AzSearchOptionsFromJSON, AzSearchOptionsToJSON } from '../models/AzSearchOptions';
import { type SearchAdminStatus, SearchAdminStatusFromJSON, SearchAdminStatusToJSON } from '../models/SearchAdminStatus';
import { type SearchFacet, SearchFacetFromJSON, SearchFacetToJSON } from '../models/SearchFacet';
import { type SearchResult, SearchResultFromJSON, SearchResultToJSON } from '../models/SearchResult';

export interface HttpGetSearchFacetByNameRequest {
	/**
	 * The name of the facet.
	 */
	name: string;
	/**
	 * The search string which should be found.
	 */
	s: string;
	/**
	 * Limits the result on all collections from the given collectiontypeid parameter.
	 */
	collectiontypeid?: string;
	/**
	 * Limits the result on collection id (and siblings). Will be overwritten by collectiontypeid parameter.
	 */
	collectionid?: string;
	/**
	 * Limits the result on all collection types of the given workspace. Overwritten by collectiontypeid or collectionid parameter.
	 */
	workspaceid?: string;
	/**
	 * Two modes supported: "any" or "all" search terms should be applied. (Only if Azure Search is enabled)
	 */
	mode?: string;
	/**
	 * Key value filter for filterable strings and string collections separated by special ',,,'. For date or numbers "<", "=" and ">" are possible. Mode influences AND (all) and OR (any) of all filters. Multiple filters are separated by semicolons. (Only if Azure Search is enabled)
	 */
	filter?: string;
	/**
	 * Colon separated key value filter for additional scopes. It applies the same conventions as for filter parameter.
	 */
	scopefilter?: string;
	/**
	 * Comma separated values list with all ids which should be returned.
	 */
	ids?: string;
	/**
	 * If the search should be redirected to a specific portal.
	 */
	portalId?: string;
}

export interface HttpGlobalSearchRequest {
	/**
	 * The search string which should be found.
	 */
	s: string;
	/**
	 * How many results should be returend. 0 is backend configuration limit.
	 */
	limit?: number;
	/**
	 * (default: 0) - Used for paging - how many items should be skipped before next limit results will be fetched.
	 */
	skip?: number;
	/**
	 * Limits the result on all collections from the given collectiontypeid parameter.
	 */
	collectiontypeid?: string;
	/**
	 * Limits the result on collection id (and siblings). Will be overwritten by collectiontypeid parameter.
	 */
	collectionid?: string;
	/**
	 * Limits the result on all collection types of the given workspace. Overwritten by collectiontypeid or collectionid parameter.
	 */
	workspaceid?: string;
	/**
	 * Two modes supported: "any" or "all" search terms should be applied. (Only if Azure Search is enabled)
	 */
	mode?: string;
	/**
	 * This will expose the thumbnail asset blob incl. URL with SAS Token.
	 */
	expose?: boolean;
	/**
	 * Colon separated key value filter for filterable strings and string collections. For date or numbers "<", "=" and ">" are possible. Mode influences AND (all) and OR (any) of all filters. Multiple filters are separated by semicolons. (Only if Azure Search is enabled)
	 */
	filter?: string;
	/**
	 * Search Broadness: Can be 0, 1 or 2. (0 is the most exact search, 2 is the broadest search) (1, 2 is with AI)
	 */
	broadness?: number;
	/**
	 * The ID of the relation which this search is limited to. (Only the assets in this relation are returend)
	 */
	relId?: string;
	/**
	 * Colon separated key value filter for additional scopes. It applies the same conventions as for filter parameter.
	 */
	scopefilter?: string;
	/**
	 * Sortable fields can be used. For descendant sorting use leading "!". (Only if Azure Search is enabled)
	 */
	orderby?: string;
	/**
	 * Comma separated values list with all ids which should be returned.
	 */
	ids?: string;
	/**
	 * If the search should be redirected to a specific portal.
	 */
	portalId?: string;
	/**
	 * When default language should be returned and the translation dictionary is delivered. (Ignores the "Accept-Language" header)
	 */
	translations?: boolean;
	/**
	 * The requested language of the response. If not matching it falls back to default language.
	 */
	acceptLanguage?: string;
}

export interface HttpGlobalSearchPostRequest {
	/**
	 *
	 */
	azSearchOptions: AzSearchOptions;
	/**
	 * When default language should be returned and the translation dictionary is delivered. (Ignores the "Accept-Language" header)
	 */
	translations?: boolean;
	/**
	 * The requested language of the response. If not matching it falls back to default language.
	 */
	acceptLanguage?: string;
	/**
	 * This will expose the thumbnail asset blob incl. URL with SAS Token.
	 */
	expose?: boolean;
}

export interface HttpSearchAdminGetStatusRequest {
	/**
	 * If the search should be redirected to a specific portal.
	 */
	portalId?: string;
}

/**
 *
 */
export class PublicSearchManagementApi extends runtime.BaseAPI {
	/**
	 * Creates request options for httpGetSearchFacetByName without sending the request
	 */
	async httpGetSearchFacetByNameRequestOpts(requestParameters: HttpGetSearchFacetByNameRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['name'] == null) {
			throw new runtime.RequiredError('name', 'Required parameter "name" was null or undefined when calling httpGetSearchFacetByName().');
		}

		if (requestParameters['s'] == null) {
			throw new runtime.RequiredError('s', 'Required parameter "s" was null or undefined when calling httpGetSearchFacetByName().');
		}

		const queryParameters: any = {};

		if (requestParameters['name'] != null) {
			queryParameters['name'] = requestParameters['name'];
		}

		if (requestParameters['s'] != null) {
			queryParameters['s'] = requestParameters['s'];
		}

		if (requestParameters['collectiontypeid'] != null) {
			queryParameters['collectiontypeid'] = requestParameters['collectiontypeid'];
		}

		if (requestParameters['collectionid'] != null) {
			queryParameters['collectionid'] = requestParameters['collectionid'];
		}

		if (requestParameters['workspaceid'] != null) {
			queryParameters['workspaceid'] = requestParameters['workspaceid'];
		}

		if (requestParameters['mode'] != null) {
			queryParameters['mode'] = requestParameters['mode'];
		}

		if (requestParameters['filter'] != null) {
			queryParameters['filter'] = requestParameters['filter'];
		}

		if (requestParameters['scopefilter'] != null) {
			queryParameters['scopefilter'] = requestParameters['scopefilter'];
		}

		if (requestParameters['ids'] != null) {
			queryParameters['ids'] = requestParameters['ids'];
		}

		if (requestParameters['portalId'] != null) {
			queryParameters['portal_id'] = requestParameters['portalId'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.apiKey) {
			headerParameters['x-functions-key'] = await this.configuration.apiKey('x-functions-key'); // function_key authentication
		}

		let urlPath = `/search/facet`;

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint returns one facet based on the search parameters.
	 */
	async httpGetSearchFacetByNameRaw(requestParameters: HttpGetSearchFacetByNameRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<SearchFacet>> {
		const requestOptions = await this.httpGetSearchFacetByNameRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => SearchFacetFromJSON(jsonValue));
	}

	/**
	 * This endpoint returns one facet based on the search parameters.
	 */
	async httpGetSearchFacetByName(requestParameters: HttpGetSearchFacetByNameRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<SearchFacet> {
		const response = await this.httpGetSearchFacetByNameRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpGlobalSearch without sending the request
	 */
	async httpGlobalSearchRequestOpts(requestParameters: HttpGlobalSearchRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['s'] == null) {
			throw new runtime.RequiredError('s', 'Required parameter "s" was null or undefined when calling httpGlobalSearch().');
		}

		const queryParameters: any = {};

		if (requestParameters['s'] != null) {
			queryParameters['s'] = requestParameters['s'];
		}

		if (requestParameters['limit'] != null) {
			queryParameters['limit'] = requestParameters['limit'];
		}

		if (requestParameters['skip'] != null) {
			queryParameters['skip'] = requestParameters['skip'];
		}

		if (requestParameters['collectiontypeid'] != null) {
			queryParameters['collectiontypeid'] = requestParameters['collectiontypeid'];
		}

		if (requestParameters['collectionid'] != null) {
			queryParameters['collectionid'] = requestParameters['collectionid'];
		}

		if (requestParameters['workspaceid'] != null) {
			queryParameters['workspaceid'] = requestParameters['workspaceid'];
		}

		if (requestParameters['mode'] != null) {
			queryParameters['mode'] = requestParameters['mode'];
		}

		if (requestParameters['expose'] != null) {
			queryParameters['expose'] = requestParameters['expose'];
		}

		if (requestParameters['filter'] != null) {
			queryParameters['filter'] = requestParameters['filter'];
		}

		if (requestParameters['broadness'] != null) {
			queryParameters['broadness'] = requestParameters['broadness'];
		}

		if (requestParameters['relId'] != null) {
			queryParameters['rel_id'] = requestParameters['relId'];
		}

		if (requestParameters['scopefilter'] != null) {
			queryParameters['scopefilter'] = requestParameters['scopefilter'];
		}

		if (requestParameters['orderby'] != null) {
			queryParameters['orderby'] = requestParameters['orderby'];
		}

		if (requestParameters['ids'] != null) {
			queryParameters['ids'] = requestParameters['ids'];
		}

		if (requestParameters['portalId'] != null) {
			queryParameters['portal_id'] = requestParameters['portalId'];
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

		let urlPath = `/search`;

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint returns a configured max amount of results for search terms using query parameters.
	 */
	async httpGlobalSearchRaw(requestParameters: HttpGlobalSearchRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<SearchResult>> {
		const requestOptions = await this.httpGlobalSearchRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => SearchResultFromJSON(jsonValue));
	}

	/**
	 * This endpoint returns a configured max amount of results for search terms using query parameters.
	 */
	async httpGlobalSearch(requestParameters: HttpGlobalSearchRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<SearchResult> {
		const response = await this.httpGlobalSearchRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpGlobalSearchPost without sending the request
	 */
	async httpGlobalSearchPostRequestOpts(requestParameters: HttpGlobalSearchPostRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['azSearchOptions'] == null) {
			throw new runtime.RequiredError('azSearchOptions', 'Required parameter "azSearchOptions" was null or undefined when calling httpGlobalSearchPost().');
		}

		const queryParameters: any = {};

		if (requestParameters['translations'] != null) {
			queryParameters['translations'] = requestParameters['translations'];
		}

		if (requestParameters['expose'] != null) {
			queryParameters['expose'] = requestParameters['expose'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (requestParameters['acceptLanguage'] != null) {
			headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
		}

		if (this.configuration && this.configuration.apiKey) {
			headerParameters['x-functions-key'] = await this.configuration.apiKey('x-functions-key'); // function_key authentication
		}

		let urlPath = `/search`;

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: AzSearchOptionsToJSON(requestParameters['azSearchOptions'])
		};
	}

	/**
	 * This endpoint returns a configured max amount of results for search options in the request body.
	 */
	async httpGlobalSearchPostRaw(requestParameters: HttpGlobalSearchPostRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<SearchResult>> {
		const requestOptions = await this.httpGlobalSearchPostRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => SearchResultFromJSON(jsonValue));
	}

	/**
	 * This endpoint returns a configured max amount of results for search options in the request body.
	 */
	async httpGlobalSearchPost(requestParameters: HttpGlobalSearchPostRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<SearchResult> {
		const response = await this.httpGlobalSearchPostRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpSearchAdminGetStatus without sending the request
	 */
	async httpSearchAdminGetStatusRequestOpts(requestParameters: HttpSearchAdminGetStatusRequest): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		if (requestParameters['portalId'] != null) {
			queryParameters['portal_id'] = requestParameters['portalId'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.apiKey) {
			headerParameters['x-functions-key'] = await this.configuration.apiKey('x-functions-key'); // function_key authentication
		}

		let urlPath = `/searchadmin/status`;

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint gives the status about the index and indexer.
	 */
	async httpSearchAdminGetStatusRaw(requestParameters: HttpSearchAdminGetStatusRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<SearchAdminStatus>> {
		const requestOptions = await this.httpSearchAdminGetStatusRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => SearchAdminStatusFromJSON(jsonValue));
	}

	/**
	 * This endpoint gives the status about the index and indexer.
	 */
	async httpSearchAdminGetStatus(requestParameters: HttpSearchAdminGetStatusRequest = {}, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<SearchAdminStatus> {
		const response = await this.httpSearchAdminGetStatusRaw(requestParameters, initOverrides);
		return await response.value();
	}
}
