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
import { type PublishEntity, PublishEntityFromJSON, PublishEntityToJSON } from '../models/PublishEntity';
import { type PublishedAsset, PublishedAssetFromJSON, PublishedAssetToJSON } from '../models/PublishedAsset';

export interface GetPublishedAssetByIdRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
	/**
	 * The published asset ID.
	 */
	pid: string;
}

export interface GetPublishedAssetDetailsRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
	/**
	 * The published asset ID.
	 */
	pid: string;
}

export interface HttpPublishedAssetsCheckStatusRequest {
	/**
	 * The ID of translation export
	 */
	id: string;
	/**
	 * The published asset ID.
	 */
	pid: string;
}

export interface HttpPublishedAssetsCreateRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
	/**
	 *
	 */
	publishedAsset: PublishedAsset;
}

export interface HttpPublishedAssetsDeleteAllRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
}

export interface HttpPublishedAssetsDeleteByIdRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
	/**
	 * The published asset ID.
	 */
	pid: string;
	/**
	 * Even if the unpublish in the third party system is not successful, the published asset should be removed.
	 */
	force?: boolean;
}

export interface HttpPublishedAssetsGetRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
}

export interface HttpPublishedAssetsRepublishByIdRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
	/**
	 * The published asset ID.
	 */
	pid: string;
	/**
	 *
	 */
	publishedAsset: PublishedAsset;
}

export interface HttpPublishedAssetsUpdateByIdRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
	/**
	 * The published asset ID.
	 */
	pid: string;
	/**
	 *
	 */
	publishedAsset: PublishedAsset;
}

/**
 *
 */
export class AssetPublishingApi extends runtime.BaseAPI {
	/**
	 * Creates request options for getPublishedAssetById without sending the request
	 */
	async getPublishedAssetByIdRequestOpts(requestParameters: GetPublishedAssetByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling getPublishedAssetById().');
		}

		if (requestParameters['pid'] == null) {
			throw new runtime.RequiredError('pid', 'Required parameter "pid" was null or undefined when calling getPublishedAssetById().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assets/{id}/publish/{pid}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));
		urlPath = urlPath.replace('{pid}', encodeURIComponent(String(requestParameters['pid'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint returns one single published asset (from ID)
	 */
	async getPublishedAssetByIdRaw(requestParameters: GetPublishedAssetByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<PublishedAsset>> {
		const requestOptions = await this.getPublishedAssetByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => PublishedAssetFromJSON(jsonValue));
	}

	/**
	 * This endpoint returns one single published asset (from ID)
	 */
	async getPublishedAssetById(requestParameters: GetPublishedAssetByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<PublishedAsset> {
		const response = await this.getPublishedAssetByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for getPublishedAssetDetails without sending the request
	 */
	async getPublishedAssetDetailsRequestOpts(requestParameters: GetPublishedAssetDetailsRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling getPublishedAssetDetails().');
		}

		if (requestParameters['pid'] == null) {
			throw new runtime.RequiredError('pid', 'Required parameter "pid" was null or undefined when calling getPublishedAssetDetails().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assets/{id}/publish/{pid}/info`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));
		urlPath = urlPath.replace('{pid}', encodeURIComponent(String(requestParameters['pid'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint fetches specific information (e.g. statistics) of the published asset (from ID) from the target platform
	 */
	async getPublishedAssetDetailsRaw(
		requestParameters: GetPublishedAssetDetailsRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<{ [key: string]: any }>> {
		const requestOptions = await this.getPublishedAssetDetailsRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse<any>(response);
	}

	/**
	 * This endpoint fetches specific information (e.g. statistics) of the published asset (from ID) from the target platform
	 */
	async getPublishedAssetDetails(requestParameters: GetPublishedAssetDetailsRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<{ [key: string]: any }> {
		const response = await this.getPublishedAssetDetailsRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpPublishedAssetsCheckStatus without sending the request
	 */
	async httpPublishedAssetsCheckStatusRequestOpts(requestParameters: HttpPublishedAssetsCheckStatusRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpPublishedAssetsCheckStatus().');
		}

		if (requestParameters['pid'] == null) {
			throw new runtime.RequiredError('pid', 'Required parameter "pid" was null or undefined when calling httpPublishedAssetsCheckStatus().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assets/{id}/publish/{pid}/status`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));
		urlPath = urlPath.replace('{pid}', encodeURIComponent(String(requestParameters['pid'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint retrieves the status of the published entity i.e. vimeo video upload
	 */
	async httpPublishedAssetsCheckStatusRaw(
		requestParameters: HttpPublishedAssetsCheckStatusRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<AgravityInfoResponse>> {
		const requestOptions = await this.httpPublishedAssetsCheckStatusRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AgravityInfoResponseFromJSON(jsonValue));
	}

	/**
	 * This endpoint retrieves the status of the published entity i.e. vimeo video upload
	 */
	async httpPublishedAssetsCheckStatus(requestParameters: HttpPublishedAssetsCheckStatusRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AgravityInfoResponse> {
		const response = await this.httpPublishedAssetsCheckStatusRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpPublishedAssetsCreate without sending the request
	 */
	async httpPublishedAssetsCreateRequestOpts(requestParameters: HttpPublishedAssetsCreateRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpPublishedAssetsCreate().');
		}

		if (requestParameters['publishedAsset'] == null) {
			throw new runtime.RequiredError('publishedAsset', 'Required parameter "publishedAsset" was null or undefined when calling httpPublishedAssetsCreate().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assets/{id}/publish`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: PublishedAssetToJSON(requestParameters['publishedAsset'])
		};
	}

	/**
	 * This endpoint creates an additional published asset
	 */
	async httpPublishedAssetsCreateRaw(requestParameters: HttpPublishedAssetsCreateRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<PublishedAsset>> {
		const requestOptions = await this.httpPublishedAssetsCreateRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => PublishedAssetFromJSON(jsonValue));
	}

	/**
	 * This endpoint creates an additional published asset
	 */
	async httpPublishedAssetsCreate(requestParameters: HttpPublishedAssetsCreateRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<PublishedAsset> {
		const response = await this.httpPublishedAssetsCreateRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpPublishedAssetsDeleteAll without sending the request
	 */
	async httpPublishedAssetsDeleteAllRequestOpts(requestParameters: HttpPublishedAssetsDeleteAllRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpPublishedAssetsDeleteAll().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assets/{id}/publish`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'DELETE',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint deletes the published asset with the given ID.
	 */
	async httpPublishedAssetsDeleteAllRaw(requestParameters: HttpPublishedAssetsDeleteAllRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<void>> {
		const requestOptions = await this.httpPublishedAssetsDeleteAllRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.VoidApiResponse(response);
	}

	/**
	 * This endpoint deletes the published asset with the given ID.
	 */
	async httpPublishedAssetsDeleteAll(requestParameters: HttpPublishedAssetsDeleteAllRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<void> {
		await this.httpPublishedAssetsDeleteAllRaw(requestParameters, initOverrides);
	}

	/**
	 * Creates request options for httpPublishedAssetsDeleteById without sending the request
	 */
	async httpPublishedAssetsDeleteByIdRequestOpts(requestParameters: HttpPublishedAssetsDeleteByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpPublishedAssetsDeleteById().');
		}

		if (requestParameters['pid'] == null) {
			throw new runtime.RequiredError('pid', 'Required parameter "pid" was null or undefined when calling httpPublishedAssetsDeleteById().');
		}

		const queryParameters: any = {};

		if (requestParameters['force'] != null) {
			queryParameters['force'] = requestParameters['force'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assets/{id}/publish/{pid}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));
		urlPath = urlPath.replace('{pid}', encodeURIComponent(String(requestParameters['pid'])));

		return {
			path: urlPath,
			method: 'DELETE',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint deletes the published asset with the given ID.
	 */
	async httpPublishedAssetsDeleteByIdRaw(requestParameters: HttpPublishedAssetsDeleteByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<void>> {
		const requestOptions = await this.httpPublishedAssetsDeleteByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.VoidApiResponse(response);
	}

	/**
	 * This endpoint deletes the published asset with the given ID.
	 */
	async httpPublishedAssetsDeleteById(requestParameters: HttpPublishedAssetsDeleteByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<void> {
		await this.httpPublishedAssetsDeleteByIdRaw(requestParameters, initOverrides);
	}

	/**
	 * Creates request options for httpPublishedAssetsGet without sending the request
	 */
	async httpPublishedAssetsGetRequestOpts(requestParameters: HttpPublishedAssetsGetRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpPublishedAssetsGet().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assets/{id}/publish`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint lists all the published assets which are stored in the database if asset is still valid.
	 */
	async httpPublishedAssetsGetRaw(requestParameters: HttpPublishedAssetsGetRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<PublishEntity>> {
		const requestOptions = await this.httpPublishedAssetsGetRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => PublishEntityFromJSON(jsonValue));
	}

	/**
	 * This endpoint lists all the published assets which are stored in the database if asset is still valid.
	 */
	async httpPublishedAssetsGet(requestParameters: HttpPublishedAssetsGetRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<PublishEntity> {
		const response = await this.httpPublishedAssetsGetRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpPublishedAssetsRepublishById without sending the request
	 */
	async httpPublishedAssetsRepublishByIdRequestOpts(requestParameters: HttpPublishedAssetsRepublishByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpPublishedAssetsRepublishById().');
		}

		if (requestParameters['pid'] == null) {
			throw new runtime.RequiredError('pid', 'Required parameter "pid" was null or undefined when calling httpPublishedAssetsRepublishById().');
		}

		if (requestParameters['publishedAsset'] == null) {
			throw new runtime.RequiredError('publishedAsset', 'Required parameter "publishedAsset" was null or undefined when calling httpPublishedAssetsRepublishById().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assets/{id}/publish/{pid}/republish`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));
		urlPath = urlPath.replace('{pid}', encodeURIComponent(String(requestParameters['pid'])));

		return {
			path: urlPath,
			method: 'PATCH',
			headers: headerParameters,
			query: queryParameters,
			body: PublishedAssetToJSON(requestParameters['publishedAsset'])
		};
	}

	/**
	 * This endpoint currently republished the published asset with the given ID.
	 */
	async httpPublishedAssetsRepublishByIdRaw(
		requestParameters: HttpPublishedAssetsRepublishByIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<PublishedAsset>> {
		const requestOptions = await this.httpPublishedAssetsRepublishByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => PublishedAssetFromJSON(jsonValue));
	}

	/**
	 * This endpoint currently republished the published asset with the given ID.
	 */
	async httpPublishedAssetsRepublishById(requestParameters: HttpPublishedAssetsRepublishByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<PublishedAsset> {
		const response = await this.httpPublishedAssetsRepublishByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpPublishedAssetsUpdateById without sending the request
	 */
	async httpPublishedAssetsUpdateByIdRequestOpts(requestParameters: HttpPublishedAssetsUpdateByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpPublishedAssetsUpdateById().');
		}

		if (requestParameters['pid'] == null) {
			throw new runtime.RequiredError('pid', 'Required parameter "pid" was null or undefined when calling httpPublishedAssetsUpdateById().');
		}

		if (requestParameters['publishedAsset'] == null) {
			throw new runtime.RequiredError('publishedAsset', 'Required parameter "publishedAsset" was null or undefined when calling httpPublishedAssetsUpdateById().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assets/{id}/publish/{pid}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));
		urlPath = urlPath.replace('{pid}', encodeURIComponent(String(requestParameters['pid'])));

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: PublishedAssetToJSON(requestParameters['publishedAsset'])
		};
	}

	/**
	 * This endpoint currently updates only the description of the published asset with the given ID.
	 */
	async httpPublishedAssetsUpdateByIdRaw(
		requestParameters: HttpPublishedAssetsUpdateByIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<PublishedAsset>> {
		const requestOptions = await this.httpPublishedAssetsUpdateByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => PublishedAssetFromJSON(jsonValue));
	}

	/**
	 * This endpoint currently updates only the description of the published asset with the given ID.
	 */
	async httpPublishedAssetsUpdateById(requestParameters: HttpPublishedAssetsUpdateByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<PublishedAsset> {
		const response = await this.httpPublishedAssetsUpdateByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}
}
