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
import { type AssetBlob, AssetBlobFromJSON, AssetBlobToJSON } from '../models/AssetBlob';
import { type CollectionUDL, CollectionUDLFromJSON, CollectionUDLToJSON } from '../models/CollectionUDL';
import { type CollectionUDLListEntity, CollectionUDLListEntityFromJSON, CollectionUDLListEntityToJSON } from '../models/CollectionUDLListEntity';
import { type InfoEntitySkillEnhanced, InfoEntitySkillEnhancedFromJSON, InfoEntitySkillEnhancedToJSON } from '../models/InfoEntitySkillEnhanced';
import { type PublishedAsset, PublishedAssetFromJSON, PublishedAssetToJSON } from '../models/PublishedAsset';
import { type SearchableItem, SearchableItemFromJSON, SearchableItemToJSON } from '../models/SearchableItem';

export interface HttpCalculateMD5HashForAssetRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
}

export interface HttpGetAIFieldTypesSkillEnhancerRequest {
	/**
	 * The ID of the entity (Asset or Collection).
	 */
	id: string;
}

export interface HttpGetAllUserDefinedListsRequest {
	/**
	 * When default language should be returned and the translation dictionary is delivered. (Ignores the "Accept-Language" header)
	 */
	translations?: boolean;
	/**
	 * The requested language of the response. If not matching it falls back to default language.
	 */
	acceptLanguage?: string;
	/**
	 * A portal ID ignores permissions but the param coll_ids.
	 */
	portalId?: string;
	/**
	 * A comma separated list of parent IDs of UDLs which should be fetched.
	 */
	collIds?: string;
}

export interface HttpGetAllowedFilterableItemsRequest {
	/**
	 * If the search should be redirected to a specific portal.
	 */
	portalId?: string;
}

export interface HttpGetAllowedSearchableItemNamesRequest {
	/**
	 * If the search should be redirected to a specific portal.
	 */
	portalId?: string;
}

export interface HttpGetAllowedSearchableItemsRequest {
	/**
	 * If the search should be redirected to a specific portal.
	 */
	portalId?: string;
}

export interface HttpGetAssetSkillEnhancerRequest {
	/**
	 * The ID of the entity (Asset or Collection).
	 */
	id: string;
}

export interface HttpQueuesAgainRequest {
	/**
	 * Enter queue name which has to take messages from poison to regular queue.
	 */
	queue: string;
}

/**
 *
 */
export class HelperToolsApi extends runtime.BaseAPI {
	/**
	 * Creates request options for httpCalculateMD5HashForAsset without sending the request
	 */
	async httpCalculateMD5HashForAssetRequestOpts(requestParameters: HttpCalculateMD5HashForAssetRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpCalculateMD5HashForAsset().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/helper/md5/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint calculates the md5 hash of an asset.
	 */
	async httpCalculateMD5HashForAssetRaw(
		requestParameters: HttpCalculateMD5HashForAssetRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<AgravityInfoResponse>> {
		const requestOptions = await this.httpCalculateMD5HashForAssetRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AgravityInfoResponseFromJSON(jsonValue));
	}

	/**
	 * This endpoint calculates the md5 hash of an asset.
	 */
	async httpCalculateMD5HashForAsset(requestParameters: HttpCalculateMD5HashForAssetRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AgravityInfoResponse> {
		const response = await this.httpCalculateMD5HashForAssetRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpGetAIFieldTypesSkillEnhancer without sending the request
	 */
	async httpGetAIFieldTypesSkillEnhancerRequestOpts(requestParameters: HttpGetAIFieldTypesSkillEnhancerRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpGetAIFieldTypesSkillEnhancer().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/helper/skillenhancer/{id}/aifieldtypesenhancement`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This is a helper method to see the result when an Asset is enhanced with vectorizable ai field type values (for search indexer).
	 */
	async httpGetAIFieldTypesSkillEnhancerRaw(
		requestParameters: HttpGetAIFieldTypesSkillEnhancerRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<InfoEntitySkillEnhanced>> {
		const requestOptions = await this.httpGetAIFieldTypesSkillEnhancerRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => InfoEntitySkillEnhancedFromJSON(jsonValue));
	}

	/**
	 * This is a helper method to see the result when an Asset is enhanced with vectorizable ai field type values (for search indexer).
	 */
	async httpGetAIFieldTypesSkillEnhancer(requestParameters: HttpGetAIFieldTypesSkillEnhancerRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<InfoEntitySkillEnhanced> {
		const response = await this.httpGetAIFieldTypesSkillEnhancerRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpGetAllImageOperations without sending the request
	 */
	async httpGetAllImageOperationsRequestOpts(): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		let urlPath = `/helper/imageoperations`;

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * Returns all operations which could be applied to images.
	 */
	async httpGetAllImageOperationsRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Array<CollectionUDL>>> {
		const requestOptions = await this.httpGetAllImageOperationsRequestOpts();
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => jsonValue.map(CollectionUDLFromJSON));
	}

	/**
	 * Returns all operations which could be applied to images.
	 */
	async httpGetAllImageOperations(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Array<CollectionUDL>> {
		const response = await this.httpGetAllImageOperationsRaw(initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpGetAllThumbnailBlobsList without sending the request
	 */
	async httpGetAllThumbnailBlobsListRequestOpts(): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		let urlPath = `/helper/placeholderblobs`;

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * Returns all thumbnail blob types incl. URLs
	 */
	async httpGetAllThumbnailBlobsListRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Array<AssetBlob>>> {
		const requestOptions = await this.httpGetAllThumbnailBlobsListRequestOpts();
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => jsonValue.map(AssetBlobFromJSON));
	}

	/**
	 * Returns all thumbnail blob types incl. URLs
	 */
	async httpGetAllThumbnailBlobsList(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Array<AssetBlob>> {
		const response = await this.httpGetAllThumbnailBlobsListRaw(initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpGetAllUserDefinedLists without sending the request
	 */
	async httpGetAllUserDefinedListsRequestOpts(requestParameters: HttpGetAllUserDefinedListsRequest): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		if (requestParameters['translations'] != null) {
			queryParameters['translations'] = requestParameters['translations'];
		}

		if (requestParameters['portalId'] != null) {
			queryParameters['portal_id'] = requestParameters['portalId'];
		}

		if (requestParameters['collIds'] != null) {
			queryParameters['coll_ids'] = requestParameters['collIds'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		if (requestParameters['acceptLanguage'] != null) {
			headerParameters['Accept-Language'] = String(requestParameters['acceptLanguage']);
		}

		let urlPath = `/helper/userdefinedlists`;

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * Returns all user defined lists of all collection types
	 */
	async httpGetAllUserDefinedListsRaw(
		requestParameters: HttpGetAllUserDefinedListsRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<Array<CollectionUDL>>> {
		const requestOptions = await this.httpGetAllUserDefinedListsRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => jsonValue.map(CollectionUDLFromJSON));
	}

	/**
	 * Returns all user defined lists of all collection types
	 */
	async httpGetAllUserDefinedLists(requestParameters: HttpGetAllUserDefinedListsRequest = {}, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Array<CollectionUDL>> {
		const response = await this.httpGetAllUserDefinedListsRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpGetAllVimeoVideos without sending the request
	 */
	async httpGetAllVimeoVideosRequestOpts(): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/helper/vimeo-videos`;

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This Endpoint fetches all videos that are published on vimeo (to get their video id for error handling) [admin only]
	 */
	async httpGetAllVimeoVideosRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<PublishedAsset>> {
		const requestOptions = await this.httpGetAllVimeoVideosRequestOpts();
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => PublishedAssetFromJSON(jsonValue));
	}

	/**
	 * This Endpoint fetches all videos that are published on vimeo (to get their video id for error handling) [admin only]
	 */
	async httpGetAllVimeoVideos(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<PublishedAsset> {
		const response = await this.httpGetAllVimeoVideosRaw(initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpGetAllowedFilterableItems without sending the request
	 */
	async httpGetAllowedFilterableItemsRequestOpts(requestParameters: HttpGetAllowedFilterableItemsRequest): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		if (requestParameters['portalId'] != null) {
			queryParameters['portal_id'] = requestParameters['portalId'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		let urlPath = `/helper/filterableitems`;

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * Returns all filterable items directly from the search index
	 */
	async httpGetAllowedFilterableItemsRaw(
		requestParameters: HttpGetAllowedFilterableItemsRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<Array<string>>> {
		const requestOptions = await this.httpGetAllowedFilterableItemsRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse<any>(response);
	}

	/**
	 * Returns all filterable items directly from the search index
	 */
	async httpGetAllowedFilterableItems(requestParameters: HttpGetAllowedFilterableItemsRequest = {}, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Array<string>> {
		const response = await this.httpGetAllowedFilterableItemsRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpGetAllowedItemTypes without sending the request
	 */
	async httpGetAllowedItemTypesRequestOpts(): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		let urlPath = `/helper/collitemtypes`;

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * Returns all allowed (currently supported) collection item types
	 */
	async httpGetAllowedItemTypesRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Array<string>>> {
		const requestOptions = await this.httpGetAllowedItemTypesRequestOpts();
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse<any>(response);
	}

	/**
	 * Returns all allowed (currently supported) collection item types
	 */
	async httpGetAllowedItemTypes(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Array<string>> {
		const response = await this.httpGetAllowedItemTypesRaw(initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpGetAllowedSearchableItemNames without sending the request
	 */
	async httpGetAllowedSearchableItemNamesRequestOpts(requestParameters: HttpGetAllowedSearchableItemNamesRequest): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		if (requestParameters['portalId'] != null) {
			queryParameters['portal_id'] = requestParameters['portalId'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		let urlPath = `/helper/searchableitemnames`;

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * Returns all searchable items directly from the search index
	 */
	async httpGetAllowedSearchableItemNamesRaw(
		requestParameters: HttpGetAllowedSearchableItemNamesRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<Array<string>>> {
		const requestOptions = await this.httpGetAllowedSearchableItemNamesRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse<any>(response);
	}

	/**
	 * Returns all searchable items directly from the search index
	 */
	async httpGetAllowedSearchableItemNames(requestParameters: HttpGetAllowedSearchableItemNamesRequest = {}, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Array<string>> {
		const response = await this.httpGetAllowedSearchableItemNamesRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpGetAllowedSearchableItems without sending the request
	 */
	async httpGetAllowedSearchableItemsRequestOpts(requestParameters: HttpGetAllowedSearchableItemsRequest): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		if (requestParameters['portalId'] != null) {
			queryParameters['portal_id'] = requestParameters['portalId'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		let urlPath = `/helper/searchableitems`;

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * Returns all searchable items directly from the search index
	 */
	async httpGetAllowedSearchableItemsRaw(
		requestParameters: HttpGetAllowedSearchableItemsRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<Array<SearchableItem>>> {
		const requestOptions = await this.httpGetAllowedSearchableItemsRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => jsonValue.map(SearchableItemFromJSON));
	}

	/**
	 * Returns all searchable items directly from the search index
	 */
	async httpGetAllowedSearchableItems(requestParameters: HttpGetAllowedSearchableItemsRequest = {}, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Array<SearchableItem>> {
		const response = await this.httpGetAllowedSearchableItemsRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpGetAndDeleteOrphanedHistoryEntries without sending the request
	 */
	async httpGetAndDeleteOrphanedHistoryEntriesRequestOpts(): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/helper/history/cleanup`;

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * Returns all orphaned history entries that are not linked to any existing entity (Asset or Collection) and deletes them if query param is set.
	 */
	async httpGetAndDeleteOrphanedHistoryEntriesRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<object>> {
		const requestOptions = await this.httpGetAndDeleteOrphanedHistoryEntriesRequestOpts();
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse<any>(response);
	}

	/**
	 * Returns all orphaned history entries that are not linked to any existing entity (Asset or Collection) and deletes them if query param is set.
	 */
	async httpGetAndDeleteOrphanedHistoryEntries(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<object> {
		const response = await this.httpGetAndDeleteOrphanedHistoryEntriesRaw(initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpGetAssetSkillEnhancer without sending the request
	 */
	async httpGetAssetSkillEnhancerRequestOpts(requestParameters: HttpGetAssetSkillEnhancerRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpGetAssetSkillEnhancer().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/helper/skillenhancer/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This is a helper method to see the result when an entity (Asset or Collection) is enhanced with the skill-enhancer (for search indexer).
	 */
	async httpGetAssetSkillEnhancerRaw(
		requestParameters: HttpGetAssetSkillEnhancerRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<InfoEntitySkillEnhanced>> {
		const requestOptions = await this.httpGetAssetSkillEnhancerRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => InfoEntitySkillEnhancedFromJSON(jsonValue));
	}

	/**
	 * This is a helper method to see the result when an entity (Asset or Collection) is enhanced with the skill-enhancer (for search indexer).
	 */
	async httpGetAssetSkillEnhancer(requestParameters: HttpGetAssetSkillEnhancerRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<InfoEntitySkillEnhanced> {
		const response = await this.httpGetAssetSkillEnhancerRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpGetImageEditFilters without sending the request
	 */
	async httpGetImageEditFiltersRequestOpts(): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		let urlPath = `/helper/imageeditfilters`;

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * Returns all allowed (currently supported) filter names for image edit endpoint.
	 */
	async httpGetImageEditFiltersRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Array<string>>> {
		const requestOptions = await this.httpGetImageEditFiltersRequestOpts();
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse<any>(response);
	}

	/**
	 * Returns all allowed (currently supported) filter names for image edit endpoint.
	 */
	async httpGetImageEditFilters(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Array<string>> {
		const response = await this.httpGetImageEditFiltersRaw(initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpGetVectorSearchEnabled without sending the request
	 */
	async httpGetVectorSearchEnabledRequestOpts(): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/helper/vectorsearchenabled`;

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint fetches the vector search enabled values from the configuration and returns them as a dictionary. [admin only]
	 */
	async httpGetVectorSearchEnabledRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<PublishedAsset>> {
		const requestOptions = await this.httpGetVectorSearchEnabledRequestOpts();
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => PublishedAssetFromJSON(jsonValue));
	}

	/**
	 * This endpoint fetches the vector search enabled values from the configuration and returns them as a dictionary. [admin only]
	 */
	async httpGetVectorSearchEnabled(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<PublishedAsset> {
		const response = await this.httpGetVectorSearchEnabledRaw(initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpInboxPoke without sending the request
	 */
	async httpInboxPokeRequestOpts(): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		let urlPath = `/helper/inboxpoke`;

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This sets metadata from all blobs inside inbox container on storage. This should re-trigger the inbox trigger.
	 */
	async httpInboxPokeRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<AgravityInfoResponse>> {
		const requestOptions = await this.httpInboxPokeRequestOpts();
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AgravityInfoResponseFromJSON(jsonValue));
	}

	/**
	 * This sets metadata from all blobs inside inbox container on storage. This should re-trigger the inbox trigger.
	 */
	async httpInboxPoke(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AgravityInfoResponse> {
		const response = await this.httpInboxPokeRaw(initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpPatchClearConfigCache without sending the request
	 */
	async httpPatchClearConfigCacheRequestOpts(): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		let urlPath = `/helper/clearcache`;

		return {
			path: urlPath,
			method: 'PATCH',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This method starts queues in all functions to clear the config cache.
	 */
	async httpPatchClearConfigCacheRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<AgravityInfoResponse>> {
		const requestOptions = await this.httpPatchClearConfigCacheRequestOpts();
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AgravityInfoResponseFromJSON(jsonValue));
	}

	/**
	 * This method starts queues in all functions to clear the config cache.
	 */
	async httpPatchClearConfigCache(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AgravityInfoResponse> {
		const response = await this.httpPatchClearConfigCacheRaw(initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpPatchUpdateCachedUserDefinedLists without sending the request
	 */
	async httpPatchUpdateCachedUserDefinedListsRequestOpts(): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		let urlPath = `/helper/userdefinedlists`;

		return {
			path: urlPath,
			method: 'PATCH',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This updates the cached user defined lists and store it in the system
	 */
	async httpPatchUpdateCachedUserDefinedListsRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<CollectionUDLListEntity>> {
		const requestOptions = await this.httpPatchUpdateCachedUserDefinedListsRequestOpts();
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => CollectionUDLListEntityFromJSON(jsonValue));
	}

	/**
	 * This updates the cached user defined lists and store it in the system
	 */
	async httpPatchUpdateCachedUserDefinedLists(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<CollectionUDLListEntity> {
		const response = await this.httpPatchUpdateCachedUserDefinedListsRaw(initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpQueuesAgain without sending the request
	 */
	async httpQueuesAgainRequestOpts(requestParameters: HttpQueuesAgainRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['queue'] == null) {
			throw new runtime.RequiredError('queue', 'Required parameter "queue" was null or undefined when calling httpQueuesAgain().');
		}

		const queryParameters: any = {};

		if (requestParameters['queue'] != null) {
			queryParameters['queue'] = requestParameters['queue'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		let urlPath = `/helper/queueagain`;

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * Re-queue poisoned messages.  It takes the only one argument and tries to find the poisoned queue.
	 */
	async httpQueuesAgainRaw(requestParameters: HttpQueuesAgainRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Array<string>>> {
		const requestOptions = await this.httpQueuesAgainRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse<any>(response);
	}

	/**
	 * Re-queue poisoned messages.  It takes the only one argument and tries to find the poisoned queue.
	 */
	async httpQueuesAgain(requestParameters: HttpQueuesAgainRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Array<string>> {
		const response = await this.httpQueuesAgainRaw(requestParameters, initOverrides);
		return await response.value();
	}
}
