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
import type { CollectionUDL } from './CollectionUDL';
import { CollectionUDLFromJSON, CollectionUDLFromJSONTyped, CollectionUDLToJSON, CollectionUDLToJSONTyped } from './CollectionUDL';
import type { CreateSftpUserResult } from './CreateSftpUserResult';
import { CreateSftpUserResultFromJSON, CreateSftpUserResultFromJSONTyped, CreateSftpUserResultToJSON, CreateSftpUserResultToJSONTyped } from './CreateSftpUserResult';
import type { StaticDefinedList } from './StaticDefinedList';
import { StaticDefinedListFromJSON, StaticDefinedListFromJSONTyped, StaticDefinedListToJSON, StaticDefinedListToJSONTyped } from './StaticDefinedList';

/**
 *
 * @export
 * @interface SecureUploadEntity
 */
export interface SecureUploadEntity {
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
	collection_id?: string | null;
	/**
	 *
	 */
	url?: string | null;
	/**
	 *
	 */
	valid_until?: Date | null;
	/**
	 *
	 */
	password?: string | null;
	/**
	 *
	 */
	asset_tags?: Array<string> | null;
	/**
	 *
	 */
	message?: string | null;
	/**
	 *
	 */
	sftp_connection?: CreateSftpUserResult | null;
	/**
	 *
	 */
	check_name_for_version?: boolean | null;
	/**
	 *
	 */
	check_extension_for_version?: boolean | null;
	/**
	 *
	 */
	asset_metadata_items?: Array<string> | null;
	/**
	 *
	 */
	asset_metadata_optional_items?: Array<string> | null;
	/**
	 *
	 */
	asset_metadata_fields?: Array<CollTypeItem> | null;
	/**
	 *
	 */
	asset_metadata_sdls?: Array<StaticDefinedList> | null;
	/**
	 *
	 */
	asset_metadata_udls?: Array<CollectionUDL> | null;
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
 * Check if a given object implements the SecureUploadEntity interface.
 */
export function instanceOfSecureUploadEntity(value: object): value is SecureUploadEntity {
	return true;
}

export function SecureUploadEntityFromJSON(json: any): SecureUploadEntity {
	return SecureUploadEntityFromJSONTyped(json, false);
}

export function SecureUploadEntityFromJSONTyped(json: any, ignoreDiscriminator: boolean): SecureUploadEntity {
	if (json == null) {
		return json;
	}
	return {
		id: json['id'] === undefined ? undefined : json['id'] === null ? null : json['id'],
		entity_type: json['entity_type'] === undefined ? undefined : json['entity_type'] === null ? null : json['entity_type'],
		collection_id: json['collection_id'] === undefined ? undefined : json['collection_id'] === null ? null : json['collection_id'],
		url: json['url'] === undefined ? undefined : json['url'] === null ? null : json['url'],
		valid_until: json['valid_until'] === undefined ? undefined : json['valid_until'] === null ? null : parseDateTime(json['valid_until']),
		password: json['password'] === undefined ? undefined : json['password'] === null ? null : json['password'],
		asset_tags: json['asset_tags'] === undefined ? undefined : json['asset_tags'] === null ? null : json['asset_tags'],
		message: json['message'] === undefined ? undefined : json['message'] === null ? null : json['message'],
		sftp_connection: json['sftp_connection'] === undefined ? undefined : json['sftp_connection'] === null ? null : CreateSftpUserResultFromJSON(json['sftp_connection']),
		check_name_for_version: json['check_name_for_version'] === undefined ? undefined : json['check_name_for_version'] === null ? null : json['check_name_for_version'],
		check_extension_for_version: json['check_extension_for_version'] === undefined ? undefined : json['check_extension_for_version'] === null ? null : json['check_extension_for_version'],
		asset_metadata_items: json['asset_metadata_items'] === undefined ? undefined : json['asset_metadata_items'] === null ? null : json['asset_metadata_items'],
		asset_metadata_optional_items: json['asset_metadata_optional_items'] === undefined ? undefined : json['asset_metadata_optional_items'] === null ? null : json['asset_metadata_optional_items'],
		asset_metadata_fields:
			json['asset_metadata_fields'] === undefined ? undefined : json['asset_metadata_fields'] === null ? null : (json['asset_metadata_fields'] as Array<any>).map(CollTypeItemFromJSON),
		asset_metadata_sdls:
			json['asset_metadata_sdls'] === undefined ? undefined : json['asset_metadata_sdls'] === null ? null : (json['asset_metadata_sdls'] as Array<any>).map(StaticDefinedListFromJSON),
		asset_metadata_udls:
			json['asset_metadata_udls'] === undefined ? undefined : json['asset_metadata_udls'] === null ? null : (json['asset_metadata_udls'] as Array<any>).map(CollectionUDLFromJSON),
		status: json['status'] === undefined ? undefined : json['status'] === null ? null : json['status'],
		created_date: json['created_date'] === undefined ? undefined : json['created_date'] === null ? null : parseDateTime(json['created_date']),
		created_by: json['created_by'] === undefined ? undefined : json['created_by'] === null ? null : json['created_by'],
		modified_date: json['modified_date'] === undefined ? undefined : json['modified_date'] === null ? null : parseDateTime(json['modified_date']),
		modified_by: json['modified_by'] === undefined ? undefined : json['modified_by'] === null ? null : json['modified_by'],
		pk: json['pk'] === undefined ? undefined : json['pk'] === null ? null : json['pk'],
		_etag: json['_etag'] === undefined ? undefined : json['_etag'] === null ? null : json['_etag']
	};
}

export function SecureUploadEntityToJSON(json: any): SecureUploadEntity {
	return SecureUploadEntityToJSONTyped(json, false);
}

export function SecureUploadEntityToJSONTyped(value?: SecureUploadEntity | null, ignoreDiscriminator: boolean = false): any {
	if (value == null) {
		return value;
	}

	return {
		id: value['id'],
		entity_type: value['entity_type'],
		collection_id: value['collection_id'],
		url: value['url'],
		valid_until: value['valid_until'] == null ? value['valid_until'] : serializeDateTime(value['valid_until']),
		password: value['password'],
		asset_tags: value['asset_tags'],
		message: value['message'],
		sftp_connection: CreateSftpUserResultToJSON(value['sftp_connection']),
		check_name_for_version: value['check_name_for_version'],
		check_extension_for_version: value['check_extension_for_version'],
		asset_metadata_items: value['asset_metadata_items'],
		asset_metadata_optional_items: value['asset_metadata_optional_items'],
		asset_metadata_fields: value['asset_metadata_fields'] == null ? undefined : (value['asset_metadata_fields'] as Array<any>).map(CollTypeItemToJSON),
		asset_metadata_sdls: value['asset_metadata_sdls'] == null ? undefined : (value['asset_metadata_sdls'] as Array<any>).map(StaticDefinedListToJSON),
		asset_metadata_udls: value['asset_metadata_udls'] == null ? undefined : (value['asset_metadata_udls'] as Array<any>).map(CollectionUDLToJSON),
		status: value['status'],
		created_date: value['created_date'] == null ? value['created_date'] : serializeDateTime(value['created_date']),
		created_by: value['created_by'],
		modified_date: value['modified_date'] == null ? value['modified_date'] : serializeDateTime(value['modified_date']),
		modified_by: value['modified_by'],
		pk: value['pk'],
		_etag: value['_etag']
	};
}
