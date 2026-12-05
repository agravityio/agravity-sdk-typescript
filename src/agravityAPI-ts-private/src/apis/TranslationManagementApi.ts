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
import { type EntityTranslations, EntityTranslationsFromJSON, EntityTranslationsToJSON } from '../models/EntityTranslations';
import { type Translation, TranslationFromJSON, TranslationToJSON } from '../models/Translation';
import { type TranslationRequest, TranslationRequestFromJSON, TranslationRequestToJSON } from '../models/TranslationRequest';

export interface HttpBulkTranslationsRequest {
	/**
	 *
	 */
	requestBody: Array<string>;
	/**
	 * If given the only translations of this property are returned.
	 */
	property?: string;
}

export interface HttpCognitiveTranslateTextRequest {
	/**
	 *
	 */
	translationRequest: TranslationRequest;
}

export interface HttpTranslationsByIdRequest {
	/**
	 * The ID of any translateable entity (Asset, Collection, Collection Type, Download Format, Item Group).
	 */
	id: string;
	/**
	 * If the items should be included (only for entity type Collection and Asset).
	 */
	items?: boolean;
}

export interface HttpTranslationsByIdFilterByCustomFieldRequest {
	/**
	 * The ID of only translateable entities with custom fields (Asset, Collection).
	 */
	id: string;
	/**
	 * Limit the output to a specific custom field key.
	 */
	customField: string;
}

export interface HttpTranslationsByIdFilterByPropertyRequest {
	/**
	 * The ID of any translateable entity (Asset, Collection, Collection Type, Download Format, Item Group).
	 */
	id: string;
	/**
	 * Limit to one specific property (key)
	 */
	property: string;
	/**
	 * If the items should be included (only for entity type Collection and Asset).
	 */
	items?: boolean;
}

export interface HttpUpdateTranslationsByIdRequest {
	/**
	 * The ID of any translateable entity (Asset, Collection, Collection Type, Download Format, Item Group).
	 */
	id: string;
	/**
	 *
	 */
	requestBody: { [key: string]: { [key: string]: any } };
}

/**
 *
 */
export class TranslationManagementApi extends runtime.BaseAPI {
	/**
	 * Creates request options for httpBulkTranslations without sending the request
	 */
	async httpBulkTranslationsRequestOpts(requestParameters: HttpBulkTranslationsRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['requestBody'] == null) {
			throw new runtime.RequiredError('requestBody', 'Required parameter "requestBody" was null or undefined when calling httpBulkTranslations().');
		}

		const queryParameters: any = {};

		if (requestParameters['property'] != null) {
			queryParameters['property'] = requestParameters['property'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/translations`;

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: requestParameters['requestBody']
		};
	}

	/**
	 * Get all the translations of a whole list of translatable entities.
	 */
	async httpBulkTranslationsRaw(requestParameters: HttpBulkTranslationsRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Array<EntityTranslations>>> {
		const requestOptions = await this.httpBulkTranslationsRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => jsonValue.map(EntityTranslationsFromJSON));
	}

	/**
	 * Get all the translations of a whole list of translatable entities.
	 */
	async httpBulkTranslations(requestParameters: HttpBulkTranslationsRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Array<EntityTranslations>> {
		const response = await this.httpBulkTranslationsRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpCognitiveTranslateText without sending the request
	 */
	async httpCognitiveTranslateTextRequestOpts(requestParameters: HttpCognitiveTranslateTextRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['translationRequest'] == null) {
			throw new runtime.RequiredError('translationRequest', 'Required parameter "translationRequest" was null or undefined when calling httpCognitiveTranslateText().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/translations-ai`;

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: TranslationRequestToJSON(requestParameters['translationRequest'])
		};
	}

	/**
	 * Translates the given text into the requested languages by the Microsoft AI Translator. (only when enabled in settings)
	 */
	async httpCognitiveTranslateTextRaw(
		requestParameters: HttpCognitiveTranslateTextRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<Array<Translation>>> {
		const requestOptions = await this.httpCognitiveTranslateTextRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => jsonValue.map(TranslationFromJSON));
	}

	/**
	 * Translates the given text into the requested languages by the Microsoft AI Translator. (only when enabled in settings)
	 */
	async httpCognitiveTranslateText(requestParameters: HttpCognitiveTranslateTextRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Array<Translation>> {
		const response = await this.httpCognitiveTranslateTextRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpTranslationsById without sending the request
	 */
	async httpTranslationsByIdRequestOpts(requestParameters: HttpTranslationsByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpTranslationsById().');
		}

		const queryParameters: any = {};

		if (requestParameters['items'] != null) {
			queryParameters['items'] = requestParameters['items'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/translations/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * Get all the translations of a whole entity (Asset, Collection, Collection Type, Download Format, Item Group)
	 */
	async httpTranslationsByIdRaw(
		requestParameters: HttpTranslationsByIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<{ [key: string]: { [key: string]: any } }>> {
		const requestOptions = await this.httpTranslationsByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse<any>(response);
	}

	/**
	 * Get all the translations of a whole entity (Asset, Collection, Collection Type, Download Format, Item Group)
	 */
	async httpTranslationsById(requestParameters: HttpTranslationsByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<{ [key: string]: { [key: string]: any } }> {
		const response = await this.httpTranslationsByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpTranslationsByIdFilterByCustomField without sending the request
	 */
	async httpTranslationsByIdFilterByCustomFieldRequestOpts(requestParameters: HttpTranslationsByIdFilterByCustomFieldRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpTranslationsByIdFilterByCustomField().');
		}

		if (requestParameters['customField'] == null) {
			throw new runtime.RequiredError('customField', 'Required parameter "customField" was null or undefined when calling httpTranslationsByIdFilterByCustomField().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/translations/{id}/custom/{customField}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));
		urlPath = urlPath.replace('{customField}', encodeURIComponent(String(requestParameters['customField'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * Get the translation of custom field on the entity (Asset, Collection)
	 */
	async httpTranslationsByIdFilterByCustomFieldRaw(
		requestParameters: HttpTranslationsByIdFilterByCustomFieldRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<{ [key: string]: { [key: string]: any } }>> {
		const requestOptions = await this.httpTranslationsByIdFilterByCustomFieldRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse<any>(response);
	}

	/**
	 * Get the translation of custom field on the entity (Asset, Collection)
	 */
	async httpTranslationsByIdFilterByCustomField(
		requestParameters: HttpTranslationsByIdFilterByCustomFieldRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<{ [key: string]: { [key: string]: any } }> {
		const response = await this.httpTranslationsByIdFilterByCustomFieldRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpTranslationsByIdFilterByProperty without sending the request
	 */
	async httpTranslationsByIdFilterByPropertyRequestOpts(requestParameters: HttpTranslationsByIdFilterByPropertyRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpTranslationsByIdFilterByProperty().');
		}

		if (requestParameters['property'] == null) {
			throw new runtime.RequiredError('property', 'Required parameter "property" was null or undefined when calling httpTranslationsByIdFilterByProperty().');
		}

		const queryParameters: any = {};

		if (requestParameters['items'] != null) {
			queryParameters['items'] = requestParameters['items'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/translations/{id}/{property}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));
		urlPath = urlPath.replace('{property}', encodeURIComponent(String(requestParameters['property'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * Get the translations of a specific field on the entity (Asset, Collection, Collection Type, Download Format, Item Group)
	 */
	async httpTranslationsByIdFilterByPropertyRaw(
		requestParameters: HttpTranslationsByIdFilterByPropertyRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<{ [key: string]: { [key: string]: any } }>> {
		const requestOptions = await this.httpTranslationsByIdFilterByPropertyRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse<any>(response);
	}

	/**
	 * Get the translations of a specific field on the entity (Asset, Collection, Collection Type, Download Format, Item Group)
	 */
	async httpTranslationsByIdFilterByProperty(
		requestParameters: HttpTranslationsByIdFilterByPropertyRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<{ [key: string]: { [key: string]: any } }> {
		const response = await this.httpTranslationsByIdFilterByPropertyRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpUpdateTranslationsById without sending the request
	 */
	async httpUpdateTranslationsByIdRequestOpts(requestParameters: HttpUpdateTranslationsByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpUpdateTranslationsById().');
		}

		if (requestParameters['requestBody'] == null) {
			throw new runtime.RequiredError('requestBody', 'Required parameter "requestBody" was null or undefined when calling httpUpdateTranslationsById().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/translations/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: requestParameters['requestBody']
		};
	}

	/**
	 * Updates the translations of a whole entity (Asset, Collection, Collection Type, Download Format, Item Group)
	 */
	async httpUpdateTranslationsByIdRaw(
		requestParameters: HttpUpdateTranslationsByIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<{ [key: string]: { [key: string]: any } }>> {
		const requestOptions = await this.httpUpdateTranslationsByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse<any>(response);
	}

	/**
	 * Updates the translations of a whole entity (Asset, Collection, Collection Type, Download Format, Item Group)
	 */
	async httpUpdateTranslationsById(
		requestParameters: HttpUpdateTranslationsByIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<{ [key: string]: { [key: string]: any } }> {
		const response = await this.httpUpdateTranslationsByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}
}
