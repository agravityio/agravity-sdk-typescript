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
import { type AgravityInfoResponse, AgravityInfoResponseFromJSON, AgravityInfoResponseToJSON } from '../models/AgravityInfoResponse';
import { type AzSearchOptions, AzSearchOptionsFromJSON, AzSearchOptionsToJSON } from '../models/AzSearchOptions';
import { type SearchAdminStatus, SearchAdminStatusFromJSON, SearchAdminStatusToJSON } from '../models/SearchAdminStatus';
import { type SearchFacet, SearchFacetFromJSON, SearchFacetToJSON } from '../models/SearchFacet';
import { type SearchResult, SearchResultFromJSON, SearchResultToJSON } from '../models/SearchResult';

export interface HttpAzureDeleteSearchCompletelyRequest {
	/**
	 * If the search should be redirected to a specific portal.
	 */
	portalId?: string;
}

export interface HttpAzureRecreateGlobalIndexRequest {
	/**
	 * If the search should be redirected to a specific portal.
	 */
	portalId?: string;
}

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
	 * Key value filter for filterable strings and string collections separated by special ',,,'. For date or numbers "<", "=" and ">" are possible. Mode influences AND (all) and OR (any) of all filters. Multiple filters are separated by semicolons. (Only if Azure Search is enabled)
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

export interface HttpPatchCleanSearchFromDeletedAssetsRequest {
	/**
	 * If the search should be redirected to a specific portal.
	 */
	portalId?: string;
}

export interface HttpPatchReIndexAssetsRequest {
	/**
	 * The ID of the entity (collection type, collection or asset).
	 */
	id: string;
}

export interface HttpSearchAdminGetStatusRequest {
	/**
	 * If the search should be redirected to a specific portal.
	 */
	portalId?: string;
	/**
	 * If all information is needed (incl. datasource, etc.).
	 */
	full?: boolean;
}

export interface HttpSearchAdminRunRequest {
	/**
	 * If the a specific portal should be run.
	 */
	portalId?: string;
}

/**
 *
 */
export class SearchManagementApi extends runtime.BaseAPI {
	/**
	 * Creates request options for httpAzureDeleteSearchCompletely without sending the request
	 */
	async httpAzureDeleteSearchCompletelyRequestOpts(requestParameters: HttpAzureDeleteSearchCompletelyRequest): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		if (requestParameters['portalId'] != null) {
			queryParameters['portal_id'] = requestParameters['portalId'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/searchadmin/delete`;

		return {
			path: urlPath,
			method: 'PATCH',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint deletes the index, indexes and data source connection. Has to be recreated with recreate endpoint.
	 */
	async httpAzureDeleteSearchCompletelyRaw(
		requestParameters: HttpAzureDeleteSearchCompletelyRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<AgravityInfoResponse>> {
		const requestOptions = await this.httpAzureDeleteSearchCompletelyRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AgravityInfoResponseFromJSON(jsonValue));
	}

	/**
	 * This endpoint deletes the index, indexes and data source connection. Has to be recreated with recreate endpoint.
	 */
	async httpAzureDeleteSearchCompletely(requestParameters: HttpAzureDeleteSearchCompletelyRequest = {}, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AgravityInfoResponse> {
		const response = await this.httpAzureDeleteSearchCompletelyRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpAzureRecreateGlobalIndex without sending the request
	 */
	async httpAzureRecreateGlobalIndexRequestOpts(requestParameters: HttpAzureRecreateGlobalIndexRequest): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		if (requestParameters['portalId'] != null) {
			queryParameters['portal_id'] = requestParameters['portalId'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/searchadmin/recreate`;

		return {
			path: urlPath,
			method: 'PATCH',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint recreates the index and creates the indexes, skillset and data source connection if not existing
	 */
	async httpAzureRecreateGlobalIndexRaw(
		requestParameters: HttpAzureRecreateGlobalIndexRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<AgravityInfoResponse>> {
		const requestOptions = await this.httpAzureRecreateGlobalIndexRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AgravityInfoResponseFromJSON(jsonValue));
	}

	/**
	 * This endpoint recreates the index and creates the indexes, skillset and data source connection if not existing
	 */
	async httpAzureRecreateGlobalIndex(requestParameters: HttpAzureRecreateGlobalIndexRequest = {}, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AgravityInfoResponse> {
		const response = await this.httpAzureRecreateGlobalIndexRaw(requestParameters, initOverrides);
		return await response.value();
	}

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

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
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

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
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

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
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
	 * Creates request options for httpPatchCleanSearchFromDeletedAssets without sending the request
	 */
	async httpPatchCleanSearchFromDeletedAssetsRequestOpts(requestParameters: HttpPatchCleanSearchFromDeletedAssetsRequest): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		if (requestParameters['portalId'] != null) {
			queryParameters['portal_id'] = requestParameters['portalId'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/searchadmin/clean`;

		return {
			path: urlPath,
			method: 'PATCH',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint removes all assets which are not longer available in the database from the search index.
	 */
	async httpPatchCleanSearchFromDeletedAssetsRaw(
		requestParameters: HttpPatchCleanSearchFromDeletedAssetsRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<AgravityInfoResponse>> {
		const requestOptions = await this.httpPatchCleanSearchFromDeletedAssetsRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AgravityInfoResponseFromJSON(jsonValue));
	}

	/**
	 * This endpoint removes all assets which are not longer available in the database from the search index.
	 */
	async httpPatchCleanSearchFromDeletedAssets(
		requestParameters: HttpPatchCleanSearchFromDeletedAssetsRequest = {},
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<AgravityInfoResponse> {
		const response = await this.httpPatchCleanSearchFromDeletedAssetsRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpPatchReIndexAssets without sending the request
	 */
	async httpPatchReIndexAssetsRequestOpts(requestParameters: HttpPatchReIndexAssetsRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpPatchReIndexAssets().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/searchadmin/reindex/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'PATCH',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint takes the ID and check if it is a collection type, collection or asset and re-index it in search.
	 */
	async httpPatchReIndexAssetsRaw(requestParameters: HttpPatchReIndexAssetsRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<AgravityInfoResponse>> {
		const requestOptions = await this.httpPatchReIndexAssetsRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AgravityInfoResponseFromJSON(jsonValue));
	}

	/**
	 * This endpoint takes the ID and check if it is a collection type, collection or asset and re-index it in search.
	 */
	async httpPatchReIndexAssets(requestParameters: HttpPatchReIndexAssetsRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AgravityInfoResponse> {
		const response = await this.httpPatchReIndexAssetsRaw(requestParameters, initOverrides);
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

		if (requestParameters['full'] != null) {
			queryParameters['full'] = requestParameters['full'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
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
	 * This endpoint gives the status about the index and indexer. Skill and data source connection only when \'full\' is set to true.
	 */
	async httpSearchAdminGetStatusRaw(requestParameters: HttpSearchAdminGetStatusRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<SearchAdminStatus>> {
		const requestOptions = await this.httpSearchAdminGetStatusRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => SearchAdminStatusFromJSON(jsonValue));
	}

	/**
	 * This endpoint gives the status about the index and indexer. Skill and data source connection only when \'full\' is set to true.
	 */
	async httpSearchAdminGetStatus(requestParameters: HttpSearchAdminGetStatusRequest = {}, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<SearchAdminStatus> {
		const response = await this.httpSearchAdminGetStatusRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpSearchAdminRun without sending the request
	 */
	async httpSearchAdminRunRequestOpts(requestParameters: HttpSearchAdminRunRequest): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		if (requestParameters['portalId'] != null) {
			queryParameters['portal_id'] = requestParameters['portalId'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/searchadmin/run`;

		return {
			path: urlPath,
			method: 'PATCH',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint runs the search indexer
	 */
	async httpSearchAdminRunRaw(requestParameters: HttpSearchAdminRunRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<AgravityInfoResponse>> {
		const requestOptions = await this.httpSearchAdminRunRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AgravityInfoResponseFromJSON(jsonValue));
	}

	/**
	 * This endpoint runs the search indexer
	 */
	async httpSearchAdminRun(requestParameters: HttpSearchAdminRunRequest = {}, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AgravityInfoResponse> {
		const response = await this.httpSearchAdminRunRaw(requestParameters, initOverrides);
		return await response.value();
	}
}
