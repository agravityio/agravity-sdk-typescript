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
import { type AgravityUser, AgravityUserFromJSON, AgravityUserToJSON } from '../models/AgravityUser';
import { type AgravityUserDto, AgravityUserDtoFromJSON, AgravityUserDtoToJSON } from '../models/AgravityUserDto';
import { type Feature, FeatureFromJSON, FeatureToJSON } from '../models/Feature';
import { type SasToken, SasTokenFromJSON, SasTokenToJSON } from '../models/SasToken';

export interface HttpAuthCreatePublicApiKeyRequest {
	/**
	 *
	 */
	agravityUserDto: AgravityUserDto;
}

export interface HttpAuthDeleteAgravityUserRequest {
	/**
	 * The ID of the user
	 */
	id: string;
}

export interface HttpAuthDeletePublicApiKeyRequest {
	/**
	 * The ID of api key user
	 */
	id: string;
}

export interface HttpAuthGetAgravityUserByIdRequest {
	/**
	 * The ID of the requested Agravity user.
	 */
	id: string;
	/**
	 * (Optional): If the reponse should be limited to name and email.
	 */
	limit?: boolean;
}

export interface HttpAuthGetAgravityUsersRequest {
	/**
	 * (Optional): If the reponse should be limited to name and email.
	 */
	limit?: boolean;
	/**
	 * (Optional): If the response should be limited to api key users
	 */
	apikey?: boolean;
}

export interface HttpAuthGetBlobReadSasTokenRequest {
	/**
	 * The name of the blob (aka the ID of the asset)
	 */
	blobName: string;
}

export interface HttpAuthGetContainerReadSasTokenRequest {
	/**
	 * The name of the requested storage container.
	 */
	containerName: string;
}

export interface HttpAuthGetContainerWriteSasTokenRequest {
	/**
	 * The name of the blob container
	 */
	containerName: string;
}

export interface HttpAuthPatchImpersonateUserRequest {
	/**
	 * The ID of the user which should be impersonated.
	 */
	id: string;
}

/**
 *
 */
export class AuthenticationManagementApi extends runtime.BaseAPI {
	/**
	 * Creates request options for httpAuthCreatePublicApiKey without sending the request
	 */
	async httpAuthCreatePublicApiKeyRequestOpts(requestParameters: HttpAuthCreatePublicApiKeyRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['agravityUserDto'] == null) {
			throw new runtime.RequiredError('agravityUserDto', 'Required parameter "agravityUserDto" was null or undefined when calling httpAuthCreatePublicApiKey().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/auth/apikey`;

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: AgravityUserDtoToJSON(requestParameters['agravityUserDto'])
		};
	}

	/**
	 * This endpoint creates a new api key user in database and registers it on the public function
	 */
	async httpAuthCreatePublicApiKeyRaw(requestParameters: HttpAuthCreatePublicApiKeyRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<AgravityUser>> {
		const requestOptions = await this.httpAuthCreatePublicApiKeyRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AgravityUserFromJSON(jsonValue));
	}

	/**
	 * This endpoint creates a new api key user in database and registers it on the public function
	 */
	async httpAuthCreatePublicApiKey(requestParameters: HttpAuthCreatePublicApiKeyRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AgravityUser> {
		const response = await this.httpAuthCreatePublicApiKeyRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpAuthDeleteAgravityUser without sending the request
	 */
	async httpAuthDeleteAgravityUserRequestOpts(requestParameters: HttpAuthDeleteAgravityUserRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpAuthDeleteAgravityUser().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/auth/user/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'DELETE',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint deletes an agravity user.
	 */
	async httpAuthDeleteAgravityUserRaw(requestParameters: HttpAuthDeleteAgravityUserRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<void>> {
		const requestOptions = await this.httpAuthDeleteAgravityUserRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.VoidApiResponse(response);
	}

	/**
	 * This endpoint deletes an agravity user.
	 */
	async httpAuthDeleteAgravityUser(requestParameters: HttpAuthDeleteAgravityUserRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<void> {
		await this.httpAuthDeleteAgravityUserRaw(requestParameters, initOverrides);
	}

	/**
	 * Creates request options for httpAuthDeleteImpersonateUser without sending the request
	 */
	async httpAuthDeleteImpersonateUserRequestOpts(): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/auth/impersonate`;

		return {
			path: urlPath,
			method: 'DELETE',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint to end impersonation an Agravity user.
	 */
	async httpAuthDeleteImpersonateUserRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<AgravityInfoResponse>> {
		const requestOptions = await this.httpAuthDeleteImpersonateUserRequestOpts();
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AgravityInfoResponseFromJSON(jsonValue));
	}

	/**
	 * This endpoint to end impersonation an Agravity user.
	 */
	async httpAuthDeleteImpersonateUser(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AgravityInfoResponse> {
		const response = await this.httpAuthDeleteImpersonateUserRaw(initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpAuthDeletePublicApiKey without sending the request
	 */
	async httpAuthDeletePublicApiKeyRequestOpts(requestParameters: HttpAuthDeletePublicApiKeyRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpAuthDeletePublicApiKey().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/auth/apikey/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'DELETE',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint deletes an api key user and removed the key from public functions.
	 */
	async httpAuthDeletePublicApiKeyRaw(requestParameters: HttpAuthDeletePublicApiKeyRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<void>> {
		const requestOptions = await this.httpAuthDeletePublicApiKeyRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.VoidApiResponse(response);
	}

	/**
	 * This endpoint deletes an api key user and removed the key from public functions.
	 */
	async httpAuthDeletePublicApiKey(requestParameters: HttpAuthDeletePublicApiKeyRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<void> {
		await this.httpAuthDeletePublicApiKeyRaw(requestParameters, initOverrides);
	}

	/**
	 * Creates request options for httpAuthGetAgravityUser without sending the request
	 */
	async httpAuthGetAgravityUserRequestOpts(): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/auth/user`;

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint returns the user from database of the HTTP request.
	 */
	async httpAuthGetAgravityUserRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<AgravityUser>> {
		const requestOptions = await this.httpAuthGetAgravityUserRequestOpts();
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AgravityUserFromJSON(jsonValue));
	}

	/**
	 * This endpoint returns the user from database of the HTTP request.
	 */
	async httpAuthGetAgravityUser(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AgravityUser> {
		const response = await this.httpAuthGetAgravityUserRaw(initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpAuthGetAgravityUserById without sending the request
	 */
	async httpAuthGetAgravityUserByIdRequestOpts(requestParameters: HttpAuthGetAgravityUserByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpAuthGetAgravityUserById().');
		}

		const queryParameters: any = {};

		if (requestParameters['limit'] != null) {
			queryParameters['limit'] = requestParameters['limit'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/auth/users/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This gets the user information about an Agravity User (incl. Online Status). Only full information if requester and userId are the same or it has role Admin.
	 */
	async httpAuthGetAgravityUserByIdRaw(
		requestParameters: HttpAuthGetAgravityUserByIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<AgravityUser>> {
		const requestOptions = await this.httpAuthGetAgravityUserByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AgravityUserFromJSON(jsonValue));
	}

	/**
	 * This gets the user information about an Agravity User (incl. Online Status). Only full information if requester and userId are the same or it has role Admin.
	 */
	async httpAuthGetAgravityUserById(requestParameters: HttpAuthGetAgravityUserByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AgravityUser> {
		const response = await this.httpAuthGetAgravityUserByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpAuthGetAgravityUsers without sending the request
	 */
	async httpAuthGetAgravityUsersRequestOpts(requestParameters: HttpAuthGetAgravityUsersRequest): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		if (requestParameters['limit'] != null) {
			queryParameters['limit'] = requestParameters['limit'];
		}

		if (requestParameters['apikey'] != null) {
			queryParameters['apikey'] = requestParameters['apikey'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/auth/users`;

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint returns all the Agravity users from database.
	 */
	async httpAuthGetAgravityUsersRaw(
		requestParameters: HttpAuthGetAgravityUsersRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<Array<AgravityUser>>> {
		const requestOptions = await this.httpAuthGetAgravityUsersRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => jsonValue.map(AgravityUserFromJSON));
	}

	/**
	 * This endpoint returns all the Agravity users from database.
	 */
	async httpAuthGetAgravityUsers(requestParameters: HttpAuthGetAgravityUsersRequest = {}, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Array<AgravityUser>> {
		const response = await this.httpAuthGetAgravityUsersRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpAuthGetAgravityUsersFeatures without sending the request
	 */
	async httpAuthGetAgravityUsersFeaturesRequestOpts(): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/auth/features`;

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint gets the agravity users allowed features.
	 */
	async httpAuthGetAgravityUsersFeaturesRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Array<Feature>>> {
		const requestOptions = await this.httpAuthGetAgravityUsersFeaturesRequestOpts();
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => jsonValue.map(FeatureFromJSON));
	}

	/**
	 * This endpoint gets the agravity users allowed features.
	 */
	async httpAuthGetAgravityUsersFeatures(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Array<Feature>> {
		const response = await this.httpAuthGetAgravityUsersFeaturesRaw(initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpAuthGetAppClientId without sending the request
	 */
	async httpAuthGetAppClientIdRequestOpts(): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/auth/clientid`;

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint gets the ID of the application client.
	 */
	async httpAuthGetAppClientIdRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<AgravityInfoResponse>> {
		const requestOptions = await this.httpAuthGetAppClientIdRequestOpts();
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AgravityInfoResponseFromJSON(jsonValue));
	}

	/**
	 * This endpoint gets the ID of the application client.
	 */
	async httpAuthGetAppClientId(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AgravityInfoResponse> {
		const response = await this.httpAuthGetAppClientIdRaw(initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpAuthGetBlobReadSasToken without sending the request
	 */
	async httpAuthGetBlobReadSasTokenRequestOpts(requestParameters: HttpAuthGetBlobReadSasTokenRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['blobName'] == null) {
			throw new runtime.RequiredError('blobName', 'Required parameter "blobName" was null or undefined when calling httpAuthGetBlobReadSasToken().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/auth/blob/{blobName}`;
		urlPath = urlPath.replace('{blobName}', encodeURIComponent(String(requestParameters['blobName'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint creates and returns a SAS token for a single blob inside the optimized OR thumbnails container.
	 */
	async httpAuthGetBlobReadSasTokenRaw(requestParameters: HttpAuthGetBlobReadSasTokenRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<SasToken>> {
		const requestOptions = await this.httpAuthGetBlobReadSasTokenRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => SasTokenFromJSON(jsonValue));
	}

	/**
	 * This endpoint creates and returns a SAS token for a single blob inside the optimized OR thumbnails container.
	 */
	async httpAuthGetBlobReadSasToken(requestParameters: HttpAuthGetBlobReadSasTokenRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<SasToken> {
		const response = await this.httpAuthGetBlobReadSasTokenRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpAuthGetContainerReadSasToken without sending the request
	 */
	async httpAuthGetContainerReadSasTokenRequestOpts(requestParameters: HttpAuthGetContainerReadSasTokenRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['containerName'] == null) {
			throw new runtime.RequiredError('containerName', 'Required parameter "containerName" was null or undefined when calling httpAuthGetContainerReadSasToken().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/auth/container/{containerName}`;
		urlPath = urlPath.replace('{containerName}', encodeURIComponent(String(requestParameters['containerName'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint creates and returns a SAS token for a single container with read only access
	 */
	async httpAuthGetContainerReadSasTokenRaw(
		requestParameters: HttpAuthGetContainerReadSasTokenRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<SasToken>> {
		const requestOptions = await this.httpAuthGetContainerReadSasTokenRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => SasTokenFromJSON(jsonValue));
	}

	/**
	 * This endpoint creates and returns a SAS token for a single container with read only access
	 */
	async httpAuthGetContainerReadSasToken(requestParameters: HttpAuthGetContainerReadSasTokenRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<SasToken> {
		const response = await this.httpAuthGetContainerReadSasTokenRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpAuthGetContainerWriteSasToken without sending the request
	 */
	async httpAuthGetContainerWriteSasTokenRequestOpts(requestParameters: HttpAuthGetContainerWriteSasTokenRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['containerName'] == null) {
			throw new runtime.RequiredError('containerName', 'Required parameter "containerName" was null or undefined when calling httpAuthGetContainerWriteSasToken().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/auth/containerwrite/{containerName}`;
		urlPath = urlPath.replace('{containerName}', encodeURIComponent(String(requestParameters['containerName'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint creates and returns a SAS-Token with write access for the requested container
	 */
	async httpAuthGetContainerWriteSasTokenRaw(
		requestParameters: HttpAuthGetContainerWriteSasTokenRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<SasToken>> {
		const requestOptions = await this.httpAuthGetContainerWriteSasTokenRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => SasTokenFromJSON(jsonValue));
	}

	/**
	 * This endpoint creates and returns a SAS-Token with write access for the requested container
	 */
	async httpAuthGetContainerWriteSasToken(requestParameters: HttpAuthGetContainerWriteSasTokenRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<SasToken> {
		const response = await this.httpAuthGetContainerWriteSasTokenRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpAuthGetInboxContainerWriteSasToken without sending the request
	 * @deprecated
	 */
	async httpAuthGetInboxContainerWriteSasTokenRequestOpts(): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/auth/inbox`;

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint creates and returns a SAS-Token with write access for the inbox container. Do not use this any longer. Use HttpAuthGetContainerWriteSasToken with inbox as container name.
	 * @deprecated
	 */
	async httpAuthGetInboxContainerWriteSasTokenRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<SasToken>> {
		const requestOptions = await this.httpAuthGetInboxContainerWriteSasTokenRequestOpts();
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => SasTokenFromJSON(jsonValue));
	}

	/**
	 * This endpoint creates and returns a SAS-Token with write access for the inbox container. Do not use this any longer. Use HttpAuthGetContainerWriteSasToken with inbox as container name.
	 * @deprecated
	 */
	async httpAuthGetInboxContainerWriteSasToken(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<SasToken> {
		const response = await this.httpAuthGetInboxContainerWriteSasTokenRaw(initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpAuthGetUserId without sending the request
	 */
	async httpAuthGetUserIdRequestOpts(): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/auth/userid`;

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint gets the ID of the user.
	 */
	async httpAuthGetUserIdRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<AgravityInfoResponse>> {
		const requestOptions = await this.httpAuthGetUserIdRequestOpts();
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AgravityInfoResponseFromJSON(jsonValue));
	}

	/**
	 * This endpoint gets the ID of the user.
	 */
	async httpAuthGetUserId(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AgravityInfoResponse> {
		const response = await this.httpAuthGetUserIdRaw(initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpAuthPatchImpersonateUser without sending the request
	 */
	async httpAuthPatchImpersonateUserRequestOpts(requestParameters: HttpAuthPatchImpersonateUserRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpAuthPatchImpersonateUser().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/auth/impersonate/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'PATCH',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint to impersonate an Agravity user.
	 */
	async httpAuthPatchImpersonateUserRaw(
		requestParameters: HttpAuthPatchImpersonateUserRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<AgravityInfoResponse>> {
		const requestOptions = await this.httpAuthPatchImpersonateUserRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AgravityInfoResponseFromJSON(jsonValue));
	}

	/**
	 * This endpoint to impersonate an Agravity user.
	 */
	async httpAuthPatchImpersonateUser(requestParameters: HttpAuthPatchImpersonateUserRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AgravityInfoResponse> {
		const response = await this.httpAuthPatchImpersonateUserRaw(requestParameters, initOverrides);
		return await response.value();
	}
}
