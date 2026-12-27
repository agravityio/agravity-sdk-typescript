# @agravity/ts-public@12.0.5

A TypeScript SDK client for the localhost API.

## Usage

First, install the SDK from npm.

```bash
npm install @agravity/ts-public --save
```

Next, try it out.


```ts
import {
  Configuration,
  PublicAIOperationsApi,
} from '@agravity/ts-public';
import type { HttpReverseAssetSearchRequest } from '@agravity/ts-public';

async function example() {
  console.log("🚀 Testing @agravity/ts-public SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: function_key
    apiKey: "YOUR API KEY",
  });
  const api = new PublicAIOperationsApi(config);

  const body = {
    // string | The requested language of the response. If not matching it falls back to default language. (optional)
    acceptLanguage: acceptLanguage_example,
    // string (optional)
    name: name_example,
    // string (optional)
    collectionid: collectionid_example,
    // Blob (optional)
    file: BINARY_DATA_HERE,
    // string (optional)
    filename: filename_example,
    // string (optional)
    previewof: previewof_example,
    // string (optional)
    id: id_example,
  } satisfies HttpReverseAssetSearchRequest;

  try {
    const data = await api.httpReverseAssetSearch(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```


## Documentation

### API Endpoints

All URIs are relative to *http://localhost:7072/api*

| Class | Method | HTTP request | Description
| ----- | ------ | ------------ | -------------
*PublicAIOperationsApi* | [**httpReverseAssetSearch**](docs/PublicAIOperationsApi.md#httpreverseassetsearch) | **POST** /ai/reverseassetsearch | 
*PublicAssetManagementApi* | [**httpAssetUploadFile**](docs/PublicAssetManagementApi.md#httpassetuploadfile) | **POST** /assetsupload | 
*PublicAssetManagementApi* | [**httpAssetsBulkDeleteUpdate**](docs/PublicAssetManagementApi.md#httpassetsbulkdeleteupdate) | **DELETE** /assetsbulkupdate | 
*PublicAssetManagementApi* | [**httpAssetsBulkPostUpdate**](docs/PublicAssetManagementApi.md#httpassetsbulkpostupdate) | **POST** /assetsbulkupdate | 
*PublicAssetManagementApi* | [**httpAssetsBulkPutUpdate**](docs/PublicAssetManagementApi.md#httpassetsbulkputupdate) | **PUT** /assetsbulkupdate | 
*PublicAssetManagementApi* | [**httpAssetsCreate**](docs/PublicAssetManagementApi.md#httpassetscreate) | **POST** /assets | 
*PublicAssetManagementApi* | [**httpAssetsDeleteById**](docs/PublicAssetManagementApi.md#httpassetsdeletebyid) | **DELETE** /assets/{id} | 
*PublicAssetManagementApi* | [**httpAssetsGet**](docs/PublicAssetManagementApi.md#httpassetsget) | **GET** /assets | 
*PublicAssetManagementApi* | [**httpAssetsGetById**](docs/PublicAssetManagementApi.md#httpassetsgetbyid) | **GET** /assets/{id} | 
*PublicAssetManagementApi* | [**httpPublicAssetsUpdateById**](docs/PublicAssetManagementApi.md#httppublicassetsupdatebyid) | **POST** /assets/{id} | 
*PublicAssetOperationsApi* | [**httpAssetImageEdit**](docs/PublicAssetOperationsApi.md#httpassetimageedit) | **GET** /assets/{id}/imageedit | 
*PublicAssetOperationsApi* | [**httpAssetResize**](docs/PublicAssetOperationsApi.md#httpassetresize) | **GET** /assets/{id}/resize | 
*PublicAssetOperationsApi* | [**httpAssetToCollection**](docs/PublicAssetOperationsApi.md#httpassettocollection) | **POST** /assets/{id}/tocollection | 
*PublicAssetOperationsApi* | [**httpGetAssetBlob**](docs/PublicAssetOperationsApi.md#httpgetassetblob) | **GET** /assets/{id}/blobs | 
*PublicAssetOperationsApi* | [**httpGetAssetCollectionsById**](docs/PublicAssetOperationsApi.md#httpgetassetcollectionsbyid) | **GET** /assets/{id}/collections | 
*PublicAssetOperationsApi* | [**httpGetAssetDownload**](docs/PublicAssetOperationsApi.md#httpgetassetdownload) | **GET** /assets/{id}/download | 
*PublicAssetOperationsApi* | [**httpGetAssetRelationsById**](docs/PublicAssetOperationsApi.md#httpgetassetrelationsbyid) | **GET** /assets/{id}/relations | 
*PublicAssetOperationsApi* | [**httpGetAssetView**](docs/PublicAssetOperationsApi.md#httpgetassetview) | **GET** /assets/{id}/view | 
*PublicAssetOperationsApi* | [**httpGetSharedAssetBlob**](docs/PublicAssetOperationsApi.md#httpgetsharedassetblob) | **GET** /assets/{id}/blob | 
*PublicAssetOperationsApi* | [**httpImageDynamicEdit**](docs/PublicAssetOperationsApi.md#httpimagedynamicedit) | **POST** /assets/{id}/imageedit | 
*PublicAssetOperationsApi* | [**httpImageDynamicGetFromDownloadId**](docs/PublicAssetOperationsApi.md#httpimagedynamicgetfromdownloadid) | **GET** /assets/{id}/imageedit/{download_format_id} | 
*PublicAssetOperationsApi* | [**httpPutAssetAvailability**](docs/PublicAssetOperationsApi.md#httpputassetavailability) | **PUT** /assets/{id}/availability | 
*PublicAssetPublishingApi* | [**httpPublishedAssetsCreate**](docs/PublicAssetPublishingApi.md#httppublishedassetscreate) | **POST** /assets/{id}/publish | 
*PublicAssetPublishingApi* | [**httpPublishedAssetsGet**](docs/PublicAssetPublishingApi.md#httppublishedassetsget) | **GET** /assets/{id}/publish | 
*PublicAssetPublishingApi* | [**httpPublishedAssetsGetById**](docs/PublicAssetPublishingApi.md#httppublishedassetsgetbyid) | **GET** /assets/{id}/publish/{pid} | 
*PublicAssetRelationManagementApi* | [**httpAssetRelationCreate**](docs/PublicAssetRelationManagementApi.md#httpassetrelationcreate) | **POST** /assetrelations | 
*PublicAssetRelationManagementApi* | [**httpAssetRelationDeleteById**](docs/PublicAssetRelationManagementApi.md#httpassetrelationdeletebyid) | **DELETE** /assetrelations/{id} | 
*PublicAssetRelationManagementApi* | [**httpAssetRelationGetAll**](docs/PublicAssetRelationManagementApi.md#httpassetrelationgetall) | **GET** /assetrelations | 
*PublicAssetRelationManagementApi* | [**httpAssetRelationGetById**](docs/PublicAssetRelationManagementApi.md#httpassetrelationgetbyid) | **GET** /assetrelations/{id} | 
*PublicAssetRelationManagementApi* | [**httpAssetRelationUpdateById**](docs/PublicAssetRelationManagementApi.md#httpassetrelationupdatebyid) | **POST** /assetrelations/{id} | 
*PublicAssetRelationTypeManagementApi* | [**httpAssetRelationTypeGetAll**](docs/PublicAssetRelationTypeManagementApi.md#httpassetrelationtypegetall) | **GET** /assetrelationtypes | 
*PublicAssetRelationTypeManagementApi* | [**httpAssetRelationTypeGetById**](docs/PublicAssetRelationTypeManagementApi.md#httpassetrelationtypegetbyid) | **GET** /assetrelationtypes/{id} | 
*PublicAssetVersioningApi* | [**httpAssetCreateUploadVersion**](docs/PublicAssetVersioningApi.md#httpassetcreateuploadversion) | **POST** /assets/{id}/versionsupload | 
*PublicAssetVersioningApi* | [**httpAssetCreateVersion**](docs/PublicAssetVersioningApi.md#httpassetcreateversion) | **POST** /assets/{id}/versions | 
*PublicAssetVersioningApi* | [**httpDeleteVersionedAssetsById**](docs/PublicAssetVersioningApi.md#httpdeleteversionedassetsbyid) | **DELETE** /assets/{id}/versions/{vNr} | 
*PublicAssetVersioningApi* | [**httpGetVersionedAssetBlobById**](docs/PublicAssetVersioningApi.md#httpgetversionedassetblobbyid) | **GET** /assets/{id}/versions/{vNr}/blobs | 
*PublicAssetVersioningApi* | [**httpRestoreVersionedAssetsById**](docs/PublicAssetVersioningApi.md#httprestoreversionedassetsbyid) | **POST** /assets/{id}/versions/{vNr}/restore | 
*PublicAssetVersioningApi* | [**httpUpdateVersionedAssetsById**](docs/PublicAssetVersioningApi.md#httpupdateversionedassetsbyid) | **POST** /assets/{id}/versions/{vNr} | 
*PublicAssetVersioningApi* | [**httpVersionedAssetsGet**](docs/PublicAssetVersioningApi.md#httpversionedassetsget) | **GET** /assets/{id}/versions | 
*PublicAuthenticationManagementApi* | [**httpAuthGetAgravityUserById**](docs/PublicAuthenticationManagementApi.md#httpauthgetagravityuserbyid) | **GET** /auth/users/{id} | 
*PublicAuthenticationManagementApi* | [**httpAuthGetContainerWriteSasToken**](docs/PublicAuthenticationManagementApi.md#httpauthgetcontainerwritesastoken) | **GET** /auth/containerwrite/{containerName} | 
*PublicAuthenticationManagementApi* | [**httpAuthGetInboxContainerWriteSasToken**](docs/PublicAuthenticationManagementApi.md#httpauthgetinboxcontainerwritesastoken) | **GET** /auth/inbox | 
*PublicCollectionManagementApi* | [**httpCollectionsCreate**](docs/PublicCollectionManagementApi.md#httpcollectionscreate) | **POST** /collections | 
*PublicCollectionManagementApi* | [**httpCollectionsGet**](docs/PublicCollectionManagementApi.md#httpcollectionsget) | **GET** /collections | 
*PublicCollectionManagementApi* | [**httpCollectionsGetById**](docs/PublicCollectionManagementApi.md#httpcollectionsgetbyid) | **GET** /collections/{id} | 
*PublicCollectionManagementApi* | [**httpCollectionsGetDescendantsTreeOfId**](docs/PublicCollectionManagementApi.md#httpcollectionsgetdescendantstreeofid) | **GET** /collections/{id}/descendants | 
*PublicCollectionManagementApi* | [**httpCollectionsGetTreeAncestorsOfId**](docs/PublicCollectionManagementApi.md#httpcollectionsgettreeancestorsofid) | **GET** /collections/{id}/ancestors | 
*PublicCollectionManagementApi* | [**httpGetCollectionPreviewsById**](docs/PublicCollectionManagementApi.md#httpgetcollectionpreviewsbyid) | **GET** /collections/{id}/previews | 
*PublicCollectionManagementApi* | [**httpPublicCollectionsDeleteById**](docs/PublicCollectionManagementApi.md#httppubliccollectionsdeletebyid) | **DELETE** /collections/{id} | 
*PublicCollectionManagementApi* | [**httpPublicCollectionsUpdateById**](docs/PublicCollectionManagementApi.md#httppubliccollectionsupdatebyid) | **POST** /collections/{id} | 
*PublicCollectionManagementApi* | [**httpPublicPostCollectionsGetByNames**](docs/PublicCollectionManagementApi.md#httppublicpostcollectionsgetbynames) | **POST** /collectionsbynames | 
*PublicCollectionSecureUploadApi* | [**httpSecureUploadEntityCheckById**](docs/PublicCollectionSecureUploadApi.md#httpsecureuploadentitycheckbyid) | **GET** /secureupload/{id} | 
*PublicCollectionSecureUploadApi* | [**httpSecureUploadFileById**](docs/PublicCollectionSecureUploadApi.md#httpsecureuploadfilebyid) | **POST** /secureupload/{id}/upload | 
*PublicCollectionTypeItemManagementApi* | [**httpCollTypeItemsGetAll**](docs/PublicCollectionTypeItemManagementApi.md#httpcolltypeitemsgetall) | **GET** /colltypeitems | 
*PublicCollectionTypeItemManagementApi* | [**httpCollTypeItemsGetById**](docs/PublicCollectionTypeItemManagementApi.md#httpcolltypeitemsgetbyid) | **GET** /colltypeitems/{id} | 
*PublicCollectionTypeItemManagementApi* | [**httpItemGroupsGetAll**](docs/PublicCollectionTypeItemManagementApi.md#httpitemgroupsgetall) | **GET** /itemgroups | 
*PublicCollectionTypeItemManagementApi* | [**httpItemGroupsGetById**](docs/PublicCollectionTypeItemManagementApi.md#httpitemgroupsgetbyid) | **GET** /itemgroups/{id} | 
*PublicCollectionTypeManagementApi* | [**httpCollectionTypesGet**](docs/PublicCollectionTypeManagementApi.md#httpcollectiontypesget) | **GET** /collectiontypes | 
*PublicCollectionTypeManagementApi* | [**httpCollectionTypesGetById**](docs/PublicCollectionTypeManagementApi.md#httpcollectiontypesgetbyid) | **GET** /collectiontypes/{id} | 
*PublicCollectionTypeManagementApi* | [**httpGetCollectionTypeItems**](docs/PublicCollectionTypeManagementApi.md#httpgetcollectiontypeitems) | **GET** /collectiontypesitems | 
*PublicConfigurationManagementApi* | [**httpConfigGetFrontendAll**](docs/PublicConfigurationManagementApi.md#httpconfiggetfrontendall) | **GET** /config/frontend | 
*PublicDownloadFormatManagementApi* | [**httpDownloadFormatsGetAll**](docs/PublicDownloadFormatManagementApi.md#httpdownloadformatsgetall) | **GET** /downloadformats | 
*PublicDownloadFormatManagementApi* | [**httpDownloadFormatsGetAllFromShared**](docs/PublicDownloadFormatManagementApi.md#httpdownloadformatsgetallfromshared) | **GET** /downloadformats-shared | 
*PublicEndpointsApi* | [**httpAssetGetBlobDownload**](docs/PublicEndpointsApi.md#httpassetgetblobdownload) | **GET** /public/download | 
*PublicEndpointsApi* | [**httpAssetGetViewForPortal**](docs/PublicEndpointsApi.md#httpassetgetviewforportal) | **GET** /public/view | 
*PublicGeneralManagementApi* | [**httpAgravityVersionInfo**](docs/PublicGeneralManagementApi.md#httpagravityversioninfo) | **GET** /version | 
*PublicGeneralManagementApi* | [**httpGetDeletedEntities**](docs/PublicGeneralManagementApi.md#httpgetdeletedentities) | **GET** /deleted | 
*PublicGeneralManagementApi* | [**httpTriggerDurableContinue**](docs/PublicGeneralManagementApi.md#httptriggerdurablecontinue) | **GET** /durable/{instanceId} | 
*PublicGeneralManagementApi* | [**httpTriggerDurableScchTrainingDone**](docs/PublicGeneralManagementApi.md#httptriggerdurablescchtrainingdone) | **GET** /durable/scch/{instanceId} | 
*PublicHelperToolsApi* | [**httpGetAllUserDefinedLists**](docs/PublicHelperToolsApi.md#httpgetalluserdefinedlists) | **GET** /helper/userdefinedlists | 
*PublicHelperToolsApi* | [**httpGetAllowedFilterableItems**](docs/PublicHelperToolsApi.md#httpgetallowedfilterableitems) | **GET** /helper/filterableitems | 
*PublicHelperToolsApi* | [**httpGetAllowedSearchableItemNames**](docs/PublicHelperToolsApi.md#httpgetallowedsearchableitemnames) | **GET** /helper/searchableitemnames | 
*PublicHelperToolsApi* | [**httpGetAllowedSearchableItems**](docs/PublicHelperToolsApi.md#httpgetallowedsearchableitems) | **GET** /helper/searchableitems | 
*PublicHelperToolsApi* | [**httpPatchUpdateCachedUserDefinedLists**](docs/PublicHelperToolsApi.md#httppatchupdatecacheduserdefinedlists) | **PATCH** /helper/userdefinedlists | 
*PublicPortalManagementApi* | [**httpPortalGetAllAssetIdsById**](docs/PublicPortalManagementApi.md#httpportalgetallassetidsbyid) | **GET** /portals/{id}/assetids | 
*PublicPortalManagementApi* | [**httpPortalGetStatusZipById**](docs/PublicPortalManagementApi.md#httpportalgetstatuszipbyid) | **GET** /portals/{id}/zip/{zipId} | 
*PublicPortalManagementApi* | [**httpPortalRequestZipById**](docs/PublicPortalManagementApi.md#httpportalrequestzipbyid) | **POST** /portals/{id}/zip | 
*PublicPortalManagementApi* | [**httpPortalsConfigurationGetById**](docs/PublicPortalManagementApi.md#httpportalsconfigurationgetbyid) | **GET** /portals/{id}/config | 
*PublicPortalManagementApi* | [**httpPortalsEnhanceToken**](docs/PublicPortalManagementApi.md#httpportalsenhancetoken) | **POST** /portalsenhancetoken | 
*PublicPortalManagementApi* | [**httpPortalsGetById**](docs/PublicPortalManagementApi.md#httpportalsgetbyid) | **GET** /portals/{id} | 
*PublicPortalManagementApi* | [**httpPortalsSavePortalUserAttributes**](docs/PublicPortalManagementApi.md#httpportalssaveportaluserattributes) | **POST** /portalssaveuserattributes | 
*PublicPublishingApi* | [**httpPublishedAssetsGetAll**](docs/PublicPublishingApi.md#httppublishedassetsgetall) | **GET** /publish | 
*PublicSavedSearchApi* | [**httpSavedSearchesGetAll**](docs/PublicSavedSearchApi.md#httpsavedsearchesgetall) | **GET** /savedsearches | 
*PublicSearchManagementApi* | [**httpGetSearchFacetByName**](docs/PublicSearchManagementApi.md#httpgetsearchfacetbyname) | **GET** /search/facet | 
*PublicSearchManagementApi* | [**httpGlobalSearch**](docs/PublicSearchManagementApi.md#httpglobalsearch) | **GET** /search | 
*PublicSearchManagementApi* | [**httpGlobalSearchPost**](docs/PublicSearchManagementApi.md#httpglobalsearchpost) | **POST** /search | 
*PublicSearchManagementApi* | [**httpSearchAdminGetStatus**](docs/PublicSearchManagementApi.md#httpsearchadmingetstatus) | **GET** /searchadmin/status | 
*PublicSharingManagementApi* | [**httpQuickShareGetById**](docs/PublicSharingManagementApi.md#httpquicksharegetbyid) | **GET** /quickshares/{id} | 
*PublicSharingManagementApi* | [**httpSharedCollectionsGetById**](docs/PublicSharingManagementApi.md#httpsharedcollectionsgetbyid) | **GET** /shared/{id} | 
*PublicSharingManagementApi* | [**httpSharedCollectionsGetStatusZipById**](docs/PublicSharingManagementApi.md#httpsharedcollectionsgetstatuszipbyid) | **GET** /shared/{id}/zip/{zipId} | 
*PublicSharingManagementApi* | [**httpSharedCollectionsRequestZipById**](docs/PublicSharingManagementApi.md#httpsharedcollectionsrequestzipbyid) | **POST** /shared/{id}/zip | 
*PublicSignalRConnectionManagementApi* | [**httpSignalRNegotiate**](docs/PublicSignalRConnectionManagementApi.md#httpsignalrnegotiate) | **POST** /signalr/negotiate | 
*PublicStaticDefinedListManagementApi* | [**httpStaticDefinedListsGetAll**](docs/PublicStaticDefinedListManagementApi.md#httpstaticdefinedlistsgetall) | **GET** /staticdefinedlists | 
*PublicStaticDefinedListManagementApi* | [**httpStaticDefinedListsGetById**](docs/PublicStaticDefinedListManagementApi.md#httpstaticdefinedlistsgetbyid) | **GET** /staticdefinedlists/{id} | 
*PublicStaticDefinedListManagementApi* | [**httpStaticDefinedListsUpdateById**](docs/PublicStaticDefinedListManagementApi.md#httpstaticdefinedlistsupdatebyid) | **POST** /staticdefinedlists/{id} | 
*PublicTranslationManagementApi* | [**httpTranslationsById**](docs/PublicTranslationManagementApi.md#httptranslationsbyid) | **GET** /translations/{id} | 
*PublicTranslationManagementApi* | [**httpTranslationsByIdFilterByCustomField**](docs/PublicTranslationManagementApi.md#httptranslationsbyidfilterbycustomfield) | **GET** /translations/{id}/custom/{customField} | 
*PublicTranslationManagementApi* | [**httpTranslationsByIdFilterByProperty**](docs/PublicTranslationManagementApi.md#httptranslationsbyidfilterbyproperty) | **GET** /translations/{id}/{property} | 
*PublicWebAppDataApi* | [**httpGetDataCollectionType**](docs/PublicWebAppDataApi.md#httpgetdatacollectiontype) | **GET** /data/collectiontype/{id} | 
*PublicWebAppDataApi* | [**httpGetWebAppData**](docs/PublicWebAppDataApi.md#httpgetwebappdata) | **GET** /webappdata/{id} | 
*PublicWorkspaceManagementApi* | [**httpWorkspacesGet**](docs/PublicWorkspaceManagementApi.md#httpworkspacesget) | **GET** /workspaces | 
*PublicWorkspaceManagementApi* | [**httpWorkspacesGetById**](docs/PublicWorkspaceManagementApi.md#httpworkspacesgetbyid) | **GET** /workspaces/{id} | 


### Models

- [AgravityErrorResponse](docs/AgravityErrorResponse.md)
- [AgravityInfoResponse](docs/AgravityInfoResponse.md)
- [AgravityUser](docs/AgravityUser.md)
- [AgravityUserOnlineStatus](docs/AgravityUserOnlineStatus.md)
- [AgravityVersion](docs/AgravityVersion.md)
- [AllWebAppData](docs/AllWebAppData.md)
- [Asset](docs/Asset.md)
- [AssetAvailability](docs/AssetAvailability.md)
- [AssetBlob](docs/AssetBlob.md)
- [AssetBlobC2pa](docs/AssetBlobC2pa.md)
- [AssetBulkUpdate](docs/AssetBulkUpdate.md)
- [AssetCheckout](docs/AssetCheckout.md)
- [AssetIconRule](docs/AssetIconRule.md)
- [AssetIdFormat](docs/AssetIdFormat.md)
- [AssetPageResult](docs/AssetPageResult.md)
- [AssetRelation](docs/AssetRelation.md)
- [AssetRelationType](docs/AssetRelationType.md)
- [AzSearchOptions](docs/AzSearchOptions.md)
- [CollTypeItem](docs/CollTypeItem.md)
- [CollTypeItemRef](docs/CollTypeItemRef.md)
- [Collection](docs/Collection.md)
- [CollectionType](docs/CollectionType.md)
- [CollectionUDL](docs/CollectionUDL.md)
- [CollectionUDLListEntity](docs/CollectionUDLListEntity.md)
- [CollectionUDLReference](docs/CollectionUDLReference.md)
- [CreateSftpUserResult](docs/CreateSftpUserResult.md)
- [CustomClaimsProviderResponseActionAttributeCollectionSubmit](docs/CustomClaimsProviderResponseActionAttributeCollectionSubmit.md)
- [CustomClaimsProviderResponseActionTokenIssuanceStart](docs/CustomClaimsProviderResponseActionTokenIssuanceStart.md)
- [CustomClaimsProviderResponseClaims](docs/CustomClaimsProviderResponseClaims.md)
- [CustomClaimsProviderResponseContentAttributeCollectionSubmit](docs/CustomClaimsProviderResponseContentAttributeCollectionSubmit.md)
- [CustomClaimsProviderResponseContentTokenIssuanceStart](docs/CustomClaimsProviderResponseContentTokenIssuanceStart.md)
- [CustomClaimsProviderResponseDataAttributeCollectionSubmit](docs/CustomClaimsProviderResponseDataAttributeCollectionSubmit.md)
- [CustomClaimsProviderResponseDataTokenIssuanceStart](docs/CustomClaimsProviderResponseDataTokenIssuanceStart.md)
- [DataResult](docs/DataResult.md)
- [DeletedEntities](docs/DeletedEntities.md)
- [DistZipResponse](docs/DistZipResponse.md)
- [DownloadFormat](docs/DownloadFormat.md)
- [DownloadZipRequest](docs/DownloadZipRequest.md)
- [DownloadZipStatus](docs/DownloadZipStatus.md)
- [DynamicImageOperation](docs/DynamicImageOperation.md)
- [EntityId](docs/EntityId.md)
- [EntityIdName](docs/EntityIdName.md)
- [EntityListResult](docs/EntityListResult.md)
- [EntityNamesRequest](docs/EntityNamesRequest.md)
- [FrontendAppConfig](docs/FrontendAppConfig.md)
- [GroupAllAppData](docs/GroupAllAppData.md)
- [ItemGroup](docs/ItemGroup.md)
- [MoveCollectionBody](docs/MoveCollectionBody.md)
- [PermissionEntity](docs/PermissionEntity.md)
- [Portal](docs/Portal.md)
- [PortalAuthentication](docs/PortalAuthentication.md)
- [PortalConfiguration](docs/PortalConfiguration.md)
- [PortalFields](docs/PortalFields.md)
- [PortalLinks](docs/PortalLinks.md)
- [PortalTheme](docs/PortalTheme.md)
- [PortalUserContext](docs/PortalUserContext.md)
- [PublishEntity](docs/PublishEntity.md)
- [PublishedAsset](docs/PublishedAsset.md)
- [QuickShareFull](docs/QuickShareFull.md)
- [RelatedAsset](docs/RelatedAsset.md)
- [SasToken](docs/SasToken.md)
- [SavedSearch](docs/SavedSearch.md)
- [SearchAdminDataSourceStatus](docs/SearchAdminDataSourceStatus.md)
- [SearchAdminIndexStatus](docs/SearchAdminIndexStatus.md)
- [SearchAdminIndexerLastRun](docs/SearchAdminIndexerLastRun.md)
- [SearchAdminIndexerStatus](docs/SearchAdminIndexerStatus.md)
- [SearchAdminSkillStatus](docs/SearchAdminSkillStatus.md)
- [SearchAdminStatistics](docs/SearchAdminStatistics.md)
- [SearchAdminStatus](docs/SearchAdminStatus.md)
- [SearchFacet](docs/SearchFacet.md)
- [SearchFacetEntity](docs/SearchFacetEntity.md)
- [SearchResult](docs/SearchResult.md)
- [SearchableItem](docs/SearchableItem.md)
- [SecureUploadEntity](docs/SecureUploadEntity.md)
- [SharedAllowedFormat](docs/SharedAllowedFormat.md)
- [SharedAsset](docs/SharedAsset.md)
- [SharedCollectionFull](docs/SharedCollectionFull.md)
- [SignalRConnectionInfo](docs/SignalRConnectionInfo.md)
- [StaticDefinedList](docs/StaticDefinedList.md)
- [VersionEntity](docs/VersionEntity.md)
- [VersionedAsset](docs/VersionedAsset.md)
- [WhereParam](docs/WhereParam.md)
- [Workspace](docs/Workspace.md)

### Authorization


Authentication schemes defined for the API:
<a id="function_key"></a>
#### function_key


- **Type**: API key
- **API key parameter name**: `x-functions-key`
- **Location**: HTTP header

## About

This TypeScript SDK client supports the [Fetch API](https://fetch.spec.whatwg.org/)
and is automatically generated by the
[OpenAPI Generator](https://openapi-generator.tech) project:

- API version: `12.0.5`
- Package version: `12.0.5`
- Generator version: `7.25.0`
- Build package: `org.openapitools.codegen.languages.TypeScriptFetchClientCodegen`

The generated npm module supports the following:

- Environments
  * Node.js
  * Webpack
  * Browserify
- Language levels
  * ES5 - you must have a Promises/A+ library installed
  * ES6
- Module systems
  * CommonJS
  * ES6 module system

For more information, please visit [https://agravity.io](https://agravity.io)

## Development

### Building

To build the TypeScript source code, you need to have Node.js and npm installed.
After cloning the repository, navigate to the project directory and run:

```bash
npm install
npm run build
```

### Publishing

Once you've built the package, you can publish it to npm:

```bash
npm publish
```

## License

[]()
