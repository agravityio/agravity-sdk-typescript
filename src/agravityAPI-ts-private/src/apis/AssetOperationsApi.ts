/* tslint:disable */
/* eslint-disable */
/**
 * Agravity OpenAPI Documentation - Private Functions
 *   <p>Agravity is a powerful, enterprise-grade Headless Digital Asset Management (DAM) system designed for organizations that need complete control over how they manage, organize, and distribute their digital assets.</p>    <h2>Key Features</h2>  <ul>  <li>Asset Management - Upload, organize, and manage all types of digital assets (images, videos, documents, etc.)</li>  <li>Collections &amp; Hierarchies - Create flexible folder structures and collection types with customizable metadata</li>  <li>Advanced Search - Powered by Azure Cognitive Search with AI-enhanced capabilities for intelligent discovery</li>  <li>AI Integration - Leverage AI to automatically generate metadata, tags, and descriptions for your assets</li>  <li>Versioning - Track and restore previous versions of your assets with complete version history</li>  <li>Publishing &amp; Distribution - Publish assets to various channels including Vimeo, CDN, and custom portals</li>  <li>Portal System - Create public-facing portals with granular permission controls and custom branding</li>  <li>Download Formats - Define custom download formats with image transformations and optimizations</li>  <li>Collaboration Features - Share collections, create quick shares, and manage team access with role-based permissions</li>  <li>Multi-Language Support - Full translation capabilities for all metadata and UI elements</li>  <li>API-First Architecture - Complete REST API for seamless integration with your applications</li>  </ul>    <h2>Headless DAM Benefits</h2>  <p>As a headless DAM solution, Agravity separates content management from presentation. This means:</p>  <ul>  <li>Flexibility - Use the same assets across multiple channels and applications without duplication</li>  <li>API-Driven - Access all functionality through powerful REST APIs for custom integrations</li>  <li>Framework Agnostic - Integrate with any frontend framework or technology stack</li>  <li>Scalability - Built on cloud-native architecture with Azure infrastructure for unlimited growth</li>  <li>Multi-Channel Distribution - Publish to web, mobile, social media, and custom portals from a single source</li>  </ul>    <h2>Core Entities</h2>  <p><strong>Assets</strong> - Your digital content (images, videos, documents). Each asset can have multiple versions, metadata, and be published to various targets.</p>  <p><strong>Collections</strong> - Logical groupings of assets organized hierarchically. Support custom metadata through collection types.</p>  <p><strong>Collection Types</strong> - Define the structure and metadata fields for collections, similar to database schemas.</p>  <p><strong>Workspaces</strong> - Organize collection types into workspaces for multi-project management.</p>  <p><strong>Download Formats</strong> - Define transformations and optimizations for assets when downloaded.</p>  <p><strong>Portals</strong> - Public-facing interfaces for sharing collections with external stakeholders.</p>    <h2>API Endpoints Overview</h2>  <p><strong>Asset Management</strong> - Create, read, update, delete, and search assets with full metadata support</p>  <p><strong>Collection Management</strong> - Organize assets into collections with hierarchical structures</p>  <p><strong>AI Operations</strong> - Automatically generate asset metadata using AI-powered field generation</p>  <p><strong>Publishing</strong> - Publish assets to Vimeo, CDN, or custom publishing targets</p>  <p><strong>Search &amp; Discovery</strong> - Full-text search with advanced filtering and AI-enhanced similarity search</p>  <p><strong>User &amp; Portal Management</strong> - Control access through roles, profiles, and custom portals</p>  <p><strong>Content Distribution</strong> - Share collections, create download packages, and generate secure links</p>    <h2>Security &amp; Permissions</h2>  <ul>  <li>OAuth 2.0 authentication with Azure AD integration</li>  <li>Role-based access control (RBAC) with custom profiles</li>  <li>Entity-level permissions for granular control</li>  <li>API key authentication for service-to-service communication</li>  <li>Secure sharing with password-protected links and expiration dates</li>  </ul>    <h2>Use Cases</h2>  <ul>  <li>E-commerce product image management and distribution</li>  <li>Marketing asset management across multiple channels</li>  <li>Brand asset library and governance</li>  <li>Video content management and publishing</li>  <li>Enterprise document management with searchability</li>  <li>Multi-tenant content management for agencies</li>  <li>AI-powered metadata generation at scale</li>  </ul>    <h2>Support</h2>  <p>For questions or support, contact <a href=\"mailto:support@agravity.io\">support@agravity.io</a> or visit <a href=\"https://agravity.io\">https://agravity.io</a>.</p>    < p>Agravity © 2026 - Enterprise Headless Digital Asset Management</p>  
 *
 * Contact: support@agravity.io
 *
 * NOTE: This class is auto generated by OpenAPI Generator (https://openapi-generator.tech).
 * https://openapi-generator.tech
 * Do not edit the class manually.
 */

import * as runtime from '../runtime';
import { type AgravityErrorResponse, AgravityErrorResponseFromJSON, AgravityErrorResponseToJSON } from '../models/AgravityErrorResponse';
import { type AgravityInfoResponse, AgravityInfoResponseFromJSON, AgravityInfoResponseToJSON } from '../models/AgravityInfoResponse';
import { type Asset, AssetFromJSON, AssetToJSON } from '../models/Asset';
import { type AssetAiContent, AssetAiContentFromJSON, AssetAiContentToJSON } from '../models/AssetAiContent';
import { type AssetAvailability, AssetAvailabilityFromJSON, AssetAvailabilityToJSON } from '../models/AssetAvailability';
import { type AssetBlob, AssetBlobFromJSON, AssetBlobToJSON } from '../models/AssetBlob';
import { type AssetBulkCheckoutBody, AssetBulkCheckoutBodyFromJSON, AssetBulkCheckoutBodyToJSON } from '../models/AssetBulkCheckoutBody';
import { type AssetBulkCheckoutResult, AssetBulkCheckoutResultFromJSON, AssetBulkCheckoutResultToJSON } from '../models/AssetBulkCheckoutResult';
import { type AssetRelation, AssetRelationFromJSON, AssetRelationToJSON } from '../models/AssetRelation';
import { type AssetTextContent, AssetTextContentFromJSON, AssetTextContentToJSON } from '../models/AssetTextContent';
import { type AssetsOperationBody, AssetsOperationBodyFromJSON, AssetsOperationBodyToJSON } from '../models/AssetsOperationBody';
import { type Collection, CollectionFromJSON, CollectionToJSON } from '../models/Collection';
import { type DynamicImageOperation, DynamicImageOperationFromJSON, DynamicImageOperationToJSON } from '../models/DynamicImageOperation';
import { type Metadata, MetadataFromJSON, MetadataToJSON } from '../models/Metadata';
import { type MoveCollectionBody, MoveCollectionBodyFromJSON, MoveCollectionBodyToJSON } from '../models/MoveCollectionBody';

export interface HttpAssetBulkCheckoutToggleRequest {
	/**
	 * Set to 'true' to checkout the assets, 'false' to checkin the assets.
	 */
	checkout: boolean;
	/**
	 *
	 */
	assetBulkCheckoutBody: AssetBulkCheckoutBody;
	/**
	 * Optional action for synced assets when FileShare MD5 metadata is missing. Allowed: keep, overwrite. If the synced FileShare file is missing, only overwrite is allowed.
	 */
	fsMissingETagAction?: string;
}

export interface HttpAssetCheckoutToggleRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
	/**
	 * Set to 'true' to checkout the asset, 'false' to checkin the asset.
	 */
	checkout: boolean;
	/**
	 * Optional action for synced assets when FileShare MD5 metadata is missing. Allowed: keep, overwrite. If the synced FileShare file is missing, only overwrite is allowed.
	 */
	fsMissingETagAction?: string;
}

export interface HttpAssetImageEditRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
	/**
	 * The width of the final image.
	 */
	width?: number;
	/**
	 * The height of the final image.
	 */
	height?: number;
	/**
	 * The supported modes: contain (default), cover, fill, crop, none
	 */
	mode?: string;
	/**
	 * The file type which the image should be (i.e. webp, png, jpg, gif)
	 */
	target?: string;
	/**
	 * The color of the background color if background is visible (crop outside, png). RGB(A) in hex code (i.e. 00FFAA or with alpha channel: 44AABB77) and color names (i.e. lightgray) supported - default: transparent
	 */
	bgcolor?: string;
	/**
	 * The density (counts for X and Y) of the target image.
	 */
	dpi?: number;
	/**
	 * The bit depth of the target image.
	 */
	depth?: number;
	/**
	 * The quality of the target image (1-100).
	 */
	quality?: number;
	/**
	 * The color space of the image (Default: sRGB).
	 */
	colorspace?: string;
	/**
	 * If mode is crop: The x coordinate of the point (if image is extended (outside) it is negative)
	 */
	cropX?: number;
	/**
	 * If mode is crop: The y coordinate of the point (if image is extended (outside) it is negative)
	 */
	cropY?: number;
	/**
	 * If mode=crop: The width of the cropping rectangle (from original pixel)
	 */
	cropWidth?: number;
	/**
	 * If mode=crop: The height of the cropping rectangle (from original pixel)
	 */
	cropHeight?: number;
	/**
	 * Which filter should be applied. To get all filters available use: /api/helper/imageeditfilters
	 */
	filter?: string;
	/**
	 * If set to true the internal image is used instead of the default original
	 */
	original?: boolean;
	/**
	 * The origin image which should be used for the conversion.
	 */
	origin?: string;
}

export interface HttpAssetImageRotateClockwiseRequest {
	/**
	 * The ID of the asset.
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

export interface HttpAssetResizeRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
}

export interface HttpAssetToCollectionRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
	/**
	 *
	 */
	moveCollectionBody: MoveCollectionBody;
}

export interface HttpAssetsToCollectionRequest {
	/**
	 *
	 */
	assetsOperationBody: AssetsOperationBody;
}

export interface HttpDeleteAlternativeThumbRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
}

export interface HttpDeleteSpecificBlobRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
	/**
	 * The name of the container where this blob is.
	 */
	name: string;
}

export interface HttpGetAllAssetsCheckOnCriteriaRequest {
	/**
	 * Give the plain md5 string as parameter to be checked on all assets.
	 */
	md5: string;
}

export interface HttpGetAssetBlobRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
	/**
	 * "t" for thumbnail (default); "op" for optimized; "os" for original size; "o" for original.
	 */
	c?: string;
}

export interface HttpGetAssetCollectionsByIdRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
	/**
	 * This limits the fields which are returned, separated by comma (',').
	 */
	fields?: string;
	/**
	 * When default language should be returned and the translation dictionary is delivered. (Ignores the "Accept-Language" header)
	 */
	translations?: boolean;
	/**
	 * The requested language of the response. If not matching it falls back to default language.
	 */
	acceptLanguage?: string;
}

export interface HttpGetAssetContentCredentialsByIdRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
}

export interface HttpGetAssetDownloadRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
	/**
	 * "t" for thumbnail (default); "op" for optimized; "os" for original size; "o" for original.
	 */
	c?: string;
	/**
	 * (optional) provide the id of any valid download format.
	 */
	f?: string;
	/**
	 * If the request comes from portal this is the indicator. It will be checked if the requested blob is valid for the portal.
	 */
	portalId?: string;
}

export interface HttpGetAssetRelationsByIdRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
}

export interface HttpGetAssetTechDataByIdRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
}

export interface HttpGetAssetTextContentByIdRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
}

export interface HttpGetAssetViewRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
	/**
	 * (optional) provide the id of any valid download format. Otherwise the original is returned.
	 */
	format?: string;
	/**
	 * If the request comes from portal this is the indicator. It will be checked if the requested blob is valid for the portal.
	 */
	portalId?: string;
	/**
	 * Returns assets on permissions which are locked and accessable (User needs editor permissions). Default: true
	 */
	locked?: boolean;
	/**
	 * Returns assets which are not in state ACTIVE (User needs editor permissions). Default: true
	 */
	uncompleted?: boolean;
}

export interface HttpImageDynamicEditRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
	/**
	 *
	 */
	dynamicImageOperation: Array<DynamicImageOperation>;
	/**
	 * If the file should have a specific naming.
	 */
	targetFilename?: string;
}

export interface HttpImageDynamicGetFromDownloadIdRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
	/**
	 * The ID of the download format.
	 */
	downloadFormatId: string;
}

export interface HttpPatchAssetPurgeCdnRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
}

export interface HttpPatchAssetReindexRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
}

export interface HttpPatchAssetRenewRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
}

export interface HttpPatchAssetRepairRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
}

export interface HttpPatchAssetRunQueueRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
	/**
	 * The name of the queue(s) which should be executed. (Comma separated)
	 */
	queueInput: string;
}

export interface HttpPutAssetAiContentRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
	/**
	 *
	 */
	assetAiContent: AssetAiContent;
}

export interface HttpPutAssetAvailabilityRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
	/**
	 *
	 */
	assetAvailability: AssetAvailability;
}

export interface HttpRestoreAssetRequest {
	/**
	 * The ID of the asset.
	 */
	id: string;
	/**
	 * The point in time to which to restore the asset to.
	 */
	pointintime: string;
	/**
	 * An alternative/extra collection to restore the asset to.
	 */
	altcollection?: string;
}

/**
 *
 */
export class AssetOperationsApi extends runtime.BaseAPI {
	/**
	 * Creates request options for httpAssetBulkCheckoutToggle without sending the request
	 */
	async httpAssetBulkCheckoutToggleRequestOpts(requestParameters: HttpAssetBulkCheckoutToggleRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['checkout'] == null) {
			throw new runtime.RequiredError('checkout', 'Required parameter "checkout" was null or undefined when calling httpAssetBulkCheckoutToggle().');
		}

		if (requestParameters['assetBulkCheckoutBody'] == null) {
			throw new runtime.RequiredError('assetBulkCheckoutBody', 'Required parameter "assetBulkCheckoutBody" was null or undefined when calling httpAssetBulkCheckoutToggle().');
		}

		const queryParameters: any = {};

		if (requestParameters['checkout'] != null) {
			queryParameters['checkout'] = requestParameters['checkout'];
		}

		if (requestParameters['fsMissingETagAction'] != null) {
			queryParameters['fsMissingETagAction'] = requestParameters['fsMissingETagAction'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assets/checkout/bulk`;

		return {
			path: urlPath,
			method: 'PUT',
			headers: headerParameters,
			query: queryParameters,
			body: AssetBulkCheckoutBodyToJSON(requestParameters['assetBulkCheckoutBody'])
		};
	}

	/**
	 * This endpoint allows to bulk checkout or checkin multiple assets. When an asset is checked out, only the user who checked it out (or admins) can create new versions or delete the asset.
	 */
	async httpAssetBulkCheckoutToggleRaw(
		requestParameters: HttpAssetBulkCheckoutToggleRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<AssetBulkCheckoutResult>> {
		const requestOptions = await this.httpAssetBulkCheckoutToggleRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AssetBulkCheckoutResultFromJSON(jsonValue));
	}

	/**
	 * This endpoint allows to bulk checkout or checkin multiple assets. When an asset is checked out, only the user who checked it out (or admins) can create new versions or delete the asset.
	 */
	async httpAssetBulkCheckoutToggle(requestParameters: HttpAssetBulkCheckoutToggleRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AssetBulkCheckoutResult> {
		const response = await this.httpAssetBulkCheckoutToggleRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpAssetCheckoutToggle without sending the request
	 */
	async httpAssetCheckoutToggleRequestOpts(requestParameters: HttpAssetCheckoutToggleRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpAssetCheckoutToggle().');
		}

		if (requestParameters['checkout'] == null) {
			throw new runtime.RequiredError('checkout', 'Required parameter "checkout" was null or undefined when calling httpAssetCheckoutToggle().');
		}

		const queryParameters: any = {};

		if (requestParameters['checkout'] != null) {
			queryParameters['checkout'] = requestParameters['checkout'];
		}

		if (requestParameters['fsMissingETagAction'] != null) {
			queryParameters['fsMissingETagAction'] = requestParameters['fsMissingETagAction'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assets/{id}/checkout`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'PUT',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint allows to checkout or checkin an asset. When an asset is checked out, only the user who checked it out (or admins) can create new versions or delete the asset.
	 */
	async httpAssetCheckoutToggleRaw(
		requestParameters: HttpAssetCheckoutToggleRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<AgravityInfoResponse>> {
		const requestOptions = await this.httpAssetCheckoutToggleRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AgravityInfoResponseFromJSON(jsonValue));
	}

	/**
	 * This endpoint allows to checkout or checkin an asset. When an asset is checked out, only the user who checked it out (or admins) can create new versions or delete the asset.
	 */
	async httpAssetCheckoutToggle(requestParameters: HttpAssetCheckoutToggleRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AgravityInfoResponse> {
		const response = await this.httpAssetCheckoutToggleRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpAssetImageEdit without sending the request
	 */
	async httpAssetImageEditRequestOpts(requestParameters: HttpAssetImageEditRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpAssetImageEdit().');
		}

		const queryParameters: any = {};

		if (requestParameters['width'] != null) {
			queryParameters['width'] = requestParameters['width'];
		}

		if (requestParameters['height'] != null) {
			queryParameters['height'] = requestParameters['height'];
		}

		if (requestParameters['mode'] != null) {
			queryParameters['mode'] = requestParameters['mode'];
		}

		if (requestParameters['target'] != null) {
			queryParameters['target'] = requestParameters['target'];
		}

		if (requestParameters['bgcolor'] != null) {
			queryParameters['bgcolor'] = requestParameters['bgcolor'];
		}

		if (requestParameters['dpi'] != null) {
			queryParameters['dpi'] = requestParameters['dpi'];
		}

		if (requestParameters['depth'] != null) {
			queryParameters['depth'] = requestParameters['depth'];
		}

		if (requestParameters['quality'] != null) {
			queryParameters['quality'] = requestParameters['quality'];
		}

		if (requestParameters['colorspace'] != null) {
			queryParameters['colorspace'] = requestParameters['colorspace'];
		}

		if (requestParameters['cropX'] != null) {
			queryParameters['crop_x'] = requestParameters['cropX'];
		}

		if (requestParameters['cropY'] != null) {
			queryParameters['crop_y'] = requestParameters['cropY'];
		}

		if (requestParameters['cropWidth'] != null) {
			queryParameters['crop_width'] = requestParameters['cropWidth'];
		}

		if (requestParameters['cropHeight'] != null) {
			queryParameters['crop_height'] = requestParameters['cropHeight'];
		}

		if (requestParameters['filter'] != null) {
			queryParameters['filter'] = requestParameters['filter'];
		}

		if (requestParameters['original'] != null) {
			queryParameters['original'] = requestParameters['original'];
		}

		if (requestParameters['origin'] != null) {
			queryParameters['origin'] = requestParameters['origin'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assets/{id}/imageedit`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint lets you resize/modify the image asset according to the given GET parameter(s) - Only exception is for target: If this is a download format no other parameter is used.
	 */
	async httpAssetImageEditRaw(requestParameters: HttpAssetImageEditRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Blob>> {
		const requestOptions = await this.httpAssetImageEditRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.BlobApiResponse(response);
	}

	/**
	 * This endpoint lets you resize/modify the image asset according to the given GET parameter(s) - Only exception is for target: If this is a download format no other parameter is used.
	 */
	async httpAssetImageEdit(requestParameters: HttpAssetImageEditRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Blob> {
		const response = await this.httpAssetImageEditRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpAssetImageRotateClockwise without sending the request
	 */
	async httpAssetImageRotateClockwiseRequestOpts(requestParameters: HttpAssetImageRotateClockwiseRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpAssetImageRotateClockwise().');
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

		let urlPath = `/assets/{id}/rotate`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint lets you rotate an image clockwise in 90 degree steps.
	 */
	async httpAssetImageRotateClockwiseRaw(requestParameters: HttpAssetImageRotateClockwiseRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Asset>> {
		const requestOptions = await this.httpAssetImageRotateClockwiseRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AssetFromJSON(jsonValue));
	}

	/**
	 * This endpoint lets you rotate an image clockwise in 90 degree steps.
	 */
	async httpAssetImageRotateClockwise(requestParameters: HttpAssetImageRotateClockwiseRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Asset> {
		const response = await this.httpAssetImageRotateClockwiseRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpAssetResize without sending the request
	 */
	async httpAssetResizeRequestOpts(requestParameters: HttpAssetResizeRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpAssetResize().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assets/{id}/resize`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint lets you resize/modify the image asset according to the given parameter(s).
	 */
	async httpAssetResizeRaw(requestParameters: HttpAssetResizeRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Blob>> {
		const requestOptions = await this.httpAssetResizeRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.BlobApiResponse(response);
	}

	/**
	 * This endpoint lets you resize/modify the image asset according to the given parameter(s).
	 */
	async httpAssetResize(requestParameters: HttpAssetResizeRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Blob> {
		const response = await this.httpAssetResizeRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpAssetToCollection without sending the request
	 */
	async httpAssetToCollectionRequestOpts(requestParameters: HttpAssetToCollectionRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpAssetToCollection().');
		}

		if (requestParameters['moveCollectionBody'] == null) {
			throw new runtime.RequiredError('moveCollectionBody', 'Required parameter "moveCollectionBody" was null or undefined when calling httpAssetToCollection().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assets/{id}/tocollection`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: MoveCollectionBodyToJSON(requestParameters['moveCollectionBody'])
		};
	}

	/**
	 * This endpoint allows to move/assign from/to another collection with the given operation parameter.
	 */
	async httpAssetToCollectionRaw(requestParameters: HttpAssetToCollectionRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<void>> {
		const requestOptions = await this.httpAssetToCollectionRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.VoidApiResponse(response);
	}

	/**
	 * This endpoint allows to move/assign from/to another collection with the given operation parameter.
	 */
	async httpAssetToCollection(requestParameters: HttpAssetToCollectionRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<void> {
		await this.httpAssetToCollectionRaw(requestParameters, initOverrides);
	}

	/**
	 * Creates request options for httpAssetsToCollection without sending the request
	 */
	async httpAssetsToCollectionRequestOpts(requestParameters: HttpAssetsToCollectionRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['assetsOperationBody'] == null) {
			throw new runtime.RequiredError('assetsOperationBody', 'Required parameter "assetsOperationBody" was null or undefined when calling httpAssetsToCollection().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assetsoperations/tocollection`;

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: AssetsOperationBodyToJSON(requestParameters['assetsOperationBody'])
		};
	}

	/**
	 * This endpoint allows to move/assign multiple assets from/to another collection with the given operation parameter.
	 */
	async httpAssetsToCollectionRaw(requestParameters: HttpAssetsToCollectionRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<void>> {
		const requestOptions = await this.httpAssetsToCollectionRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.VoidApiResponse(response);
	}

	/**
	 * This endpoint allows to move/assign multiple assets from/to another collection with the given operation parameter.
	 */
	async httpAssetsToCollection(requestParameters: HttpAssetsToCollectionRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<void> {
		await this.httpAssetsToCollectionRaw(requestParameters, initOverrides);
	}

	/**
	 * Creates request options for httpDeleteAlternativeThumb without sending the request
	 */
	async httpDeleteAlternativeThumbRequestOpts(requestParameters: HttpDeleteAlternativeThumbRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpDeleteAlternativeThumb().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assets/{id}/alternative`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'DELETE',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint deletes the alternative thumbnail blob of an asset and renews it
	 */
	async httpDeleteAlternativeThumbRaw(
		requestParameters: HttpDeleteAlternativeThumbRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<AgravityInfoResponse>> {
		const requestOptions = await this.httpDeleteAlternativeThumbRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AgravityInfoResponseFromJSON(jsonValue));
	}

	/**
	 * This endpoint deletes the alternative thumbnail blob of an asset and renews it
	 */
	async httpDeleteAlternativeThumb(requestParameters: HttpDeleteAlternativeThumbRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AgravityInfoResponse> {
		const response = await this.httpDeleteAlternativeThumbRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpDeleteSpecificBlob without sending the request
	 */
	async httpDeleteSpecificBlobRequestOpts(requestParameters: HttpDeleteSpecificBlobRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpDeleteSpecificBlob().');
		}

		if (requestParameters['name'] == null) {
			throw new runtime.RequiredError('name', 'Required parameter "name" was null or undefined when calling httpDeleteSpecificBlob().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assets/{id}/blobs/{name}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));
		urlPath = urlPath.replace('{name}', encodeURIComponent(String(requestParameters['name'])));

		return {
			path: urlPath,
			method: 'DELETE',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 *  This endpoint deletes a specific blob from the asset (if exists)
	 */
	async httpDeleteSpecificBlobRaw(requestParameters: HttpDeleteSpecificBlobRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<AgravityInfoResponse>> {
		const requestOptions = await this.httpDeleteSpecificBlobRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AgravityInfoResponseFromJSON(jsonValue));
	}

	/**
	 *  This endpoint deletes a specific blob from the asset (if exists)
	 */
	async httpDeleteSpecificBlob(requestParameters: HttpDeleteSpecificBlobRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AgravityInfoResponse> {
		const response = await this.httpDeleteSpecificBlobRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpGetAllAssetsCheckOnCriteria without sending the request
	 */
	async httpGetAllAssetsCheckOnCriteriaRequestOpts(requestParameters: HttpGetAllAssetsCheckOnCriteriaRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['md5'] == null) {
			throw new runtime.RequiredError('md5', 'Required parameter "md5" was null or undefined when calling httpGetAllAssetsCheckOnCriteria().');
		}

		const queryParameters: any = {};

		if (requestParameters['md5'] != null) {
			queryParameters['md5'] = requestParameters['md5'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assetscheck`;

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint allows to check all assets in system elements with the given criteria are already in the system. Currently supported field: md5
	 */
	async httpGetAllAssetsCheckOnCriteriaRaw(
		requestParameters: HttpGetAllAssetsCheckOnCriteriaRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<Array<Asset>>> {
		const requestOptions = await this.httpGetAllAssetsCheckOnCriteriaRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => jsonValue.map(AssetFromJSON));
	}

	/**
	 * This endpoint allows to check all assets in system elements with the given criteria are already in the system. Currently supported field: md5
	 */
	async httpGetAllAssetsCheckOnCriteria(requestParameters: HttpGetAllAssetsCheckOnCriteriaRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Array<Asset>> {
		const response = await this.httpGetAllAssetsCheckOnCriteriaRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpGetAssetBlob without sending the request
	 */
	async httpGetAssetBlobRequestOpts(requestParameters: HttpGetAssetBlobRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpGetAssetBlob().');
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

		let urlPath = `/assets/{id}/blobs`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint checks, if an asset exists and returns the url for the requested blob.
	 */
	async httpGetAssetBlobRaw(requestParameters: HttpGetAssetBlobRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<AssetBlob>> {
		const requestOptions = await this.httpGetAssetBlobRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AssetBlobFromJSON(jsonValue));
	}

	/**
	 * This endpoint checks, if an asset exists and returns the url for the requested blob.
	 */
	async httpGetAssetBlob(requestParameters: HttpGetAssetBlobRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AssetBlob> {
		const response = await this.httpGetAssetBlobRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpGetAssetCollectionsById without sending the request
	 */
	async httpGetAssetCollectionsByIdRequestOpts(requestParameters: HttpGetAssetCollectionsByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpGetAssetCollectionsById().');
		}

		const queryParameters: any = {};

		if (requestParameters['fields'] != null) {
			queryParameters['fields'] = requestParameters['fields'];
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

		let urlPath = `/assets/{id}/collections`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint returns all collections of a specific asset.
	 */
	async httpGetAssetCollectionsByIdRaw(
		requestParameters: HttpGetAssetCollectionsByIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<Array<Collection>>> {
		const requestOptions = await this.httpGetAssetCollectionsByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => jsonValue.map(CollectionFromJSON));
	}

	/**
	 * This endpoint returns all collections of a specific asset.
	 */
	async httpGetAssetCollectionsById(requestParameters: HttpGetAssetCollectionsByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Array<Collection>> {
		const response = await this.httpGetAssetCollectionsByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpGetAssetContentCredentialsById without sending the request
	 */
	async httpGetAssetContentCredentialsByIdRequestOpts(requestParameters: HttpGetAssetContentCredentialsByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpGetAssetContentCredentialsById().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assets/{id}/contentcredentials`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint returns the C2PA content credentials (manifest store incl. validation result) of an asset.
	 */
	async httpGetAssetContentCredentialsByIdRaw(
		requestParameters: HttpGetAssetContentCredentialsByIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<object>> {
		const requestOptions = await this.httpGetAssetContentCredentialsByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse<any>(response);
	}

	/**
	 * This endpoint returns the C2PA content credentials (manifest store incl. validation result) of an asset.
	 */
	async httpGetAssetContentCredentialsById(requestParameters: HttpGetAssetContentCredentialsByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<object> {
		const response = await this.httpGetAssetContentCredentialsByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpGetAssetDownload without sending the request
	 */
	async httpGetAssetDownloadRequestOpts(requestParameters: HttpGetAssetDownloadRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpGetAssetDownload().');
		}

		const queryParameters: any = {};

		if (requestParameters['c'] != null) {
			queryParameters['c'] = requestParameters['c'];
		}

		if (requestParameters['f'] != null) {
			queryParameters['f'] = requestParameters['f'];
		}

		if (requestParameters['portalId'] != null) {
			queryParameters['portal_id'] = requestParameters['portalId'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assets/{id}/download`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint is similar to GetAssetBlob but with ContentDistribution and filename to let browser download the content.
	 */
	async httpGetAssetDownloadRaw(requestParameters: HttpGetAssetDownloadRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<AssetBlob>> {
		const requestOptions = await this.httpGetAssetDownloadRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AssetBlobFromJSON(jsonValue));
	}

	/**
	 * This endpoint is similar to GetAssetBlob but with ContentDistribution and filename to let browser download the content.
	 */
	async httpGetAssetDownload(requestParameters: HttpGetAssetDownloadRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AssetBlob> {
		const response = await this.httpGetAssetDownloadRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpGetAssetRelationsById without sending the request
	 */
	async httpGetAssetRelationsByIdRequestOpts(requestParameters: HttpGetAssetRelationsByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpGetAssetRelationsById().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assets/{id}/relations`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint returns the asset relations
	 */
	async httpGetAssetRelationsByIdRaw(
		requestParameters: HttpGetAssetRelationsByIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<Array<AssetRelation>>> {
		const requestOptions = await this.httpGetAssetRelationsByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => jsonValue.map(AssetRelationFromJSON));
	}

	/**
	 * This endpoint returns the asset relations
	 */
	async httpGetAssetRelationsById(requestParameters: HttpGetAssetRelationsByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Array<AssetRelation>> {
		const response = await this.httpGetAssetRelationsByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpGetAssetTechDataById without sending the request
	 */
	async httpGetAssetTechDataByIdRequestOpts(requestParameters: HttpGetAssetTechDataByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpGetAssetTechDataById().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assets/{id}/techdata`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint returns all technical metadata of an asset.
	 */
	async httpGetAssetTechDataByIdRaw(requestParameters: HttpGetAssetTechDataByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Array<Metadata>>> {
		const requestOptions = await this.httpGetAssetTechDataByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => jsonValue.map(MetadataFromJSON));
	}

	/**
	 * This endpoint returns all technical metadata of an asset.
	 */
	async httpGetAssetTechDataById(requestParameters: HttpGetAssetTechDataByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Array<Metadata>> {
		const response = await this.httpGetAssetTechDataByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpGetAssetTextContentById without sending the request
	 */
	async httpGetAssetTextContentByIdRequestOpts(requestParameters: HttpGetAssetTextContentByIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpGetAssetTextContentById().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assets/{id}/textcontent`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint returns all textual content of an asset (i.e. text of PDF)
	 */
	async httpGetAssetTextContentByIdRaw(
		requestParameters: HttpGetAssetTextContentByIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<AssetTextContent>> {
		const requestOptions = await this.httpGetAssetTextContentByIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AssetTextContentFromJSON(jsonValue));
	}

	/**
	 * This endpoint returns all textual content of an asset (i.e. text of PDF)
	 */
	async httpGetAssetTextContentById(requestParameters: HttpGetAssetTextContentByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AssetTextContent> {
		const response = await this.httpGetAssetTextContentByIdRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpGetAssetView without sending the request
	 */
	async httpGetAssetViewRequestOpts(requestParameters: HttpGetAssetViewRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpGetAssetView().');
		}

		const queryParameters: any = {};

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

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assets/{id}/view`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint returns the binary directly to the endpoint
	 */
	async httpGetAssetViewRaw(requestParameters: HttpGetAssetViewRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<AssetBlob>> {
		const requestOptions = await this.httpGetAssetViewRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AssetBlobFromJSON(jsonValue));
	}

	/**
	 * This endpoint returns the binary directly to the endpoint
	 */
	async httpGetAssetView(requestParameters: HttpGetAssetViewRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AssetBlob> {
		const response = await this.httpGetAssetViewRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpImageDynamicEdit without sending the request
	 */
	async httpImageDynamicEditRequestOpts(requestParameters: HttpImageDynamicEditRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpImageDynamicEdit().');
		}

		if (requestParameters['dynamicImageOperation'] == null) {
			throw new runtime.RequiredError('dynamicImageOperation', 'Required parameter "dynamicImageOperation" was null or undefined when calling httpImageDynamicEdit().');
		}

		const queryParameters: any = {};

		if (requestParameters['targetFilename'] != null) {
			queryParameters['target_filename'] = requestParameters['targetFilename'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assets/{id}/imageedit`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: requestParameters['dynamicImageOperation']!.map(DynamicImageOperationToJSON)
		};
	}

	/**
	 * This endpoint lets you use the entire api of Imagemagick to edit the image.
	 */
	async httpImageDynamicEditRaw(requestParameters: HttpImageDynamicEditRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Blob>> {
		const requestOptions = await this.httpImageDynamicEditRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.BlobApiResponse(response);
	}

	/**
	 * This endpoint lets you use the entire api of Imagemagick to edit the image.
	 */
	async httpImageDynamicEdit(requestParameters: HttpImageDynamicEditRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Blob> {
		const response = await this.httpImageDynamicEditRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpImageDynamicGetFromDownloadId without sending the request
	 */
	async httpImageDynamicGetFromDownloadIdRequestOpts(requestParameters: HttpImageDynamicGetFromDownloadIdRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpImageDynamicGetFromDownloadId().');
		}

		if (requestParameters['downloadFormatId'] == null) {
			throw new runtime.RequiredError('downloadFormatId', 'Required parameter "downloadFormatId" was null or undefined when calling httpImageDynamicGetFromDownloadId().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assets/{id}/imageedit/{download_format_id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));
		urlPath = urlPath.replace('{download_format_id}', encodeURIComponent(String(requestParameters['downloadFormatId'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint returns an image with the requested download format applied.
	 */
	async httpImageDynamicGetFromDownloadIdRaw(
		requestParameters: HttpImageDynamicGetFromDownloadIdRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<Blob>> {
		const requestOptions = await this.httpImageDynamicGetFromDownloadIdRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.BlobApiResponse(response);
	}

	/**
	 * This endpoint returns an image with the requested download format applied.
	 */
	async httpImageDynamicGetFromDownloadId(requestParameters: HttpImageDynamicGetFromDownloadIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Blob> {
		const response = await this.httpImageDynamicGetFromDownloadIdRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpPatchAssetPurgeCdn without sending the request
	 */
	async httpPatchAssetPurgeCdnRequestOpts(requestParameters: HttpPatchAssetPurgeCdnRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpPatchAssetPurgeCdn().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assets/{id}/purgecdn`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'PATCH',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint purges all published assets of this asset when CDN is enabled
	 */
	async httpPatchAssetPurgeCdnRaw(requestParameters: HttpPatchAssetPurgeCdnRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<AgravityInfoResponse>> {
		const requestOptions = await this.httpPatchAssetPurgeCdnRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AgravityInfoResponseFromJSON(jsonValue));
	}

	/**
	 * This endpoint purges all published assets of this asset when CDN is enabled
	 */
	async httpPatchAssetPurgeCdn(requestParameters: HttpPatchAssetPurgeCdnRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AgravityInfoResponse> {
		const response = await this.httpPatchAssetPurgeCdnRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpPatchAssetReindex without sending the request
	 */
	async httpPatchAssetReindexRequestOpts(requestParameters: HttpPatchAssetReindexRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpPatchAssetReindex().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assets/{id}/reindex`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'PATCH',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint marks a asset as \"dirty\" (starts a queue to do that) - to trigger search index to re-index the asset
	 */
	async httpPatchAssetReindexRaw(requestParameters: HttpPatchAssetReindexRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<AgravityInfoResponse>> {
		const requestOptions = await this.httpPatchAssetReindexRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AgravityInfoResponseFromJSON(jsonValue));
	}

	/**
	 * This endpoint marks a asset as \"dirty\" (starts a queue to do that) - to trigger search index to re-index the asset
	 */
	async httpPatchAssetReindex(requestParameters: HttpPatchAssetReindexRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AgravityInfoResponse> {
		const response = await this.httpPatchAssetReindexRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpPatchAssetRenew without sending the request
	 */
	async httpPatchAssetRenewRequestOpts(requestParameters: HttpPatchAssetRenewRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpPatchAssetRenew().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assets/{id}/renew`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'PATCH',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint runs all configured queues of the asset again (requeue ID at beginning of queues). E.g. Recreation of previews, AI recognition, hash values, ...
	 */
	async httpPatchAssetRenewRaw(requestParameters: HttpPatchAssetRenewRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<AgravityInfoResponse>> {
		const requestOptions = await this.httpPatchAssetRenewRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AgravityInfoResponseFromJSON(jsonValue));
	}

	/**
	 * This endpoint runs all configured queues of the asset again (requeue ID at beginning of queues). E.g. Recreation of previews, AI recognition, hash values, ...
	 */
	async httpPatchAssetRenew(requestParameters: HttpPatchAssetRenewRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AgravityInfoResponse> {
		const response = await this.httpPatchAssetRenewRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpPatchAssetRepair without sending the request
	 */
	async httpPatchAssetRepairRequestOpts(requestParameters: HttpPatchAssetRepairRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpPatchAssetRepair().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assets/{id}/repair`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'PATCH',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint repairs the asset, it\'s items, custom fields and collections. It also checks the original blob and the blobs of the asset.
	 */
	async httpPatchAssetRepairRaw(requestParameters: HttpPatchAssetRepairRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<AgravityInfoResponse>> {
		const requestOptions = await this.httpPatchAssetRepairRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AgravityInfoResponseFromJSON(jsonValue));
	}

	/**
	 * This endpoint repairs the asset, it\'s items, custom fields and collections. It also checks the original blob and the blobs of the asset.
	 */
	async httpPatchAssetRepair(requestParameters: HttpPatchAssetRepairRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AgravityInfoResponse> {
		const response = await this.httpPatchAssetRepairRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpPatchAssetRunQueue without sending the request
	 */
	async httpPatchAssetRunQueueRequestOpts(requestParameters: HttpPatchAssetRunQueueRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpPatchAssetRunQueue().');
		}

		if (requestParameters['queueInput'] == null) {
			throw new runtime.RequiredError('queueInput', 'Required parameter "queueInput" was null or undefined when calling httpPatchAssetRunQueue().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assets/{id}/runqueue/{queueInput}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));
		urlPath = urlPath.replace('{queueInput}', encodeURIComponent(String(requestParameters['queueInput'])));

		return {
			path: urlPath,
			method: 'PATCH',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint execute a specific queues of the asset. E.g. Recreation of previews, AI recognition, hash values, ...
	 */
	async httpPatchAssetRunQueueRaw(requestParameters: HttpPatchAssetRunQueueRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<AgravityInfoResponse>> {
		const requestOptions = await this.httpPatchAssetRunQueueRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AgravityInfoResponseFromJSON(jsonValue));
	}

	/**
	 * This endpoint execute a specific queues of the asset. E.g. Recreation of previews, AI recognition, hash values, ...
	 */
	async httpPatchAssetRunQueue(requestParameters: HttpPatchAssetRunQueueRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AgravityInfoResponse> {
		const response = await this.httpPatchAssetRunQueueRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpPatchRenewAllAssets without sending the request
	 */
	async httpPatchRenewAllAssetsRequestOpts(): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assetsrenew!!`;

		return {
			path: urlPath,
			method: 'PATCH',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint allows the renewal of all assets (start over the trigger of asset type) with or without filtering.
	 */
	async httpPatchRenewAllAssetsRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<AgravityInfoResponse>> {
		const requestOptions = await this.httpPatchRenewAllAssetsRequestOpts();
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AgravityInfoResponseFromJSON(jsonValue));
	}

	/**
	 * This endpoint allows the renewal of all assets (start over the trigger of asset type) with or without filtering.
	 */
	async httpPatchRenewAllAssets(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AgravityInfoResponse> {
		const response = await this.httpPatchRenewAllAssetsRaw(initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpPutAssetAiContent without sending the request
	 */
	async httpPutAssetAiContentRequestOpts(requestParameters: HttpPutAssetAiContentRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpPutAssetAiContent().');
		}

		if (requestParameters['assetAiContent'] == null) {
			throw new runtime.RequiredError('assetAiContent', 'Required parameter "assetAiContent" was null or undefined when calling httpPutAssetAiContent().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assets/{id}/aicontent`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'PUT',
			headers: headerParameters,
			query: queryParameters,
			body: AssetAiContentToJSON(requestParameters['assetAiContent'])
		};
	}

	/**
	 * This endpoint sets the AI content (involvement of generative AI) of the original of an asset manually: None (not AI generated), AiModified or AiGenerated, e.g. for assets without C2PA content credentials. A manual value is kept when the asset is processed again and is reset by a new version. If the C2PA manifest proves the involvement of generative AI (AiGenerated or AiModified), the value can not be changed and a later extracted manifest proving it replaces a manual value.
	 */
	async httpPutAssetAiContentRaw(requestParameters: HttpPutAssetAiContentRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<AssetAiContent>> {
		const requestOptions = await this.httpPutAssetAiContentRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AssetAiContentFromJSON(jsonValue));
	}

	/**
	 * This endpoint sets the AI content (involvement of generative AI) of the original of an asset manually: None (not AI generated), AiModified or AiGenerated, e.g. for assets without C2PA content credentials. A manual value is kept when the asset is processed again and is reset by a new version. If the C2PA manifest proves the involvement of generative AI (AiGenerated or AiModified), the value can not be changed and a later extracted manifest proving it replaces a manual value.
	 */
	async httpPutAssetAiContent(requestParameters: HttpPutAssetAiContentRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AssetAiContent> {
		const response = await this.httpPutAssetAiContentRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpPutAssetAvailability without sending the request
	 */
	async httpPutAssetAvailabilityRequestOpts(requestParameters: HttpPutAssetAvailabilityRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpPutAssetAvailability().');
		}

		if (requestParameters['assetAvailability'] == null) {
			throw new runtime.RequiredError('assetAvailability', 'Required parameter "assetAvailability" was null or undefined when calling httpPutAssetAvailability().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assets/{id}/availability`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'PUT',
			headers: headerParameters,
			query: queryParameters,
			body: AssetAvailabilityToJSON(requestParameters['assetAvailability'])
		};
	}

	/**
	 * This endpoint sets the availability of the asset. All properties are put on the asset and replace previous values.To make an asset unavailable set the `availability` property to \'locked\' or set the `available_from` property below the current date. To make it available set empty string to `availability` property or `available_to` property into past.
	 */
	async httpPutAssetAvailabilityRaw(requestParameters: HttpPutAssetAvailabilityRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<AssetAvailability>> {
		const requestOptions = await this.httpPutAssetAvailabilityRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AssetAvailabilityFromJSON(jsonValue));
	}

	/**
	 * This endpoint sets the availability of the asset. All properties are put on the asset and replace previous values.To make an asset unavailable set the `availability` property to \'locked\' or set the `available_from` property below the current date. To make it available set empty string to `availability` property or `available_to` property into past.
	 */
	async httpPutAssetAvailability(requestParameters: HttpPutAssetAvailabilityRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AssetAvailability> {
		const response = await this.httpPutAssetAvailabilityRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpRestoreAsset without sending the request
	 */
	async httpRestoreAssetRequestOpts(requestParameters: HttpRestoreAssetRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpRestoreAsset().');
		}

		if (requestParameters['pointintime'] == null) {
			throw new runtime.RequiredError('pointintime', 'Required parameter "pointintime" was null or undefined when calling httpRestoreAsset().');
		}

		const queryParameters: any = {};

		if (requestParameters['pointintime'] != null) {
			queryParameters['pointintime'] = requestParameters['pointintime'];
		}

		if (requestParameters['altcollection'] != null) {
			queryParameters['altcollection'] = requestParameters['altcollection'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/assets/{id}/restore`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint lets you restore an asset to a certain point in time.
	 */
	async httpRestoreAssetRaw(requestParameters: HttpRestoreAssetRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Asset>> {
		const requestOptions = await this.httpRestoreAssetRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AssetFromJSON(jsonValue));
	}

	/**
	 * This endpoint lets you restore an asset to a certain point in time.
	 */
	async httpRestoreAsset(requestParameters: HttpRestoreAssetRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Asset> {
		const response = await this.httpRestoreAssetRaw(requestParameters, initOverrides);
		return await response.value();
	}
}
