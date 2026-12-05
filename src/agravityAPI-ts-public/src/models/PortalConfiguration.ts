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
import type { DownloadFormat } from './DownloadFormat';
import { DownloadFormatFromJSON, DownloadFormatFromJSONTyped, DownloadFormatToJSON, DownloadFormatToJSONTyped } from './DownloadFormat';
import type { CollTypeItem } from './CollTypeItem';
import { CollTypeItemFromJSON, CollTypeItemFromJSONTyped, CollTypeItemToJSON, CollTypeItemToJSONTyped } from './CollTypeItem';
import type { SharedAllowedFormat } from './SharedAllowedFormat';
import { SharedAllowedFormatFromJSON, SharedAllowedFormatFromJSONTyped, SharedAllowedFormatToJSON, SharedAllowedFormatToJSONTyped } from './SharedAllowedFormat';
import type { AssetIconRule } from './AssetIconRule';
import { AssetIconRuleFromJSON, AssetIconRuleFromJSONTyped, AssetIconRuleToJSON, AssetIconRuleToJSONTyped } from './AssetIconRule';
import type { FrontendAppConfig } from './FrontendAppConfig';
import { FrontendAppConfigFromJSON, FrontendAppConfigFromJSONTyped, FrontendAppConfigToJSON, FrontendAppConfigToJSONTyped } from './FrontendAppConfig';
import type { PortalAuthentication } from './PortalAuthentication';
import { PortalAuthenticationFromJSON, PortalAuthenticationFromJSONTyped, PortalAuthenticationToJSON, PortalAuthenticationToJSONTyped } from './PortalAuthentication';
import type { CollectionUDL } from './CollectionUDL';
import { CollectionUDLFromJSON, CollectionUDLFromJSONTyped, CollectionUDLToJSON, CollectionUDLToJSONTyped } from './CollectionUDL';
import type { PortalFields } from './PortalFields';
import { PortalFieldsFromJSON, PortalFieldsFromJSONTyped, PortalFieldsToJSON, PortalFieldsToJSONTyped } from './PortalFields';
import type { PortalLinks } from './PortalLinks';
import { PortalLinksFromJSON, PortalLinksFromJSONTyped, PortalLinksToJSON, PortalLinksToJSONTyped } from './PortalLinks';
import type { PortalTheme } from './PortalTheme';
import { PortalThemeFromJSON, PortalThemeFromJSONTyped, PortalThemeToJSON, PortalThemeToJSONTyped } from './PortalTheme';
import type { StaticDefinedList } from './StaticDefinedList';
import { StaticDefinedListFromJSON, StaticDefinedListFromJSONTyped, StaticDefinedListToJSON, StaticDefinedListToJSONTyped } from './StaticDefinedList';

/**
 *
 * @export
 * @interface PortalConfiguration
 */
export interface PortalConfiguration {
	/**
	 *
	 */
	download_formats?: Array<DownloadFormat> | null;
	/**
	 *
	 */
	sdls?: Array<StaticDefinedList> | null;
	/**
	 *
	 */
	udls?: Array<CollectionUDL> | null;
	/**
	 *
	 */
	items?: Array<CollTypeItem> | null;
	/**
	 *
	 */
	configs?: Array<FrontendAppConfig> | null;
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
	authentication?: PortalAuthentication | null;
	/**
	 *
	 */
	languages?: string | null;
	/**
	 *
	 */
	fields?: Array<PortalFields> | null;
	/**
	 *
	 */
	filter?: string | null;
	/**
	 *
	 */
	limit_ids?: Array<string> | null;
	/**
	 *
	 */
	allowed_formats?: Array<SharedAllowedFormat> | null;
	/**
	 *
	 */
	asset_icon_rules?: Array<AssetIconRule> | null;
	/**
	 *
	 */
	allowed_origins?: Array<string> | null;
	/**
	 *
	 */
	domain?: string | null;
	/**
	 *
	 */
	links?: PortalLinks | null;
	/**
	 *
	 */
	theme?: PortalTheme | null;
	/**
	 *
	 */
	name?: string | null;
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
 * Check if a given object implements the PortalConfiguration interface.
 */
export function instanceOfPortalConfiguration(value: object): value is PortalConfiguration {
	return true;
}

export function PortalConfigurationFromJSON(json: any): PortalConfiguration {
	return PortalConfigurationFromJSONTyped(json, false);
}

export function PortalConfigurationFromJSONTyped(json: any, ignoreDiscriminator: boolean): PortalConfiguration {
	if (json == null) {
		return json;
	}
	return {
		download_formats: json['download_formats'] === undefined ? undefined : json['download_formats'] === null ? null : (json['download_formats'] as Array<any>).map(DownloadFormatFromJSON),
		sdls: json['sdls'] === undefined ? undefined : json['sdls'] === null ? null : (json['sdls'] as Array<any>).map(StaticDefinedListFromJSON),
		udls: json['udls'] === undefined ? undefined : json['udls'] === null ? null : (json['udls'] as Array<any>).map(CollectionUDLFromJSON),
		items: json['items'] === undefined ? undefined : json['items'] === null ? null : (json['items'] as Array<any>).map(CollTypeItemFromJSON),
		configs: json['configs'] === undefined ? undefined : json['configs'] === null ? null : (json['configs'] as Array<any>).map(FrontendAppConfigFromJSON),
		id: json['id'] === undefined ? undefined : json['id'] === null ? null : json['id'],
		entity_type: json['entity_type'] === undefined ? undefined : json['entity_type'] === null ? null : json['entity_type'],
		authentication: json['authentication'] === undefined ? undefined : json['authentication'] === null ? null : PortalAuthenticationFromJSON(json['authentication']),
		languages: json['languages'] === undefined ? undefined : json['languages'] === null ? null : json['languages'],
		fields: json['fields'] === undefined ? undefined : json['fields'] === null ? null : (json['fields'] as Array<any>).map(PortalFieldsFromJSON),
		filter: json['filter'] === undefined ? undefined : json['filter'] === null ? null : json['filter'],
		limit_ids: json['limit_ids'] === undefined ? undefined : json['limit_ids'] === null ? null : json['limit_ids'],
		allowed_formats: json['allowed_formats'] === undefined ? undefined : json['allowed_formats'] === null ? null : (json['allowed_formats'] as Array<any>).map(SharedAllowedFormatFromJSON),
		asset_icon_rules: json['asset_icon_rules'] === undefined ? undefined : json['asset_icon_rules'] === null ? null : (json['asset_icon_rules'] as Array<any>).map(AssetIconRuleFromJSON),
		allowed_origins: json['allowed_origins'] === undefined ? undefined : json['allowed_origins'] === null ? null : json['allowed_origins'],
		domain: json['domain'] === undefined ? undefined : json['domain'] === null ? null : json['domain'],
		links: json['links'] === undefined ? undefined : json['links'] === null ? null : PortalLinksFromJSON(json['links']),
		theme: json['theme'] === undefined ? undefined : json['theme'] === null ? null : PortalThemeFromJSON(json['theme']),
		name: json['name'] === undefined ? undefined : json['name'] === null ? null : json['name'],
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

export function PortalConfigurationToJSON(json: any): PortalConfiguration {
	return PortalConfigurationToJSONTyped(json, false);
}

export function PortalConfigurationToJSONTyped(value?: PortalConfiguration | null, ignoreDiscriminator: boolean = false): any {
	if (value == null) {
		return value;
	}

	return {
		download_formats: value['download_formats'] == null ? undefined : (value['download_formats'] as Array<any>).map(DownloadFormatToJSON),
		sdls: value['sdls'] == null ? undefined : (value['sdls'] as Array<any>).map(StaticDefinedListToJSON),
		udls: value['udls'] == null ? undefined : (value['udls'] as Array<any>).map(CollectionUDLToJSON),
		items: value['items'] == null ? undefined : (value['items'] as Array<any>).map(CollTypeItemToJSON),
		configs: value['configs'] == null ? undefined : (value['configs'] as Array<any>).map(FrontendAppConfigToJSON),
		id: value['id'],
		entity_type: value['entity_type'],
		authentication: PortalAuthenticationToJSON(value['authentication']),
		languages: value['languages'],
		fields: value['fields'] == null ? undefined : (value['fields'] as Array<any>).map(PortalFieldsToJSON),
		filter: value['filter'],
		limit_ids: value['limit_ids'],
		allowed_formats: value['allowed_formats'] == null ? undefined : (value['allowed_formats'] as Array<any>).map(SharedAllowedFormatToJSON),
		asset_icon_rules: value['asset_icon_rules'] == null ? undefined : (value['asset_icon_rules'] as Array<any>).map(AssetIconRuleToJSON),
		allowed_origins: value['allowed_origins'],
		domain: value['domain'],
		links: PortalLinksToJSON(value['links']),
		theme: PortalThemeToJSON(value['theme']),
		name: value['name'],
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
