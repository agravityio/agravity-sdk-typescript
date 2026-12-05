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
import { type CollectionType, CollectionTypeFromJSON, CollectionTypeToJSON } from '../models/CollectionType';
import { type PermissionChange, PermissionChangeFromJSON, PermissionChangeToJSON } from '../models/PermissionChange';

export interface HttpCollectionTypesCreateRequest {
	/**
	 *
	 */
	collectionType: CollectionType;
	/**
	 * (optional) The ID of the workspace where this collection type should be assigned.
	 */
	workspaceid?: string;
	/**
	 * When true, returns the resolved collection type items alongside the item refs.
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

export interface HttpCollectionTypesDeleteRequest {
	/**
	 * The ID of the collection type.
	 */
	id: string;
}

export interface HttpCollectionTypesGetRequest {
	/**
	 * When true, returns the resolved collection type items alongside the item refs.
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

export interface HttpCollectionTypesGetByIdRequest {
	/**
	 * The ID of the collection type.
	 */
	id: string;
	/**
	 * When true, returns the resolved collection type items alongside the item refs.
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

export interface HttpCollectionTypesUpdateRequest {
	/**
	 * The ID of the collection type.
	 */
	id: string;
	/**
	 *
	 */
	collectionType: CollectionType;
	/**
	 * When true, returns the resolved collection type items alongside the item refs.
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

export interface HttpCollectionTypesUpdatePermissionsByIdRequest {
	/**
	 * The ID of the collection type.
	 */
	id: string;
	/**
	 *
	 */
	permissionChange: PermissionChange;
}

/**
 *
 */
export class CollectionTypeManagementApi extends runtime.BaseAPI {
	/**
	 * Creates request options for httpCollectionTypesCreate without sending the request
	 */
	async httpCollectionTypesCreateRequestOpts(requestParameters: HttpCollectionTypesCreateRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['collectionType'] == null) {
			throw new runtime.RequiredError('collectionType', 'Required parameter "collectionType" was null or undefined when calling httpCollectionTypesCreate().');
		}

		const queryParameters: any = {};

		if (requestParameters['workspaceid'] != null) {
			queryParameters['workspaceid'] = requestParameters['workspaceid'];
		}

		if (requestParameters['items'] != null) {
			queryParameters['items'] = requestParameters['items'];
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

		let urlPath = `/collectiontypes`;

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: CollectionTypeToJSON(requestParameters['collectionType'])
		};
	}

	/**
	 * This endpoint creates a unique collection type ID and adds the information to the database. There is no negative order: a missing, 0 or negative order means no order (9999). \'items\' is deprecated on create and update, use \'item_refs\': requests with \'items\' will be rejected in a future version.
	 */
	async httpCollectionTypesCreateRaw(requestParameters: HttpCollectionTypesCreateRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<CollectionType>> {
		const requestOptions = await this.httpCollectionTypesCreateRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => CollectionTypeFromJSON(jsonValue));
	}

	/**
	 * This endpoint creates a unique collection type ID and adds the information to the database. There is no negative order: a missing, 0 or negative order means no order (9999). \'items\' is deprecated on create and update, use \'item_refs\': requests with \'items\' will be rejected in a future version.
	 */
	async httpCollectionTypesCreate(requestParameters: HttpCollectionTypesCreateRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<CollectionType> {
		const response = await this.httpCollectionTypesCreateRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpCollectionTypesDelete without sending the request
	 */
	async httpCollectionTypesDeleteRequestOpts(requestParameters: HttpCollectionTypesDeleteRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpCollectionTypesDelete().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/collectiontypes/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'DELETE',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint deletes the collection type with the given ID.
	 */
	async httpCollectionTypesDeleteRaw(requestParameters: HttpCollectionTypesDeleteRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<void>> {
		const requestOptions = await this.httpCollectionTypesDeleteRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.VoidApiResponse(response);
	}

	/**
	 * This endpoint deletes the collection type with the given ID.
	 */
	async httpCollectionTypesDelete(requestParameters: HttpCollectionTypesDeleteRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<void> {
		await this.httpCollectionTypesDeleteRaw(requestParameters, initOverrides);
	}

	/**
	 * Creates request options for httpCollectionTypesGet without sending the request
	 */
	async httpCollectionTypesGetRequestOpts(requestParameters: HttpCollectionTypesGetRequest): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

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

		let urlPath = `/collectiontypes`;

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint lists all available collection types, which are stored in the database and not deleted (status \"A\").
	 */
	async httpCollectionTypesGetRaw(requestParameters: HttpCollectionTypesGetRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Array<CollectionType>>> {
		const requestOptions = await this.httpCollectionTypesGetRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => jsonValue.map(CollectionTypeFromJSON));
	}

	/**
	 * This endpoint lists all available collection types, which are stored in the database and not deleted (status \"A\").
	 */
	async httpCollectionTypesGet(requestParameters: HttpCollectionTypesGetRequest = {}, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Array<CollectionType>> {
		const response = await this.httpCollectionTypesGetRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpCollectionTypesGetById without sending the request
	 */
	async httpCollectionTypesGetByIdRequestOpts(requestParameters: HttpCollectionTypesGetByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpCollectionTypesGetById().');
		}

		const queryParameters: any = {};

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

		let urlPath = `/collectiontypes/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint returns one single collection type (from ID).
	 */
	async httpCollectionTypesGetByIdRaw(
		requestParameters: HttpCollectionTypesGetByIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<CollectionType>> {
		const requestOptions = await this.httpCollectionTypesGetByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => CollectionTypeFromJSON(jsonValue));
	}

	/**
	 * This endpoint returns one single collection type (from ID).
	 */
	async httpCollectionTypesGetById(requestParameters: HttpCollectionTypesGetByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<CollectionType> {
		const response = await this.httpCollectionTypesGetByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpCollectionTypesUpdate without sending the request
	 */
	async httpCollectionTypesUpdateRequestOpts(requestParameters: HttpCollectionTypesUpdateRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpCollectionTypesUpdate().');
		}

		if (requestParameters['collectionType'] == null) {
			throw new runtime.RequiredError('collectionType', 'Required parameter "collectionType" was null or undefined when calling httpCollectionTypesUpdate().');
		}

		const queryParameters: any = {};

		if (requestParameters['items'] != null) {
			queryParameters['items'] = requestParameters['items'];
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

		let urlPath = `/collectiontypes/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: CollectionTypeToJSON(requestParameters['collectionType'])
		};
	}

	/**
	 * This endpoint updates the collection type. Null fields will be ignored: a missing order keeps the order, a missing permissionless keeps permissionless and the permissions. \'permissions\' are only applied when permissionless is switched off, otherwise they are ignored (use the /permissions endpoint to change them). There is no negative order: a negative order (e.g. -1) resets the order. Without \'items\' and \'item_refs\' the item assignment (incl. groups) is kept. If \'items\' are set the assignment is fully reset (like PUT): missing items are created, existing items (same id) are only referenced - changes to existing items are ignored (use the colltypeitems endpoints). Items which are no longer referenced are kept. An item keeps the group of its existing item ref unless \'group\' is set: a group name is mapped to its item group, an empty string removes the group; group-only item refs are kept. If \'item_refs\' are set as well, group and order are taken from the item ref with the same item_id and the other item refs are appended. Empty \'items\' together with \'item_refs\' are ignored. An item_id may be referenced only once. On new list items (UDL, SDL) the default_value has to be an entry of the referenced list (ref_id). \'items\' is deprecated on create and update, use \'item_refs\': requests with \'items\' will be rejected in a future version.
	 */
	async httpCollectionTypesUpdateRaw(requestParameters: HttpCollectionTypesUpdateRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<CollectionType>> {
		const requestOptions = await this.httpCollectionTypesUpdateRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => CollectionTypeFromJSON(jsonValue));
	}

	/**
	 * This endpoint updates the collection type. Null fields will be ignored: a missing order keeps the order, a missing permissionless keeps permissionless and the permissions. \'permissions\' are only applied when permissionless is switched off, otherwise they are ignored (use the /permissions endpoint to change them). There is no negative order: a negative order (e.g. -1) resets the order. Without \'items\' and \'item_refs\' the item assignment (incl. groups) is kept. If \'items\' are set the assignment is fully reset (like PUT): missing items are created, existing items (same id) are only referenced - changes to existing items are ignored (use the colltypeitems endpoints). Items which are no longer referenced are kept. An item keeps the group of its existing item ref unless \'group\' is set: a group name is mapped to its item group, an empty string removes the group; group-only item refs are kept. If \'item_refs\' are set as well, group and order are taken from the item ref with the same item_id and the other item refs are appended. Empty \'items\' together with \'item_refs\' are ignored. An item_id may be referenced only once. On new list items (UDL, SDL) the default_value has to be an entry of the referenced list (ref_id). \'items\' is deprecated on create and update, use \'item_refs\': requests with \'items\' will be rejected in a future version.
	 */
	async httpCollectionTypesUpdate(requestParameters: HttpCollectionTypesUpdateRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<CollectionType> {
		const response = await this.httpCollectionTypesUpdateRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpCollectionTypesUpdatePermissionsById without sending the request
	 */
	async httpCollectionTypesUpdatePermissionsByIdRequestOpts(requestParameters: HttpCollectionTypesUpdatePermissionsByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpCollectionTypesUpdatePermissionsById().');
		}

		if (requestParameters['permissionChange'] == null) {
			throw new runtime.RequiredError('permissionChange', 'Required parameter "permissionChange" was null or undefined when calling httpCollectionTypesUpdatePermissionsById().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/collectiontypes/{id}/permissions`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: PermissionChangeToJSON(requestParameters['permissionChange'])
		};
	}

	/**
	 * This endpoint updates the permissions of the collection type. The modifier tells the system what to do with the list of ids.
	 */
	async httpCollectionTypesUpdatePermissionsByIdRaw(
		requestParameters: HttpCollectionTypesUpdatePermissionsByIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<AgravityInfoResponse>> {
		const requestOptions = await this.httpCollectionTypesUpdatePermissionsByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AgravityInfoResponseFromJSON(jsonValue));
	}

	/**
	 * This endpoint updates the permissions of the collection type. The modifier tells the system what to do with the list of ids.
	 */
	async httpCollectionTypesUpdatePermissionsById(
		requestParameters: HttpCollectionTypesUpdatePermissionsByIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<AgravityInfoResponse> {
		const response = await this.httpCollectionTypesUpdatePermissionsByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}
}
