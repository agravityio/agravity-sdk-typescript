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
