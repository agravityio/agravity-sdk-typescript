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
import { type AssetBlob, AssetBlobFromJSON, AssetBlobToJSON } from '../models/AssetBlob';
import { type VersionEntity, VersionEntityFromJSON, VersionEntityToJSON } from '../models/VersionEntity';
import { type VersionedAsset, VersionedAssetFromJSON, VersionedAssetToJSON } from '../models/VersionedAsset';

export interface HttpAssetCreateNewVersionRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
	/**
	 *
	 */
	versionedAsset: VersionedAsset;
}

export interface HttpAssetCreateUploadVersionRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
	/**
	 *
	 */
	name?: string;
	/**
	 *
	 */
	collectionid?: string;
	/**
	 *
	 */
	file?: Blob;
	/**
	 *
	 */
	filename?: string;
	/**
	 *
	 */
	previewof?: string;
	/**
	 *
	 */
	id2?: string;
}

export interface HttpAssetRestoreLastVersionRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
}

export interface HttpDeleteVersionedAssetsByIdRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
	/**
	 * The version number of the asset.
	 */
	vNr: string;
}

export interface HttpGetVersionedAssetBlobByIdRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
	/**
	 * The version number of the asset.
	 */
	vNr: number;
	/**
	 * "t" for thumbnail (default); "o" for optimized
	 */
	c?: string;
}

export interface HttpRestoreVersionedAssetsByIdRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
	/**
	 * The version number of the asset.
	 */
	vNr: string;
	/**
	 *
	 */
	versionedAsset: VersionedAsset;
}

export interface HttpUpdateVersionedAssetsByIdRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
	/**
	 * The version number of the asset.
	 */
	vNr: string;
	/**
	 *
	 */
	versionedAsset: VersionedAsset;
}

export interface HttpVersionedAssetsDeleteAllRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
}

export interface HttpVersionedAssetsGetRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
}

/**
 *
 */
export class AssetVersioningApi extends runtime.BaseAPI {
	/**
	 * Creates request options for httpAssetCreateNewVersion without sending the request
	 */
	async httpAssetCreateNewVersionRequestOpts(requestParameters: HttpAssetCreateNewVersionRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpAssetCreateNewVersion().');
		}

		if (requestParameters['versionedAsset'] == null) {
			throw new runtime.RequiredError('versionedAsset', 'Required parameter "versionedAsset" was null or undefined when calling httpAssetCreateNewVersion().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assets/{id}/versions`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: VersionedAssetToJSON(requestParameters['versionedAsset'])
		};
	}

	/**
	 * This endpoint allows to create empty version or upload one asset which replaces the asset with given id and creates version.
	 */
	async httpAssetCreateNewVersionRaw(requestParameters: HttpAssetCreateNewVersionRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<VersionedAsset>> {
		const requestOptions = await this.httpAssetCreateNewVersionRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => VersionedAssetFromJSON(jsonValue));
	}

	/**
	 * This endpoint allows to create empty version or upload one asset which replaces the asset with given id and creates version.
	 */
	async httpAssetCreateNewVersion(requestParameters: HttpAssetCreateNewVersionRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<VersionedAsset> {
		const response = await this.httpAssetCreateNewVersionRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpAssetCreateUploadVersion without sending the request
	 */
	async httpAssetCreateUploadVersionRequestOpts(requestParameters: HttpAssetCreateUploadVersionRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpAssetCreateUploadVersion().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		const consumes: runtime.Consume[] = [{ contentType: 'multipart/form-data' }];
		// @ts-ignore: canConsumeForm may be unused
		const canConsumeForm = runtime.canConsumeForm(consumes);

		let formParams: { append(param: string, value: any): any };
		let useForm = false;
		// use FormData to transmit files using content-type "multipart/form-data"
		useForm = canConsumeForm;
		if (useForm) {
			formParams = new FormData();
		} else {
			formParams = new URLSearchParams();
		}

		if (requestParameters['name'] != null) {
			formParams.append('name', requestParameters['name'] as any);
		}

		if (requestParameters['collectionid'] != null) {
			formParams.append('collectionid', requestParameters['collectionid'] as any);
		}

		if (requestParameters['file'] != null) {
			formParams.append('file', requestParameters['file'] as any);
		}

		if (requestParameters['filename'] != null) {
			formParams.append('filename', requestParameters['filename'] as any);
		}

		if (requestParameters['previewof'] != null) {
			formParams.append('previewof', requestParameters['previewof'] as any);
		}

		if (requestParameters['id2'] != null) {
			formParams.append('id', requestParameters['id2'] as any);
		}

		let urlPath = `/assets/{id}/versionsupload`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: formParams
		};
	}

	/**
	 * This endpoint allows to upload one asset which replaces the asset with given id and creates a version which is returned.
	 */
	async httpAssetCreateUploadVersionRaw(
		requestParameters: HttpAssetCreateUploadVersionRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<VersionedAsset>> {
		const requestOptions = await this.httpAssetCreateUploadVersionRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => VersionedAssetFromJSON(jsonValue));
	}

	/**
	 * This endpoint allows to upload one asset which replaces the asset with given id and creates a version which is returned.
	 */
	async httpAssetCreateUploadVersion(requestParameters: HttpAssetCreateUploadVersionRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<VersionedAsset> {
		const response = await this.httpAssetCreateUploadVersionRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpAssetRestoreLastVersion without sending the request
	 */
	async httpAssetRestoreLastVersionRequestOpts(requestParameters: HttpAssetRestoreLastVersionRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpAssetRestoreLastVersion().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assets/{id}/versionsrestore`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'PATCH',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint restores the last version of this asset (even when corrupt or no blob was uploaded).
	 */
	async httpAssetRestoreLastVersionRaw(
		requestParameters: HttpAssetRestoreLastVersionRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<VersionedAsset>> {
		const requestOptions = await this.httpAssetRestoreLastVersionRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => VersionedAssetFromJSON(jsonValue));
	}

	/**
	 * This endpoint restores the last version of this asset (even when corrupt or no blob was uploaded).
	 */
	async httpAssetRestoreLastVersion(requestParameters: HttpAssetRestoreLastVersionRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<VersionedAsset> {
		const response = await this.httpAssetRestoreLastVersionRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpDeleteVersionedAssetsById without sending the request
	 */
	async httpDeleteVersionedAssetsByIdRequestOpts(requestParameters: HttpDeleteVersionedAssetsByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpDeleteVersionedAssetsById().');
		}

		if (requestParameters['vNr'] == null) {
			throw new runtime.RequiredError('vNr', 'Required parameter "vNr" was null or undefined when calling httpDeleteVersionedAssetsById().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assets/{id}/versions/{vNr}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));
		urlPath = urlPath.replace('{vNr}', encodeURIComponent(String(requestParameters['vNr'])));

		return {
			path: urlPath,
			method: 'DELETE',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint deletes a version of an asset.
	 */
	async httpDeleteVersionedAssetsByIdRaw(requestParameters: HttpDeleteVersionedAssetsByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<void>> {
		const requestOptions = await this.httpDeleteVersionedAssetsByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.VoidApiResponse(response);
	}

	/**
	 * This endpoint deletes a version of an asset.
	 */
	async httpDeleteVersionedAssetsById(requestParameters: HttpDeleteVersionedAssetsByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<void> {
		await this.httpDeleteVersionedAssetsByIdRaw(requestParameters, initOverrides);
	}

	/**
	 * Creates request options for httpGetVersionedAssetBlobById without sending the request
	 */
	async httpGetVersionedAssetBlobByIdRequestOpts(requestParameters: HttpGetVersionedAssetBlobByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpGetVersionedAssetBlobById().');
		}

		if (requestParameters['vNr'] == null) {
			throw new runtime.RequiredError('vNr', 'Required parameter "vNr" was null or undefined when calling httpGetVersionedAssetBlobById().');
		}

		const queryParameters: any = {};

		if (requestParameters['c'] != null) {
			queryParameters['c'] = requestParameters['c'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assets/{id}/versions/{vNr}/blobs`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));
		urlPath = urlPath.replace('{vNr}', encodeURIComponent(String(requestParameters['vNr'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint checks if assets and version exists and returns the url for the requested blob.
	 */
	async httpGetVersionedAssetBlobByIdRaw(
		requestParameters: HttpGetVersionedAssetBlobByIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<AssetBlob>> {
		const requestOptions = await this.httpGetVersionedAssetBlobByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AssetBlobFromJSON(jsonValue));
	}

	/**
	 * This endpoint checks if assets and version exists and returns the url for the requested blob.
	 */
	async httpGetVersionedAssetBlobById(requestParameters: HttpGetVersionedAssetBlobByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AssetBlob> {
		const response = await this.httpGetVersionedAssetBlobByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpRestoreVersionedAssetsById without sending the request
	 */
	async httpRestoreVersionedAssetsByIdRequestOpts(requestParameters: HttpRestoreVersionedAssetsByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpRestoreVersionedAssetsById().');
		}

		if (requestParameters['vNr'] == null) {
			throw new runtime.RequiredError('vNr', 'Required parameter "vNr" was null or undefined when calling httpRestoreVersionedAssetsById().');
		}

		if (requestParameters['versionedAsset'] == null) {
			throw new runtime.RequiredError('versionedAsset', 'Required parameter "versionedAsset" was null or undefined when calling httpRestoreVersionedAssetsById().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assets/{id}/versions/{vNr}/restore`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));
		urlPath = urlPath.replace('{vNr}', encodeURIComponent(String(requestParameters['vNr'])));

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: VersionedAssetToJSON(requestParameters['versionedAsset'])
		};
	}

	/**
	 * This endpoint restores a version nr to be the current version and saves the current asset as version.
	 */
	async httpRestoreVersionedAssetsByIdRaw(
		requestParameters: HttpRestoreVersionedAssetsByIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<VersionedAsset>> {
		const requestOptions = await this.httpRestoreVersionedAssetsByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => VersionedAssetFromJSON(jsonValue));
	}

	/**
	 * This endpoint restores a version nr to be the current version and saves the current asset as version.
	 */
	async httpRestoreVersionedAssetsById(requestParameters: HttpRestoreVersionedAssetsByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<VersionedAsset> {
		const response = await this.httpRestoreVersionedAssetsByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpUpdateVersionedAssetsById without sending the request
	 */
	async httpUpdateVersionedAssetsByIdRequestOpts(requestParameters: HttpUpdateVersionedAssetsByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpUpdateVersionedAssetsById().');
		}

		if (requestParameters['vNr'] == null) {
			throw new runtime.RequiredError('vNr', 'Required parameter "vNr" was null or undefined when calling httpUpdateVersionedAssetsById().');
		}

		if (requestParameters['versionedAsset'] == null) {
			throw new runtime.RequiredError('versionedAsset', 'Required parameter "versionedAsset" was null or undefined when calling httpUpdateVersionedAssetsById().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assets/{id}/versions/{vNr}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));
		urlPath = urlPath.replace('{vNr}', encodeURIComponent(String(requestParameters['vNr'])));

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: VersionedAssetToJSON(requestParameters['versionedAsset'])
		};
	}

	/**
	 * This endpoint updates a version of an asset.
	 */
	async httpUpdateVersionedAssetsByIdRaw(
		requestParameters: HttpUpdateVersionedAssetsByIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<VersionedAsset>> {
		const requestOptions = await this.httpUpdateVersionedAssetsByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => VersionedAssetFromJSON(jsonValue));
	}

	/**
	 * This endpoint updates a version of an asset.
	 */
	async httpUpdateVersionedAssetsById(
		requestParameters: HttpUpdateVersionedAssetsByIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<VersionedAsset | null | undefined> {
		const response = await this.httpUpdateVersionedAssetsByIdRaw(requestParameters, initOverrides);
		switch (response.raw.status) {
			case 200:
				return await response.value();
			case 204:
				return null;
			default:
				return await response.value();
		}
	}

	/**
	 * Creates request options for httpVersionedAssetsDeleteAll without sending the request
	 */
	async httpVersionedAssetsDeleteAllRequestOpts(requestParameters: HttpVersionedAssetsDeleteAllRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpVersionedAssetsDeleteAll().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assets/{id}/versions`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'DELETE',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint deletes all versioned asset.
	 */
	async httpVersionedAssetsDeleteAllRaw(requestParameters: HttpVersionedAssetsDeleteAllRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<void>> {
		const requestOptions = await this.httpVersionedAssetsDeleteAllRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.VoidApiResponse(response);
	}

	/**
	 * This endpoint deletes all versioned asset.
	 */
	async httpVersionedAssetsDeleteAll(requestParameters: HttpVersionedAssetsDeleteAllRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<void> {
		await this.httpVersionedAssetsDeleteAllRaw(requestParameters, initOverrides);
	}

	/**
	 * Creates request options for httpVersionedAssetsGet without sending the request
	 */
	async httpVersionedAssetsGetRequestOpts(requestParameters: HttpVersionedAssetsGetRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpVersionedAssetsGet().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assets/{id}/versions`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint lists all the versioned assets which are stored in the database if asset is still valid.
	 */
	async httpVersionedAssetsGetRaw(requestParameters: HttpVersionedAssetsGetRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<VersionEntity>> {
		const requestOptions = await this.httpVersionedAssetsGetRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => VersionEntityFromJSON(jsonValue));
	}

	/**
	 * This endpoint lists all the versioned assets which are stored in the database if asset is still valid.
	 */
	async httpVersionedAssetsGet(requestParameters: HttpVersionedAssetsGetRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<VersionEntity> {
		const response = await this.httpVersionedAssetsGetRaw(requestParameters, initOverrides);
		return await response.value();
	}
}
