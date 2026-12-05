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
