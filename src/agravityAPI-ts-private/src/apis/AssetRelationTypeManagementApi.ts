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
import { type AssetRelationType, AssetRelationTypeFromJSON, AssetRelationTypeToJSON } from '../models/AssetRelationType';
import { type PermissionChange, PermissionChangeFromJSON, PermissionChangeToJSON } from '../models/PermissionChange';

export interface HttpAssetRelationTypeCreateRequest {
	/**
	 *
	 */
	assetRelationType: AssetRelationType;
	/**
	 * When default language should be returned and the translation dictionary is delivered. (Ignores the "Accept-Language" header)
	 */
	translations?: boolean;
	/**
	 * The requested language of the response. If not matching it falls back to default language.
	 */
	acceptLanguage?: string;
}

export interface HttpAssetRelationTypeDeleteByIdRequest {
	/**
	 * The ID of the asset relation type.
	 */
	id: string;
}

export interface HttpAssetRelationTypeGetAllRequest {
	/**
	 * When default language should be returned and the translation dictionary is delivered. (Ignores the "Accept-Language" header)
	 */
	translations?: boolean;
	/**
	 * The requested language of the response. If not matching it falls back to default language.
	 */
	acceptLanguage?: string;
}

export interface HttpAssetRelationTypeGetByIdRequest {
	/**
	 * The ID of the asset relation type.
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

export interface HttpAssetRelationTypeUpdatePermissionsByIdRequest {
	/**
	 * The ID of the asset relation type.
	 */
	id: string;
	/**
	 *
	 */
	permissionChange: PermissionChange;
}

export interface HttpAssetRelationTypeUpdateWithIdRequest {
	/**
	 * The ID of the asset relation type.
	 */
	id: string;
	/**
	 *
	 */
	assetRelationType: AssetRelationType;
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
export class AssetRelationTypeManagementApi extends runtime.BaseAPI {
	/**
	 * Creates request options for httpAssetRelationTypeCreate without sending the request
	 */
	async httpAssetRelationTypeCreateRequestOpts(requestParameters: HttpAssetRelationTypeCreateRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['assetRelationType'] == null) {
			throw new runtime.RequiredError('assetRelationType', 'Required parameter "assetRelationType" was null or undefined when calling httpAssetRelationTypeCreate().');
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

		let urlPath = `/assetrelationtypes`;

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: AssetRelationTypeToJSON(requestParameters['assetRelationType'])
		};
	}

	/**
	 * This endpoint creates one asset relation type entry in the database.
	 */
	async httpAssetRelationTypeCreateRaw(
		requestParameters: HttpAssetRelationTypeCreateRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<AssetRelationType>> {
		const requestOptions = await this.httpAssetRelationTypeCreateRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AssetRelationTypeFromJSON(jsonValue));
	}

	/**
	 * This endpoint creates one asset relation type entry in the database.
	 */
	async httpAssetRelationTypeCreate(requestParameters: HttpAssetRelationTypeCreateRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AssetRelationType> {
		const response = await this.httpAssetRelationTypeCreateRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpAssetRelationTypeDeleteById without sending the request
	 */
	async httpAssetRelationTypeDeleteByIdRequestOpts(requestParameters: HttpAssetRelationTypeDeleteByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpAssetRelationTypeDeleteById().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assetrelationtypes/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'DELETE',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint deletes a single asset relation type.
	 */
	async httpAssetRelationTypeDeleteByIdRaw(
		requestParameters: HttpAssetRelationTypeDeleteByIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<void>> {
		const requestOptions = await this.httpAssetRelationTypeDeleteByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.VoidApiResponse(response);
	}

	/**
	 * This endpoint deletes a single asset relation type.
	 */
	async httpAssetRelationTypeDeleteById(requestParameters: HttpAssetRelationTypeDeleteByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<void> {
		await this.httpAssetRelationTypeDeleteByIdRaw(requestParameters, initOverrides);
	}

	/**
	 * Creates request options for httpAssetRelationTypeGetAll without sending the request
	 */
	async httpAssetRelationTypeGetAllRequestOpts(requestParameters: HttpAssetRelationTypeGetAllRequest): Promise<runtime.RequestOpts> {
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

		let urlPath = `/assetrelationtypes`;

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint lists all asset relation types in database.
	 */
	async httpAssetRelationTypeGetAllRaw(
		requestParameters: HttpAssetRelationTypeGetAllRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<Array<AssetRelationType>>> {
		const requestOptions = await this.httpAssetRelationTypeGetAllRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => jsonValue.map(AssetRelationTypeFromJSON));
	}

	/**
	 * This endpoint lists all asset relation types in database.
	 */
	async httpAssetRelationTypeGetAll(requestParameters: HttpAssetRelationTypeGetAllRequest = {}, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Array<AssetRelationType>> {
		const response = await this.httpAssetRelationTypeGetAllRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpAssetRelationTypeGetById without sending the request
	 */
	async httpAssetRelationTypeGetByIdRequestOpts(requestParameters: HttpAssetRelationTypeGetByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpAssetRelationTypeGetById().');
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

		let urlPath = `/assetrelationtypes/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint gets a single asset relation type.
	 */
	async httpAssetRelationTypeGetByIdRaw(
		requestParameters: HttpAssetRelationTypeGetByIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<AssetRelationType>> {
		const requestOptions = await this.httpAssetRelationTypeGetByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AssetRelationTypeFromJSON(jsonValue));
	}

	/**
	 * This endpoint gets a single asset relation type.
	 */
	async httpAssetRelationTypeGetById(requestParameters: HttpAssetRelationTypeGetByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AssetRelationType> {
		const response = await this.httpAssetRelationTypeGetByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpAssetRelationTypeUpdatePermissionsById without sending the request
	 */
	async httpAssetRelationTypeUpdatePermissionsByIdRequestOpts(requestParameters: HttpAssetRelationTypeUpdatePermissionsByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpAssetRelationTypeUpdatePermissionsById().');
		}

		if (requestParameters['permissionChange'] == null) {
			throw new runtime.RequiredError('permissionChange', 'Required parameter "permissionChange" was null or undefined when calling httpAssetRelationTypeUpdatePermissionsById().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assetrelationtypes/{id}/permissions`;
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
	 * This endpoint updates the permissions of the asset relation type.
	 */
	async httpAssetRelationTypeUpdatePermissionsByIdRaw(
		requestParameters: HttpAssetRelationTypeUpdatePermissionsByIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<AgravityInfoResponse>> {
		const requestOptions = await this.httpAssetRelationTypeUpdatePermissionsByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AgravityInfoResponseFromJSON(jsonValue));
	}

	/**
	 * This endpoint updates the permissions of the asset relation type.
	 */
	async httpAssetRelationTypeUpdatePermissionsById(
		requestParameters: HttpAssetRelationTypeUpdatePermissionsByIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<AgravityInfoResponse> {
		const response = await this.httpAssetRelationTypeUpdatePermissionsByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpAssetRelationTypeUpdateWithId without sending the request
	 */
	async httpAssetRelationTypeUpdateWithIdRequestOpts(requestParameters: HttpAssetRelationTypeUpdateWithIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpAssetRelationTypeUpdateWithId().');
		}

		if (requestParameters['assetRelationType'] == null) {
			throw new runtime.RequiredError('assetRelationType', 'Required parameter "assetRelationType" was null or undefined when calling httpAssetRelationTypeUpdateWithId().');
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

		let urlPath = `/assetrelationtypes/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: AssetRelationTypeToJSON(requestParameters['assetRelationType'])
		};
	}

	/**
	 * This endpoint updates an asset relation type entry in the database. Changes to hierarchical, sequential and unique per asset are not allowed if there are already asset relations using this type.
	 */
	async httpAssetRelationTypeUpdateWithIdRaw(
		requestParameters: HttpAssetRelationTypeUpdateWithIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<AssetRelationType>> {
		const requestOptions = await this.httpAssetRelationTypeUpdateWithIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AssetRelationTypeFromJSON(jsonValue));
	}

	/**
	 * This endpoint updates an asset relation type entry in the database. Changes to hierarchical, sequential and unique per asset are not allowed if there are already asset relations using this type.
	 */
	async httpAssetRelationTypeUpdateWithId(requestParameters: HttpAssetRelationTypeUpdateWithIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AssetRelationType> {
		const response = await this.httpAssetRelationTypeUpdateWithIdRaw(requestParameters, initOverrides);
		return await response.value();
	}
}
