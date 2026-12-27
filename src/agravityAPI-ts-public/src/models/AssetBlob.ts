/* tslint:disable */
/* eslint-disable */
/**
 * Agravity OpenAPI Documentation - Public Functions
 * <p>The Agravity Public API provides comprehensive access to digital asset management functionality for technical integrations, portals, and third-party applications. These endpoints are designed for programmatic access with API key authentication.</p><br/><h2>Access &amp; Security</h2><br/><b>API key is required to access these endpoints.</b><br/><ul><li>API Key Authentication - Each request requires a valid API key in headers or parameters</li><li>Portal-Aware - Many endpoints support portal context for multi-tenant scenarios</li><li>Service-to-Service Communication - Designed for backend-to-backend integrations</li><li>Stable &amp; Versioned - Public API versioning ensures backward compatibility</li></ul><h2>Core Features &amp; Operations</h2><ul><li><strong>Asset Management</strong> - Create, retrieve, update assets with full metadata support; manage versions and publish assets</li><li><strong>Collection Management</strong> - Create and organize collections hierarchically; retrieve collection type definitions and structures</li><li><strong>Asset Operations</strong> - Retrieve asset blobs (thumbnails, optimized, original); rotate and resize images; find similar assets using AI reverse search</li><li><strong>Image Editing</strong> - Apply transformations to images with advanced parameters (resize, crop, filter, color space, DPI, quality, depth)</li><li><strong>Asset Publishing</strong> - Publish assets to various targets (Vimeo, CDN); manage published asset information</li><li><strong>Asset Versioning</strong> - Create, restore, and manage asset versions; track version history with descriptions</li><li><strong>Asset Relations</strong> - Create and manage relationships between assets with hierarchical or standard relations; organize assets into logical groups</li><li><strong>Asset Relation Types</strong> - Retrieve relation type definitions including hierarchical, sequential, and unique-per-asset configurations</li><li><strong>Full-Text Search</strong> - Search assets and collections with advanced filtering, facets, and sorting capabilities</li><li><strong>Collection Sharing</strong> - Create shared collections with expiration dates, password protection, and download limits</li><li><strong>Quick Shares</strong> - Create quick share links for rapid asset sharing with expiration management</li><li><strong>Portals</strong> - Full portal management with authentication, custom theming, and asset filtering</li><li><strong>Secure Upload</strong> - Secure file upload endpoints with validation and SAS token generation</li><li><strong>Download Management</strong> - Create ZIP packages of assets with format specifications; track download progress</li><li><strong>Download Formats</strong> - Define and apply custom image transformations and optimizations for downloads</li><li><strong>Authentication</strong> - Generate SAS tokens for container write access; retrieve user information</li><li><strong>Configuration</strong> - Access frontend configuration values and system settings</li><li><strong>Helper Tools</strong> - Get searchable items, filterable items, user-defined lists, and static defined lists</li><li><strong>Translations</strong> - Retrieve translations for all entities in multiple languages</li><li><strong>Deleted Entities Tracking</strong> - Track deleted assets, collections, and other entities by date</li></ul><h2>Available Endpoints by Category</h2><ul><li><strong>Asset Management</strong> - /assets, /assets/{id}, /assetsupload</li><li><strong>Asset Relations</strong> - /assetrelations, /assetrelations/{id} (create, read, update, delete asset relationships)</li><li><strong>Asset Relation Types</strong> - /assetrelationtypes, /assetrelationtypes/{id} (retrieve relation type definitions and configurations)</li><li><strong>Asset Operations</strong> - /assets/{id}/blobs, /assets/{id}/collections, /assets/{id}/tocollection, /assets/{id}/download, /assets/{id}/resize, /assets/{id}/imageedit, /assets/{id}/availability</li><li><strong>Asset Publishing</strong> - /assets/{id}/publish, /assets/{id}/publish/{pid}</li><li><strong>Asset Versioning</strong> - /assets/{id}/versions, /assets/{id}/versionsupload, /assets/{id}/versions/{vNr}/restore</li><li><strong>AI Operations</strong> - /ai/reverseassetsearch (find similar assets using image)</li><li><strong>Collection Management</strong> - /collections, /collections/{id}, /collections/{id}/ancestors, /collections/{id}/descendants, /collections/{id}/previews, /collectionsbynames</li><li><strong>Collection Types</strong> - /collectiontypes, /collectiontypes/{id}, /collectiontypesitems</li><li><strong>Search</strong> - /search, /search/facet, /searchadmin/status</li><li><strong>Saved Searches</strong> - /savedsearches</li><li><strong>Collection Sharing</strong> - /shared/{id}, /shared/{id}/zip, /quickshares/{id}</li><li><strong>Secure Upload</strong> - /secureupload/{id}, /secureupload/{id}/upload</li><li><strong>Portal Management</strong> - /portals/{id}, /portals/{id}/config, /portals/{id}/zip, /portals/{id}/assetids, /portalsenhancetoken, /portalssaveuserattributes</li><li><strong>Authentication</strong> - /auth/containerwrite/{containerName}, /auth/inbox, /auth/users/{id}</li><li><strong>Download Formats</strong> - /downloadformats, /downloadformats-shared</li><li><strong>Configuration</strong> - /config/frontend</li><li><strong>Static Defined Lists</strong> - /staticdefinedlists, /staticdefinedlists/{id}</li><li><strong>User-Defined Lists</strong> - /helper/userdefinedlists</li><li><strong>Helper Tools</strong> - /helper/searchableitemnames, /helper/searchableitems, /helper/filterableitems</li><li><strong>Translations</strong> - /translations/{id}, /translations/{id}/{property}, /translations/{id}/custom/{customField}</li><li><strong>Web App Data</strong> - /webappdata/{id}, /data/collectiontype/{id}</li><li><strong>Workspace Management</strong> - /workspaces, /workspaces/{id}</li><li><strong>General</strong> - /version, /deleted, /durable/{instanceId}, /public/view, /signalr/negotiate</li></ul><h2>Typical Use Cases</h2><ul><li>E-commerce platforms - Product image management and dynamic optimization</li><li>Marketing automation - Asset distribution across channels with version control</li><li>Portal systems - Multi-tenant asset galleries with custom theming and permissions</li><li>Headless CMS integration - Content delivery with dynamic transformations</li><li>Mobile applications - Asset retrieval with mobile-optimized formats</li><li>AI-powered workflows - Reverse image search and automatic metadata generation</li><li>Asset sharing platforms - Secure sharing with expiration and password protection</li><li>Digital distribution - ZIP creation and bulk download management</li><li>Multi-language content - Translation management across all assets and collections</li><li>Real-time monitoring - Deletion tracking and version history auditing</li></ul><h2>Key Capabilities</h2><ul><li>Full CRUD operations on assets, collections, and related entities</li><li>Asset relationship management with hierarchical and standard relations</li><li>Advanced image transformation with ImageMagick integration</li><li>AI-powered reverse image search for asset discovery</li><li>Multi-language support with translation dictionaries</li><li>Granular permission control and role-based access</li><li>Portal creation with custom authentication and theming</li><li>Hierarchical collection organization with dynamic filtering</li><li>Real-time search with faceted navigation and advanced filtering</li><li>Secure sharing with expiration and password protection</li><li>Blob storage integration with SAS token generation</li><li>Comprehensive asset versioning and restoration</li><li>SignalR support for real-time notifications</li></ul><h2>Authentication &amp; Authorization</h2><p>All endpoints (except public share endpoints) require API key authentication. The API key can be provided:</p><ul><li>As query parameter: ?code=YOUR_API_KEY</li><li>As header: x-functions-key: YOUR_API_KEY</li></ul><p>Portal endpoints may have additional authentication methods (OAuth, Azure AD, Auth0, password) depending on portal configuration.</p><h2>Support</h2><p>For technical support or integration questions, contact <a href=\"mailto:support@agravity.io\">support@agravity.io</a> or visit <a href=\"https://agravity.io\">https://agravity.io</a>.</p><br/><p>Copyright © Agravity GmbH 2026. All Rights Reserved</p>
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
