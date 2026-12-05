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
import { type PermissionToProfileBody, PermissionToProfileBodyFromJSON, PermissionToProfileBodyToJSON } from '../models/PermissionToProfileBody';
import { type Profile, ProfileFromJSON, ProfileToJSON } from '../models/Profile';

export interface HttpPermissionsToProfileRequest {
	/**
	 * The ID of the profile.
	 */
	id: string;
	/**
	 *
	 */
	permissionToProfileBody: PermissionToProfileBody;
}

export interface HttpProfilesCreateRequest {
	/**
	 *
	 */
	profile: Profile;
}

export interface HttpProfilesDeleteByIdRequest {
	/**
	 * The ID of the profile.
	 */
	id: string;
}

export interface HttpProfilesGetByIdRequest {
	/**
	 * The ID of the profile.
	 */
	id: string;
}

export interface HttpProfilesUpdateByIdRequest {
	/**
	 * The ID of the profile.
	 */
	id: string;
	/**
	 *
	 */
	profile: Profile;
}

/**
 *
 */
export class ProfilesManagementApi extends runtime.BaseAPI {
	/**
	 * Creates request options for httpPermissionsToProfile without sending the request
	 */
	async httpPermissionsToProfileRequestOpts(requestParameters: HttpPermissionsToProfileRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpPermissionsToProfile().');
		}

		if (requestParameters['permissionToProfileBody'] == null) {
			throw new runtime.RequiredError('permissionToProfileBody', 'Required parameter "permissionToProfileBody" was null or undefined when calling httpPermissionsToProfile().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/profiles/{id}/toprofile`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: PermissionToProfileBodyToJSON(requestParameters['permissionToProfileBody'])
		};
	}

	/**
	 * This endpoint allows to assign/unassign permissions in the form of a user or group ID to a profile.
	 */
	async httpPermissionsToProfileRaw(requestParameters: HttpPermissionsToProfileRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Profile>> {
		const requestOptions = await this.httpPermissionsToProfileRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => ProfileFromJSON(jsonValue));
	}

	/**
	 * This endpoint allows to assign/unassign permissions in the form of a user or group ID to a profile.
	 */
	async httpPermissionsToProfile(requestParameters: HttpPermissionsToProfileRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Profile> {
		const response = await this.httpPermissionsToProfileRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpProfilesCreate without sending the request
	 */
	async httpProfilesCreateRequestOpts(requestParameters: HttpProfilesCreateRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['profile'] == null) {
			throw new runtime.RequiredError('profile', 'Required parameter "profile" was null or undefined when calling httpProfilesCreate().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/profiles`;

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: ProfileToJSON(requestParameters['profile'])
		};
	}

	/**
	 * This endpoint creates a profile and adds the information to the database.
	 */
	async httpProfilesCreateRaw(requestParameters: HttpProfilesCreateRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Profile>> {
		const requestOptions = await this.httpProfilesCreateRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => ProfileFromJSON(jsonValue));
	}

	/**
	 * This endpoint creates a profile and adds the information to the database.
	 */
	async httpProfilesCreate(requestParameters: HttpProfilesCreateRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Profile> {
		const response = await this.httpProfilesCreateRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpProfilesDeleteById without sending the request
	 */
	async httpProfilesDeleteByIdRequestOpts(requestParameters: HttpProfilesDeleteByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpProfilesDeleteById().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/profiles/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'DELETE',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint deletes a single profile.
	 */
	async httpProfilesDeleteByIdRaw(requestParameters: HttpProfilesDeleteByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<void>> {
		const requestOptions = await this.httpProfilesDeleteByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.VoidApiResponse(response);
	}

	/**
	 * This endpoint deletes a single profile.
	 */
	async httpProfilesDeleteById(requestParameters: HttpProfilesDeleteByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<void> {
		await this.httpProfilesDeleteByIdRaw(requestParameters, initOverrides);
	}

	/**
	 * Creates request options for httpProfilesGetAll without sending the request
	 */
	async httpProfilesGetAllRequestOpts(): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/profiles`;

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint lists all profiles in database.
	 */
	async httpProfilesGetAllRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Array<Profile>>> {
		const requestOptions = await this.httpProfilesGetAllRequestOpts();
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => jsonValue.map(ProfileFromJSON));
	}

	/**
	 * This endpoint lists all profiles in database.
	 */
	async httpProfilesGetAll(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Array<Profile>> {
		const response = await this.httpProfilesGetAllRaw(initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpProfilesGetById without sending the request
	 */
	async httpProfilesGetByIdRequestOpts(requestParameters: HttpProfilesGetByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpProfilesGetById().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/profiles/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint gets a single profile by ID from database.
	 */
	async httpProfilesGetByIdRaw(requestParameters: HttpProfilesGetByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Profile>> {
		const requestOptions = await this.httpProfilesGetByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => ProfileFromJSON(jsonValue));
	}

	/**
	 * This endpoint gets a single profile by ID from database.
	 */
	async httpProfilesGetById(requestParameters: HttpProfilesGetByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Profile> {
		const response = await this.httpProfilesGetByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpProfilesUpdateById without sending the request
	 */
	async httpProfilesUpdateByIdRequestOpts(requestParameters: HttpProfilesUpdateByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpProfilesUpdateById().');
		}

		if (requestParameters['profile'] == null) {
			throw new runtime.RequiredError('profile', 'Required parameter "profile" was null or undefined when calling httpProfilesUpdateById().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/profiles/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: ProfileToJSON(requestParameters['profile'])
		};
	}

	/**
	 * Updates a profile in database.
	 */
	async httpProfilesUpdateByIdRaw(requestParameters: HttpProfilesUpdateByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Profile>> {
		const requestOptions = await this.httpProfilesUpdateByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => ProfileFromJSON(jsonValue));
	}

	/**
	 * Updates a profile in database.
	 */
	async httpProfilesUpdateById(requestParameters: HttpProfilesUpdateByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Profile> {
		const response = await this.httpProfilesUpdateByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}
}
