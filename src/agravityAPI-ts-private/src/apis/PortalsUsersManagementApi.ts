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
import { type AgravityPortalUser, AgravityPortalUserFromJSON, AgravityPortalUserToJSON } from '../models/AgravityPortalUser';

export interface HttpPortalsCreatePortalsUserRequest {
	/**
	 *
	 */
	agravityPortalUser: AgravityPortalUser;
}

export interface HttpPortalsDeletePortalUserRequest {
	/**
	 * The ID of the portal user which should be deleted
	 */
	id: string;
}

export interface HttpPortalsGetPortalUserByIdRequest {
	/**
	 * The ID of the portals user.
	 */
	id: string;
}

export interface HttpPortalsUpdatePortalUserByIdRequest {
	/**
	 * The ID of the portals user.
	 */
	id: string;
	/**
	 *
	 */
	agravityPortalUser: AgravityPortalUser;
}

/**
 *
 */
export class PortalsUsersManagementApi extends runtime.BaseAPI {
	/**
	 * Creates request options for httpPortalsCreatePortalsUser without sending the request
	 */
	async httpPortalsCreatePortalsUserRequestOpts(requestParameters: HttpPortalsCreatePortalsUserRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['agravityPortalUser'] == null) {
			throw new runtime.RequiredError('agravityPortalUser', 'Required parameter "agravityPortalUser" was null or undefined when calling httpPortalsCreatePortalsUser().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/portalsusers`;

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: AgravityPortalUserToJSON(requestParameters['agravityPortalUser'])
		};
	}

	/**
	 * This endpoint creates a portals user.
	 */
	async httpPortalsCreatePortalsUserRaw(
		requestParameters: HttpPortalsCreatePortalsUserRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<AgravityPortalUser>> {
		const requestOptions = await this.httpPortalsCreatePortalsUserRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AgravityPortalUserFromJSON(jsonValue));
	}

	/**
	 * This endpoint creates a portals user.
	 */
	async httpPortalsCreatePortalsUser(requestParameters: HttpPortalsCreatePortalsUserRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AgravityPortalUser> {
		const response = await this.httpPortalsCreatePortalsUserRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpPortalsDeletePortalUser without sending the request
	 */
	async httpPortalsDeletePortalUserRequestOpts(requestParameters: HttpPortalsDeletePortalUserRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpPortalsDeletePortalUser().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/portalsusers/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'DELETE',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint deletes a portal user.
	 */
	async httpPortalsDeletePortalUserRaw(requestParameters: HttpPortalsDeletePortalUserRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<string>> {
		const requestOptions = await this.httpPortalsDeletePortalUserRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		if (this.isJsonMime(response.headers.get('content-type'))) {
			return new runtime.JSONApiResponse<string>(response);
		} else {
			return new runtime.TextApiResponse(response) as any;
		}
	}

	/**
	 * This endpoint deletes a portal user.
	 */
	async httpPortalsDeletePortalUser(requestParameters: HttpPortalsDeletePortalUserRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<string> {
		const response = await this.httpPortalsDeletePortalUserRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpPortalsGetAllPortalUser without sending the request
	 */
	async httpPortalsGetAllPortalUserRequestOpts(): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/portalsusers`;

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint returns all portal users.
	 */
	async httpPortalsGetAllPortalUserRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Array<AgravityPortalUser>>> {
		const requestOptions = await this.httpPortalsGetAllPortalUserRequestOpts();
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => jsonValue.map(AgravityPortalUserFromJSON));
	}

	/**
	 * This endpoint returns all portal users.
	 */
	async httpPortalsGetAllPortalUser(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Array<AgravityPortalUser>> {
		const response = await this.httpPortalsGetAllPortalUserRaw(initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpPortalsGetPortalUserById without sending the request
	 */
	async httpPortalsGetPortalUserByIdRequestOpts(requestParameters: HttpPortalsGetPortalUserByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpPortalsGetPortalUserById().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/portalsusers/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint returns single portals user.
	 */
	async httpPortalsGetPortalUserByIdRaw(
		requestParameters: HttpPortalsGetPortalUserByIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<Array<AgravityPortalUser>>> {
		const requestOptions = await this.httpPortalsGetPortalUserByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => jsonValue.map(AgravityPortalUserFromJSON));
	}

	/**
	 * This endpoint returns single portals user.
	 */
	async httpPortalsGetPortalUserById(requestParameters: HttpPortalsGetPortalUserByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Array<AgravityPortalUser>> {
		const response = await this.httpPortalsGetPortalUserByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpPortalsUpdatePortalUserById without sending the request
	 */
	async httpPortalsUpdatePortalUserByIdRequestOpts(requestParameters: HttpPortalsUpdatePortalUserByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpPortalsUpdatePortalUserById().');
		}

		if (requestParameters['agravityPortalUser'] == null) {
			throw new runtime.RequiredError('agravityPortalUser', 'Required parameter "agravityPortalUser" was null or undefined when calling httpPortalsUpdatePortalUserById().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/portalsusers/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: AgravityPortalUserToJSON(requestParameters['agravityPortalUser'])
		};
	}

	/**
	 * This endpoint updates a portals user.
	 */
	async httpPortalsUpdatePortalUserByIdRaw(
		requestParameters: HttpPortalsUpdatePortalUserByIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<AgravityPortalUser>> {
		const requestOptions = await this.httpPortalsUpdatePortalUserByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AgravityPortalUserFromJSON(jsonValue));
	}

	/**
	 * This endpoint updates a portals user.
	 */
	async httpPortalsUpdatePortalUserById(requestParameters: HttpPortalsUpdatePortalUserByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AgravityPortalUser> {
		const response = await this.httpPortalsUpdatePortalUserByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}
}
