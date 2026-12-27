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

import { mapValues, parseDate, parseDateTime, serializeDate, serializeDateTime } from '../runtime';
import type { DynamicImageOperation } from './DynamicImageOperation';
import { DynamicImageOperationFromJSON, DynamicImageOperationFromJSONTyped, DynamicImageOperationToJSON, DynamicImageOperationToJSONTyped } from './DynamicImageOperation';
import type { PermissionEntity } from './PermissionEntity';
import { PermissionEntityFromJSON, PermissionEntityFromJSONTyped, PermissionEntityToJSON, PermissionEntityToJSONTyped } from './PermissionEntity';

/**
 *
 * @export
 * @interface DownloadFormat
 */
export interface DownloadFormat {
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
	operations?: Array<DynamicImageOperation> | null;
	/**
	 *
	 */
	extension?: string | null;
	/**
	 *
	 */
	asset_type?: string | null;
	/**
	 *
	 */
	origin?: string | null;
	/**
	 *
	 */
	fallback_thumb?: boolean | null;
	/**
	 *
	 */
	target_filename?: string | null;
	/**
	 *
	 */
	ai_watermark_position?: DownloadFormatAiWatermarkPositionEnum | null;
	/**
	 *
	 */
	translations?: { [key: string]: { [key: string]: any } } | null;
	/**
	 *
	 */
	permissions?: Array<PermissionEntity> | null;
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
 * @export
 */
export const DownloadFormatAiWatermarkPositionEnum = {
	None: 'None',
	TopLeft: 'TopLeft',
	TopRight: 'TopRight',
	BottomLeft: 'BottomLeft',
	BottomRight: 'BottomRight'
} as const;
export type DownloadFormatAiWatermarkPositionEnum = (typeof DownloadFormatAiWatermarkPositionEnum)[keyof typeof DownloadFormatAiWatermarkPositionEnum];

/**
 * Check if a given object implements the DownloadFormat interface.
 */
export function instanceOfDownloadFormat(value: object): value is DownloadFormat {
	return true;
}

export function DownloadFormatFromJSON(json: any): DownloadFormat {
	return DownloadFormatFromJSONTyped(json, false);
}

export function DownloadFormatFromJSONTyped(json: any, ignoreDiscriminator: boolean): DownloadFormat {
	if (json == null) {
		return json;
	}
	return {
		id: json['id'] === undefined ? undefined : json['id'] === null ? null : json['id'],
		entity_type: json['entity_type'] === undefined ? undefined : json['entity_type'] === null ? null : json['entity_type'],
		operations: json['operations'] === undefined ? undefined : json['operations'] === null ? null : (json['operations'] as Array<any>).map(DynamicImageOperationFromJSON),
		extension: json['extension'] === undefined ? undefined : json['extension'] === null ? null : json['extension'],
		asset_type: json['asset_type'] === undefined ? undefined : json['asset_type'] === null ? null : json['asset_type'],
		origin: json['origin'] === undefined ? undefined : json['origin'] === null ? null : json['origin'],
		fallback_thumb: json['fallback_thumb'] === undefined ? undefined : json['fallback_thumb'] === null ? null : json['fallback_thumb'],
		target_filename: json['target_filename'] === undefined ? undefined : json['target_filename'] === null ? null : json['target_filename'],
		ai_watermark_position: json['ai_watermark_position'] === undefined ? undefined : json['ai_watermark_position'] === null ? null : json['ai_watermark_position'],
		translations: json['translations'] === undefined ? undefined : json['translations'] === null ? null : json['translations'],
		permissions: json['permissions'] === undefined ? undefined : json['permissions'] === null ? null : (json['permissions'] as Array<any>).map(PermissionEntityFromJSON),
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

export function DownloadFormatToJSON(json: any): DownloadFormat {
	return DownloadFormatToJSONTyped(json, false);
}

export function DownloadFormatToJSONTyped(value?: DownloadFormat | null, ignoreDiscriminator: boolean = false): any {
	if (value == null) {
		return value;
	}

	return {
		id: value['id'],
		entity_type: value['entity_type'],
		operations: value['operations'] == null ? undefined : (value['operations'] as Array<any>).map(DynamicImageOperationToJSON),
		extension: value['extension'],
		asset_type: value['asset_type'],
		origin: value['origin'],
		fallback_thumb: value['fallback_thumb'],
		target_filename: value['target_filename'],
		ai_watermark_position: value['ai_watermark_position'],
		translations: value['translations'],
		permissions: value['permissions'] == null ? undefined : (value['permissions'] as Array<any>).map(PermissionEntityToJSON),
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
