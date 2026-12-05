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
/**
 *
 * @export
 * @interface AppConfigTableEntity
 */
export interface AppConfigTableEntity {
	/**
	 *
	 */
	key?: string | null;
	/**
	 *
	 */
	value?: string | null;
	/**
	 *
	 */
	default_value?: string | null;
	/**
	 *
	 */
	api_version?: string | null;
	/**
	 *
	 */
	description?: string | null;
	/**
	 *
	 */
	content_type?: string | null;
	/**
	 *
	 */
	partitionkey?: string | null;
	/**
	 *
	 */
	is_frontend?: boolean | null;
	/**
	 *
	 */
	is_portal?: boolean | null;
	/**
	 *
	 */
	is_custom?: boolean | null;
	/**
	 *
	 */
	timestamp?: Date | null;
}

/**
 * Check if a given object implements the AppConfigTableEntity interface.
 */
export function instanceOfAppConfigTableEntity(value: object): value is AppConfigTableEntity {
	return true;
}

export function AppConfigTableEntityFromJSON(json: any): AppConfigTableEntity {
	return AppConfigTableEntityFromJSONTyped(json, false);
}

export function AppConfigTableEntityFromJSONTyped(json: any, ignoreDiscriminator: boolean): AppConfigTableEntity {
	if (json == null) {
		return json;
	}
	return {
		key: json['key'] === undefined ? undefined : json['key'] === null ? null : json['key'],
		value: json['value'] === undefined ? undefined : json['value'] === null ? null : json['value'],
		default_value: json['default_value'] === undefined ? undefined : json['default_value'] === null ? null : json['default_value'],
		api_version: json['api_version'] === undefined ? undefined : json['api_version'] === null ? null : json['api_version'],
		description: json['description'] === undefined ? undefined : json['description'] === null ? null : json['description'],
		content_type: json['content_type'] === undefined ? undefined : json['content_type'] === null ? null : json['content_type'],
		partitionkey: json['partitionkey'] === undefined ? undefined : json['partitionkey'] === null ? null : json['partitionkey'],
		is_frontend: json['is_frontend'] === undefined ? undefined : json['is_frontend'] === null ? null : json['is_frontend'],
		is_portal: json['is_portal'] === undefined ? undefined : json['is_portal'] === null ? null : json['is_portal'],
		is_custom: json['is_custom'] === undefined ? undefined : json['is_custom'] === null ? null : json['is_custom'],
		timestamp: json['timestamp'] === undefined ? undefined : json['timestamp'] === null ? null : parseDateTime(json['timestamp'])
	};
}

export function AppConfigTableEntityToJSON(json: any): AppConfigTableEntity {
	return AppConfigTableEntityToJSONTyped(json, false);
}

export function AppConfigTableEntityToJSONTyped(value?: AppConfigTableEntity | null, ignoreDiscriminator: boolean = false): any {
	if (value == null) {
		return value;
	}

	return {
		key: value['key'],
		value: value['value'],
		default_value: value['default_value'],
		api_version: value['api_version'],
		description: value['description'],
		content_type: value['content_type'],
		partitionkey: value['partitionkey'],
		is_frontend: value['is_frontend'],
		is_portal: value['is_portal'],
		is_custom: value['is_custom'],
		timestamp: value['timestamp'] == null ? value['timestamp'] : serializeDateTime(value['timestamp'])
	};
}
