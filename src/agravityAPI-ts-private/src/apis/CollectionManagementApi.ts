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
import { type Collection, CollectionFromJSON, CollectionToJSON } from '../models/Collection';
import { type EntityListResult, EntityListResultFromJSON, EntityListResultToJSON } from '../models/EntityListResult';
import { type EntityNamesRequest, EntityNamesRequestFromJSON, EntityNamesRequestToJSON } from '../models/EntityNamesRequest';
import { type NotificationSettingsEntry, NotificationSettingsEntryFromJSON, NotificationSettingsEntryToJSON } from '../models/NotificationSettingsEntry';

export interface HttpCollectionsCreateRequest {
	/**
	 * The ID of the collection type where this collections should be assigned.
	 */
	collectiontypeid: string;
	/**
	 *
	 */
	collection: Collection;
	/**
	 * When default language should be returned and the translation dictionary is delivered. (Ignores the "Accept-Language" header)
	 */
	translations?: boolean;
	/**
	 * The requested language of the response. If not matching it falls back to default language.
	 */
	acceptLanguage?: string;
}

export interface HttpCollectionsDeleteByIdRequest {
	/**
	 * The ID of the collection.
	 */
	id: string;
	/**
	 * If this is true the assigned assets are set to delete as well.
	 */
	deleteassets?: boolean;
}

export interface HttpCollectionsGetRequest {
	/**
	 * The ID of the collection type, where these collections should come from.
	 */
	collectiontypeid?: string;
	/**
	 * The hierarchy level of collections which should be returned.
	 */
	level?: number;
	/**
	 * The ID of the parent collection which should be queried. (No collectiontypeid is required)
	 */
	parentid?: string;
	/**
	 * This limits the fields which are returned, separated by comma (',').
	 */
	fields?: string;
	/**
	 * The items can be extended to fully filled items.
	 */
	items?: boolean;
	/**
	 * When default language should be returned and the translation dictionary is delivered. (Ignores the "Accept-Language" header)
	 */
	translations?: boolean;
	/**
	 * The requested language of the response. If not matching it falls back to default language.
	 */
	acceptLanguage?: string;
}

export interface HttpCollectionsGetByIdRequest {
	/**
	 * The ID of the collection.
	 */
	id: string;
	/**
	 * This limits the fields which are returned, separated by comma (',').
	 */
	fields?: string;
	/**
	 * The items can be extended to fully filled items.
	 */
	items?: boolean;
	/**
	 * When default language should be returned and the translation dictionary is delivered. (Ignores the "Accept-Language" header)
	 */
	translations?: boolean;
	/**
	 * The requested language of the response. If not matching it falls back to default language.
	 */
	acceptLanguage?: string;
}

export interface HttpCollectionsGetDescendantsTreeOfIdRequest {
	/**
	 * The ID of the collection.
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

export interface HttpCollectionsGetNotificationSettingsOfIdRequest {
	/**
	 * The ID of the collection.
	 */
	id: string;
}

export interface HttpCollectionsGetTreeAncestorsOfIdRequest {
	/**
	 * The ID of the collection.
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

export interface HttpCollectionsUpdateByIdRequest {
	/**
	 * The ID of the collection.
	 */
	id: string;
	/**
	 *
	 */
	collection: Collection;
	/**
	 * When default language should be returned and the translation dictionary is delivered. (Ignores the "Accept-Language" header)
	 */
	translations?: boolean;
	/**
	 * The requested language of the response. If not matching it falls back to default language.
	 */
	acceptLanguage?: string;
}

export interface HttpGetCollectionPreviewsByIdRequest {
	/**
	 * The ID of the collection.
	 */
	id: string;
}

export interface HttpPatchCollectionRepairRequest {
	/**
	 * The ID of the collection.
	 */
	id: string;
}

export interface HttpPostCollectionsGetByNamesRequest {
	/**
	 *
	 */
	entityNamesRequest: EntityNamesRequest;
}

export interface HttpRestoreCollectionRequest {
	/**
	 * The ID of the collection.
	 */
	id: string;
	/**
	 * The point in time to which to restore the collection to.
	 */
	pointintime: string;
}

/**
 *
 */
export class CollectionManagementApi extends runtime.BaseAPI {
	/**
	 * Creates request options for httpCollectionsCreate without sending the request
	 */
	async httpCollectionsCreateRequestOpts(requestParameters: HttpCollectionsCreateRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['collectiontypeid'] == null) {
			throw new runtime.RequiredError('collectiontypeid', 'Required parameter "collectiontypeid" was null or undefined when calling httpCollectionsCreate().');
		}

		if (requestParameters['collection'] == null) {
			throw new runtime.RequiredError('collection', 'Required parameter "collection" was null or undefined when calling httpCollectionsCreate().');
		}

		const queryParameters: any = {};

		if (requestParameters['collectiontypeid'] != null) {
			queryParameters['collectiontypeid'] = requestParameters['collectiontypeid'];
		}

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

		let urlPath = `/collections`;

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: CollectionToJSON(requestParameters['collection'])
		};
	}

	/**
	 * This endpoint creates a unique collection ID and adds the information to the database.
	 */
	async httpCollectionsCreateRaw(requestParameters: HttpCollectionsCreateRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Collection>> {
		const requestOptions = await this.httpCollectionsCreateRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => CollectionFromJSON(jsonValue));
	}

	/**
	 * This endpoint creates a unique collection ID and adds the information to the database.
	 */
	async httpCollectionsCreate(requestParameters: HttpCollectionsCreateRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Collection> {
		const response = await this.httpCollectionsCreateRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpCollectionsDeleteById without sending the request
	 */
	async httpCollectionsDeleteByIdRequestOpts(requestParameters: HttpCollectionsDeleteByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpCollectionsDeleteById().');
		}

		const queryParameters: any = {};

		if (requestParameters['deleteassets'] != null) {
			queryParameters['deleteassets'] = requestParameters['deleteassets'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/collections/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'DELETE',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint deletes the collection with the given ID (and their siblings).
	 */
	async httpCollectionsDeleteByIdRaw(requestParameters: HttpCollectionsDeleteByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<void>> {
		const requestOptions = await this.httpCollectionsDeleteByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.VoidApiResponse(response);
	}

	/**
	 * This endpoint deletes the collection with the given ID (and their siblings).
	 */
	async httpCollectionsDeleteById(requestParameters: HttpCollectionsDeleteByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<void> {
		await this.httpCollectionsDeleteByIdRaw(requestParameters, initOverrides);
	}

	/**
	 * Creates request options for httpCollectionsGet without sending the request
	 */
	async httpCollectionsGetRequestOpts(requestParameters: HttpCollectionsGetRequest): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		if (requestParameters['collectiontypeid'] != null) {
			queryParameters['collectiontypeid'] = requestParameters['collectiontypeid'];
		}

		if (requestParameters['level'] != null) {
			queryParameters['level'] = requestParameters['level'];
		}

		if (requestParameters['parentid'] != null) {
			queryParameters['parentid'] = requestParameters['parentid'];
		}

		if (requestParameters['fields'] != null) {
			queryParameters['fields'] = requestParameters['fields'];
		}

		if (requestParameters['items'] != null) {
			queryParameters['items'] = requestParameters['items'];
		}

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

		let urlPath = `/collections`;

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint lists all the collections, which are stored in the database and not deleted (status \"A\")
	 */
	async httpCollectionsGetRaw(requestParameters: HttpCollectionsGetRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Array<Collection>>> {
		const requestOptions = await this.httpCollectionsGetRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => jsonValue.map(CollectionFromJSON));
	}

	/**
	 * This endpoint lists all the collections, which are stored in the database and not deleted (status \"A\")
	 */
	async httpCollectionsGet(requestParameters: HttpCollectionsGetRequest = {}, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Array<Collection>> {
		const response = await this.httpCollectionsGetRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpCollectionsGetById without sending the request
	 */
	async httpCollectionsGetByIdRequestOpts(requestParameters: HttpCollectionsGetByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpCollectionsGetById().');
		}

		const queryParameters: any = {};

		if (requestParameters['fields'] != null) {
			queryParameters['fields'] = requestParameters['fields'];
		}

		if (requestParameters['items'] != null) {
			queryParameters['items'] = requestParameters['items'];
		}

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

		let urlPath = `/collections/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint returns one single collection (from ID). This will include all specific properties from collection type.
	 */
	async httpCollectionsGetByIdRaw(requestParameters: HttpCollectionsGetByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Collection>> {
		const requestOptions = await this.httpCollectionsGetByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => CollectionFromJSON(jsonValue));
	}

	/**
	 * This endpoint returns one single collection (from ID). This will include all specific properties from collection type.
	 */
	async httpCollectionsGetById(requestParameters: HttpCollectionsGetByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Collection> {
		const response = await this.httpCollectionsGetByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpCollectionsGetDescendantsTreeOfId without sending the request
	 */
	async httpCollectionsGetDescendantsTreeOfIdRequestOpts(requestParameters: HttpCollectionsGetDescendantsTreeOfIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpCollectionsGetDescendantsTreeOfId().');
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

		let urlPath = `/collections/{id}/descendants`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint returns the complete tree of descendants from a single collection.
	 */
	async httpCollectionsGetDescendantsTreeOfIdRaw(
		requestParameters: HttpCollectionsGetDescendantsTreeOfIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<Array<Collection>>> {
		const requestOptions = await this.httpCollectionsGetDescendantsTreeOfIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => jsonValue.map(CollectionFromJSON));
	}

	/**
	 * This endpoint returns the complete tree of descendants from a single collection.
	 */
	async httpCollectionsGetDescendantsTreeOfId(
		requestParameters: HttpCollectionsGetDescendantsTreeOfIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<Array<Collection>> {
		const response = await this.httpCollectionsGetDescendantsTreeOfIdRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpCollectionsGetNotificationSettingsOfId without sending the request
	 */
	async httpCollectionsGetNotificationSettingsOfIdRequestOpts(requestParameters: HttpCollectionsGetNotificationSettingsOfIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpCollectionsGetNotificationSettingsOfId().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/collections/{id}/notificationsettings`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint returns the notification settings for a collection.
	 */
	async httpCollectionsGetNotificationSettingsOfIdRaw(
		requestParameters: HttpCollectionsGetNotificationSettingsOfIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<NotificationSettingsEntry>> {
		const requestOptions = await this.httpCollectionsGetNotificationSettingsOfIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => NotificationSettingsEntryFromJSON(jsonValue));
	}

	/**
	 * This endpoint returns the notification settings for a collection.
	 */
	async httpCollectionsGetNotificationSettingsOfId(
		requestParameters: HttpCollectionsGetNotificationSettingsOfIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<NotificationSettingsEntry> {
		const response = await this.httpCollectionsGetNotificationSettingsOfIdRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpCollectionsGetTreeAncestorsOfId without sending the request
	 */
	async httpCollectionsGetTreeAncestorsOfIdRequestOpts(requestParameters: HttpCollectionsGetTreeAncestorsOfIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpCollectionsGetTreeAncestorsOfId().');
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

		let urlPath = `/collections/{id}/ancestors`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint returns the complete tree of ancestors from a single collection.
	 */
	async httpCollectionsGetTreeAncestorsOfIdRaw(
		requestParameters: HttpCollectionsGetTreeAncestorsOfIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<Array<Collection>>> {
		const requestOptions = await this.httpCollectionsGetTreeAncestorsOfIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => jsonValue.map(CollectionFromJSON));
	}

	/**
	 * This endpoint returns the complete tree of ancestors from a single collection.
	 */
	async httpCollectionsGetTreeAncestorsOfId(requestParameters: HttpCollectionsGetTreeAncestorsOfIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Array<Collection>> {
		const response = await this.httpCollectionsGetTreeAncestorsOfIdRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpCollectionsUpdateById without sending the request
	 */
	async httpCollectionsUpdateByIdRequestOpts(requestParameters: HttpCollectionsUpdateByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpCollectionsUpdateById().');
		}

		if (requestParameters['collection'] == null) {
			throw new runtime.RequiredError('collection', 'Required parameter "collection" was null or undefined when calling httpCollectionsUpdateById().');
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

		let urlPath = `/collections/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: CollectionToJSON(requestParameters['collection'])
		};
	}

	/**
	 * This endpoint updates the collection. Specific properties could be updated.
	 */
	async httpCollectionsUpdateByIdRaw(requestParameters: HttpCollectionsUpdateByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Collection>> {
		const requestOptions = await this.httpCollectionsUpdateByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => CollectionFromJSON(jsonValue));
	}

	/**
	 * This endpoint updates the collection. Specific properties could be updated.
	 */
	async httpCollectionsUpdateById(requestParameters: HttpCollectionsUpdateByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Collection> {
		const response = await this.httpCollectionsUpdateByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpGetCollectionPreviewsById without sending the request
	 */
	async httpGetCollectionPreviewsByIdRequestOpts(requestParameters: HttpGetCollectionPreviewsByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpGetCollectionPreviewsById().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/collections/{id}/previews`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint returns a generated thumbnail as a preview of the containing assets.
	 */
	async httpGetCollectionPreviewsByIdRaw(requestParameters: HttpGetCollectionPreviewsByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<string>> {
		const requestOptions = await this.httpGetCollectionPreviewsByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		if (this.isJsonMime(response.headers.get('content-type'))) {
			return new runtime.JSONApiResponse<string>(response);
		} else {
			return new runtime.TextApiResponse(response) as any;
		}
	}

	/**
	 * This endpoint returns a generated thumbnail as a preview of the containing assets.
	 */
	async httpGetCollectionPreviewsById(requestParameters: HttpGetCollectionPreviewsByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<string> {
		const response = await this.httpGetCollectionPreviewsByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpPatchCollectionRepair without sending the request
	 */
	async httpPatchCollectionRepairRequestOpts(requestParameters: HttpPatchCollectionRepairRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpPatchCollectionRepair().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/collections/{id}/repair`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'PATCH',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint repairs the items of an collection. Checks all collection type items and assign it to collection.
	 */
	async httpPatchCollectionRepairRaw(
		requestParameters: HttpPatchCollectionRepairRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<AgravityInfoResponse>> {
		const requestOptions = await this.httpPatchCollectionRepairRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AgravityInfoResponseFromJSON(jsonValue));
	}

	/**
	 * This endpoint repairs the items of an collection. Checks all collection type items and assign it to collection.
	 */
	async httpPatchCollectionRepair(requestParameters: HttpPatchCollectionRepairRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AgravityInfoResponse> {
		const response = await this.httpPatchCollectionRepairRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpPostCollectionsGetByNames without sending the request
	 */
	async httpPostCollectionsGetByNamesRequestOpts(requestParameters: HttpPostCollectionsGetByNamesRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['entityNamesRequest'] == null) {
			throw new runtime.RequiredError('entityNamesRequest', 'Required parameter "entityNamesRequest" was null or undefined when calling httpPostCollectionsGetByNames().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/collectionsbynames`;

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: EntityNamesRequestToJSON(requestParameters['entityNamesRequest'])
		};
	}

	/**
	 * This endpoint fetches all collections based on names which comes from an array inside the POST request body and return another list of EntityIdName objects and an array of strings with the names which could not be found.
	 */
	async httpPostCollectionsGetByNamesRaw(
		requestParameters: HttpPostCollectionsGetByNamesRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<EntityListResult>> {
		const requestOptions = await this.httpPostCollectionsGetByNamesRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => EntityListResultFromJSON(jsonValue));
	}

	/**
	 * This endpoint fetches all collections based on names which comes from an array inside the POST request body and return another list of EntityIdName objects and an array of strings with the names which could not be found.
	 */
	async httpPostCollectionsGetByNames(requestParameters: HttpPostCollectionsGetByNamesRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<EntityListResult> {
		const response = await this.httpPostCollectionsGetByNamesRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpRestoreCollection without sending the request
	 */
	async httpRestoreCollectionRequestOpts(requestParameters: HttpRestoreCollectionRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpRestoreCollection().');
		}

		if (requestParameters['pointintime'] == null) {
			throw new runtime.RequiredError('pointintime', 'Required parameter "pointintime" was null or undefined when calling httpRestoreCollection().');
		}

		const queryParameters: any = {};

		if (requestParameters['pointintime'] != null) {
			queryParameters['pointintime'] = requestParameters['pointintime'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/collections/{id}/restore`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * Restore a collection to a certain point in time
	 */
	async httpRestoreCollectionRaw(requestParameters: HttpRestoreCollectionRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Collection>> {
		const requestOptions = await this.httpRestoreCollectionRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => CollectionFromJSON(jsonValue));
	}

	/**
	 * Restore a collection to a certain point in time
	 */
	async httpRestoreCollection(requestParameters: HttpRestoreCollectionRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Collection> {
		const response = await this.httpRestoreCollectionRaw(requestParameters, initOverrides);
		return await response.value();
	}
}
