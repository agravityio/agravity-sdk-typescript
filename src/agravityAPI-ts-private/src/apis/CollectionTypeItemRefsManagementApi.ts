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
import { type CollTypeItem, CollTypeItemFromJSON, CollTypeItemToJSON } from '../models/CollTypeItem';
import { type CollTypeItemRef, CollTypeItemRefFromJSON, CollTypeItemRefToJSON } from '../models/CollTypeItemRef';
import { type CollectionType, CollectionTypeFromJSON, CollectionTypeToJSON } from '../models/CollectionType';

export interface HttpCollTypeItemRefsGetRequest {
	/**
	 * The ID of the collection type.
	 */
	id: string;
}

export interface HttpCollTypeItemRefsSetRequest {
	/**
	 * The ID of the collection type.
	 */
	id: string;
	/**
	 *
	 */
	collTypeItemRef: Array<CollTypeItemRef>;
}

export interface HttpCollTypeItemsCreateRequest {
	/**
	 *
	 */
	collTypeItem: CollTypeItem;
	/**
	 * When default language should be returned and the translation dictionary is delivered. (Ignores the "Accept-Language" header)
	 */
	translations?: boolean;
	/**
	 * The requested language of the response. If not matching it falls back to default language.
	 */
	acceptLanguage?: string;
}

export interface HttpCollTypeItemsDeleteByIdRequest {
	/**
	 * The ID of the collection type item.
	 */
	id: string;
}

export interface HttpCollTypeItemsGetAllRequest {
	/**
	 * When default language should be returned and the translation dictionary is delivered. (Ignores the "Accept-Language" header)
	 */
	translations?: boolean;
	/**
	 * The requested language of the response. If not matching it falls back to default language.
	 */
	acceptLanguage?: string;
}

export interface HttpCollTypeItemsGetByIdRequest {
	/**
	 * The ID of the collection type item.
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

export interface HttpCollTypeItemsUpdateByIdRequest {
	/**
	 * The ID of the collection type item.
	 */
	id: string;
	/**
	 *
	 */
	collTypeItem: CollTypeItem;
	/**
	 * Performs a switch of is_multi or is_asset_extension also if stored values are lost: is_multi true to false keeps the first value (of the assets, collections and the default value), a switch of is_asset_extension removes the values of the side the item leaves (collections or assets). Without force such a switch is rejected with 400.
	 */
	force?: boolean;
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
export class CollectionTypeItemRefsManagementApi extends runtime.BaseAPI {
	/**
	 * Creates request options for httpCollTypeItemRefsGet without sending the request
	 */
	async httpCollTypeItemRefsGetRequestOpts(requestParameters: HttpCollTypeItemRefsGetRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpCollTypeItemRefsGet().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/collectiontypes/{id}/itemrefs`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint returns the unified ItemRefs list for a collection type.
	 */
	async httpCollTypeItemRefsGetRaw(
		requestParameters: HttpCollTypeItemRefsGetRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<Array<CollTypeItemRef>>> {
		const requestOptions = await this.httpCollTypeItemRefsGetRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => jsonValue.map(CollTypeItemRefFromJSON));
	}

	/**
	 * This endpoint returns the unified ItemRefs list for a collection type.
	 */
	async httpCollTypeItemRefsGet(requestParameters: HttpCollTypeItemRefsGetRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Array<CollTypeItemRef>> {
		const response = await this.httpCollTypeItemRefsGetRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpCollTypeItemRefsSet without sending the request
	 */
	async httpCollTypeItemRefsSetRequestOpts(requestParameters: HttpCollTypeItemRefsSetRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpCollTypeItemRefsSet().');
		}

		if (requestParameters['collTypeItemRef'] == null) {
			throw new runtime.RequiredError('collTypeItemRef', 'Required parameter "collTypeItemRef" was null or undefined when calling httpCollTypeItemRefsSet().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/collectiontypes/{id}/itemrefs`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: requestParameters['collTypeItemRef']!.map(CollTypeItemRefToJSON)
		};
	}

	/**
	 * This endpoint sets (replaces) the ItemRefs list on a collection type.
	 */
	async httpCollTypeItemRefsSetRaw(requestParameters: HttpCollTypeItemRefsSetRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<CollectionType>> {
		const requestOptions = await this.httpCollTypeItemRefsSetRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => CollectionTypeFromJSON(jsonValue));
	}

	/**
	 * This endpoint sets (replaces) the ItemRefs list on a collection type.
	 */
	async httpCollTypeItemRefsSet(requestParameters: HttpCollTypeItemRefsSetRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<CollectionType> {
		const response = await this.httpCollTypeItemRefsSetRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpCollTypeItemsCreate without sending the request
	 */
	async httpCollTypeItemsCreateRequestOpts(requestParameters: HttpCollTypeItemsCreateRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['collTypeItem'] == null) {
			throw new runtime.RequiredError('collTypeItem', 'Required parameter "collTypeItem" was null or undefined when calling httpCollTypeItemsCreate().');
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

		let urlPath = `/colltypeitems`;

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: CollTypeItemToJSON(requestParameters['collTypeItem'])
		};
	}

	/**
	 * This endpoint creates a standalone collection type item and adds the information to the database. On list items (UDL, SDL) the optional default_value has to be an entry of the referenced list (ref_id). An existing item is never overwritten: an id of an existing item is rejected.
	 */
	async httpCollTypeItemsCreateRaw(requestParameters: HttpCollTypeItemsCreateRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<CollTypeItem>> {
		const requestOptions = await this.httpCollTypeItemsCreateRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => CollTypeItemFromJSON(jsonValue));
	}

	/**
	 * This endpoint creates a standalone collection type item and adds the information to the database. On list items (UDL, SDL) the optional default_value has to be an entry of the referenced list (ref_id). An existing item is never overwritten: an id of an existing item is rejected.
	 */
	async httpCollTypeItemsCreate(requestParameters: HttpCollTypeItemsCreateRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<CollTypeItem> {
		const response = await this.httpCollTypeItemsCreateRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpCollTypeItemsDeleteById without sending the request
	 */
	async httpCollTypeItemsDeleteByIdRequestOpts(requestParameters: HttpCollTypeItemsDeleteByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpCollTypeItemsDeleteById().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/colltypeitems/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'DELETE',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint deletes a single standalone collection type item.
	 */
	async httpCollTypeItemsDeleteByIdRaw(requestParameters: HttpCollTypeItemsDeleteByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<void>> {
		const requestOptions = await this.httpCollTypeItemsDeleteByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.VoidApiResponse(response);
	}

	/**
	 * This endpoint deletes a single standalone collection type item.
	 */
	async httpCollTypeItemsDeleteById(requestParameters: HttpCollTypeItemsDeleteByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<void> {
		await this.httpCollTypeItemsDeleteByIdRaw(requestParameters, initOverrides);
	}

	/**
	 * Creates request options for httpCollTypeItemsGetAll without sending the request
	 */
	async httpCollTypeItemsGetAllRequestOpts(requestParameters: HttpCollTypeItemsGetAllRequest): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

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

		let urlPath = `/colltypeitems`;

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint lists all standalone collection type items in database.
	 */
	async httpCollTypeItemsGetAllRaw(requestParameters: HttpCollTypeItemsGetAllRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Array<CollTypeItem>>> {
		const requestOptions = await this.httpCollTypeItemsGetAllRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => jsonValue.map(CollTypeItemFromJSON));
	}

	/**
	 * This endpoint lists all standalone collection type items in database.
	 */
	async httpCollTypeItemsGetAll(requestParameters: HttpCollTypeItemsGetAllRequest = {}, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Array<CollTypeItem>> {
		const response = await this.httpCollTypeItemsGetAllRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpCollTypeItemsGetById without sending the request
	 */
	async httpCollTypeItemsGetByIdRequestOpts(requestParameters: HttpCollTypeItemsGetByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpCollTypeItemsGetById().');
		}

		const queryParameters: any = {};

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

		let urlPath = `/colltypeitems/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint returns a single standalone collection type item by ID.
	 */
	async httpCollTypeItemsGetByIdRaw(requestParameters: HttpCollTypeItemsGetByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<CollTypeItem>> {
		const requestOptions = await this.httpCollTypeItemsGetByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => CollTypeItemFromJSON(jsonValue));
	}

	/**
	 * This endpoint returns a single standalone collection type item by ID.
	 */
	async httpCollTypeItemsGetById(requestParameters: HttpCollTypeItemsGetByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<CollTypeItem> {
		const response = await this.httpCollTypeItemsGetByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpCollTypeItemsUpdateById without sending the request
	 */
	async httpCollTypeItemsUpdateByIdRequestOpts(requestParameters: HttpCollTypeItemsUpdateByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpCollTypeItemsUpdateById().');
		}

		if (requestParameters['collTypeItem'] == null) {
			throw new runtime.RequiredError('collTypeItem', 'Required parameter "collTypeItem" was null or undefined when calling httpCollTypeItemsUpdateById().');
		}

		const queryParameters: any = {};

		if (requestParameters['force'] != null) {
			queryParameters['force'] = requestParameters['force'];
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

		let urlPath = `/colltypeitems/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: CollTypeItemToJSON(requestParameters['collTypeItem'])
		};
	}

	/**
	 * This endpoint updates a standalone collection type item. The default_value of a list item (UDL, SDL) has to be an entry of the referenced list (ref_id). To clear the default value send an empty string (or an empty array on multi items). A switch of is_multi or is_asset_extension is propagated in the background to the values and item refs of the assets and collections of the collection types which reference the item; a change of is_mandatory recomputes their status (active or uncompleted) in the background.
	 */
	async httpCollTypeItemsUpdateByIdRaw(
		requestParameters: HttpCollTypeItemsUpdateByIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<CollTypeItem>> {
		const requestOptions = await this.httpCollTypeItemsUpdateByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => CollTypeItemFromJSON(jsonValue));
	}

	/**
	 * This endpoint updates a standalone collection type item. The default_value of a list item (UDL, SDL) has to be an entry of the referenced list (ref_id). To clear the default value send an empty string (or an empty array on multi items). A switch of is_multi or is_asset_extension is propagated in the background to the values and item refs of the assets and collections of the collection types which reference the item; a change of is_mandatory recomputes their status (active or uncompleted) in the background.
	 */
	async httpCollTypeItemsUpdateById(requestParameters: HttpCollTypeItemsUpdateByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<CollTypeItem> {
		const response = await this.httpCollTypeItemsUpdateByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}
}
