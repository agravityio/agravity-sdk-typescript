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

import { mapValues } from '../runtime';
import type { VideoSummarySettings } from './VideoSummarySettings';
import { VideoSummarySettingsFromJSON, VideoSummarySettingsFromJSONTyped, VideoSummarySettingsToJSON, VideoSummarySettingsToJSONTyped } from './VideoSummarySettings';
import type { AiFieldGeneration } from './AiFieldGeneration';
import { AiFieldGenerationFromJSON, AiFieldGenerationFromJSONTyped, AiFieldGenerationToJSON, AiFieldGenerationToJSONTyped } from './AiFieldGeneration';

/**
 *
 * @export
 * @interface AiVideoTypeSettings
 */
export interface AiVideoTypeSettings {
	/**
	 *
	 */
	summary?: VideoSummarySettings | null;
	/**
	 *
	 */
	type_prompt?: string | null;
	/**
	 *
	 */
	deployment_name?: string | null;
	/**
	 *
	 */
	decision_deployment_name?: string | null;
	/**
	 *
	 */
	temperature?: number | null;
	/**
	 *
	 */
	fields?: { [key: string]: AiFieldGeneration } | null;
	/**
	 *
	 */
	default_fields?: { [key: string]: AiFieldGeneration } | null;
	/**
	 *
	 */
	enabled?: boolean | null;
	/**
	 *
	 */
	configured?: boolean | null;
}

/**
 * Check if a given object implements the AiVideoTypeSettings interface.
 */
export function instanceOfAiVideoTypeSettings(value: object): value is AiVideoTypeSettings {
	return true;
}

export function AiVideoTypeSettingsFromJSON(json: any): AiVideoTypeSettings {
	return AiVideoTypeSettingsFromJSONTyped(json, false);
}

export function AiVideoTypeSettingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): AiVideoTypeSettings {
	if (json == null) {
		return json;
	}
	return {
		summary: json['summary'] === undefined ? undefined : json['summary'] === null ? null : VideoSummarySettingsFromJSON(json['summary']),
		type_prompt: json['type_prompt'] === undefined ? undefined : json['type_prompt'] === null ? null : json['type_prompt'],
		deployment_name: json['deployment_name'] === undefined ? undefined : json['deployment_name'] === null ? null : json['deployment_name'],
		decision_deployment_name: json['decision_deployment_name'] === undefined ? undefined : json['decision_deployment_name'] === null ? null : json['decision_deployment_name'],
		temperature: json['temperature'] === undefined ? undefined : json['temperature'] === null ? null : json['temperature'],
		fields: json['fields'] === undefined ? undefined : json['fields'] === null ? null : mapValues(json['fields'], AiFieldGenerationFromJSON),
		default_fields: json['default_fields'] === undefined ? undefined : json['default_fields'] === null ? null : mapValues(json['default_fields'], AiFieldGenerationFromJSON),
		enabled: json['enabled'] === undefined ? undefined : json['enabled'] === null ? null : json['enabled'],
		configured: json['configured'] === undefined ? undefined : json['configured'] === null ? null : json['configured']
	};
}

export function AiVideoTypeSettingsToJSON(json: any): AiVideoTypeSettings {
	return AiVideoTypeSettingsToJSONTyped(json, false);
}

export function AiVideoTypeSettingsToJSONTyped(value?: AiVideoTypeSettings | null, ignoreDiscriminator: boolean = false): any {
	if (value == null) {
		return value;
	}

	return {
		summary: VideoSummarySettingsToJSON(value['summary']),
		type_prompt: value['type_prompt'],
		deployment_name: value['deployment_name'],
		decision_deployment_name: value['decision_deployment_name'],
		temperature: value['temperature'],
		fields: value['fields'] == null ? undefined : mapValues(value['fields'], AiFieldGenerationToJSON),
		default_fields: value['default_fields'] == null ? undefined : mapValues(value['default_fields'], AiFieldGenerationToJSON),
		enabled: value['enabled'],
		configured: value['configured']
	};
}
