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
import { type CollTypeItemBlueprint, CollTypeItemBlueprintFromJSON, CollTypeItemBlueprintToJSON } from '../models/CollTypeItemBlueprint';

export interface HttpCollTypeItemBlueprintsCreateRequest {
	/**
	 *
	 */
	collTypeItemBlueprint: CollTypeItemBlueprint;
	/**
	 * When default language should be returned and the translation dictionary is delivered. (Ignores the "Accept-Language" header)
	 */
	translations?: boolean;
	/**
	 * The requested language of the response. If not matching it falls back to default language.
	 */
	acceptLanguage?: string;
}

export interface HttpCollTypeItemBlueprintsDeleteByIdRequest {
	/**
	 * The ID of the blueprint.
	 */
	id: string;
}

export interface HttpCollTypeItemBlueprintsGetAllRequest {
	/**
	 * When default language should be returned and the translation dictionary is delivered. (Ignores the "Accept-Language" header)
	 */
	translations?: boolean;
	/**
	 * The requested language of the response. If not matching it falls back to default language.
	 */
	acceptLanguage?: string;
}

export interface HttpCollTypeItemBlueprintsGetByIdRequest {
	/**
	 * The ID of the blueprint.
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

export interface HttpCollTypeItemBlueprintsUpdateByIdRequest {
	/**
	 * The ID of the blueprint.
	 */
	id: string;
	/**
	 *
	 */
	collTypeItemBlueprint: CollTypeItemBlueprint;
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
export class CollectionTypeItemBlueprintManagementApi extends runtime.BaseAPI {
	/**
	 * Creates request options for httpCollTypeItemBlueprintsCreate without sending the request
	 */
	async httpCollTypeItemBlueprintsCreateRequestOpts(requestParameters: HttpCollTypeItemBlueprintsCreateRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['collTypeItemBlueprint'] == null) {
			throw new runtime.RequiredError('collTypeItemBlueprint', 'Required parameter "collTypeItemBlueprint" was null or undefined when calling httpCollTypeItemBlueprintsCreate().');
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

		let urlPath = `/colltypeitemblueprints`;

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: CollTypeItemBlueprintToJSON(requestParameters['collTypeItemBlueprint'])
		};
	}

	/**
	 * This endpoint creates one collection type item blueprint entry in the database. Items and item refs are handled like the create of a collection type: missing items are created, existing items are only referenced; if \'item_refs\' are set as well, group and order are taken from the item ref with the same item_id and the other item refs are appended. An item_id may be referenced only once. \'items\' is deprecated on create and update, use \'item_refs\': requests with \'items\' will be rejected in a future version.
	 */
	async httpCollTypeItemBlueprintsCreateRaw(
		requestParameters: HttpCollTypeItemBlueprintsCreateRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<CollTypeItemBlueprint>> {
		const requestOptions = await this.httpCollTypeItemBlueprintsCreateRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => CollTypeItemBlueprintFromJSON(jsonValue));
	}

	/**
	 * This endpoint creates one collection type item blueprint entry in the database. Items and item refs are handled like the create of a collection type: missing items are created, existing items are only referenced; if \'item_refs\' are set as well, group and order are taken from the item ref with the same item_id and the other item refs are appended. An item_id may be referenced only once. \'items\' is deprecated on create and update, use \'item_refs\': requests with \'items\' will be rejected in a future version.
	 */
	async httpCollTypeItemBlueprintsCreate(requestParameters: HttpCollTypeItemBlueprintsCreateRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<CollTypeItemBlueprint> {
		const response = await this.httpCollTypeItemBlueprintsCreateRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpCollTypeItemBlueprintsDeleteById without sending the request
	 */
	async httpCollTypeItemBlueprintsDeleteByIdRequestOpts(requestParameters: HttpCollTypeItemBlueprintsDeleteByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpCollTypeItemBlueprintsDeleteById().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/colltypeitemblueprints/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'DELETE',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint deletes a single collection type item blueprint.
	 */
	async httpCollTypeItemBlueprintsDeleteByIdRaw(
		requestParameters: HttpCollTypeItemBlueprintsDeleteByIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<void>> {
		const requestOptions = await this.httpCollTypeItemBlueprintsDeleteByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.VoidApiResponse(response);
	}

	/**
	 * This endpoint deletes a single collection type item blueprint.
	 */
	async httpCollTypeItemBlueprintsDeleteById(requestParameters: HttpCollTypeItemBlueprintsDeleteByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<void> {
		await this.httpCollTypeItemBlueprintsDeleteByIdRaw(requestParameters, initOverrides);
	}

	/**
	 * Creates request options for httpCollTypeItemBlueprintsGetAll without sending the request
	 */
	async httpCollTypeItemBlueprintsGetAllRequestOpts(requestParameters: HttpCollTypeItemBlueprintsGetAllRequest): Promise<runtime.RequestOpts> {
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

		let urlPath = `/colltypeitemblueprints`;

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint lists all collection type item blueprint in database.
	 */
	async httpCollTypeItemBlueprintsGetAllRaw(
		requestParameters: HttpCollTypeItemBlueprintsGetAllRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<Array<CollTypeItemBlueprint>>> {
		const requestOptions = await this.httpCollTypeItemBlueprintsGetAllRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => jsonValue.map(CollTypeItemBlueprintFromJSON));
	}

	/**
	 * This endpoint lists all collection type item blueprint in database.
	 */
	async httpCollTypeItemBlueprintsGetAll(
		requestParameters: HttpCollTypeItemBlueprintsGetAllRequest = {},
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<Array<CollTypeItemBlueprint>> {
		const response = await this.httpCollTypeItemBlueprintsGetAllRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpCollTypeItemBlueprintsGetById without sending the request
	 */
	async httpCollTypeItemBlueprintsGetByIdRequestOpts(requestParameters: HttpCollTypeItemBlueprintsGetByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpCollTypeItemBlueprintsGetById().');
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

		let urlPath = `/colltypeitemblueprints/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint returns a single collection type item blueprint by ID.
	 */
	async httpCollTypeItemBlueprintsGetByIdRaw(
		requestParameters: HttpCollTypeItemBlueprintsGetByIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<CollTypeItemBlueprint>> {
		const requestOptions = await this.httpCollTypeItemBlueprintsGetByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => CollTypeItemBlueprintFromJSON(jsonValue));
	}

	/**
	 * This endpoint returns a single collection type item blueprint by ID.
	 */
	async httpCollTypeItemBlueprintsGetById(requestParameters: HttpCollTypeItemBlueprintsGetByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<CollTypeItemBlueprint> {
		const response = await this.httpCollTypeItemBlueprintsGetByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpCollTypeItemBlueprintsUpdateById without sending the request
	 */
	async httpCollTypeItemBlueprintsUpdateByIdRequestOpts(requestParameters: HttpCollTypeItemBlueprintsUpdateByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpCollTypeItemBlueprintsUpdateById().');
		}

		if (requestParameters['collTypeItemBlueprint'] == null) {
			throw new runtime.RequiredError('collTypeItemBlueprint', 'Required parameter "collTypeItemBlueprint" was null or undefined when calling httpCollTypeItemBlueprintsUpdateById().');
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

		let urlPath = `/colltypeitemblueprints/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: CollTypeItemBlueprintToJSON(requestParameters['collTypeItemBlueprint'])
		};
	}

	/**
	 * This endpoint updates a single collection type item blueprint. Items and item refs are handled like the update of a collection type: missing items are created, existing items are only referenced; if \'item_refs\' are set as well, group and order are taken from the item ref with the same item_id and the other item refs are appended. A group name of an item is mapped to its item group. Stored refs to items or item groups which do not exist anymore are removed. \'items\' is deprecated on create and update, use \'item_refs\': requests with \'items\' will be rejected in a future version.
	 */
	async httpCollTypeItemBlueprintsUpdateByIdRaw(
		requestParameters: HttpCollTypeItemBlueprintsUpdateByIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<CollTypeItemBlueprint>> {
		const requestOptions = await this.httpCollTypeItemBlueprintsUpdateByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => CollTypeItemBlueprintFromJSON(jsonValue));
	}

	/**
	 * This endpoint updates a single collection type item blueprint. Items and item refs are handled like the update of a collection type: missing items are created, existing items are only referenced; if \'item_refs\' are set as well, group and order are taken from the item ref with the same item_id and the other item refs are appended. A group name of an item is mapped to its item group. Stored refs to items or item groups which do not exist anymore are removed. \'items\' is deprecated on create and update, use \'item_refs\': requests with \'items\' will be rejected in a future version.
	 */
	async httpCollTypeItemBlueprintsUpdateById(
		requestParameters: HttpCollTypeItemBlueprintsUpdateByIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<CollTypeItemBlueprint> {
		const response = await this.httpCollTypeItemBlueprintsUpdateByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}
}
