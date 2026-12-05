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
import { type AzureIdentity, AzureIdentityFromJSON, AzureIdentityToJSON } from '../models/AzureIdentity';
import { type PermissionSetting, PermissionSettingFromJSON, PermissionSettingToJSON } from '../models/PermissionSetting';

export interface HttpPermissionSettingsAddIdentitiesRequest {
	/**
	 *
	 */
	azureIdentity: Array<AzureIdentity>;
}

export interface HttpPermissionSettingsPutRequest {
	/**
	 *
	 */
	permissionSetting: PermissionSetting;
}

export interface HttpPermissionSettingsUpdateIdentityRequest {
	/**
	 * The ID of the requested identity
	 */
	id: string;
	/**
	 *
	 */
	azureIdentity: AzureIdentity;
}

/**
 *
 */
export class PermissionsManagementApi extends runtime.BaseAPI {
	/**
	 * Creates request options for httpPermissionSettingsAddIdentities without sending the request
	 */
	async httpPermissionSettingsAddIdentitiesRequestOpts(requestParameters: HttpPermissionSettingsAddIdentitiesRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['azureIdentity'] == null) {
			throw new runtime.RequiredError('azureIdentity', 'Required parameter "azureIdentity" was null or undefined when calling httpPermissionSettingsAddIdentities().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/permissions/settings/identities`;

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: requestParameters['azureIdentity']!.map(AzureIdentityToJSON)
		};
	}

	/**
	 * This endpoint creates one permission setting entry in the database.
	 */
	async httpPermissionSettingsAddIdentitiesRaw(
		requestParameters: HttpPermissionSettingsAddIdentitiesRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<AgravityInfoResponse>> {
		const requestOptions = await this.httpPermissionSettingsAddIdentitiesRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AgravityInfoResponseFromJSON(jsonValue));
	}

	/**
	 * This endpoint creates one permission setting entry in the database.
	 */
	async httpPermissionSettingsAddIdentities(
		requestParameters: HttpPermissionSettingsAddIdentitiesRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<AgravityInfoResponse> {
		const response = await this.httpPermissionSettingsAddIdentitiesRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpPermissionSettingsGet without sending the request
	 */
	async httpPermissionSettingsGetRequestOpts(): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/permissions/settings`;

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint lists all permission settings in database.
	 */
	async httpPermissionSettingsGetRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<PermissionSetting>> {
		const requestOptions = await this.httpPermissionSettingsGetRequestOpts();
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => PermissionSettingFromJSON(jsonValue));
	}

	/**
	 * This endpoint lists all permission settings in database.
	 */
	async httpPermissionSettingsGet(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<PermissionSetting> {
		const response = await this.httpPermissionSettingsGetRaw(initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpPermissionSettingsPut without sending the request
	 */
	async httpPermissionSettingsPutRequestOpts(requestParameters: HttpPermissionSettingsPutRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['permissionSetting'] == null) {
			throw new runtime.RequiredError('permissionSetting', 'Required parameter "permissionSetting" was null or undefined when calling httpPermissionSettingsPut().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/permissions/settings`;

		return {
			path: urlPath,
			method: 'PUT',
			headers: headerParameters,
			query: queryParameters,
			body: PermissionSettingToJSON(requestParameters['permissionSetting'])
		};
	}

	/**
	 * This endpoint creates one permission setting entry in the database.
	 */
	async httpPermissionSettingsPutRaw(
		requestParameters: HttpPermissionSettingsPutRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<PermissionSetting>> {
		const requestOptions = await this.httpPermissionSettingsPutRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => PermissionSettingFromJSON(jsonValue));
	}

	/**
	 * This endpoint creates one permission setting entry in the database.
	 */
	async httpPermissionSettingsPut(requestParameters: HttpPermissionSettingsPutRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<PermissionSetting> {
		const response = await this.httpPermissionSettingsPutRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpPermissionSettingsUpdateIdentity without sending the request
	 */
	async httpPermissionSettingsUpdateIdentityRequestOpts(requestParameters: HttpPermissionSettingsUpdateIdentityRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpPermissionSettingsUpdateIdentity().');
		}

		if (requestParameters['azureIdentity'] == null) {
			throw new runtime.RequiredError('azureIdentity', 'Required parameter "azureIdentity" was null or undefined when calling httpPermissionSettingsUpdateIdentity().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/permissions/settings/identities/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'PUT',
			headers: headerParameters,
			query: queryParameters,
			body: AzureIdentityToJSON(requestParameters['azureIdentity'])
		};
	}

	/**
	 * This endpoint updates one permission setting entry in the database.
	 */
	async httpPermissionSettingsUpdateIdentityRaw(
		requestParameters: HttpPermissionSettingsUpdateIdentityRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<AgravityInfoResponse>> {
		const requestOptions = await this.httpPermissionSettingsUpdateIdentityRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AgravityInfoResponseFromJSON(jsonValue));
	}

	/**
	 * This endpoint updates one permission setting entry in the database.
	 */
	async httpPermissionSettingsUpdateIdentity(
		requestParameters: HttpPermissionSettingsUpdateIdentityRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<AgravityInfoResponse> {
		const response = await this.httpPermissionSettingsUpdateIdentityRaw(requestParameters, initOverrides);
		return await response.value();
	}
}
