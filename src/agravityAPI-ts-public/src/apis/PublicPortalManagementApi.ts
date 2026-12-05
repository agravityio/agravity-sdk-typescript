/* tslint:disable */
/* eslint-disable */
/**
 * Agravity OpenAPI Documentation - Public Functions
 * <p>The Agravity Public API provides comprehensive access to digital asset management functionality for technical integrations, portals, and third-party applications. These endpoints are designed for programmatic access with API key authentication.</p><br/><h2>Access &amp; Security</h2><br/><b>API key is required to access these endpoints.</b><br/><ul><li>API Key Authentication - Each request requires a valid API key in headers or parameters</li><li>Portal-Aware - Many endpoints support portal context for multi-tenant scenarios</li><li>Service-to-Service Communication - Designed for backend-to-backend integrations</li><li>Stable &amp; Versioned - Public API versioning ensures backward compatibility</li></ul><h2>Core Features &amp; Operations</h2><ul><li><strong>Asset Management</strong> - Create, retrieve, update assets with full metadata support; manage versions and publish assets</li><li><strong>Collection Management</strong> - Create and organize collections hierarchically; retrieve collection type definitions and structures</li><li><strong>Asset Operations</strong> - Retrieve asset blobs (thumbnails, optimized, original); rotate and resize images; find similar assets using AI reverse search</li><li><strong>Image Editing</strong> - Apply transformations to images with advanced parameters (resize, crop, filter, color space, DPI, quality, depth)</li><li><strong>Asset Publishing</strong> - Publish assets to various targets (Vimeo, CDN); manage published asset information</li><li><strong>Asset Versioning</strong> - Create, restore, and manage asset versions; track version history with descriptions</li><li><strong>Asset Relations</strong> - Create and manage relationships between assets with hierarchical or standard relations; organize assets into logical groups</li><li><strong>Asset Relation Types</strong> - Retrieve relation type definitions including hierarchical, sequential, and unique-per-asset configurations</li><li><strong>Full-Text Search</strong> - Search assets and collections with advanced filtering, facets, and sorting capabilities</li><li><strong>Collection Sharing</strong> - Create shared collections with expiration dates, password protection, and download limits</li><li><strong>Quick Shares</strong> - Create quick share links for rapid asset sharing with expiration management</li><li><strong>Portals</strong> - Full portal management with authentication, custom theming, and asset filtering</li><li><strong>Secure Upload</strong> - Secure file upload endpoints with validation and SAS token generation</li><li><strong>Download Management</strong> - Create ZIP packages of assets with format specifications; track download progress</li><li><strong>Download Formats</strong> - Define and apply custom image transformations and optimizations for downloads</li><li><strong>Authentication</strong> - Generate SAS tokens for container write access; retrieve user information</li><li><strong>Configuration</strong> - Access frontend configuration values and system settings</li><li><strong>Helper Tools</strong> - Get searchable items, filterable items, user-defined lists, and static defined lists</li><li><strong>Translations</strong> - Retrieve translations for all entities in multiple languages</li><li><strong>Deleted Entities Tracking</strong> - Track deleted assets, collections, and other entities by date</li></ul><h2>Available Endpoints by Category</h2><ul><li><strong>Asset Management</strong> - /assets, /assets/{id}, /assetsupload</li><li><strong>Asset Relations</strong> - /assetrelations, /assetrelations/{id} (create, read, update, delete asset relationships)</li><li><strong>Asset Relation Types</strong> - /assetrelationtypes, /assetrelationtypes/{id} (retrieve relation type definitions and configurations)</li><li><strong>Asset Operations</strong> - /assets/{id}/blobs, /assets/{id}/collections, /assets/{id}/tocollection, /assets/{id}/download, /assets/{id}/resize, /assets/{id}/imageedit, /assets/{id}/availability</li><li><strong>Asset Publishing</strong> - /assets/{id}/publish, /assets/{id}/publish/{pid}</li><li><strong>Asset Versioning</strong> - /assets/{id}/versions, /assets/{id}/versionsupload, /assets/{id}/versions/{vNr}/restore</li><li><strong>AI Operations</strong> - /ai/reverseassetsearch (find similar assets using image)</li><li><strong>Collection Management</strong> - /collections, /collections/{id}, /collections/{id}/ancestors, /collections/{id}/descendants, /collections/{id}/previews, /collectionsbynames</li><li><strong>Collection Types</strong> - /collectiontypes, /collectiontypes/{id}, /collectiontypesitems</li><li><strong>Search</strong> - /search, /search/facet, /searchadmin/status</li><li><strong>Saved Searches</strong> - /savedsearches</li><li><strong>Collection Sharing</strong> - /shared/{id}, /shared/{id}/zip, /quickshares/{id}</li><li><strong>Secure Upload</strong> - /secureupload/{id}, /secureupload/{id}/upload</li><li><strong>Portal Management</strong> - /portals/{id}, /portals/{id}/config, /portals/{id}/zip, /portals/{id}/assetids, /portalsenhancetoken, /portalssaveuserattributes</li><li><strong>Authentication</strong> - /auth/containerwrite/{containerName}, /auth/inbox, /auth/users/{id}</li><li><strong>Download Formats</strong> - /downloadformats, /downloadformats-shared</li><li><strong>Configuration</strong> - /config/frontend</li><li><strong>Static Defined Lists</strong> - /staticdefinedlists, /staticdefinedlists/{id}</li><li><strong>User-Defined Lists</strong> - /helper/userdefinedlists</li><li><strong>Helper Tools</strong> - /helper/searchableitemnames, /helper/searchableitems, /helper/filterableitems</li><li><strong>Translations</strong> - /translations/{id}, /translations/{id}/{property}, /translations/{id}/custom/{customField}</li><li><strong>Web App Data</strong> - /webappdata/{id}, /data/collectiontype/{id}</li><li><strong>Workspace Management</strong> - /workspaces, /workspaces/{id}</li><li><strong>General</strong> - /version, /deleted, /durable/{instanceId}, /public/view, /signalr/negotiate</li></ul><h2>Typical Use Cases</h2><ul><li>E-commerce platforms - Product image management and dynamic optimization</li><li>Marketing automation - Asset distribution across channels with version control</li><li>Portal systems - Multi-tenant asset galleries with custom theming and permissions</li><li>Headless CMS integration - Content delivery with dynamic transformations</li><li>Mobile applications - Asset retrieval with mobile-optimized formats</li><li>AI-powered workflows - Reverse image search and automatic metadata generation</li><li>Asset sharing platforms - Secure sharing with expiration and password protection</li><li>Digital distribution - ZIP creation and bulk download management</li><li>Multi-language content - Translation management across all assets and collections</li><li>Real-time monitoring - Deletion tracking and version history auditing</li></ul><h2>Key Capabilities</h2><ul><li>Full CRUD operations on assets, collections, and related entities</li><li>Asset relationship management with hierarchical and standard relations</li><li>Advanced image transformation with ImageMagick integration</li><li>AI-powered reverse image search for asset discovery</li><li>Multi-language support with translation dictionaries</li><li>Granular permission control and role-based access</li><li>Portal creation with custom authentication and theming</li><li>Hierarchical collection organization with dynamic filtering</li><li>Real-time search with faceted navigation and advanced filtering</li><li>Secure sharing with expiration and password protection</li><li>Blob storage integration with SAS token generation</li><li>Comprehensive asset versioning and restoration</li><li>SignalR support for real-time notifications</li></ul><h2>Authentication &amp; Authorization</h2><p>All endpoints (except public share endpoints) require API key authentication. The API key can be provided:</p><ul><li>As query parameter: ?code=YOUR_API_KEY</li><li>As header: x-functions-key: YOUR_API_KEY</li></ul><p>Portal endpoints may have additional authentication methods (OAuth, Azure AD, Auth0, password) depending on portal configuration.</p><h2>Support</h2><p>For technical support or integration questions, contact <a href=\"mailto:support@agravity.io\">support@agravity.io</a> or visit <a href=\"https://agravity.io\">https://agravity.io</a>.</p><br/><p>Copyright © Agravity GmbH 2026. All Rights Reserved</p>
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
import {
	type CustomClaimsProviderResponseContentAttributeCollectionSubmit,
	CustomClaimsProviderResponseContentAttributeCollectionSubmitFromJSON,
	CustomClaimsProviderResponseContentAttributeCollectionSubmitToJSON
} from '../models/CustomClaimsProviderResponseContentAttributeCollectionSubmit';
import {
	type CustomClaimsProviderResponseContentTokenIssuanceStart,
	CustomClaimsProviderResponseContentTokenIssuanceStartFromJSON,
	CustomClaimsProviderResponseContentTokenIssuanceStartToJSON
} from '../models/CustomClaimsProviderResponseContentTokenIssuanceStart';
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

export interface HttpPortalsGetByIdRequest {
	/**
	 * The ID of the portal.
	 */
	id: string;
}

/**
 *
 */
export class PublicPortalManagementApi extends runtime.BaseAPI {
	/**
	 * Creates request options for httpPortalGetAllAssetIdsById without sending the request
	 */
	async httpPortalGetAllAssetIdsByIdRequestOpts(requestParameters: HttpPortalGetAllAssetIdsByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpPortalGetAllAssetIdsById().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.apiKey) {
			headerParameters['x-functions-key'] = await this.configuration.apiKey('x-functions-key'); // function_key authentication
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

		if (this.configuration && this.configuration.apiKey) {
			headerParameters['x-functions-key'] = await this.configuration.apiKey('x-functions-key'); // function_key authentication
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

		if (this.configuration && this.configuration.apiKey) {
			headerParameters['x-functions-key'] = await this.configuration.apiKey('x-functions-key'); // function_key authentication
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

		if (this.configuration && this.configuration.apiKey) {
			headerParameters['x-functions-key'] = await this.configuration.apiKey('x-functions-key'); // function_key authentication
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
	 * Creates request options for httpPortalsEnhanceToken without sending the request
	 */
	async httpPortalsEnhanceTokenRequestOpts(): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.apiKey) {
			headerParameters['x-functions-key'] = await this.configuration.apiKey('x-functions-key'); // function_key authentication
		}

		let urlPath = `/portalsenhancetoken`;

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint saves the portal user and returns CustomClaimsProviderResponseContentTokenIssuanceStart which is used to enhance the token with user context,...
	 */
	async httpPortalsEnhanceTokenRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<CustomClaimsProviderResponseContentTokenIssuanceStart>> {
		const requestOptions = await this.httpPortalsEnhanceTokenRequestOpts();
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => CustomClaimsProviderResponseContentTokenIssuanceStartFromJSON(jsonValue));
	}

	/**
	 * This endpoint saves the portal user and returns CustomClaimsProviderResponseContentTokenIssuanceStart which is used to enhance the token with user context,...
	 */
	async httpPortalsEnhanceToken(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<CustomClaimsProviderResponseContentTokenIssuanceStart> {
		const response = await this.httpPortalsEnhanceTokenRaw(initOverrides);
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

		if (this.configuration && this.configuration.apiKey) {
			headerParameters['x-functions-key'] = await this.configuration.apiKey('x-functions-key'); // function_key authentication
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
	 * This endpoint return the created portal by ID.
	 */
	async httpPortalsGetByIdRaw(requestParameters: HttpPortalsGetByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Portal>> {
		const requestOptions = await this.httpPortalsGetByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => PortalFromJSON(jsonValue));
	}

	/**
	 * This endpoint return the created portal by ID.
	 */
	async httpPortalsGetById(requestParameters: HttpPortalsGetByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Portal> {
		const response = await this.httpPortalsGetByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpPortalsSavePortalUserAttributes without sending the request
	 */
	async httpPortalsSavePortalUserAttributesRequestOpts(): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.apiKey) {
			headerParameters['x-functions-key'] = await this.configuration.apiKey('x-functions-key'); // function_key authentication
		}

		let urlPath = `/portalssaveuserattributes`;

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint saves the portal user attributes
	 */
	async httpPortalsSavePortalUserAttributesRaw(
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<CustomClaimsProviderResponseContentAttributeCollectionSubmit>> {
		const requestOptions = await this.httpPortalsSavePortalUserAttributesRequestOpts();
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => CustomClaimsProviderResponseContentAttributeCollectionSubmitFromJSON(jsonValue));
	}

	/**
	 * This endpoint saves the portal user attributes
	 */
	async httpPortalsSavePortalUserAttributes(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<CustomClaimsProviderResponseContentAttributeCollectionSubmit> {
		const response = await this.httpPortalsSavePortalUserAttributesRaw(initOverrides);
		return await response.value();
	}
}
