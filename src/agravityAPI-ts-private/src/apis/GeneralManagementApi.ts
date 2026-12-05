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
import { type AgravityVersion, AgravityVersionFromJSON, AgravityVersionToJSON } from '../models/AgravityVersion';
import { type DeletedEntities, DeletedEntitiesFromJSON, DeletedEntitiesToJSON } from '../models/DeletedEntities';

export interface HttpCleanupRequest {
	/**
	 * (Default 90 days) - How many days in the entity.
	 */
	olderThanDays?: number;
}

export interface HttpGetDeletedEntitiesRequest {
	/**
	 * The type of the entity (e.g. 'asset', 'collection_type', 'collection_type'. Admins are allowed to list the other types as well.
	 */
	entityType?: string;
	/**
	 * The date in the past since the entities are marked as deleted in the database.
	 */
	since?: string;
	/**
	 * The date in the past until the entities are marked as deleted in the database.
	 */
	until?: string;
	/**
	 * If the request comes from portal this is the indicator.
	 */
	portalId?: string;
}

export interface HttpSetupRequest {
	/**
	 * (Default true) - Set to false if base collections (Folder) should not be created.
	 */
	createfolder: boolean;
	/**
	 * Comma separated queue-names (have to start with 'setup-').
	 */
	addconfigqueues?: string;
}

/**
 *
 */
export class GeneralManagementApi extends runtime.BaseAPI {
	/**
	 * Creates request options for httpAgravityVersionInfo without sending the request
	 */
	async httpAgravityVersionInfoRequestOpts(): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/version`;

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint returns the current version of the backend.
	 */
	async httpAgravityVersionInfoRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<AgravityVersion>> {
		const requestOptions = await this.httpAgravityVersionInfoRequestOpts();
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AgravityVersionFromJSON(jsonValue));
	}

	/**
	 * This endpoint returns the current version of the backend.
	 */
	async httpAgravityVersionInfo(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AgravityVersion> {
		const response = await this.httpAgravityVersionInfoRaw(initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpAssetsDeleteAllFast without sending the request
	 */
	async httpAssetsDeleteAllFastRequestOpts(): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/cosmosdb!!`;

		return {
			path: urlPath,
			method: 'DELETE',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint deletes the database completely in a \"fast\" way without querying all entities with this \"hidden\" stored procedure.
	 */
	async httpAssetsDeleteAllFastRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<AgravityInfoResponse>> {
		const requestOptions = await this.httpAssetsDeleteAllFastRequestOpts();
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AgravityInfoResponseFromJSON(jsonValue));
	}

	/**
	 * This endpoint deletes the database completely in a \"fast\" way without querying all entities with this \"hidden\" stored procedure.
	 */
	async httpAssetsDeleteAllFast(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AgravityInfoResponse> {
		const response = await this.httpAssetsDeleteAllFastRaw(initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpCleanup without sending the request
	 */
	async httpCleanupRequestOpts(requestParameters: HttpCleanupRequest): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		if (requestParameters['olderThanDays'] != null) {
			queryParameters['olderThanDays'] = requestParameters['olderThanDays'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/cleanup`;

		return {
			path: urlPath,
			method: 'PATCH',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint queries all entities from which are marked as status \"D\" and cleans internal archive container from that assets
	 */
	async httpCleanupRaw(requestParameters: HttpCleanupRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<AgravityInfoResponse>> {
		const requestOptions = await this.httpCleanupRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AgravityInfoResponseFromJSON(jsonValue));
	}

	/**
	 * This endpoint queries all entities from which are marked as status \"D\" and cleans internal archive container from that assets
	 */
	async httpCleanup(requestParameters: HttpCleanupRequest = {}, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AgravityInfoResponse> {
		const response = await this.httpCleanupRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpCleanupOrigAssets without sending the request
	 */
	async httpCleanupOrigAssetsRequestOpts(): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/cleanup`;

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint checks if all assets in original container exist in db otherwise they are deleted
	 */
	async httpCleanupOrigAssetsRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<AgravityInfoResponse>> {
		const requestOptions = await this.httpCleanupOrigAssetsRequestOpts();
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AgravityInfoResponseFromJSON(jsonValue));
	}

	/**
	 * This endpoint checks if all assets in original container exist in db otherwise they are deleted
	 */
	async httpCleanupOrigAssets(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AgravityInfoResponse> {
		const response = await this.httpCleanupOrigAssetsRaw(initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpGetDeletedEntities without sending the request
	 */
	async httpGetDeletedEntitiesRequestOpts(requestParameters: HttpGetDeletedEntitiesRequest): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		if (requestParameters['entityType'] != null) {
			queryParameters['entity_type'] = requestParameters['entityType'];
		}

		if (requestParameters['since'] != null) {
			queryParameters['since'] = requestParameters['since'];
		}

		if (requestParameters['until'] != null) {
			queryParameters['until'] = requestParameters['until'];
		}

		if (requestParameters['portalId'] != null) {
			queryParameters['portal_id'] = requestParameters['portalId'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/deleted`;

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint checks all deleted entities in the database until a specific date and returns the elements which are deleted.
	 */
	async httpGetDeletedEntitiesRaw(
		requestParameters: HttpGetDeletedEntitiesRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<Array<DeletedEntities>>> {
		const requestOptions = await this.httpGetDeletedEntitiesRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => jsonValue.map(DeletedEntitiesFromJSON));
	}

	/**
	 * This endpoint checks all deleted entities in the database until a specific date and returns the elements which are deleted.
	 */
	async httpGetDeletedEntities(requestParameters: HttpGetDeletedEntitiesRequest = {}, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Array<DeletedEntities>> {
		const response = await this.httpGetDeletedEntitiesRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpMigrateCollectionTypeItemsToRefs without sending the request
	 */
	async httpMigrateCollectionTypeItemsToRefsRequestOpts(): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/migration/colltypeitems/itemrefs`;

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * Queues the one-off, durable migration from embedded collection type items to standalone items, groups, and item refs. Runs as a durable orchestration (AgravityQueueFunctions) so it scales to large (100k+) data sets: collection types/blueprints are migrated in series first, then collections and assets are migrated in parallel, paged batches. Also migrates the secure upload function keys to HMAC.
	 */
	async httpMigrateCollectionTypeItemsToRefsRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<AgravityInfoResponse>> {
		const requestOptions = await this.httpMigrateCollectionTypeItemsToRefsRequestOpts();
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AgravityInfoResponseFromJSON(jsonValue));
	}

	/**
	 * Queues the one-off, durable migration from embedded collection type items to standalone items, groups, and item refs. Runs as a durable orchestration (AgravityQueueFunctions) so it scales to large (100k+) data sets: collection types/blueprints are migrated in series first, then collections and assets are migrated in parallel, paged batches. Also migrates the secure upload function keys to HMAC.
	 */
	async httpMigrateCollectionTypeItemsToRefs(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AgravityInfoResponse> {
		const response = await this.httpMigrateCollectionTypeItemsToRefsRaw(initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpSetup without sending the request
	 */
	async httpSetupRequestOpts(requestParameters: HttpSetupRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['createfolder'] == null) {
			throw new runtime.RequiredError('createfolder', 'Required parameter "createfolder" was null or undefined when calling httpSetup().');
		}

		const queryParameters: any = {};

		if (requestParameters['createfolder'] != null) {
			queryParameters['createfolder'] = requestParameters['createfolder'];
		}

		if (requestParameters['addconfigqueues'] != null) {
			queryParameters['addconfigqueues'] = requestParameters['addconfigqueues'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/setup`;

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint runs the initial setup of an environment.
	 */
	async httpSetupRaw(requestParameters: HttpSetupRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<AgravityInfoResponse>> {
		const requestOptions = await this.httpSetupRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AgravityInfoResponseFromJSON(jsonValue));
	}

	/**
	 * This endpoint runs the initial setup of an environment.
	 */
	async httpSetup(requestParameters: HttpSetupRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AgravityInfoResponse> {
		const response = await this.httpSetupRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpTriggerBackup without sending the request
	 */
	async httpTriggerBackupRequestOpts(): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/backup`;

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint triggers a backup via a docker container.
	 */
	async httpTriggerBackupRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<AgravityInfoResponse>> {
		const requestOptions = await this.httpTriggerBackupRequestOpts();
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AgravityInfoResponseFromJSON(jsonValue));
	}

	/**
	 * This endpoint triggers a backup via a docker container.
	 */
	async httpTriggerBackup(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AgravityInfoResponse> {
		const response = await this.httpTriggerBackupRaw(initOverrides);
		return await response.value();
	}
}
