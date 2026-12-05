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
