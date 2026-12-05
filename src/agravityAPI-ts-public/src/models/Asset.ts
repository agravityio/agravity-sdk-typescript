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

import { mapValues, parseDate, parseDateTime, serializeDate, serializeDateTime } from '../runtime';
import type { CollTypeItem } from './CollTypeItem';
import { CollTypeItemFromJSON, CollTypeItemFromJSONTyped, CollTypeItemToJSON, CollTypeItemToJSONTyped } from './CollTypeItem';
import type { AssetBlob } from './AssetBlob';
import { AssetBlobFromJSON, AssetBlobFromJSONTyped, AssetBlobToJSON, AssetBlobToJSONTyped } from './AssetBlob';
import type { AssetCheckout } from './AssetCheckout';
import { AssetCheckoutFromJSON, AssetCheckoutFromJSONTyped, AssetCheckoutToJSON, AssetCheckoutToJSONTyped } from './AssetCheckout';

/**
 *
 * @export
 * @interface Asset
 */
export interface Asset {
	/**
	 *
	 */
	id?: string | null;
	/**
	 *
	 */
	entity_type?: string | null;
	/**
	 *
	 */
	name?: string | null;
	/**
	 *
	 */
	asset_type?: string | null;
	/**
	 *
	 */
	duplicates?: Array<string> | null;
	/**
	 *
	 */
	keywords?: Array<string> | null;
	/**
	 *
	 */
	orig_blob?: AssetBlob;
	/**
	 *
	 */
	blobs?: Array<AssetBlob> | null;
	/**
	 *
	 */
	collections?: Array<string> | null;
	/**
	 *
	 */
	failed_reason?: string | null;
	/**
	 *
	 */
	quality_gate?: Array<string> | null;
	/**
	 *
	 */
	region_of_origin?: string | null;
	/**
	 *
	 */
	availability?: string | null;
	/**
	 *
	 */
	available_from?: Date | null;
	/**
	 *
	 */
	available_to?: Date | null;
	/**
	 *
	 */
	checkout?: AssetCheckout | null;
	/**
	 *
	 */
	fs_synced?: string | null;
	/**
	 *
	 */
	custom?: any | null;
	/**
	 *
	 */
	item_ids?: Array<string> | null;
	/**
	 *
	 */
	items?: Array<CollTypeItem> | null;
	/**
	 *
	 */
	translations?: { [key: string]: { [key: string]: any } } | null;
	/**
	 *
	 */
	role?: AssetRoleEnum;
	/**
	 *
	 */
	description?: string | null;
	/**
	 *
	 */
	add_properties?: { [key: string]: any } | null;
	/**
	 *
	 */
	status?: string | null;
	/**
	 *
	 */
	created_date?: Date | null;
	/**
	 *
	 */
	created_by?: string | null;
	/**
	 *
	 */
	modified_date?: Date | null;
	/**
	 *
	 */
	modified_by?: string | null;
	/**
	 *
	 */
	pk?: string | null;
	/**
	 *
	 */
	_etag?: string | null;
}

/**
 * @export
 */
export const AssetRoleEnum = {
	None: 'NONE',
	Viewer: 'VIEWER',
	Editor: 'EDITOR'
} as const;
export type AssetRoleEnum = (typeof AssetRoleEnum)[keyof typeof AssetRoleEnum];

/**
 * Check if a given object implements the Asset interface.
 */
export function instanceOfAsset(value: object): value is Asset {
	return true;
}

export function AssetFromJSON(json: any): Asset {
	return AssetFromJSONTyped(json, false);
}

export function AssetFromJSONTyped(json: any, ignoreDiscriminator: boolean): Asset {
	if (json == null) {
		return json;
	}
	return {
		id: json['id'] === undefined ? undefined : json['id'] === null ? null : json['id'],
		entity_type: json['entity_type'] === undefined ? undefined : json['entity_type'] === null ? null : json['entity_type'],
		name: json['name'] === undefined ? undefined : json['name'] === null ? null : json['name'],
		asset_type: json['asset_type'] === undefined ? undefined : json['asset_type'] === null ? null : json['asset_type'],
		duplicates: json['duplicates'] === undefined ? undefined : json['duplicates'] === null ? null : json['duplicates'],
		keywords: json['keywords'] === undefined ? undefined : json['keywords'] === null ? null : json['keywords'],
		orig_blob: json['orig_blob'] == null ? undefined : AssetBlobFromJSON(json['orig_blob']),
		blobs: json['blobs'] === undefined ? undefined : json['blobs'] === null ? null : (json['blobs'] as Array<any>).map(AssetBlobFromJSON),
		collections: json['collections'] === undefined ? undefined : json['collections'] === null ? null : json['collections'],
		failed_reason: json['failed_reason'] === undefined ? undefined : json['failed_reason'] === null ? null : json['failed_reason'],
		quality_gate: json['quality_gate'] === undefined ? undefined : json['quality_gate'] === null ? null : json['quality_gate'],
		region_of_origin: json['region_of_origin'] === undefined ? undefined : json['region_of_origin'] === null ? null : json['region_of_origin'],
		availability: json['availability'] === undefined ? undefined : json['availability'] === null ? null : json['availability'],
		available_from: json['available_from'] === undefined ? undefined : json['available_from'] === null ? null : parseDateTime(json['available_from']),
		available_to: json['available_to'] === undefined ? undefined : json['available_to'] === null ? null : parseDateTime(json['available_to']),
		checkout: json['checkout'] === undefined ? undefined : json['checkout'] === null ? null : AssetCheckoutFromJSON(json['checkout']),
		fs_synced: json['fs_synced'] === undefined ? undefined : json['fs_synced'] === null ? null : json['fs_synced'],
		custom: json['custom'] === undefined ? undefined : json['custom'] === null ? null : json['custom'],
		item_ids: json['item_ids'] === undefined ? undefined : json['item_ids'] === null ? null : json['item_ids'],
		items: json['items'] === undefined ? undefined : json['items'] === null ? null : (json['items'] as Array<any>).map(CollTypeItemFromJSON),
		translations: json['translations'] === undefined ? undefined : json['translations'] === null ? null : json['translations'],
		role: json['role'] == null ? undefined : json['role'],
		description: json['description'] === undefined ? undefined : json['description'] === null ? null : json['description'],
		add_properties: json['add_properties'] === undefined ? undefined : json['add_properties'] === null ? null : json['add_properties'],
		status: json['status'] === undefined ? undefined : json['status'] === null ? null : json['status'],
		created_date: json['created_date'] === undefined ? undefined : json['created_date'] === null ? null : parseDateTime(json['created_date']),
		created_by: json['created_by'] === undefined ? undefined : json['created_by'] === null ? null : json['created_by'],
		modified_date: json['modified_date'] === undefined ? undefined : json['modified_date'] === null ? null : parseDateTime(json['modified_date']),
		modified_by: json['modified_by'] === undefined ? undefined : json['modified_by'] === null ? null : json['modified_by'],
		pk: json['pk'] === undefined ? undefined : json['pk'] === null ? null : json['pk'],
		_etag: json['_etag'] === undefined ? undefined : json['_etag'] === null ? null : json['_etag']
	};
}

export function AssetToJSON(json: any): Asset {
	return AssetToJSONTyped(json, false);
}

export function AssetToJSONTyped(value?: Asset | null, ignoreDiscriminator: boolean = false): any {
	if (value == null) {
		return value;
	}

	return {
		id: value['id'],
		entity_type: value['entity_type'],
		name: value['name'],
		asset_type: value['asset_type'],
		duplicates: value['duplicates'],
		keywords: value['keywords'],
		orig_blob: AssetBlobToJSON(value['orig_blob']),
		blobs: value['blobs'] == null ? undefined : (value['blobs'] as Array<any>).map(AssetBlobToJSON),
		collections: value['collections'],
		failed_reason: value['failed_reason'],
		quality_gate: value['quality_gate'],
		region_of_origin: value['region_of_origin'],
		availability: value['availability'],
		available_from: value['available_from'] == null ? value['available_from'] : serializeDateTime(value['available_from']),
		available_to: value['available_to'] == null ? value['available_to'] : serializeDateTime(value['available_to']),
		checkout: AssetCheckoutToJSON(value['checkout']),
		fs_synced: value['fs_synced'],
		custom: value['custom'],
		item_ids: value['item_ids'],
		items: value['items'] == null ? undefined : (value['items'] as Array<any>).map(CollTypeItemToJSON),
		translations: value['translations'],
		role: value['role'],
		description: value['description'],
		add_properties: value['add_properties'],
		status: value['status'],
		created_date: value['created_date'] == null ? value['created_date'] : serializeDateTime(value['created_date']),
		created_by: value['created_by'],
		modified_date: value['modified_date'] == null ? value['modified_date'] : serializeDateTime(value['modified_date']),
		modified_by: value['modified_by'],
		pk: value['pk'],
		_etag: value['_etag']
	};
}
