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

import * as runtime from '../runtime';
import { type AgravityErrorResponse, AgravityErrorResponseFromJSON, AgravityErrorResponseToJSON } from '../models/AgravityErrorResponse';
import { type AgravityInfoResponse, AgravityInfoResponseFromJSON, AgravityInfoResponseToJSON } from '../models/AgravityInfoResponse';
import { type AvailableExportFields, AvailableExportFieldsFromJSON, AvailableExportFieldsToJSON } from '../models/AvailableExportFields';
import { type ExcelExportTableEntity, ExcelExportTableEntityFromJSON, ExcelExportTableEntityToJSON } from '../models/ExcelExportTableEntity';
import { type ExcelImportTableEntity, ExcelImportTableEntityFromJSON, ExcelImportTableEntityToJSON } from '../models/ExcelImportTableEntity';
import { type HttpAssetExportInputParameter, HttpAssetExportInputParameterFromJSON, HttpAssetExportInputParameterToJSON } from '../models/HttpAssetExportInputParameter';
import {
	type HttpRequestAvailableExportFieldsInputParameter,
	HttpRequestAvailableExportFieldsInputParameterFromJSON,
	HttpRequestAvailableExportFieldsInputParameterToJSON
} from '../models/HttpRequestAvailableExportFieldsInputParameter';

export interface HttpDataExportAssetsAsExcelRequest {
	/**
	 *
	 */
	httpAssetExportInputParameter: HttpAssetExportInputParameter;
	/**
	 * Primary language for the export.
	 */
	language?: string;
}

export interface HttpDataExportCheckStatusRequest {
	/**
	 * The ID of excel or translation export
	 */
	id: string;
}

export interface HttpDataExportItemsAsExcelRequest {
	/**
	 * Used to specify what to be retured. Valid values are: asset, workspace, collection_type and/or only certain collection types (IDs) for exporting. When providing multiple values separate it with comma (',').
	 */
	filter?: string;
}

export interface HttpDataExportTranslationsAsExcelRequest {
	/**
	 * Used to specify what to be returned. Valid values are: asset, workspace, collection_type, collection, ct_item, download_format and/or only certain collection types (IDs) for exporting. When providing multiple values separate it with comma (',').
	 */
	filter?: string;
}

export interface HttpDataExportTranslationsCancelRequest {
	/**
	 * The ID of translation export
	 */
	id: string;
}

export interface HttpDataImportAssetsAsExcelRequest {
	/**
	 * The filename of the Excel file to import (must be uploaded to the excel import container).
	 */
	fileName: string;
	/**
	 * Primary language for the import.
	 */
	language?: string;
	/**
	 * Whether to delete empty values from assets (default: false - ignore empty values).
	 */
	deleteEmptyValues?: boolean;
}

export interface HttpDataImportCheckStatusRequest {
	/**
	 * The ID of import
	 */
	id: string;
}

export interface HttpGetAvailableExportFieldsRequest {
	/**
	 *
	 */
	httpRequestAvailableExportFieldsInputParameter: HttpRequestAvailableExportFieldsInputParameter;
}

/**
 *
 */
export class DataImportExportManagementApi extends runtime.BaseAPI {
	/**
	 * Creates request options for httpDataExportAssetsAsExcel without sending the request
	 */
	async httpDataExportAssetsAsExcelRequestOpts(requestParameters: HttpDataExportAssetsAsExcelRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['httpAssetExportInputParameter'] == null) {
			throw new runtime.RequiredError('httpAssetExportInputParameter', 'Required parameter "httpAssetExportInputParameter" was null or undefined when calling httpDataExportAssetsAsExcel().');
		}

		const queryParameters: any = {};

		if (requestParameters['language'] != null) {
			queryParameters['language'] = requestParameters['language'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/data/excel/export/assets`;

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: HttpAssetExportInputParameterToJSON(requestParameters['httpAssetExportInputParameter'])
		};
	}

	/**
	 * This endpoint creates an excel export of an asset list.
	 */
	async httpDataExportAssetsAsExcelRaw(
		requestParameters: HttpDataExportAssetsAsExcelRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<ExcelExportTableEntity>> {
		const requestOptions = await this.httpDataExportAssetsAsExcelRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => ExcelExportTableEntityFromJSON(jsonValue));
	}

	/**
	 * This endpoint creates an excel export of an asset list.
	 */
	async httpDataExportAssetsAsExcel(requestParameters: HttpDataExportAssetsAsExcelRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<ExcelExportTableEntity> {
		const response = await this.httpDataExportAssetsAsExcelRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpDataExportCheckStatus without sending the request
	 */
	async httpDataExportCheckStatusRequestOpts(requestParameters: HttpDataExportCheckStatusRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpDataExportCheckStatus().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/data/excel/export/status/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint retrieves the status and if populated the url to the excel or translation export.
	 */
	async httpDataExportCheckStatusRaw(
		requestParameters: HttpDataExportCheckStatusRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<ExcelExportTableEntity>> {
		const requestOptions = await this.httpDataExportCheckStatusRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => ExcelExportTableEntityFromJSON(jsonValue));
	}

	/**
	 * This endpoint retrieves the status and if populated the url to the excel or translation export.
	 */
	async httpDataExportCheckStatus(requestParameters: HttpDataExportCheckStatusRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<ExcelExportTableEntity> {
		const response = await this.httpDataExportCheckStatusRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpDataExportItemsAsExcel without sending the request
	 */
	async httpDataExportItemsAsExcelRequestOpts(requestParameters: HttpDataExportItemsAsExcelRequest): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		if (requestParameters['filter'] != null) {
			queryParameters['filter'] = requestParameters['filter'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/data/excel/export`;

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint creates an excel export of the db
	 */
	async httpDataExportItemsAsExcelRaw(
		requestParameters: HttpDataExportItemsAsExcelRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<AgravityInfoResponse>> {
		const requestOptions = await this.httpDataExportItemsAsExcelRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AgravityInfoResponseFromJSON(jsonValue));
	}

	/**
	 * This endpoint creates an excel export of the db
	 */
	async httpDataExportItemsAsExcel(requestParameters: HttpDataExportItemsAsExcelRequest = {}, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AgravityInfoResponse> {
		const response = await this.httpDataExportItemsAsExcelRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpDataExportTranslationsAsExcel without sending the request
	 */
	async httpDataExportTranslationsAsExcelRequestOpts(requestParameters: HttpDataExportTranslationsAsExcelRequest): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		if (requestParameters['filter'] != null) {
			queryParameters['filter'] = requestParameters['filter'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/data/excel/export/translations`;

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint creates an excel export of translations of db entities
	 */
	async httpDataExportTranslationsAsExcelRaw(
		requestParameters: HttpDataExportTranslationsAsExcelRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<ExcelExportTableEntity>> {
		const requestOptions = await this.httpDataExportTranslationsAsExcelRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => ExcelExportTableEntityFromJSON(jsonValue));
	}

	/**
	 * This endpoint creates an excel export of translations of db entities
	 */
	async httpDataExportTranslationsAsExcel(
		requestParameters: HttpDataExportTranslationsAsExcelRequest = {},
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<ExcelExportTableEntity> {
		const response = await this.httpDataExportTranslationsAsExcelRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpDataExportTranslationsCancel without sending the request
	 */
	async httpDataExportTranslationsCancelRequestOpts(requestParameters: HttpDataExportTranslationsCancelRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpDataExportTranslationsCancel().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/data/excel/export/translations/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'DELETE',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint retrieves the status and if populated the url to the excel export
	 */
	async httpDataExportTranslationsCancelRaw(
		requestParameters: HttpDataExportTranslationsCancelRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<void>> {
		const requestOptions = await this.httpDataExportTranslationsCancelRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.VoidApiResponse(response);
	}

	/**
	 * This endpoint retrieves the status and if populated the url to the excel export
	 */
	async httpDataExportTranslationsCancel(requestParameters: HttpDataExportTranslationsCancelRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<void> {
		await this.httpDataExportTranslationsCancelRaw(requestParameters, initOverrides);
	}

	/**
	 * Creates request options for httpDataImportAssetsAsExcel without sending the request
	 */
	async httpDataImportAssetsAsExcelRequestOpts(requestParameters: HttpDataImportAssetsAsExcelRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['fileName'] == null) {
			throw new runtime.RequiredError('fileName', 'Required parameter "fileName" was null or undefined when calling httpDataImportAssetsAsExcel().');
		}

		const queryParameters: any = {};

		if (requestParameters['fileName'] != null) {
			queryParameters['fileName'] = requestParameters['fileName'];
		}

		if (requestParameters['language'] != null) {
			queryParameters['language'] = requestParameters['language'];
		}

		if (requestParameters['deleteEmptyValues'] != null) {
			queryParameters['deleteEmptyValues'] = requestParameters['deleteEmptyValues'];
		}

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/data/excel/import/assets`;

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint starts an excel import of assets from an uploaded Excel file.
	 */
	async httpDataImportAssetsAsExcelRaw(
		requestParameters: HttpDataImportAssetsAsExcelRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<ExcelExportTableEntity>> {
		const requestOptions = await this.httpDataImportAssetsAsExcelRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => ExcelExportTableEntityFromJSON(jsonValue));
	}

	/**
	 * This endpoint starts an excel import of assets from an uploaded Excel file.
	 */
	async httpDataImportAssetsAsExcel(requestParameters: HttpDataImportAssetsAsExcelRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<ExcelExportTableEntity> {
		const response = await this.httpDataImportAssetsAsExcelRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpDataImportCheckStatus without sending the request
	 */
	async httpDataImportCheckStatusRequestOpts(requestParameters: HttpDataImportCheckStatusRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['id'] == null) {
			throw new runtime.RequiredError('id', 'Required parameter "id" was null or undefined when calling httpDataImportCheckStatus().');
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/data/excel/import/{id}`;
		urlPath = urlPath.replace('{id}', encodeURIComponent(String(requestParameters['id'])));

		return {
			path: urlPath,
			method: 'GET',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint retrieves the status of the excel import.
	 */
	async httpDataImportCheckStatusRaw(
		requestParameters: HttpDataImportCheckStatusRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<ExcelImportTableEntity>> {
		const requestOptions = await this.httpDataImportCheckStatusRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => ExcelImportTableEntityFromJSON(jsonValue));
	}

	/**
	 * This endpoint retrieves the status of the excel import.
	 */
	async httpDataImportCheckStatus(requestParameters: HttpDataImportCheckStatusRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<ExcelImportTableEntity> {
		const response = await this.httpDataImportCheckStatusRaw(requestParameters, initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpDataImportTranslationsAsExcel without sending the request
	 */
	async httpDataImportTranslationsAsExcelRequestOpts(): Promise<runtime.RequestOpts> {
		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/data/excel/import/translations`;

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters
		};
	}

	/**
	 * This endpoint puts a excel file on the translations import blob container
	 */
	async httpDataImportTranslationsAsExcelRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<AgravityInfoResponse>> {
		const requestOptions = await this.httpDataImportTranslationsAsExcelRequestOpts();
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AgravityInfoResponseFromJSON(jsonValue));
	}

	/**
	 * This endpoint puts a excel file on the translations import blob container
	 */
	async httpDataImportTranslationsAsExcel(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AgravityInfoResponse> {
		const response = await this.httpDataImportTranslationsAsExcelRaw(initOverrides);
		return await response.value();
	}

	/**
	 * Creates request options for httpGetAvailableExportFields without sending the request
	 */
	async httpGetAvailableExportFieldsRequestOpts(requestParameters: HttpGetAvailableExportFieldsRequest): Promise<runtime.RequestOpts> {
		if (requestParameters['httpRequestAvailableExportFieldsInputParameter'] == null) {
			throw new runtime.RequiredError(
				'httpRequestAvailableExportFieldsInputParameter',
				'Required parameter "httpRequestAvailableExportFieldsInputParameter" was null or undefined when calling httpGetAvailableExportFields().'
			);
		}

		const queryParameters: any = {};

		const headerParameters: runtime.HTTPHeaders = {};

		headerParameters['Content-Type'] = 'application/json';

		if (this.configuration && this.configuration.accessToken) {
			// oauth required
			headerParameters['Authorization'] = await this.configuration.accessToken('msal_auth', ['api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation']);
		}

		let urlPath = `/data/excel/export/assets/fields`;

		return {
			path: urlPath,
			method: 'POST',
			headers: headerParameters,
			query: queryParameters,
			body: HttpRequestAvailableExportFieldsInputParameterToJSON(requestParameters['httpRequestAvailableExportFieldsInputParameter'])
		};
	}

	/**
	 * This endpoint gets available fields for asset export selection
	 */
	async httpGetAvailableExportFieldsRaw(
		requestParameters: HttpGetAvailableExportFieldsRequest,
		initOverrides?: RequestInit | runtime.InitOverrideFunction
	): Promise<runtime.ApiResponse<AvailableExportFields>> {
		const requestOptions = await this.httpGetAvailableExportFieldsRequestOpts(requestParameters);
		const response = await this.request(requestOptions, initOverrides);

		return new runtime.JSONApiResponse(response, (jsonValue) => AvailableExportFieldsFromJSON(jsonValue));
	}

	/**
	 * This endpoint gets available fields for asset export selection
	 */
	async httpGetAvailableExportFields(requestParameters: HttpGetAvailableExportFieldsRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<AvailableExportFields> {
		const response = await this.httpGetAvailableExportFieldsRaw(requestParameters, initOverrides);
		return await response.value();
	}
}
