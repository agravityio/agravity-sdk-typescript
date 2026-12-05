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
import { type QuickShare, QuickShareFromJSON, QuickShareToJSON } from '../models/QuickShare';
import { type QuickShareFull, QuickShareFullFromJSON, QuickShareFullToJSON } from '../models/QuickShareFull';

export interface HttpQuickShareGetByIdRequest {
	/**
	 * The ID of the quick share.
	 */
	id: string;
	/**
	 * Each result returns the continous token if more results are available than requested. With this token, the next page could be fetched. (URL encoded!)
	 */
	continuationToken?: string;
	/**
	 * This number limits the page result of assets.
	 */
	limit?: number;
	/**
	 * How the return assets are sorted. Default is property: created_date (newest first).
	 */
	orderby?: string;
}

export interface HttpQuickSharesCreateRequest {
	/**
	 *
	 */
	quickShare: QuickShare;
}

export interface HttpQuickSharesDeleteRequest {
	/**
	 * (Optional): The ID of the user. Only admins can query other users quick shares.
	 */
	userid?: string;
}

export interface HttpQuickSharesDeleteByIdRequest {
	/**
	 * The ID of the quick share.
	 */
	id: string;
}

export interface HttpQuickSharesGetRequest {
	/**
	 * (Optional): The ID of the user. Only admins can query other users quick shares.
	 */
	userid?: string;
}

export interface HttpQuickSharesUpdateByIdRequest {
	/**
	 * The ID of the quick share.
	 */
	id: string;
	/**
	 *
	 */
	quickShare: QuickShare;
}

/**
 *
 */
export class QuickshareManagementApi extends runtime.BaseAPI {
	/**
	 * Creates request options for httpQuickShareGetById without sending the request
	 */
	async httpQuickShareGetByIdRequestOpts(requestParameters: HttpQuickShareGetByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpQuickShareGetById().');
		}

		const queryParameters: any = {};

		if (requestParameters['continuationToken'] != null) {
			queryParameters['continuation_token'] = requestParameters['continuationToken'];
		}

		if (requestParameters['limit'] != null) {
			queryParameters['limit'] = requestParameters['limit'];
		}

		if (requestParameters['orderby'] != null) {
			queryParameters['orderby'] = requestParameters['orderby'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/quickshares/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * Returns one single quick share (from ID)
	 */
	async httpQuickShareGetByIdRaw(requestParameters: HttpQuickShareGetByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<QuickShareFull>> {
		const requestOptions = await this.httpQuickShareGetByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => QuickShareFullFromJSON(jsonValue));
	}

	/**
	 * Returns one single quick share (from ID)
	 */
	async httpQuickShareGetById(requestParameters: HttpQuickShareGetByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<QuickShareFull> {
		const response = await this.httpQuickShareGetByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpQuickSharesCreate without sending the request
	 */
	async httpQuickSharesCreateRequestOpts(requestParameters: HttpQuickSharesCreateRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['quickShare'] == null) {
			throw new runtime.RequiredError('quickShare', 'Required parameter "quickShare" was null or undefined when calling httpQuickSharesCreate().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/quickshares`;

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: QuickShareToJSON(requestParameters['quickShare'])
		};
	}

	/**
	 * Creates an additional quick share
	 */
	async httpQuickSharesCreateRaw(requestParameters: HttpQuickSharesCreateRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<QuickShare>> {
		const requestOptions = await this.httpQuickSharesCreateRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => QuickShareFromJSON(jsonValue));
	}

	/**
	 * Creates an additional quick share
	 */
	async httpQuickSharesCreate(requestParameters: HttpQuickSharesCreateRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<QuickShare> {
		const response = await this.httpQuickSharesCreateRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpQuickSharesDelete without sending the request
	 */
	async httpQuickSharesDeleteRequestOpts(requestParameters: HttpQuickSharesDeleteRequest): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		if (requestParameters['userid'] != null) {
			queryParameters['userid'] = requestParameters['userid'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/quickshares`;

		return {
			path: urlPath,
			method: 'DELETE',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * Dele tes all the quick shares of a specific user. If no userid is added, the user from the OAuth2 token is used.
	 */
	async httpQuickSharesDeleteRaw(requestParameters: HttpQuickSharesDeleteRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<void>> {
		const requestOptions = await this.httpQuickSharesDeleteRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.VoidApiResponse(response);
	}

	/**
	 * Dele tes all the quick shares of a specific user. If no userid is added, the user from the OAuth2 token is used.
	 */
	async httpQuickSharesDelete(requestParameters: HttpQuickSharesDeleteRequest = {}, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<void> {
		await this.httpQuickSharesDeleteRaw(requestParameters, initOverrides);
	}

	/**
	 * Creates request options for httpQuickSharesDeleteById without sending the request
	 */
	async httpQuickSharesDeleteByIdRequestOpts(requestParameters: HttpQuickSharesDeleteByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpQuickSharesDeleteById().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/quickshares/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'DELETE',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * Deletes the quick share with the given ID.
	 */
	async httpQuickSharesDeleteByIdRaw(requestParameters: HttpQuickSharesDeleteByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<void>> {
		const requestOptions = await this.httpQuickSharesDeleteByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.VoidApiResponse(response);
	}

	/**
	 * Deletes the quick share with the given ID.
	 */
	async httpQuickSharesDeleteById(requestParameters: HttpQuickSharesDeleteByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<void> {
		await this.httpQuickSharesDeleteByIdRaw(requestParameters, initOverrides);
	}

	/**
	 * Creates request options for httpQuickSharesGet without sending the request
	 */
	async httpQuickSharesGetRequestOpts(requestParameters: HttpQuickSharesGetRequest): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		if (requestParameters['userid'] != null) {
			queryParameters['userid'] = requestParameters['userid'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/quickshares`;

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This lists all the quick shares which are stored in the database for a specific user.
	 */
	async httpQuickSharesGetRaw(requestParameters: HttpQuickSharesGetRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Array<QuickShare>>> {
		const requestOptions = await this.httpQuickSharesGetRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => jsonValue.map(QuickShareFromJSON));
	}

	/**
	 * This lists all the quick shares which are stored in the database for a specific user.
	 */
	async httpQuickSharesGet(requestParameters: HttpQuickSharesGetRequest = {}, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Array<QuickShare>> {
		const response = await this.httpQuickSharesGetRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpQuickSharesUpdateById without sending the request
	 */
	async httpQuickSharesUpdateByIdRequestOpts(requestParameters: HttpQuickSharesUpdateByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpQuickSharesUpdateById().');
		}

		if (requestParameters['quickShare'] == null) {
			throw new runtime.RequiredError('quickShare', 'Required parameter "quickShare" was null or undefined when calling httpQuickSharesUpdateById().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/quickshares/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: QuickShareToJSON(requestParameters['quickShare'])
		};
	}

	/**
	 * Updates an existing quick share
	 */
	async httpQuickSharesUpdateByIdRaw(requestParameters: HttpQuickSharesUpdateByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<QuickShare>> {
		const requestOptions = await this.httpQuickSharesUpdateByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => QuickShareFromJSON(jsonValue));
	}

	/**
	 * Updates an existing quick share
	 */
	async httpQuickSharesUpdateById(requestParameters: HttpQuickSharesUpdateByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<QuickShare> {
		const response = await this.httpQuickSharesUpdateByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}
}
