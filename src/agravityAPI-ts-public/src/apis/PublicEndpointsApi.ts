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

export interface HttpAssetGetBlobDownloadRequest {
	/**
	 * The ID of the asset.
	 */
	assetId: string;
	/**
	 * The name of the format (download format) or container.
	 */
	format: string;
	/**
	 * If the request comes from portal this is the indicator.
	 */
	portalId?: string;
	/**
	 * Returns assets on permissions which are locked and accessable (User needs editor permissions). Default: false
	 */
	locked?: boolean;
	/**
	 * Returns assets which are not in state ACTIVE (User needs editor permissions). Default: false
	 */
	uncompleted?: boolean;
}

export interface HttpAssetGetViewForPortalRequest {
	/**
	 * The ID of the asset.
	 */
	assetId: string;
	/**
	 * If the request comes from portal this is the indicator.
	 */
	portalId: string;
	/**
	 * The name of the format (download format) or container.
	 */
	format: string;
	/**
	 * True if a direct download with file name should be started.
	 */
	download?: string;
}

/**
 *
 */
export class PublicEndpointsApi extends runtime.BaseAPI {
	/**
	 * Creates request options for httpAssetGetBlobDownload without sending the request
	 */
	async httpAssetGetBlobDownloadRequestOpts(requestParameters: HttpAssetGetBlobDownloadRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['assetId'] == null) {
			throw new runtime.RequiredError('assetId', 'Required parameter "assetId" was null or undefined when calling httpAssetGetBlobDownload().');
		}

		if (requestParameters['format'] == null) {
			throw new runtime.RequiredError('format', 'Required parameter "format" was null or undefined when calling httpAssetGetBlobDownload().');
		}

		const queryParameters: any = {};

		if (requestParameters['assetId'] != null) {
			queryParameters['asset_id'] = requestParameters['assetId'];
		}

		if (requestParameters['format'] != null) {
			queryParameters['format'] = requestParameters['format'];
		}

		if (requestParameters['portalId'] != null) {
			queryParameters['portal_id'] = requestParameters['portalId'];
		}

		if (requestParameters['locked'] != null) {
			queryParameters['locked'] = requestParameters['locked'];
		}

		if (requestParameters['uncompleted'] != null) {
			queryParameters['uncompleted'] = requestParameters['uncompleted'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		let urlPath = `/public/download`;

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint returns the binary data of an asset to be downloaded.
	 */
	async httpAssetGetBlobDownloadRaw(requestParameters: HttpAssetGetBlobDownloadRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Blob>> {
		const requestOptions = await this.httpAssetGetBlobDownloadRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.BlobApiResponse(response);
	}

	/**
	 * This endpoint returns the binary data of an asset to be downloaded.
	 */
	async httpAssetGetBlobDownload(requestParameters: HttpAssetGetBlobDownloadRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Blob> {
		const response = await this.httpAssetGetBlobDownloadRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpAssetGetViewForPortal without sending the request
	 */
	async httpAssetGetViewForPortalRequestOpts(requestParameters: HttpAssetGetViewForPortalRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['assetId'] == null) {
			throw new runtime.RequiredError('assetId', 'Required parameter "assetId" was null or undefined when calling httpAssetGetViewForPortal().');
		}

		if (requestParameters['portalId'] == null) {
			throw new runtime.RequiredError('portalId', 'Required parameter "portalId" was null or undefined when calling httpAssetGetViewForPortal().');
		}

		if (requestParameters['format'] == null) {
			throw new runtime.RequiredError('format', 'Required parameter "format" was null or undefined when calling httpAssetGetViewForPortal().');
		}

		const queryParameters: any = {};

		if (requestParameters['assetId'] != null) {
			queryParameters['asset_id'] = requestParameters['assetId'];
		}

		if (requestParameters['portalId'] != null) {
			queryParameters['portal_id'] = requestParameters['portalId'];
		}

		if (requestParameters['format'] != null) {
			queryParameters['format'] = requestParameters['format'];
		}

		if (requestParameters['download'] != null) {
			queryParameters['download'] = requestParameters['download'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		let urlPath = `/public/view`;

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint returns the content of an asset which is available in a specific portal (portal_id is \"key\") and returns the blob directly.
	 */
	async httpAssetGetViewForPortalRaw(requestParameters: HttpAssetGetViewForPortalRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Blob>> {
		const requestOptions = await this.httpAssetGetViewForPortalRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.BlobApiResponse(response);
	}

	/**
	 * This endpoint returns the content of an asset which is available in a specific portal (portal_id is \"key\") and returns the blob directly.
	 */
	async httpAssetGetViewForPortal(requestParameters: HttpAssetGetViewForPortalRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Blob> {
		const response = await this.httpAssetGetViewForPortalRaw(requestParameters, initOverrides);
		return await response.value();
	}
}
