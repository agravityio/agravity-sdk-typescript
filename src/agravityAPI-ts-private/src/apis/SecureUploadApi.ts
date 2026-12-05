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
import { type ApiKeyResponse, ApiKeyResponseFromJSON, ApiKeyResponseToJSON } from '../models/ApiKeyResponse';
import { type SecureUploadEntity, SecureUploadEntityFromJSON, SecureUploadEntityToJSON } from '../models/SecureUploadEntity';

export interface HttpGetSecureUploadApiKeyByIdRequest {
	/**
	 * The ID of the secure upload collection.
	 */
	id: string;
}

export interface HttpGetSecureUploadListOfUserRequest {
	/**
	 * (optional) The ID of the collection where this secure upload should be filtered.
	 */
	collectionid?: string;
}

export interface HttpSecureUploadCreateForUserRequest {
	/**
	 *
	 */
	secureUploadEntity: SecureUploadEntity;
	/**
	 * Used to enable sftp secure file upload. Assets imported through SFTP are created without asset metadata: the configured asset_metadata_items / asset_metadata_optional_items are not applied to them (by design).
	 */
	sftpenabled?: boolean;
}

export interface HttpSecureUploadEntityCheckByIdRequest {
	/**
	 * The ID of the secure upload collection.
	 */
	id: string;
}

export interface HttpSecureUploadToCollectionsDeleteByIdRequest {
	/**
	 * The ID of the secure upload collection.
	 */
	id: string;
}

export interface HttpSecureUploadUpdateWithIdRequest {
	/**
	 * The ID of the secure upload
	 */
	id: string;
	/**
	 *
	 */
	secureUploadEntity: SecureUploadEntity;
}

/**
 *
 */
export class SecureUploadApi extends runtime.BaseAPI {
	/**
	 * Creates request options for httpGetSecureUploadApiKeyById without sending the request
	 */
	async httpGetSecureUploadApiKeyByIdRequestOpts(requestParameters: HttpGetSecureUploadApiKeyByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpGetSecureUploadApiKeyById().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/secureupload/{id}/apikey`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * Returns the API Key of a secure upload
	 */
	async httpGetSecureUploadApiKeyByIdRaw(
		requestParameters: HttpGetSecureUploadApiKeyByIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<ApiKeyResponse>> {
		const requestOptions = await this.httpGetSecureUploadApiKeyByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => ApiKeyResponseFromJSON(jsonValue));
	}

	/**
	 * Returns the API Key of a secure upload
	 */
	async httpGetSecureUploadApiKeyById(requestParameters: HttpGetSecureUploadApiKeyByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<ApiKeyResponse> {
		const response = await this.httpGetSecureUploadApiKeyByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpGetSecureUploadListOfUser without sending the request
	 */
	async httpGetSecureUploadListOfUserRequestOpts(requestParameters: HttpGetSecureUploadListOfUserRequest): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		if (requestParameters['collectionid'] != null) {
			queryParameters['collectionid'] = requestParameters['collectionid'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/secureupload`;

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This lists the secure upload collection which are stored in the database for a specific user (Taken from Bearer token).
	 */
	async httpGetSecureUploadListOfUserRaw(
		requestParameters: HttpGetSecureUploadListOfUserRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<Array<SecureUploadEntity>>> {
		const requestOptions = await this.httpGetSecureUploadListOfUserRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => jsonValue.map(SecureUploadEntityFromJSON));
	}

	/**
	 * This lists the secure upload collection which are stored in the database for a specific user (Taken from Bearer token).
	 */
	async httpGetSecureUploadListOfUser(requestParameters: HttpGetSecureUploadListOfUserRequest = {}, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Array<SecureUploadEntity>> {
		const response = await this.httpGetSecureUploadListOfUserRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpSecureUploadCreateForUser without sending the request
	 */
	async httpSecureUploadCreateForUserRequestOpts(requestParameters: HttpSecureUploadCreateForUserRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['secureUploadEntity'] == null) {
			throw new runtime.RequiredError('secureUploadEntity', 'Required parameter "secureUploadEntity" was null or undefined when calling httpSecureUploadCreateForUser().');
		}

		const queryParameters: any = {};

		if (requestParameters['sftpenabled'] != null) {
			queryParameters['sftpenabled'] = requestParameters['sftpenabled'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/secureupload`;

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: SecureUploadEntityToJSON(requestParameters['secureUploadEntity'])
		};
	}

	/**
	 * Creates an secure upload entry point for a collection
	 */
	async httpSecureUploadCreateForUserRaw(
		requestParameters: HttpSecureUploadCreateForUserRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<SecureUploadEntity>> {
		const requestOptions = await this.httpSecureUploadCreateForUserRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => SecureUploadEntityFromJSON(jsonValue));
	}

	/**
	 * Creates an secure upload entry point for a collection
	 */
	async httpSecureUploadCreateForUser(requestParameters: HttpSecureUploadCreateForUserRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<SecureUploadEntity> {
		const response = await this.httpSecureUploadCreateForUserRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpSecureUploadEntityCheckById without sending the request
	 */
	async httpSecureUploadEntityCheckByIdRequestOpts(requestParameters: HttpSecureUploadEntityCheckByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpSecureUploadEntityCheckById().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/secureupload/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * Returns one single secure upload entity from ID
	 */
	async httpSecureUploadEntityCheckByIdRaw(
		requestParameters: HttpSecureUploadEntityCheckByIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<SecureUploadEntity>> {
		const requestOptions = await this.httpSecureUploadEntityCheckByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => SecureUploadEntityFromJSON(jsonValue));
	}

	/**
	 * Returns one single secure upload entity from ID
	 */
	async httpSecureUploadEntityCheckById(requestParameters: HttpSecureUploadEntityCheckByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<SecureUploadEntity> {
		const response = await this.httpSecureUploadEntityCheckByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpSecureUploadToCollectionsDeleteById without sending the request
	 */
	async httpSecureUploadToCollectionsDeleteByIdRequestOpts(requestParameters: HttpSecureUploadToCollectionsDeleteByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpSecureUploadToCollectionsDeleteById().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/secureupload/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'DELETE',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * Deletes (= disables) the secure upload to collection with the given ID.
	 */
	async httpSecureUploadToCollectionsDeleteByIdRaw(
		requestParameters: HttpSecureUploadToCollectionsDeleteByIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<void>> {
		const requestOptions = await this.httpSecureUploadToCollectionsDeleteByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.VoidApiResponse(response);
	}

	/**
	 * Deletes (= disables) the secure upload to collection with the given ID.
	 */
	async httpSecureUploadToCollectionsDeleteById(requestParameters: HttpSecureUploadToCollectionsDeleteByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<void> {
		await this.httpSecureUploadToCollectionsDeleteByIdRaw(requestParameters, initOverrides);
	}

	/**
	 * Creates request options for httpSecureUploadUpdateWithId without sending the request
	 */
	async httpSecureUploadUpdateWithIdRequestOpts(requestParameters: HttpSecureUploadUpdateWithIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpSecureUploadUpdateWithId().');
		}

		if (requestParameters['secureUploadEntity'] == null) {
			throw new runtime.RequiredError('secureUploadEntity', 'Required parameter "secureUploadEntity" was null or undefined when calling httpSecureUploadUpdateWithId().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/secureupload/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: SecureUploadEntityToJSON(requestParameters['secureUploadEntity'])
		};
	}

	/**
	 * Updates a secure upload entity
	 */
	async httpSecureUploadUpdateWithIdRaw(
		requestParameters: HttpSecureUploadUpdateWithIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<SecureUploadEntity>> {
		const requestOptions = await this.httpSecureUploadUpdateWithIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => SecureUploadEntityFromJSON(jsonValue));
	}

	/**
	 * Updates a secure upload entity
	 */
	async httpSecureUploadUpdateWithId(requestParameters: HttpSecureUploadUpdateWithIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<SecureUploadEntity> {
		const response = await this.httpSecureUploadUpdateWithIdRaw(requestParameters, initOverrides);
		return await response.value();
	}
}
