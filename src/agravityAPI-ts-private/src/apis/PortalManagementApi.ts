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
import { type DownloadZipRequest, DownloadZipRequestFromJSON, DownloadZipRequestToJSON } from '../models/DownloadZipRequest';
import { type DownloadZipStatus, DownloadZipStatusFromJSON, DownloadZipStatusToJSON } from '../models/DownloadZipStatus';
import { type Portal, PortalFromJSON, PortalToJSON } from '../models/Portal';
import { type PortalConfiguration, PortalConfigurationFromJSON, PortalConfigurationToJSON } from '../models/PortalConfiguration';

export interface HttpPortalGetAllAssetIdsByIdRequest {
	/**
	 * The ID of the portal.
	 */
	id: string;
}

export interface HttpPortalGetStatusZipByIdRequest {
	/**
	 * The ID of the zip request collection.
	 */
	id: string;
	/**
	 * The ID of the requested zip.
	 */
	zipId: string;
	/**
	 * If portal has a password, this header is mandatory. Otherwise StatusCode 401 (Unauthorized) is returned.
	 */
	ayPassword?: string;
}

export interface HttpPortalRequestZipByIdRequest {
	/**
	 * The ID of the portal.
	 */
	id: string;
	/**
	 *
	 */
	downloadZipRequest: DownloadZipRequest;
	/**
	 * The password is a XOR combination of all asset MD5 hashes. Otherwise StatusCode 403 (Forbidden) is returned.
	 */
	ayPassword?: string;
}

export interface HttpPortalsConfigurationGetByIdRequest {
	/**
	 * The ID of the portal.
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

export interface HttpPortalsCreateRequest {
	/**
	 *
	 */
	portal: Portal;
}

export interface HttpPortalsDeleteByIdRequest {
	/**
	 * The ID of the portal.
	 */
	id: string;
}

export interface HttpPortalsGetByIdRequest {
	/**
	 * The ID of the portal.
	 */
	id: string;
}

export interface HttpPortalsUpdateByIdRequest {
	/**
	 * The ID of the portal.
	 */
	id: string;
	/**
	 *
	 */
	portal: Portal;
}

/**
 *
 */
export class PortalManagementApi extends runtime.BaseAPI {
	/**
	 * Creates request options for httpPortalGetAllAssetIdsById without sending the request
	 */
	async httpPortalGetAllAssetIdsByIdRequestOpts(requestParameters: HttpPortalGetAllAssetIdsByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpPortalGetAllAssetIdsById().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/portals/{id}/assetids`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint gets all Asset IDs in portal scope.
	 */
	async httpPortalGetAllAssetIdsByIdRaw(
		requestParameters: HttpPortalGetAllAssetIdsByIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<Array<string>>> {
		const requestOptions = await this.httpPortalGetAllAssetIdsByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse<any>(response);
	}

	/**
	 * This endpoint gets all Asset IDs in portal scope.
	 */
	async httpPortalGetAllAssetIdsById(requestParameters: HttpPortalGetAllAssetIdsByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Array<string>> {
		const response = await this.httpPortalGetAllAssetIdsByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpPortalGetStatusZipById without sending the request
	 */
	async httpPortalGetStatusZipByIdRequestOpts(requestParameters: HttpPortalGetStatusZipByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpPortalGetStatusZipById().');
		}

		if (requestParameters['zipId'] == null) {
			throw new runtime.RequiredError('zipId', 'Required parameter "zipId" was null or undefined when calling httpPortalGetStatusZipById().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (requestParameters['ayPassword'] != null) {
			headerParameters['ay-password'] = String(requestParameters['ayPassword']);
		}

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/portals/{id}/zip/{zipId}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));
		urlPath = urlPath.replace('{zipId}', encodeURIComponent(String(requestParameters['zipId'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint gets the progress/status of the ZIP creation of a portal.
	 */
	async httpPortalGetStatusZipByIdRaw(
		requestParameters: HttpPortalGetStatusZipByIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<DownloadZipStatus>> {
		const requestOptions = await this.httpPortalGetStatusZipByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => DownloadZipStatusFromJSON(jsonValue));
	}

	/**
	 * This endpoint gets the progress/status of the ZIP creation of a portal.
	 */
	async httpPortalGetStatusZipById(requestParameters: HttpPortalGetStatusZipByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<DownloadZipStatus> {
		const response = await this.httpPortalGetStatusZipByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpPortalRequestZipById without sending the request
	 */
	async httpPortalRequestZipByIdRequestOpts(requestParameters: HttpPortalRequestZipByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpPortalRequestZipById().');
		}

		if (requestParameters['downloadZipRequest'] == null) {
			throw new runtime.RequiredError('downloadZipRequest', 'Required parameter "downloadZipRequest" was null or undefined when calling httpPortalRequestZipById().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (requestParameters['ayPassword'] != null) {
			headerParameters['ay-password'] = String(requestParameters['ayPassword']);
		}

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/portals/{id}/zip`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: DownloadZipRequestToJSON(requestParameters['downloadZipRequest'])
		};
	}

	/**
	 * Initiates the ZIP creation of an asset basket from an portal.
	 */
	async httpPortalRequestZipByIdRaw(
		requestParameters: HttpPortalRequestZipByIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<DownloadZipRequest>> {
		const requestOptions = await this.httpPortalRequestZipByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => DownloadZipRequestFromJSON(jsonValue));
	}

	/**
	 * Initiates the ZIP creation of an asset basket from an portal.
	 */
	async httpPortalRequestZipById(requestParameters: HttpPortalRequestZipByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<DownloadZipRequest> {
		const response = await this.httpPortalRequestZipByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpPortalsConfigurationGetById without sending the request
	 */
	async httpPortalsConfigurationGetByIdRequestOpts(requestParameters: HttpPortalsConfigurationGetByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpPortalsConfigurationGetById().');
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

		let urlPath = `/portals/{id}/config`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint returns a full configuration of the portal. Incl. download formats, SDLs, UDLs, etc.
	 */
	async httpPortalsConfigurationGetByIdRaw(
		requestParameters: HttpPortalsConfigurationGetByIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<PortalConfiguration>> {
		const requestOptions = await this.httpPortalsConfigurationGetByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => PortalConfigurationFromJSON(jsonValue));
	}

	/**
	 * This endpoint returns a full configuration of the portal. Incl. download formats, SDLs, UDLs, etc.
	 */
	async httpPortalsConfigurationGetById(requestParameters: HttpPortalsConfigurationGetByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<PortalConfiguration> {
		const response = await this.httpPortalsConfigurationGetByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpPortalsCreate without sending the request
	 */
	async httpPortalsCreateRequestOpts(requestParameters: HttpPortalsCreateRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['portal'] == null) {
			throw new runtime.RequiredError('portal', 'Required parameter "portal" was null or undefined when calling httpPortalsCreate().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/portals`;

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: PortalToJSON(requestParameters['portal'])
		};
	}

	/**
	 * This endpoint creates one portal entry in the database. The portal search index gets vector and semantic search only if <b>add_properties.vector_search_enabled</b> is true (boolean) and vector search is enabled for the environment.
	 */
	async httpPortalsCreateRaw(requestParameters: HttpPortalsCreateRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Portal>> {
		const requestOptions = await this.httpPortalsCreateRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => PortalFromJSON(jsonValue));
	}

	/**
	 * This endpoint creates one portal entry in the database. The portal search index gets vector and semantic search only if <b>add_properties.vector_search_enabled</b> is true (boolean) and vector search is enabled for the environment.
	 */
	async httpPortalsCreate(requestParameters: HttpPortalsCreateRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Portal> {
		const response = await this.httpPortalsCreateRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpPortalsDeleteById without sending the request
	 */
	async httpPortalsDeleteByIdRequestOpts(requestParameters: HttpPortalsDeleteByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpPortalsDeleteById().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/portals/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'DELETE',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint deletes a single portal.
	 */
	async httpPortalsDeleteByIdRaw(requestParameters: HttpPortalsDeleteByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<void>> {
		const requestOptions = await this.httpPortalsDeleteByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.VoidApiResponse(response);
	}

	/**
	 * This endpoint deletes a single portal.
	 */
	async httpPortalsDeleteById(requestParameters: HttpPortalsDeleteByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<void> {
		await this.httpPortalsDeleteByIdRaw(requestParameters, initOverrides);
	}

	/**
	 * Creates request options for httpPortalsGetAll without sending the request
	 */
	async httpPortalsGetAllRequestOpts(): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/portals`;

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint show the portal from database.
	 */
	async httpPortalsGetAllRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Array<Portal>>> {
		const requestOptions = await this.httpPortalsGetAllRequestOpts();
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => jsonValue.map(PortalFromJSON));
	}

	/**
	 * This endpoint show the portal from database.
	 */
	async httpPortalsGetAll(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Array<Portal>> {
		const response = await this.httpPortalsGetAllRaw(initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpPortalsGetById without sending the request
	 */
	async httpPortalsGetByIdRequestOpts(requestParameters: HttpPortalsGetByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpPortalsGetById().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/portals/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint show the portal from database.
	 */
	async httpPortalsGetByIdRaw(requestParameters: HttpPortalsGetByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Portal>> {
		const requestOptions = await this.httpPortalsGetByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => PortalFromJSON(jsonValue));
	}

	/**
	 * This endpoint show the portal from database.
	 */
	async httpPortalsGetById(requestParameters: HttpPortalsGetByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Portal> {
		const response = await this.httpPortalsGetByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpPortalsUpdateById without sending the request
	 */
	async httpPortalsUpdateByIdRequestOpts(requestParameters: HttpPortalsUpdateByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpPortalsUpdateById().');
		}

		if (requestParameters['portal'] == null) {
			throw new runtime.RequiredError('portal', 'Required parameter "portal" was null or undefined when calling httpPortalsUpdateById().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/portals/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: PortalToJSON(requestParameters['portal'])
		};
	}

	/**
	 * This endpoint updates the additional properties (e.g. the page builder), the theme, the domain and the allowed origins of an existing portal. All other fields of the portal are ignored.<br><b>domain</b> (host name like portal.customer.com) is replaced when it is sent: a missing or null field stays, an empty string removes it. It is stored in lower case.<br><b>allowed_origins</b> is replaced when it is sent: a missing or null field stays, an empty list allows every origin ([\"*\"]); * can not be combined with specific origins. Every entry has to be * or an origin http(s)://host[:port] without path; it is stored as a browser sends it (lower case, without trailing slash and default port). Entries which are already stored are not validated.<br><b>add_properties</b> are merged by key: a sent key replaces the stored value, a key with null or an empty string is removed, keys which are not sent stay. The key \'simulate\' can not be changed (sending its stored value is allowed). The values, e.g. \'page_builder\', are stored as sent without a structure validation. \'vector_search_enabled\' (boolean) enables vector and semantic search for the portal index if vector search is enabled for the environment; it takes effect only after the portal index is recreated.<br><b>theme</b> is merged by field: a missing or null field stays, an empty string clears it. \'colors\' is merged per palette; a palette with null or an empty string is removed. Only theme values which differ from the stored theme are validated (colours #RRGGBB, image URLs https:// or root-relative).<br>The updated portal must fit into a Cosmos DB document (2 MB).
	 */
	async httpPortalsUpdateByIdRaw(requestParameters: HttpPortalsUpdateByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Portal>> {
		const requestOptions = await this.httpPortalsUpdateByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => PortalFromJSON(jsonValue));
	}

	/**
	 * This endpoint updates the additional properties (e.g. the page builder), the theme, the domain and the allowed origins of an existing portal. All other fields of the portal are ignored.<br><b>domain</b> (host name like portal.customer.com) is replaced when it is sent: a missing or null field stays, an empty string removes it. It is stored in lower case.<br><b>allowed_origins</b> is replaced when it is sent: a missing or null field stays, an empty list allows every origin ([\"*\"]); * can not be combined with specific origins. Every entry has to be * or an origin http(s)://host[:port] without path; it is stored as a browser sends it (lower case, without trailing slash and default port). Entries which are already stored are not validated.<br><b>add_properties</b> are merged by key: a sent key replaces the stored value, a key with null or an empty string is removed, keys which are not sent stay. The key \'simulate\' can not be changed (sending its stored value is allowed). The values, e.g. \'page_builder\', are stored as sent without a structure validation. \'vector_search_enabled\' (boolean) enables vector and semantic search for the portal index if vector search is enabled for the environment; it takes effect only after the portal index is recreated.<br><b>theme</b> is merged by field: a missing or null field stays, an empty string clears it. \'colors\' is merged per palette; a palette with null or an empty string is removed. Only theme values which differ from the stored theme are validated (colours #RRGGBB, image URLs https:// or root-relative).<br>The updated portal must fit into a Cosmos DB document (2 MB).
	 */
	async httpPortalsUpdateById(requestParameters: HttpPortalsUpdateByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Portal> {
		const response = await this.httpPortalsUpdateByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}
}
