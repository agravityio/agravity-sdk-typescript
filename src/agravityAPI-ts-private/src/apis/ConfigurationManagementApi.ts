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
import { type AppConfigTableEntity, AppConfigTableEntityFromJSON, AppConfigTableEntityToJSON } from '../models/AppConfigTableEntity';
import { type FrontendAppConfig, FrontendAppConfigFromJSON, FrontendAppConfigToJSON } from '../models/FrontendAppConfig';

export interface HttpConfigDeleteSingleRequest {
	/**
	 * The key of the configuration.
	 */
	key: string;
}

export interface HttpConfigGetFrontendAllRequest {
	/**
	 * This returns only the custom created configurations.
	 */
	customonly?: boolean;
}

export interface HttpConfigUpdateRequest {
	/**
	 * The key of the configuration.
	 */
	key: string;
	/**
	 * Comma separated queue-names (have to start with 'setup-').
	 */
	addconfigqueues?: string;
}

export interface HttpConfigUpdateSingleRequest {
	/**
	 * The key of the configuration.
	 */
	key: string;
	/**
	 *
	 */
	appConfigTableEntity: AppConfigTableEntity;
}

/**
 *
 */
export class ConfigurationManagementApi extends runtime.BaseAPI {
	/**
	 * Creates request options for httpConfigDeleteSingle without sending the request
	 */
	async httpConfigDeleteSingleRequestOpts(requestParameters: HttpConfigDeleteSingleRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['key'] == null) {
			throw new runtime.RequiredError('key', 'Required parameter "key" was null or undefined when calling httpConfigDeleteSingle().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/config/{key}`;
		urlPath = urlPath.replace('{key}', encodeURIComponent(String(requestParameters['key'])));

		return {
			path: urlPath,
			method: 'DELETE',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * Deletes an existing custom config value with the given key. It will also refresh the current application configuration cache for this key.
	 */
	async httpConfigDeleteSingleRaw(requestParameters: HttpConfigDeleteSingleRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<void>> {
		const requestOptions = await this.httpConfigDeleteSingleRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.VoidApiResponse(response);
	}

	/**
	 * Deletes an existing custom config value with the given key. It will also refresh the current application configuration cache for this key.
	 */
	async httpConfigDeleteSingle(requestParameters: HttpConfigDeleteSingleRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<void> {
		await this.httpConfigDeleteSingleRaw(requestParameters, initOverrides);
	}

	/**
	 * Creates request options for httpConfigGetAll without sending the request
	 */
	async httpConfigGetAllRequestOpts(): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/config`;

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * Lists all config values stored in config table
	 */
	async httpConfigGetAllRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Array<AppConfigTableEntity>>> {
		const requestOptions = await this.httpConfigGetAllRequestOpts();
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => jsonValue.map(AppConfigTableEntityFromJSON));
	}

	/**
	 * Lists all config values stored in config table
	 */
	async httpConfigGetAll(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Array<AppConfigTableEntity>> {
		const response = await this.httpConfigGetAllRaw(initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpConfigGetFrontendAll without sending the request
	 */
	async httpConfigGetFrontendAllRequestOpts(requestParameters: HttpConfigGetFrontendAllRequest): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		if (requestParameters['customonly'] != null) {
			queryParameters['customonly'] = requestParameters['customonly'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/config/frontend`;

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * Lists config value only for frontend stored in config table. Optional to filter for custom values only. Without customonly the list also contains the authentication discovery entries AUTH_CLIENT_ID, AUTH_TENANT_ID, AUTH_EXTERNAL and AUTH_AUTHORITY (computed from the environment).
	 */
	async httpConfigGetFrontendAllRaw(
		requestParameters: HttpConfigGetFrontendAllRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<Array<FrontendAppConfig>>> {
		const requestOptions = await this.httpConfigGetFrontendAllRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => jsonValue.map(FrontendAppConfigFromJSON));
	}

	/**
	 * Lists config value only for frontend stored in config table. Optional to filter for custom values only. Without customonly the list also contains the authentication discovery entries AUTH_CLIENT_ID, AUTH_TENANT_ID, AUTH_EXTERNAL and AUTH_AUTHORITY (computed from the environment).
	 */
	async httpConfigGetFrontendAll(requestParameters: HttpConfigGetFrontendAllRequest = {}, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Array<FrontendAppConfig>> {
		const response = await this.httpConfigGetFrontendAllRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpConfigUpdate without sending the request
	 */
	async httpConfigUpdateRequestOpts(requestParameters: HttpConfigUpdateRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['key'] == null) {
			throw new runtime.RequiredError('key', 'Required parameter "key" was null or undefined when calling httpConfigUpdate().');
		}

		const queryParameters: any = {};

		if (requestParameters['addconfigqueues'] != null) {
			queryParameters['addconfigqueues'] = requestParameters['addconfigqueues'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/config`;
		urlPath = urlPath.replace('{key}', encodeURIComponent(String(requestParameters['key'])));

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This initializes all configurations and write them into appconfig table.
	 */
	async httpConfigUpdateRaw(requestParameters: HttpConfigUpdateRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<AppConfigTableEntity>> {
		const requestOptions = await this.httpConfigUpdateRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AppConfigTableEntityFromJSON(jsonValue));
	}

	/**
	 * This initializes all configurations and write them into appconfig table.
	 */
	async httpConfigUpdate(requestParameters: HttpConfigUpdateRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AppConfigTableEntity> {
		const response = await this.httpConfigUpdateRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpConfigUpdateSingle without sending the request
	 */
	async httpConfigUpdateSingleRequestOpts(requestParameters: HttpConfigUpdateSingleRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['key'] == null) {
			throw new runtime.RequiredError('key', 'Required parameter "key" was null or undefined when calling httpConfigUpdateSingle().');
		}

		if (requestParameters['appConfigTableEntity'] == null) {
			throw new runtime.RequiredError('appConfigTableEntity', 'Required parameter "appConfigTableEntity" was null or undefined when calling httpConfigUpdateSingle().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/config/{key}`;
		urlPath = urlPath.replace('{key}', encodeURIComponent(String(requestParameters['key'])));

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: AppConfigTableEntityToJSON(requestParameters['appConfigTableEntity'])
		};
	}

	/**
	 * Update an existing (pre-generated) config value (only value, content-type and description) or creates/updates custom config with the given key (full). It will also refresh the current application configuration cache for this key.
	 */
	async httpConfigUpdateSingleRaw(requestParameters: HttpConfigUpdateSingleRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<AppConfigTableEntity>> {
		const requestOptions = await this.httpConfigUpdateSingleRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AppConfigTableEntityFromJSON(jsonValue));
	}

	/**
	 * Update an existing (pre-generated) config value (only value, content-type and description) or creates/updates custom config with the given key (full). It will also refresh the current application configuration cache for this key.
	 */
	async httpConfigUpdateSingle(requestParameters: HttpConfigUpdateSingleRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AppConfigTableEntity> {
		const response = await this.httpConfigUpdateSingleRaw(requestParameters, initOverrides);
		return await response.value();
	}
}
