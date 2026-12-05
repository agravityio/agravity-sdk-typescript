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

import { mapValues } from '../runtime';
import type { PermissionEntity } from './PermissionEntity';
import { PermissionEntityFromJSON, PermissionEntityFromJSONTyped, PermissionEntityToJSON, PermissionEntityToJSONTyped } from './PermissionEntity';

/**
 *
 * @export
 * @interface InfoEntitySkillEnhanced
 */
export interface InfoEntitySkillEnhanced {
	/**
	 *
	 */
	collection_names?: Array<string> | null;
	/**
	 *
	 */
	collection_descs?: Array<string> | null;
	/**
	 *
	 */
	udl_coll_ids?: Array<string> | null;
	/**
	 *
	 */
	translation_values?: Array<string> | null;
	/**
	 *
	 */
	collectiontypeids?: Array<string> | null;
	/**
	 *
	 */
	allcustom?: any | null;
	/**
	 *
	 */
	custom_values?: Array<string> | null;
	/**
	 *
	 */
	search_terms?: string | null;
	/**
	 *
	 */
	perm_groups?: Array<PermissionEntity> | null;
	/**
	 *
	 */
	fulltext?: string | null;
}

/**
 * Check if a given object implements the InfoEntitySkillEnhanced interface.
 */
export function instanceOfInfoEntitySkillEnhanced(value: object): value is InfoEntitySkillEnhanced {
	return true;
}

export function InfoEntitySkillEnhancedFromJSON(json: any): InfoEntitySkillEnhanced {
	return InfoEntitySkillEnhancedFromJSONTyped(json, false);
}

export function InfoEntitySkillEnhancedFromJSONTyped(json: any, ignoreDiscriminator: boolean): InfoEntitySkillEnhanced {
	if (json == null) {
		return json;
	}
	return {
		collection_names: json['collection_names'] === undefined ? undefined : json['collection_names'] === null ? null : json['collection_names'],
		collection_descs: json['collection_descs'] === undefined ? undefined : json['collection_descs'] === null ? null : json['collection_descs'],
		udl_coll_ids: json['udl_coll_ids'] === undefined ? undefined : json['udl_coll_ids'] === null ? null : json['udl_coll_ids'],
		translation_values: json['translation_values'] === undefined ? undefined : json['translation_values'] === null ? null : json['translation_values'],
		collectiontypeids: json['collectiontypeids'] === undefined ? undefined : json['collectiontypeids'] === null ? null : json['collectiontypeids'],
		allcustom: json['allcustom'] === undefined ? undefined : json['allcustom'] === null ? null : json['allcustom'],
		custom_values: json['custom_values'] === undefined ? undefined : json['custom_values'] === null ? null : json['custom_values'],
		search_terms: json['search_terms'] === undefined ? undefined : json['search_terms'] === null ? null : json['search_terms'],
		perm_groups: json['perm_groups'] === undefined ? undefined : json['perm_groups'] === null ? null : (json['perm_groups'] as Array<any>).map(PermissionEntityFromJSON),
		fulltext: json['fulltext'] === undefined ? undefined : json['fulltext'] === null ? null : json['fulltext']
	};
}

export function InfoEntitySkillEnhancedToJSON(json: any): InfoEntitySkillEnhanced {
	return InfoEntitySkillEnhancedToJSONTyped(json, false);
}

export function InfoEntitySkillEnhancedToJSONTyped(value?: InfoEntitySkillEnhanced | null, ignoreDiscriminator: boolean = false): any {
	if (value == null) {
		return value;
	}

	return {
		collection_names: value['collection_names'],
		collection_descs: value['collection_descs'],
		udl_coll_ids: value['udl_coll_ids'],
		translation_values: value['translation_values'],
		collectiontypeids: value['collectiontypeids'],
		allcustom: value['allcustom'],
		custom_values: value['custom_values'],
		search_terms: value['search_terms'],
		perm_groups: value['perm_groups'] == null ? undefined : (value['perm_groups'] as Array<any>).map(PermissionEntityToJSON),
		fulltext: value['fulltext']
	};
}
