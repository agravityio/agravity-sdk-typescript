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
import type { AssetBlobC2pa } from './AssetBlobC2pa';
import { AssetBlobC2paFromJSON, AssetBlobC2paFromJSONTyped, AssetBlobC2paToJSON, AssetBlobC2paToJSONTyped } from './AssetBlobC2pa';

/**
 *
 * @export
 * @interface AssetBlob
 */
export interface AssetBlob {
	/**
	 *
	 */
	blob_type?: AssetBlobBlobTypeEnum;
	/**
	 *
	 */
	name?: string | null;
	/**
	 *
	 */
	container?: string | null;
	/**
	 *
	 */
	size?: number | null;
	/**
	 *
	 */
	extension?: string | null;
	/**
	 *
	 */
	content_type?: string | null;
	/**
	 *
	 */
	md5?: string | null;
	/**
	 *
	 */
	add_data?: { [key: string]: any } | null;
	/**
	 *
	 */
	width?: number | null;
	/**
	 *
	 */
	height?: number | null;
	/**
	 *
	 */
	maxwidthheight?: number | null;
	/**
	 *
	 */
	quality?: number | null;
	/**
	 *
	 */
	orientation?: AssetBlobOrientationEnum | null;
	/**
	 *
	 */
	colorspace?: string | null;
	/**
	 *
	 */
	profile?: string | null;
	/**
	 *
	 */
	transparency?: boolean | null;
	/**
	 *
	 */
	mode?: string | null;
	/**
	 *
	 */
	target?: string | null;
	/**
	 *
	 */
	filter?: string | null;
	/**
	 *
	 */
	dpi_x?: number | null;
	/**
	 *
	 */
	dpi_y?: number | null;
	/**
	 *
	 */
	perhash?: string | null;
	/**
	 *
	 */
	dominantcolor?: string | null;
	/**
	 *
	 */
	depth?: number | null;
	/**
	 *
	 */
	animated?: boolean | null;
	/**
	 *
	 */
	duration?: number | null;
	/**
	 *
	 */
	videocodec?: string | null;
	/**
	 *
	 */
	videobitrate?: number | null;
	/**
	 *
	 */
	fps?: number | null;
	/**
	 *
	 */
	colormode?: string | null;
	/**
	 *
	 */
	audiocodec?: string | null;
	/**
	 *
	 */
	audiosamplerate?: string | null;
	/**
	 *
	 */
	audiochanneloutput?: string | null;
	/**
	 *
	 */
	audiobitrate?: number | null;
	/**
	 *
	 */
	author?: string | null;
	/**
	 *
	 */
	title?: string | null;
	/**
	 *
	 */
	language?: string | null;
	/**
	 *
	 */
	wordcount?: number | null;
	/**
	 *
	 */
	pages?: number | null;
	/**
	 *
	 */
	encoding_name?: string | null;
	/**
	 *
	 */
	encoding_code?: string | null;
	/**
	 *
	 */
	url?: string | null;
	/**
	 *
	 */
	size_readable?: string | null;
	/**
	 *
	 */
	downloadable?: boolean | null;
	/**
	 *
	 */
	expires?: Date | null;
	/**
	 *
	 */
	uploaded_date?: Date | null;
	/**
	 *
	 */
	uploaded_by?: string | null;
	/**
	 *
	 */
	c2pa?: AssetBlobC2pa | null;
	/**
	 *
	 */
	ai_content?: AssetBlobAiContentEnum | null;
	/**
	 *
	 */
	ai_content_source?: AssetBlobAiContentSourceEnum | null;
}

/**
 * @export
 */
export const AssetBlobBlobTypeEnum = {
	Unknown: 'UNKNOWN',
	Image: 'IMAGE',
	Video: 'VIDEO',
	Audio: 'AUDIO',
	Document: 'DOCUMENT',
	Text: 'TEXT',
	Other: 'OTHER'
} as const;
export type AssetBlobBlobTypeEnum = (typeof AssetBlobBlobTypeEnum)[keyof typeof AssetBlobBlobTypeEnum];

/**
 * @export
 */
export const AssetBlobOrientationEnum = {
	Portrait: 'PORTRAIT',
	Landscape: 'LANDSCAPE',
	Square: 'SQUARE'
} as const;
export type AssetBlobOrientationEnum = (typeof AssetBlobOrientationEnum)[keyof typeof AssetBlobOrientationEnum];

/**
 * @export
 */
export const AssetBlobAiContentEnum = {
	None: 'None',
	AiModified: 'AiModified',
	AiGenerated: 'AiGenerated'
} as const;
export type AssetBlobAiContentEnum = (typeof AssetBlobAiContentEnum)[keyof typeof AssetBlobAiContentEnum];

/**
 * @export
 */
export const AssetBlobAiContentSourceEnum = {
	C2pa: 'C2pa',
	Manual: 'Manual'
} as const;
export type AssetBlobAiContentSourceEnum = (typeof AssetBlobAiContentSourceEnum)[keyof typeof AssetBlobAiContentSourceEnum];

/**
 * Check if a given object implements the AssetBlob interface.
 */
export function instanceOfAssetBlob(value: object): value is AssetBlob {
	return true;
}

export function AssetBlobFromJSON(json: any): AssetBlob {
	return AssetBlobFromJSONTyped(json, false);
}

export function AssetBlobFromJSONTyped(json: any, ignoreDiscriminator: boolean): AssetBlob {
	if (json == null) {
		return json;
	}
	return {
		blob_type: json['blob_type'] == null ? undefined : json['blob_type'],
		name: json['name'] === undefined ? undefined : json['name'] === null ? null : json['name'],
		container: json['container'] === undefined ? undefined : json['container'] === null ? null : json['container'],
		size: json['size'] === undefined ? undefined : json['size'] === null ? null : json['size'],
		extension: json['extension'] === undefined ? undefined : json['extension'] === null ? null : json['extension'],
		content_type: json['content_type'] === undefined ? undefined : json['content_type'] === null ? null : json['content_type'],
		md5: json['md5'] === undefined ? undefined : json['md5'] === null ? null : json['md5'],
		add_data: json['add_data'] === undefined ? undefined : json['add_data'] === null ? null : json['add_data'],
		width: json['width'] === undefined ? undefined : json['width'] === null ? null : json['width'],
		height: json['height'] === undefined ? undefined : json['height'] === null ? null : json['height'],
		maxwidthheight: json['maxwidthheight'] === undefined ? undefined : json['maxwidthheight'] === null ? null : json['maxwidthheight'],
		quality: json['quality'] === undefined ? undefined : json['quality'] === null ? null : json['quality'],
		orientation: json['orientation'] === undefined ? undefined : json['orientation'] === null ? null : json['orientation'],
		colorspace: json['colorspace'] === undefined ? undefined : json['colorspace'] === null ? null : json['colorspace'],
		profile: json['profile'] === undefined ? undefined : json['profile'] === null ? null : json['profile'],
		transparency: json['transparency'] === undefined ? undefined : json['transparency'] === null ? null : json['transparency'],
		mode: json['mode'] === undefined ? undefined : json['mode'] === null ? null : json['mode'],
		target: json['target'] === undefined ? undefined : json['target'] === null ? null : json['target'],
		filter: json['filter'] === undefined ? undefined : json['filter'] === null ? null : json['filter'],
		dpi_x: json['dpi_x'] === undefined ? undefined : json['dpi_x'] === null ? null : json['dpi_x'],
		dpi_y: json['dpi_y'] === undefined ? undefined : json['dpi_y'] === null ? null : json['dpi_y'],
		perhash: json['perhash'] === undefined ? undefined : json['perhash'] === null ? null : json['perhash'],
		dominantcolor: json['dominantcolor'] === undefined ? undefined : json['dominantcolor'] === null ? null : json['dominantcolor'],
		depth: json['depth'] === undefined ? undefined : json['depth'] === null ? null : json['depth'],
		animated: json['animated'] === undefined ? undefined : json['animated'] === null ? null : json['animated'],
		duration: json['duration'] === undefined ? undefined : json['duration'] === null ? null : json['duration'],
		videocodec: json['videocodec'] === undefined ? undefined : json['videocodec'] === null ? null : json['videocodec'],
		videobitrate: json['videobitrate'] === undefined ? undefined : json['videobitrate'] === null ? null : json['videobitrate'],
		fps: json['fps'] === undefined ? undefined : json['fps'] === null ? null : json['fps'],
		colormode: json['colormode'] === undefined ? undefined : json['colormode'] === null ? null : json['colormode'],
		audiocodec: json['audiocodec'] === undefined ? undefined : json['audiocodec'] === null ? null : json['audiocodec'],
		audiosamplerate: json['audiosamplerate'] === undefined ? undefined : json['audiosamplerate'] === null ? null : json['audiosamplerate'],
		audiochanneloutput: json['audiochanneloutput'] === undefined ? undefined : json['audiochanneloutput'] === null ? null : json['audiochanneloutput'],
		audiobitrate: json['audiobitrate'] === undefined ? undefined : json['audiobitrate'] === null ? null : json['audiobitrate'],
		author: json['author'] === undefined ? undefined : json['author'] === null ? null : json['author'],
		title: json['title'] === undefined ? undefined : json['title'] === null ? null : json['title'],
		language: json['language'] === undefined ? undefined : json['language'] === null ? null : json['language'],
		wordcount: json['wordcount'] === undefined ? undefined : json['wordcount'] === null ? null : json['wordcount'],
		pages: json['pages'] === undefined ? undefined : json['pages'] === null ? null : json['pages'],
		encoding_name: json['encoding_name'] === undefined ? undefined : json['encoding_name'] === null ? null : json['encoding_name'],
		encoding_code: json['encoding_code'] === undefined ? undefined : json['encoding_code'] === null ? null : json['encoding_code'],
		url: json['url'] === undefined ? undefined : json['url'] === null ? null : json['url'],
		size_readable: json['size_readable'] === undefined ? undefined : json['size_readable'] === null ? null : json['size_readable'],
		downloadable: json['downloadable'] === undefined ? undefined : json['downloadable'] === null ? null : json['downloadable'],
		expires: json['expires'] === undefined ? undefined : json['expires'] === null ? null : parseDateTime(json['expires']),
		uploaded_date: json['uploaded_date'] === undefined ? undefined : json['uploaded_date'] === null ? null : parseDateTime(json['uploaded_date']),
		uploaded_by: json['uploaded_by'] === undefined ? undefined : json['uploaded_by'] === null ? null : json['uploaded_by'],
		c2pa: json['c2pa'] === undefined ? undefined : json['c2pa'] === null ? null : AssetBlobC2paFromJSON(json['c2pa']),
		ai_content: json['ai_content'] === undefined ? undefined : json['ai_content'] === null ? null : json['ai_content'],
		ai_content_source: json['ai_content_source'] === undefined ? undefined : json['ai_content_source'] === null ? null : json['ai_content_source']
	};
}

export function AssetBlobToJSON(json: any): AssetBlob {
	return AssetBlobToJSONTyped(json, false);
}

export function AssetBlobToJSONTyped(value?: AssetBlob | null, ignoreDiscriminator: boolean = false): any {
	if (value == null) {
		return value;
	}

	return {
		blob_type: value['blob_type'],
		name: value['name'],
		container: value['container'],
		size: value['size'],
		extension: value['extension'],
		content_type: value['content_type'],
		md5: value['md5'],
		add_data: value['add_data'],
		width: value['width'],
		height: value['height'],
		maxwidthheight: value['maxwidthheight'],
		quality: value['quality'],
		orientation: value['orientation'],
		colorspace: value['colorspace'],
		profile: value['profile'],
		transparency: value['transparency'],
		mode: value['mode'],
		target: value['target'],
		filter: value['filter'],
		dpi_x: value['dpi_x'],
		dpi_y: value['dpi_y'],
		perhash: value['perhash'],
		dominantcolor: value['dominantcolor'],
		depth: value['depth'],
		animated: value['animated'],
		duration: value['duration'],
		videocodec: value['videocodec'],
		videobitrate: value['videobitrate'],
		fps: value['fps'],
		colormode: value['colormode'],
		audiocodec: value['audiocodec'],
		audiosamplerate: value['audiosamplerate'],
		audiochanneloutput: value['audiochanneloutput'],
		audiobitrate: value['audiobitrate'],
		author: value['author'],
		title: value['title'],
		language: value['language'],
		wordcount: value['wordcount'],
		pages: value['pages'],
		encoding_name: value['encoding_name'],
		encoding_code: value['encoding_code'],
		url: value['url'],
		size_readable: value['size_readable'],
		downloadable: value['downloadable'],
		expires: value['expires'] == null ? value['expires'] : serializeDateTime(value['expires']),
		uploaded_date: value['uploaded_date'] == null ? value['uploaded_date'] : serializeDateTime(value['uploaded_date']),
		uploaded_by: value['uploaded_by'],
		c2pa: AssetBlobC2paToJSON(value['c2pa']),
		ai_content: value['ai_content'],
		ai_content_source: value['ai_content_source']
	};
}
