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
import { type AssetIconRule, AssetIconRuleFromJSON, AssetIconRuleToJSON } from '../models/AssetIconRule';

export interface HttpAssetIconRuleCreateRequest {
	/**
	 *
	 */
	assetIconRule: AssetIconRule;
	/**
	 * When default language should be returned and the translation dictionary is delivered. (Ignores the "Accept-Language" header)
	 */
	translations?: boolean;
	/**
	 * The requested language of the response. If not matching it falls back to default language.
	 */
	acceptLanguage?: string;
}

export interface HttpAssetIconRuleDeleteByIdRequest {
	/**
	 * The ID of the asset icon rule.
	 */
	id: string;
}

export interface HttpAssetIconRuleUpdateByIdRequest {
	/**
	 * The ID of the asset icon rule.
	 */
	id: string;
	/**
	 *
	 */
	assetIconRule: AssetIconRule;
	/**
	 * When default language should be returned and the translation dictionary is delivered. (Ignores the "Accept-Language" header)
	 */
	translations?: boolean;
	/**
	 * The requested language of the response. If not matching it falls back to default language.
	 */
	acceptLanguage?: string;
}

export interface HttpAssetIconRulesGetAllRequest {
	/**
	 * When default language should be returned and the translation dictionary is delivered. (Ignores the "Accept-Language" header)
	 */
	translations?: boolean;
	/**
	 * The requested language of the response. If not matching it falls back to default language.
	 */
	acceptLanguage?: string;
}

export interface HttpAssetIconRulesGetByIdRequest {
	/**
	 * The ID of the asset icon rule.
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

/**
 *
 */
export class AssetIconRuleManagementApi extends runtime.BaseAPI {
	/**
	 * Creates request options for httpAssetIconRuleCreate without sending the request
	 */
	async httpAssetIconRuleCreateRequestOpts(requestParameters: HttpAssetIconRuleCreateRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['assetIconRule'] == null) {
			throw new runtime.RequiredError('assetIconRule', 'Required parameter "assetIconRule" was null or undefined when calling httpAssetIconRuleCreate().');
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

		let urlPath = `/asseticonrules`;

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: AssetIconRuleToJSON(requestParameters['assetIconRule'])
		};
	}

	/**
	 * This endpoint creates one asset icon rule entry in the database.
	 */
	async httpAssetIconRuleCreateRaw(requestParameters: HttpAssetIconRuleCreateRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<AssetIconRule>> {
		const requestOptions = await this.httpAssetIconRuleCreateRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AssetIconRuleFromJSON(jsonValue));
	}

	/**
	 * This endpoint creates one asset icon rule entry in the database.
	 */
	async httpAssetIconRuleCreate(requestParameters: HttpAssetIconRuleCreateRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AssetIconRule> {
		const response = await this.httpAssetIconRuleCreateRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpAssetIconRuleDeleteById without sending the request
	 */
	async httpAssetIconRuleDeleteByIdRequestOpts(requestParameters: HttpAssetIconRuleDeleteByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpAssetIconRuleDeleteById().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/asseticonrules/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'DELETE',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint deletes a single asset icon rule.
	 */
	async httpAssetIconRuleDeleteByIdRaw(requestParameters: HttpAssetIconRuleDeleteByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<void>> {
		const requestOptions = await this.httpAssetIconRuleDeleteByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.VoidApiResponse(response);
	}

	/**
	 * This endpoint deletes a single asset icon rule.
	 */
	async httpAssetIconRuleDeleteById(requestParameters: HttpAssetIconRuleDeleteByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<void> {
		await this.httpAssetIconRuleDeleteByIdRaw(requestParameters, initOverrides);
	}

	/**
	 * Creates request options for httpAssetIconRuleUpdateById without sending the request
	 */
	async httpAssetIconRuleUpdateByIdRequestOpts(requestParameters: HttpAssetIconRuleUpdateByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpAssetIconRuleUpdateById().');
		}

		if (requestParameters['assetIconRule'] == null) {
			throw new runtime.RequiredError('assetIconRule', 'Required parameter "assetIconRule" was null or undefined when calling httpAssetIconRuleUpdateById().');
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

		let urlPath = `/asseticonrules/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: AssetIconRuleToJSON(requestParameters['assetIconRule'])
		};
	}

	/**
	 * This endpoint updates a single asset icon rule. Color is a hex value. Operator has to be one of the following (any casing, stored and returned in upper case): \'EQUALS\', \'NOTEQUALS\', \'CONTAINS\', \'STARTSWITH\', \'GREATERTHAN\', \'LESSTHAN\', \'BETWEEN\'
	 */
	async httpAssetIconRuleUpdateByIdRaw(
		requestParameters: HttpAssetIconRuleUpdateByIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<AssetIconRule>> {
		const requestOptions = await this.httpAssetIconRuleUpdateByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AssetIconRuleFromJSON(jsonValue));
	}

	/**
	 * This endpoint updates a single asset icon rule. Color is a hex value. Operator has to be one of the following (any casing, stored and returned in upper case): \'EQUALS\', \'NOTEQUALS\', \'CONTAINS\', \'STARTSWITH\', \'GREATERTHAN\', \'LESSTHAN\', \'BETWEEN\'
	 */
	async httpAssetIconRuleUpdateById(requestParameters: HttpAssetIconRuleUpdateByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AssetIconRule> {
		const response = await this.httpAssetIconRuleUpdateByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpAssetIconRulesGetAll without sending the request
	 */
	async httpAssetIconRulesGetAllRequestOpts(requestParameters: HttpAssetIconRulesGetAllRequest): Promise<runtime.RequestOpts> {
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

		let urlPath = `/asseticonrules`;

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint lists all asset icon rules in database.
	 */
	async httpAssetIconRulesGetAllRaw(
		requestParameters: HttpAssetIconRulesGetAllRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<Array<AssetIconRule>>> {
		const requestOptions = await this.httpAssetIconRulesGetAllRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => jsonValue.map(AssetIconRuleFromJSON));
	}

	/**
	 * This endpoint lists all asset icon rules in database.
	 */
	async httpAssetIconRulesGetAll(requestParameters: HttpAssetIconRulesGetAllRequest = {}, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Array<AssetIconRule>> {
		const response = await this.httpAssetIconRulesGetAllRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpAssetIconRulesGetById without sending the request
	 */
	async httpAssetIconRulesGetByIdRequestOpts(requestParameters: HttpAssetIconRulesGetByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpAssetIconRulesGetById().');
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

		let urlPath = `/asseticonrules/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint gets a single asset icon rule from the database.
	 */
	async httpAssetIconRulesGetByIdRaw(requestParameters: HttpAssetIconRulesGetByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<AssetIconRule>> {
		const requestOptions = await this.httpAssetIconRulesGetByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AssetIconRuleFromJSON(jsonValue));
	}

	/**
	 * This endpoint gets a single asset icon rule from the database.
	 */
	async httpAssetIconRulesGetById(requestParameters: HttpAssetIconRulesGetByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AssetIconRule> {
		const response = await this.httpAssetIconRulesGetByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}
}
