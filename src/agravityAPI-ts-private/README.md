# @agravity/ts-private@12.0.5

A TypeScript SDK client for the localhost API.

## Usage

First, install the SDK from npm.

```bash
npm install @agravity/ts-private --save
```

Next, try it out.


```ts
import {
  Configuration,
  AIOperationsApi,
} from '@agravity/ts-private';
import type { HttpAISettingsGetRequest } from '@agravity/ts-private';

async function example() {
  console.log("🚀 Testing @agravity/ts-private SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: msal_auth implicit
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new AIOperationsApi(config);

  try {
    const data = await api.httpAISettingsGet();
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

All URIs are relative to *http://localhost:7071/api*

| Class | Method | HTTP request | Description
| ----- | ------ | ------------ | -------------
*AIOperationsApi* | [**httpAISettingsGet**](docs/AIOperationsApi.md#httpaisettingsget) | **GET** /aisettings | 
*AIOperationsApi* | [**httpAISettingsPut**](docs/AIOperationsApi.md#httpaisettingsput) | **PUT** /aisettings | 
*AIOperationsApi* | [**httpDeleteAssetAIFieldGeneration**](docs/AIOperationsApi.md#httpdeleteassetaifieldgeneration) | **DELETE** /ai/fieldgeneration | 
*AIOperationsApi* | [**httpGetAIAssetById**](docs/AIOperationsApi.md#httpgetaiassetbyid) | **GET** /ai/assets/{id}/aiasset | 
*AIOperationsApi* | [**httpGetAIAssetStatusById**](docs/AIOperationsApi.md#httpgetaiassetstatusbyid) | **GET** /ai/assetsstatus/{id} | 
*AIOperationsApi* | [**httpGetAIAssetTranscriptTranslationById**](docs/AIOperationsApi.md#httpgetaiassettranscripttranslationbyid) | **GET** /ai/assets/{id}/transcript/translation/{language} | 
*AIOperationsApi* | [**httpGetAIModels**](docs/AIOperationsApi.md#httpgetaimodels) | **GET** /ai/models | 
*AIOperationsApi* | [**httpPatchAiAssets**](docs/AIOperationsApi.md#httppatchaiassets) | **PATCH** /ai/assets | 
*AIOperationsApi* | [**httpReverseAssetSearch**](docs/AIOperationsApi.md#httpreverseassetsearch) | **POST** /ai/reverseassetsearch | 
*AIOperationsApi* | [**httpSimilarAssets**](docs/AIOperationsApi.md#httpsimilarassets) | **GET** /ai/assets/{id}/similar | 
*AIOperationsApi* | [**httpTryAIFieldGenerationPost**](docs/AIOperationsApi.md#httptryaifieldgenerationpost) | **POST** /ai/fieldgeneration/{id}/{fieldName} | 
*AIOperationsApi* | [**httpUpdateAIAsset**](docs/AIOperationsApi.md#httpupdateaiasset) | **POST** /ai/assets/{id} | 
*AnalyticsManagementApi* | [**httpReportingAnalyticsCreateTestFixture**](docs/AnalyticsManagementApi.md#httpreportinganalyticscreatetestfixture) | **POST** /analytics/reporting/test-fixture | 
*AnalyticsManagementApi* | [**httpReportingAnalyticsExecute**](docs/AnalyticsManagementApi.md#httpreportinganalyticsexecute) | **POST** /analytics/reporting | 
*AnalyticsManagementApi* | [**httpReportingAnalyticsGetMetrics**](docs/AnalyticsManagementApi.md#httpreportinganalyticsgetmetrics) | **GET** /analytics/reporting/metrics | 
*AssetIconRuleManagementApi* | [**httpAssetIconRuleCreate**](docs/AssetIconRuleManagementApi.md#httpasseticonrulecreate) | **POST** /asseticonrules | 
*AssetIconRuleManagementApi* | [**httpAssetIconRuleDeleteById**](docs/AssetIconRuleManagementApi.md#httpasseticonruledeletebyid) | **DELETE** /asseticonrules/{id} | 
*AssetIconRuleManagementApi* | [**httpAssetIconRuleUpdateById**](docs/AssetIconRuleManagementApi.md#httpasseticonruleupdatebyid) | **POST** /asseticonrules/{id} | 
*AssetIconRuleManagementApi* | [**httpAssetIconRulesGetAll**](docs/AssetIconRuleManagementApi.md#httpasseticonrulesgetall) | **GET** /asseticonrules | 
*AssetIconRuleManagementApi* | [**httpAssetIconRulesGetById**](docs/AssetIconRuleManagementApi.md#httpasseticonrulesgetbyid) | **GET** /asseticonrules/{id} | 
*AssetManagementApi* | [**httpAssetUploadFile**](docs/AssetManagementApi.md#httpassetuploadfile) | **POST** /assetsupload | 
*AssetManagementApi* | [**httpAssetsBulkDeleteUpdate**](docs/AssetManagementApi.md#httpassetsbulkdeleteupdate) | **DELETE** /assetsbulkupdate | 
*AssetManagementApi* | [**httpAssetsBulkPostUpdate**](docs/AssetManagementApi.md#httpassetsbulkpostupdate) | **POST** /assetsbulkupdate | 
*AssetManagementApi* | [**httpAssetsBulkPutUpdate**](docs/AssetManagementApi.md#httpassetsbulkputupdate) | **PUT** /assetsbulkupdate | 
*AssetManagementApi* | [**httpAssetsCreate**](docs/AssetManagementApi.md#httpassetscreate) | **POST** /assets | 
*AssetManagementApi* | [**httpAssetsDeleteAll**](docs/AssetManagementApi.md#httpassetsdeleteall) | **DELETE** /assets | 
*AssetManagementApi* | [**httpAssetsDeleteById**](docs/AssetManagementApi.md#httpassetsdeletebyid) | **DELETE** /assets/{id} | 
*AssetManagementApi* | [**httpAssetsGet**](docs/AssetManagementApi.md#httpassetsget) | **GET** /assets | 
*AssetManagementApi* | [**httpAssetsGetById**](docs/AssetManagementApi.md#httpassetsgetbyid) | **GET** /assets/{id} | 
*AssetManagementApi* | [**httpAssetsUpdateById**](docs/AssetManagementApi.md#httpassetsupdatebyid) | **POST** /assets/{id} | 
*AssetOperationsApi* | [**httpAssetBulkCheckoutToggle**](docs/AssetOperationsApi.md#httpassetbulkcheckouttoggle) | **PUT** /assets/checkout/bulk | 
*AssetOperationsApi* | [**httpAssetCheckoutToggle**](docs/AssetOperationsApi.md#httpassetcheckouttoggle) | **PUT** /assets/{id}/checkout | 
*AssetOperationsApi* | [**httpAssetImageEdit**](docs/AssetOperationsApi.md#httpassetimageedit) | **GET** /assets/{id}/imageedit | 
*AssetOperationsApi* | [**httpAssetImageRotateClockwise**](docs/AssetOperationsApi.md#httpassetimagerotateclockwise) | **POST** /assets/{id}/rotate | 
*AssetOperationsApi* | [**httpAssetResize**](docs/AssetOperationsApi.md#httpassetresize) | **GET** /assets/{id}/resize | 
*AssetOperationsApi* | [**httpAssetToCollection**](docs/AssetOperationsApi.md#httpassettocollection) | **POST** /assets/{id}/tocollection | 
*AssetOperationsApi* | [**httpAssetsToCollection**](docs/AssetOperationsApi.md#httpassetstocollection) | **POST** /assetsoperations/tocollection | 
*AssetOperationsApi* | [**httpDeleteAlternativeThumb**](docs/AssetOperationsApi.md#httpdeletealternativethumb) | **DELETE** /assets/{id}/alternative | 
*AssetOperationsApi* | [**httpDeleteSpecificBlob**](docs/AssetOperationsApi.md#httpdeletespecificblob) | **DELETE** /assets/{id}/blobs/{name} | 
*AssetOperationsApi* | [**httpGetAllAssetsCheckOnCriteria**](docs/AssetOperationsApi.md#httpgetallassetscheckoncriteria) | **GET** /assetscheck | 
*AssetOperationsApi* | [**httpGetAssetBlob**](docs/AssetOperationsApi.md#httpgetassetblob) | **GET** /assets/{id}/blobs | 
*AssetOperationsApi* | [**httpGetAssetCollectionsById**](docs/AssetOperationsApi.md#httpgetassetcollectionsbyid) | **GET** /assets/{id}/collections | 
*AssetOperationsApi* | [**httpGetAssetContentCredentialsById**](docs/AssetOperationsApi.md#httpgetassetcontentcredentialsbyid) | **GET** /assets/{id}/contentcredentials | 
*AssetOperationsApi* | [**httpGetAssetDownload**](docs/AssetOperationsApi.md#httpgetassetdownload) | **GET** /assets/{id}/download | 
*AssetOperationsApi* | [**httpGetAssetRelationsById**](docs/AssetOperationsApi.md#httpgetassetrelationsbyid) | **GET** /assets/{id}/relations | 
*AssetOperationsApi* | [**httpGetAssetTechDataById**](docs/AssetOperationsApi.md#httpgetassettechdatabyid) | **GET** /assets/{id}/techdata | 
*AssetOperationsApi* | [**httpGetAssetTextContentById**](docs/AssetOperationsApi.md#httpgetassettextcontentbyid) | **GET** /assets/{id}/textcontent | 
*AssetOperationsApi* | [**httpGetAssetView**](docs/AssetOperationsApi.md#httpgetassetview) | **GET** /assets/{id}/view | 
*AssetOperationsApi* | [**httpImageDynamicEdit**](docs/AssetOperationsApi.md#httpimagedynamicedit) | **POST** /assets/{id}/imageedit | 
*AssetOperationsApi* | [**httpImageDynamicGetFromDownloadId**](docs/AssetOperationsApi.md#httpimagedynamicgetfromdownloadid) | **GET** /assets/{id}/imageedit/{download_format_id} | 
*AssetOperationsApi* | [**httpPatchAssetPurgeCdn**](docs/AssetOperationsApi.md#httppatchassetpurgecdn) | **PATCH** /assets/{id}/purgecdn | 
*AssetOperationsApi* | [**httpPatchAssetReindex**](docs/AssetOperationsApi.md#httppatchassetreindex) | **PATCH** /assets/{id}/reindex | 
*AssetOperationsApi* | [**httpPatchAssetRenew**](docs/AssetOperationsApi.md#httppatchassetrenew) | **PATCH** /assets/{id}/renew | 
*AssetOperationsApi* | [**httpPatchAssetRepair**](docs/AssetOperationsApi.md#httppatchassetrepair) | **PATCH** /assets/{id}/repair | 
*AssetOperationsApi* | [**httpPatchAssetRunQueue**](docs/AssetOperationsApi.md#httppatchassetrunqueue) | **PATCH** /assets/{id}/runqueue/{queueInput} | 
*AssetOperationsApi* | [**httpPatchRenewAllAssets**](docs/AssetOperationsApi.md#httppatchrenewallassets) | **PATCH** /assetsrenew!! | 
*AssetOperationsApi* | [**httpPutAssetAiContent**](docs/AssetOperationsApi.md#httpputassetaicontent) | **PUT** /assets/{id}/aicontent | 
*AssetOperationsApi* | [**httpPutAssetAvailability**](docs/AssetOperationsApi.md#httpputassetavailability) | **PUT** /assets/{id}/availability | 
*AssetOperationsApi* | [**httpRestoreAsset**](docs/AssetOperationsApi.md#httprestoreasset) | **POST** /assets/{id}/restore | 
*AssetPublishingApi* | [**getPublishedAssetById**](docs/AssetPublishingApi.md#getpublishedassetbyid) | **GET** /assets/{id}/publish/{pid} | 
*AssetPublishingApi* | [**getPublishedAssetDetails**](docs/AssetPublishingApi.md#getpublishedassetdetails) | **GET** /assets/{id}/publish/{pid}/info | 
*AssetPublishingApi* | [**httpPublishedAssetsCheckStatus**](docs/AssetPublishingApi.md#httppublishedassetscheckstatus) | **GET** /assets/{id}/publish/{pid}/status | 
*AssetPublishingApi* | [**httpPublishedAssetsCreate**](docs/AssetPublishingApi.md#httppublishedassetscreate) | **POST** /assets/{id}/publish | 
*AssetPublishingApi* | [**httpPublishedAssetsDeleteAll**](docs/AssetPublishingApi.md#httppublishedassetsdeleteall) | **DELETE** /assets/{id}/publish | 
*AssetPublishingApi* | [**httpPublishedAssetsDeleteById**](docs/AssetPublishingApi.md#httppublishedassetsdeletebyid) | **DELETE** /assets/{id}/publish/{pid} | 
*AssetPublishingApi* | [**httpPublishedAssetsGet**](docs/AssetPublishingApi.md#httppublishedassetsget) | **GET** /assets/{id}/publish | 
*AssetPublishingApi* | [**httpPublishedAssetsRepublishById**](docs/AssetPublishingApi.md#httppublishedassetsrepublishbyid) | **PATCH** /assets/{id}/publish/{pid}/republish | 
*AssetPublishingApi* | [**httpPublishedAssetsUpdateById**](docs/AssetPublishingApi.md#httppublishedassetsupdatebyid) | **POST** /assets/{id}/publish/{pid} | 
*AssetRelationManagementApi* | [**httpAssetRelationCreate**](docs/AssetRelationManagementApi.md#httpassetrelationcreate) | **POST** /assetrelations | 
*AssetRelationManagementApi* | [**httpAssetRelationDeleteById**](docs/AssetRelationManagementApi.md#httpassetrelationdeletebyid) | **DELETE** /assetrelations/{id} | 
*AssetRelationManagementApi* | [**httpAssetRelationGetAll**](docs/AssetRelationManagementApi.md#httpassetrelationgetall) | **GET** /assetrelations | 
*AssetRelationManagementApi* | [**httpAssetRelationGetById**](docs/AssetRelationManagementApi.md#httpassetrelationgetbyid) | **GET** /assetrelations/{id} | 
*AssetRelationManagementApi* | [**httpAssetRelationUpdateById**](docs/AssetRelationManagementApi.md#httpassetrelationupdatebyid) | **POST** /assetrelations/{id} | 
*AssetRelationTypeManagementApi* | [**httpAssetRelationTypeCreate**](docs/AssetRelationTypeManagementApi.md#httpassetrelationtypecreate) | **POST** /assetrelationtypes | 
*AssetRelationTypeManagementApi* | [**httpAssetRelationTypeDeleteById**](docs/AssetRelationTypeManagementApi.md#httpassetrelationtypedeletebyid) | **DELETE** /assetrelationtypes/{id} | 
*AssetRelationTypeManagementApi* | [**httpAssetRelationTypeGetAll**](docs/AssetRelationTypeManagementApi.md#httpassetrelationtypegetall) | **GET** /assetrelationtypes | 
*AssetRelationTypeManagementApi* | [**httpAssetRelationTypeGetById**](docs/AssetRelationTypeManagementApi.md#httpassetrelationtypegetbyid) | **GET** /assetrelationtypes/{id} | 
*AssetRelationTypeManagementApi* | [**httpAssetRelationTypeUpdatePermissionsById**](docs/AssetRelationTypeManagementApi.md#httpassetrelationtypeupdatepermissionsbyid) | **POST** /assetrelationtypes/{id}/permissions | 
*AssetRelationTypeManagementApi* | [**httpAssetRelationTypeUpdateWithId**](docs/AssetRelationTypeManagementApi.md#httpassetrelationtypeupdatewithid) | **POST** /assetrelationtypes/{id} | 
*AssetVersioningApi* | [**httpAssetCreateNewVersion**](docs/AssetVersioningApi.md#httpassetcreatenewversion) | **POST** /assets/{id}/versions | 
*AssetVersioningApi* | [**httpAssetCreateUploadVersion**](docs/AssetVersioningApi.md#httpassetcreateuploadversion) | **POST** /assets/{id}/versionsupload | 
*AssetVersioningApi* | [**httpAssetRestoreLastVersion**](docs/AssetVersioningApi.md#httpassetrestorelastversion) | **PATCH** /assets/{id}/versionsrestore | 
*AssetVersioningApi* | [**httpDeleteVersionedAssetsById**](docs/AssetVersioningApi.md#httpdeleteversionedassetsbyid) | **DELETE** /assets/{id}/versions/{vNr} | 
*AssetVersioningApi* | [**httpGetVersionedAssetBlobById**](docs/AssetVersioningApi.md#httpgetversionedassetblobbyid) | **GET** /assets/{id}/versions/{vNr}/blobs | 
*AssetVersioningApi* | [**httpRestoreVersionedAssetsById**](docs/AssetVersioningApi.md#httprestoreversionedassetsbyid) | **POST** /assets/{id}/versions/{vNr}/restore | 
*AssetVersioningApi* | [**httpUpdateVersionedAssetsById**](docs/AssetVersioningApi.md#httpupdateversionedassetsbyid) | **POST** /assets/{id}/versions/{vNr} | 
*AssetVersioningApi* | [**httpVersionedAssetsDeleteAll**](docs/AssetVersioningApi.md#httpversionedassetsdeleteall) | **DELETE** /assets/{id}/versions | 
*AssetVersioningApi* | [**httpVersionedAssetsGet**](docs/AssetVersioningApi.md#httpversionedassetsget) | **GET** /assets/{id}/versions | 
*AssistantOperationsApi* | [**httpAssistantChat**](docs/AssistantOperationsApi.md#httpassistantchat) | **POST** /assistant/chat | 
*AssistantOperationsApi* | [**httpAssistantFeedback**](docs/AssistantOperationsApi.md#httpassistantfeedback) | **POST** /assistant/feedback | 
*AuthenticationManagementApi* | [**httpAuthCreatePublicApiKey**](docs/AuthenticationManagementApi.md#httpauthcreatepublicapikey) | **POST** /auth/apikey | 
*AuthenticationManagementApi* | [**httpAuthDeleteAgravityUser**](docs/AuthenticationManagementApi.md#httpauthdeleteagravityuser) | **DELETE** /auth/user/{id} | 
*AuthenticationManagementApi* | [**httpAuthDeleteImpersonateUser**](docs/AuthenticationManagementApi.md#httpauthdeleteimpersonateuser) | **DELETE** /auth/impersonate | 
*AuthenticationManagementApi* | [**httpAuthDeletePublicApiKey**](docs/AuthenticationManagementApi.md#httpauthdeletepublicapikey) | **DELETE** /auth/apikey/{id} | 
*AuthenticationManagementApi* | [**httpAuthGetAgravityUser**](docs/AuthenticationManagementApi.md#httpauthgetagravityuser) | **GET** /auth/user | 
*AuthenticationManagementApi* | [**httpAuthGetAgravityUserById**](docs/AuthenticationManagementApi.md#httpauthgetagravityuserbyid) | **GET** /auth/users/{id} | 
*AuthenticationManagementApi* | [**httpAuthGetAgravityUsers**](docs/AuthenticationManagementApi.md#httpauthgetagravityusers) | **GET** /auth/users | 
*AuthenticationManagementApi* | [**httpAuthGetAgravityUsersFeatures**](docs/AuthenticationManagementApi.md#httpauthgetagravityusersfeatures) | **GET** /auth/features | 
*AuthenticationManagementApi* | [**httpAuthGetAppClientId**](docs/AuthenticationManagementApi.md#httpauthgetappclientid) | **GET** /auth/clientid | 
*AuthenticationManagementApi* | [**httpAuthGetBlobReadSasToken**](docs/AuthenticationManagementApi.md#httpauthgetblobreadsastoken) | **GET** /auth/blob/{blobName} | 
*AuthenticationManagementApi* | [**httpAuthGetContainerReadSasToken**](docs/AuthenticationManagementApi.md#httpauthgetcontainerreadsastoken) | **GET** /auth/container/{containerName} | 
*AuthenticationManagementApi* | [**httpAuthGetContainerWriteSasToken**](docs/AuthenticationManagementApi.md#httpauthgetcontainerwritesastoken) | **GET** /auth/containerwrite/{containerName} | 
*AuthenticationManagementApi* | [**httpAuthGetInboxContainerWriteSasToken**](docs/AuthenticationManagementApi.md#httpauthgetinboxcontainerwritesastoken) | **GET** /auth/inbox | 
*AuthenticationManagementApi* | [**httpAuthGetUserId**](docs/AuthenticationManagementApi.md#httpauthgetuserid) | **GET** /auth/userid | 
*AuthenticationManagementApi* | [**httpAuthPatchImpersonateUser**](docs/AuthenticationManagementApi.md#httpauthpatchimpersonateuser) | **PATCH** /auth/impersonate/{id} | 
*CollectionManagementApi* | [**httpCollectionsCreate**](docs/CollectionManagementApi.md#httpcollectionscreate) | **POST** /collections | 
*CollectionManagementApi* | [**httpCollectionsDeleteById**](docs/CollectionManagementApi.md#httpcollectionsdeletebyid) | **DELETE** /collections/{id} | 
*CollectionManagementApi* | [**httpCollectionsGet**](docs/CollectionManagementApi.md#httpcollectionsget) | **GET** /collections | 
*CollectionManagementApi* | [**httpCollectionsGetById**](docs/CollectionManagementApi.md#httpcollectionsgetbyid) | **GET** /collections/{id} | 
*CollectionManagementApi* | [**httpCollectionsGetDescendantsTreeOfId**](docs/CollectionManagementApi.md#httpcollectionsgetdescendantstreeofid) | **GET** /collections/{id}/descendants | 
*CollectionManagementApi* | [**httpCollectionsGetNotificationSettingsOfId**](docs/CollectionManagementApi.md#httpcollectionsgetnotificationsettingsofid) | **GET** /collections/{id}/notificationsettings | 
*CollectionManagementApi* | [**httpCollectionsGetTreeAncestorsOfId**](docs/CollectionManagementApi.md#httpcollectionsgettreeancestorsofid) | **GET** /collections/{id}/ancestors | 
*CollectionManagementApi* | [**httpCollectionsUpdateById**](docs/CollectionManagementApi.md#httpcollectionsupdatebyid) | **POST** /collections/{id} | 
*CollectionManagementApi* | [**httpGetCollectionPreviewsById**](docs/CollectionManagementApi.md#httpgetcollectionpreviewsbyid) | **GET** /collections/{id}/previews | 
*CollectionManagementApi* | [**httpPatchCollectionRepair**](docs/CollectionManagementApi.md#httppatchcollectionrepair) | **PATCH** /collections/{id}/repair | 
*CollectionManagementApi* | [**httpPostCollectionsGetByNames**](docs/CollectionManagementApi.md#httppostcollectionsgetbynames) | **POST** /collectionsbynames | 
*CollectionManagementApi* | [**httpRestoreCollection**](docs/CollectionManagementApi.md#httprestorecollection) | **POST** /collections/{id}/restore | 
*CollectionShareManagementApi* | [**httpSharedCollectionsCreate**](docs/CollectionShareManagementApi.md#httpsharedcollectionscreate) | **POST** /shared | 
*CollectionShareManagementApi* | [**httpSharedCollectionsDeleteById**](docs/CollectionShareManagementApi.md#httpsharedcollectionsdeletebyid) | **DELETE** /shared/{id} | 
*CollectionShareManagementApi* | [**httpSharedCollectionsGet**](docs/CollectionShareManagementApi.md#httpsharedcollectionsget) | **GET** /shared | 
*CollectionShareManagementApi* | [**httpSharedCollectionsGetById**](docs/CollectionShareManagementApi.md#httpsharedcollectionsgetbyid) | **GET** /shared/{id} | 
*CollectionShareManagementApi* | [**httpSharedCollectionsUpdateById**](docs/CollectionShareManagementApi.md#httpsharedcollectionsupdatebyid) | **POST** /shared/{id} | 
*CollectionTypeItemBlueprintManagementApi* | [**httpCollTypeItemBlueprintsCreate**](docs/CollectionTypeItemBlueprintManagementApi.md#httpcolltypeitemblueprintscreate) | **POST** /colltypeitemblueprints | 
*CollectionTypeItemBlueprintManagementApi* | [**httpCollTypeItemBlueprintsDeleteById**](docs/CollectionTypeItemBlueprintManagementApi.md#httpcolltypeitemblueprintsdeletebyid) | **DELETE** /colltypeitemblueprints/{id} | 
*CollectionTypeItemBlueprintManagementApi* | [**httpCollTypeItemBlueprintsGetAll**](docs/CollectionTypeItemBlueprintManagementApi.md#httpcolltypeitemblueprintsgetall) | **GET** /colltypeitemblueprints | 
*CollectionTypeItemBlueprintManagementApi* | [**httpCollTypeItemBlueprintsGetById**](docs/CollectionTypeItemBlueprintManagementApi.md#httpcolltypeitemblueprintsgetbyid) | **GET** /colltypeitemblueprints/{id} | 
*CollectionTypeItemBlueprintManagementApi* | [**httpCollTypeItemBlueprintsUpdateById**](docs/CollectionTypeItemBlueprintManagementApi.md#httpcolltypeitemblueprintsupdatebyid) | **POST** /colltypeitemblueprints/{id} | 
*CollectionTypeItemRefsManagementApi* | [**httpCollTypeItemRefsGet**](docs/CollectionTypeItemRefsManagementApi.md#httpcolltypeitemrefsget) | **GET** /collectiontypes/{id}/itemrefs | 
*CollectionTypeItemRefsManagementApi* | [**httpCollTypeItemRefsSet**](docs/CollectionTypeItemRefsManagementApi.md#httpcolltypeitemrefsset) | **POST** /collectiontypes/{id}/itemrefs | 
*CollectionTypeItemRefsManagementApi* | [**httpCollTypeItemsCreate**](docs/CollectionTypeItemRefsManagementApi.md#httpcolltypeitemscreate) | **POST** /colltypeitems | 
*CollectionTypeItemRefsManagementApi* | [**httpCollTypeItemsDeleteById**](docs/CollectionTypeItemRefsManagementApi.md#httpcolltypeitemsdeletebyid) | **DELETE** /colltypeitems/{id} | 
*CollectionTypeItemRefsManagementApi* | [**httpCollTypeItemsGetAll**](docs/CollectionTypeItemRefsManagementApi.md#httpcolltypeitemsgetall) | **GET** /colltypeitems | 
*CollectionTypeItemRefsManagementApi* | [**httpCollTypeItemsGetById**](docs/CollectionTypeItemRefsManagementApi.md#httpcolltypeitemsgetbyid) | **GET** /colltypeitems/{id} | 
*CollectionTypeItemRefsManagementApi* | [**httpCollTypeItemsUpdateById**](docs/CollectionTypeItemRefsManagementApi.md#httpcolltypeitemsupdatebyid) | **POST** /colltypeitems/{id} | 
*CollectionTypeManagementApi* | [**httpCollectionTypesCreate**](docs/CollectionTypeManagementApi.md#httpcollectiontypescreate) | **POST** /collectiontypes | 
*CollectionTypeManagementApi* | [**httpCollectionTypesDelete**](docs/CollectionTypeManagementApi.md#httpcollectiontypesdelete) | **DELETE** /collectiontypes/{id} | 
*CollectionTypeManagementApi* | [**httpCollectionTypesGet**](docs/CollectionTypeManagementApi.md#httpcollectiontypesget) | **GET** /collectiontypes | 
*CollectionTypeManagementApi* | [**httpCollectionTypesGetById**](docs/CollectionTypeManagementApi.md#httpcollectiontypesgetbyid) | **GET** /collectiontypes/{id} | 
*CollectionTypeManagementApi* | [**httpCollectionTypesUpdate**](docs/CollectionTypeManagementApi.md#httpcollectiontypesupdate) | **POST** /collectiontypes/{id} | 
*CollectionTypeManagementApi* | [**httpCollectionTypesUpdatePermissionsById**](docs/CollectionTypeManagementApi.md#httpcollectiontypesupdatepermissionsbyid) | **POST** /collectiontypes/{id}/permissions | 
*CommentsManagementApi* | [**httpCommentsCreate**](docs/CommentsManagementApi.md#httpcommentscreate) | **POST** /assets/{id}/comments | 
*CommentsManagementApi* | [**httpCommentsDeleteById**](docs/CommentsManagementApi.md#httpcommentsdeletebyid) | **DELETE** /comments/{id} | 
*CommentsManagementApi* | [**httpCommentsGetAllForAsset**](docs/CommentsManagementApi.md#httpcommentsgetallforasset) | **GET** /assets/{id}/comments | 
*CommentsManagementApi* | [**httpCommentsUpdateById**](docs/CommentsManagementApi.md#httpcommentsupdatebyid) | **POST** /comments/{id} | 
*ConfigurationManagementApi* | [**httpConfigDeleteSingle**](docs/ConfigurationManagementApi.md#httpconfigdeletesingle) | **DELETE** /config/{key} | 
*ConfigurationManagementApi* | [**httpConfigGetAll**](docs/ConfigurationManagementApi.md#httpconfiggetall) | **GET** /config | 
*ConfigurationManagementApi* | [**httpConfigGetFrontendAll**](docs/ConfigurationManagementApi.md#httpconfiggetfrontendall) | **GET** /config/frontend | 
*ConfigurationManagementApi* | [**httpConfigUpdate**](docs/ConfigurationManagementApi.md#httpconfigupdate) | **POST** /config | 
*ConfigurationManagementApi* | [**httpConfigUpdateSingle**](docs/ConfigurationManagementApi.md#httpconfigupdatesingle) | **POST** /config/{key} | 
*DashboardWidgetManagementApi* | [**httpDashboardWidgetsCreate**](docs/DashboardWidgetManagementApi.md#httpdashboardwidgetscreate) | **POST** /dashboard/widgets | 
*DashboardWidgetManagementApi* | [**httpDashboardWidgetsDeleteById**](docs/DashboardWidgetManagementApi.md#httpdashboardwidgetsdeletebyid) | **DELETE** /dashboard/widgets/{id} | 
*DashboardWidgetManagementApi* | [**httpDashboardWidgetsGetAll**](docs/DashboardWidgetManagementApi.md#httpdashboardwidgetsgetall) | **GET** /dashboard/widgets | 
*DashboardWidgetManagementApi* | [**httpDashboardWidgetsGetById**](docs/DashboardWidgetManagementApi.md#httpdashboardwidgetsgetbyid) | **GET** /dashboard/widgets/{id} | 
*DashboardWidgetManagementApi* | [**httpDashboardWidgetsUpdateById**](docs/DashboardWidgetManagementApi.md#httpdashboardwidgetsupdatebyid) | **POST** /dashboard/widgets/{id} | 
*DataImportExportManagementApi* | [**httpDataExportAssetsAsExcel**](docs/DataImportExportManagementApi.md#httpdataexportassetsasexcel) | **POST** /data/excel/export/assets | 
*DataImportExportManagementApi* | [**httpDataExportCheckStatus**](docs/DataImportExportManagementApi.md#httpdataexportcheckstatus) | **GET** /data/excel/export/status/{id} | 
*DataImportExportManagementApi* | [**httpDataExportItemsAsExcel**](docs/DataImportExportManagementApi.md#httpdataexportitemsasexcel) | **GET** /data/excel/export | 
*DataImportExportManagementApi* | [**httpDataExportTranslationsAsExcel**](docs/DataImportExportManagementApi.md#httpdataexporttranslationsasexcel) | **GET** /data/excel/export/translations | 
*DataImportExportManagementApi* | [**httpDataExportTranslationsCancel**](docs/DataImportExportManagementApi.md#httpdataexporttranslationscancel) | **DELETE** /data/excel/export/translations/{id} | 
*DataImportExportManagementApi* | [**httpDataImportAssetsAsExcel**](docs/DataImportExportManagementApi.md#httpdataimportassetsasexcel) | **POST** /data/excel/import/assets | 
*DataImportExportManagementApi* | [**httpDataImportCheckStatus**](docs/DataImportExportManagementApi.md#httpdataimportcheckstatus) | **GET** /data/excel/import/{id} | 
*DataImportExportManagementApi* | [**httpDataImportTranslationsAsExcel**](docs/DataImportExportManagementApi.md#httpdataimporttranslationsasexcel) | **POST** /data/excel/import/translations | 
*DataImportExportManagementApi* | [**httpGetAvailableExportFields**](docs/DataImportExportManagementApi.md#httpgetavailableexportfields) | **POST** /data/excel/export/assets/fields | 
*DownloadFormatManagementApi* | [**httpDownloadFormatsCreate**](docs/DownloadFormatManagementApi.md#httpdownloadformatscreate) | **POST** /downloadformats | 
*DownloadFormatManagementApi* | [**httpDownloadFormatsDeleteById**](docs/DownloadFormatManagementApi.md#httpdownloadformatsdeletebyid) | **DELETE** /downloadformats/{id} | 
*DownloadFormatManagementApi* | [**httpDownloadFormatsGetAll**](docs/DownloadFormatManagementApi.md#httpdownloadformatsgetall) | **GET** /downloadformats | 
*DownloadFormatManagementApi* | [**httpDownloadFormatsGetById**](docs/DownloadFormatManagementApi.md#httpdownloadformatsgetbyid) | **GET** /downloadformats/{id} | 
*DownloadFormatManagementApi* | [**httpDownloadFormatsUpdatePermissionsById**](docs/DownloadFormatManagementApi.md#httpdownloadformatsupdatepermissionsbyid) | **POST** /downloadformats/{id}/permissions | 
*DownloadFormatManagementApi* | [**httpDownloadFormatsUpdateWithId**](docs/DownloadFormatManagementApi.md#httpdownloadformatsupdatewithid) | **POST** /downloadformats/{id} | 
*DownloadZipApi* | [**httpDeleteZipById**](docs/DownloadZipApi.md#httpdeletezipbyid) | **DELETE** /downloadzip/{zipId} | 
*DownloadZipApi* | [**httpDownloadZip**](docs/DownloadZipApi.md#httpdownloadzip) | **POST** /downloadzip | 
*DownloadZipApi* | [**httpGetStatusZipById**](docs/DownloadZipApi.md#httpgetstatuszipbyid) | **GET** /downloadzip/{zipId} | 
*FeaturesManagementApi* | [**httpFeaturesGetAll**](docs/FeaturesManagementApi.md#httpfeaturesgetall) | **GET** /features | 
*GeneralManagementApi* | [**httpAgravityVersionInfo**](docs/GeneralManagementApi.md#httpagravityversioninfo) | **GET** /version | 
*GeneralManagementApi* | [**httpAssetsDeleteAllFast**](docs/GeneralManagementApi.md#httpassetsdeleteallfast) | **DELETE** /cosmosdb!! | 
*GeneralManagementApi* | [**httpCleanup**](docs/GeneralManagementApi.md#httpcleanup) | **PATCH** /cleanup | 
*GeneralManagementApi* | [**httpCleanupOrigAssets**](docs/GeneralManagementApi.md#httpcleanuporigassets) | **POST** /cleanup | 
*GeneralManagementApi* | [**httpGetDeletedEntities**](docs/GeneralManagementApi.md#httpgetdeletedentities) | **GET** /deleted | 
*GeneralManagementApi* | [**httpMigrateCollectionTypeItemsToRefs**](docs/GeneralManagementApi.md#httpmigratecollectiontypeitemstorefs) | **POST** /migration/colltypeitems/itemrefs | 
*GeneralManagementApi* | [**httpSetup**](docs/GeneralManagementApi.md#httpsetup) | **POST** /setup | 
*GeneralManagementApi* | [**httpTriggerBackup**](docs/GeneralManagementApi.md#httptriggerbackup) | **POST** /backup | 
*HelperToolsApi* | [**httpCalculateMD5HashForAsset**](docs/HelperToolsApi.md#httpcalculatemd5hashforasset) | **GET** /helper/md5/{id} | 
*HelperToolsApi* | [**httpGetAIFieldTypesSkillEnhancer**](docs/HelperToolsApi.md#httpgetaifieldtypesskillenhancer) | **GET** /helper/skillenhancer/{id}/aifieldtypesenhancement | 
*HelperToolsApi* | [**httpGetAllImageOperations**](docs/HelperToolsApi.md#httpgetallimageoperations) | **GET** /helper/imageoperations | 
*HelperToolsApi* | [**httpGetAllThumbnailBlobsList**](docs/HelperToolsApi.md#httpgetallthumbnailblobslist) | **GET** /helper/placeholderblobs | 
*HelperToolsApi* | [**httpGetAllUserDefinedLists**](docs/HelperToolsApi.md#httpgetalluserdefinedlists) | **GET** /helper/userdefinedlists | 
*HelperToolsApi* | [**httpGetAllVimeoVideos**](docs/HelperToolsApi.md#httpgetallvimeovideos) | **GET** /helper/vimeo-videos | 
*HelperToolsApi* | [**httpGetAllowedFilterableItems**](docs/HelperToolsApi.md#httpgetallowedfilterableitems) | **GET** /helper/filterableitems | 
*HelperToolsApi* | [**httpGetAllowedItemTypes**](docs/HelperToolsApi.md#httpgetalloweditemtypes) | **GET** /helper/collitemtypes | 
*HelperToolsApi* | [**httpGetAllowedSearchableItemNames**](docs/HelperToolsApi.md#httpgetallowedsearchableitemnames) | **GET** /helper/searchableitemnames | 
*HelperToolsApi* | [**httpGetAllowedSearchableItems**](docs/HelperToolsApi.md#httpgetallowedsearchableitems) | **GET** /helper/searchableitems | 
*HelperToolsApi* | [**httpGetAndDeleteOrphanedHistoryEntries**](docs/HelperToolsApi.md#httpgetanddeleteorphanedhistoryentries) | **GET** /helper/history/cleanup | 
*HelperToolsApi* | [**httpGetAssetSkillEnhancer**](docs/HelperToolsApi.md#httpgetassetskillenhancer) | **GET** /helper/skillenhancer/{id} | 
*HelperToolsApi* | [**httpGetImageEditFilters**](docs/HelperToolsApi.md#httpgetimageeditfilters) | **GET** /helper/imageeditfilters | 
*HelperToolsApi* | [**httpGetVectorSearchEnabled**](docs/HelperToolsApi.md#httpgetvectorsearchenabled) | **GET** /helper/vectorsearchenabled | 
*HelperToolsApi* | [**httpInboxPoke**](docs/HelperToolsApi.md#httpinboxpoke) | **GET** /helper/inboxpoke | 
*HelperToolsApi* | [**httpPatchClearConfigCache**](docs/HelperToolsApi.md#httppatchclearconfigcache) | **PATCH** /helper/clearcache | 
*HelperToolsApi* | [**httpPatchUpdateCachedUserDefinedLists**](docs/HelperToolsApi.md#httppatchupdatecacheduserdefinedlists) | **PATCH** /helper/userdefinedlists | 
*HelperToolsApi* | [**httpQueuesAgain**](docs/HelperToolsApi.md#httpqueuesagain) | **GET** /helper/queueagain | 
*HistoryEntryManagementApi* | [**httpHistoryEntriesGetById**](docs/HistoryEntryManagementApi.md#httphistoryentriesgetbyid) | **GET** /history/{id} | 
*IccProfileManagementApi* | [**httpIccProfilesGetAll**](docs/IccProfileManagementApi.md#httpiccprofilesgetall) | **GET** /iccprofiles | 
*ItemGroupsManagementApi* | [**httpItemGroupsCreate**](docs/ItemGroupsManagementApi.md#httpitemgroupscreate) | **POST** /itemgroups | 
*ItemGroupsManagementApi* | [**httpItemGroupsDeleteById**](docs/ItemGroupsManagementApi.md#httpitemgroupsdeletebyid) | **DELETE** /itemgroups/{id} | 
*ItemGroupsManagementApi* | [**httpItemGroupsGetAll**](docs/ItemGroupsManagementApi.md#httpitemgroupsgetall) | **GET** /itemgroups | 
*ItemGroupsManagementApi* | [**httpItemGroupsGetById**](docs/ItemGroupsManagementApi.md#httpitemgroupsgetbyid) | **GET** /itemgroups/{id} | 
*ItemGroupsManagementApi* | [**httpItemGroupsUpdateById**](docs/ItemGroupsManagementApi.md#httpitemgroupsupdatebyid) | **POST** /itemgroups/{id} | 
*ListBlobsApi* | [**httpDeleteAllBlobs**](docs/ListBlobsApi.md#httpdeleteallblobs) | **DELETE** /blobs | 
*ListBlobsApi* | [**httpListAllBlobs**](docs/ListBlobsApi.md#httplistallblobs) | **GET** /blobs | 
*ListQueuesApi* | [**httpListQueues**](docs/ListQueuesApi.md#httplistqueues) | **GET** /queues | 
*ListTablesApi* | [**httpDeleteAllTableEntities**](docs/ListTablesApi.md#httpdeletealltableentities) | **DELETE** /tables | 
*NotificationManagementApi* | [**httpNotificationSettingDeleteById**](docs/NotificationManagementApi.md#httpnotificationsettingdeletebyid) | **DELETE** /notificationsettings/{id} | 
*NotificationManagementApi* | [**httpNotificationSettingsCreateOrUpdate**](docs/NotificationManagementApi.md#httpnotificationsettingscreateorupdate) | **POST** /notificationsettings | 
*NotificationManagementApi* | [**httpNotificationSettingsGetAll**](docs/NotificationManagementApi.md#httpnotificationsettingsgetall) | **GET** /notificationsettings | 
*PermissionsManagementApi* | [**httpPermissionSettingsAddIdentities**](docs/PermissionsManagementApi.md#httppermissionsettingsaddidentities) | **POST** /permissions/settings/identities | 
*PermissionsManagementApi* | [**httpPermissionSettingsGet**](docs/PermissionsManagementApi.md#httppermissionsettingsget) | **GET** /permissions/settings | 
*PermissionsManagementApi* | [**httpPermissionSettingsPut**](docs/PermissionsManagementApi.md#httppermissionsettingsput) | **PUT** /permissions/settings | 
*PermissionsManagementApi* | [**httpPermissionSettingsUpdateIdentity**](docs/PermissionsManagementApi.md#httppermissionsettingsupdateidentity) | **PUT** /permissions/settings/identities/{id} | 
*PortalManagementApi* | [**httpPortalGetAllAssetIdsById**](docs/PortalManagementApi.md#httpportalgetallassetidsbyid) | **GET** /portals/{id}/assetids | 
*PortalManagementApi* | [**httpPortalGetStatusZipById**](docs/PortalManagementApi.md#httpportalgetstatuszipbyid) | **GET** /portals/{id}/zip/{zipId} | 
*PortalManagementApi* | [**httpPortalRequestZipById**](docs/PortalManagementApi.md#httpportalrequestzipbyid) | **POST** /portals/{id}/zip | 
*PortalManagementApi* | [**httpPortalsConfigurationGetById**](docs/PortalManagementApi.md#httpportalsconfigurationgetbyid) | **GET** /portals/{id}/config | 
*PortalManagementApi* | [**httpPortalsCreate**](docs/PortalManagementApi.md#httpportalscreate) | **POST** /portals | 
*PortalManagementApi* | [**httpPortalsDeleteById**](docs/PortalManagementApi.md#httpportalsdeletebyid) | **DELETE** /portals/{id} | 
*PortalManagementApi* | [**httpPortalsGetAll**](docs/PortalManagementApi.md#httpportalsgetall) | **GET** /portals | 
*PortalManagementApi* | [**httpPortalsGetById**](docs/PortalManagementApi.md#httpportalsgetbyid) | **GET** /portals/{id} | 
*PortalManagementApi* | [**httpPortalsUpdateById**](docs/PortalManagementApi.md#httpportalsupdatebyid) | **POST** /portals/{id} | 
*PortalsUsersManagementApi* | [**httpPortalsCreatePortalsUser**](docs/PortalsUsersManagementApi.md#httpportalscreateportalsuser) | **POST** /portalsusers | 
*PortalsUsersManagementApi* | [**httpPortalsDeletePortalUser**](docs/PortalsUsersManagementApi.md#httpportalsdeleteportaluser) | **DELETE** /portalsusers/{id} | 
*PortalsUsersManagementApi* | [**httpPortalsGetAllPortalUser**](docs/PortalsUsersManagementApi.md#httpportalsgetallportaluser) | **GET** /portalsusers | 
*PortalsUsersManagementApi* | [**httpPortalsGetPortalUserById**](docs/PortalsUsersManagementApi.md#httpportalsgetportaluserbyid) | **GET** /portalsusers/{id} | 
*PortalsUsersManagementApi* | [**httpPortalsUpdatePortalUserById**](docs/PortalsUsersManagementApi.md#httpportalsupdateportaluserbyid) | **POST** /portalsusers/{id} | 
*ProfilesManagementApi* | [**httpPermissionsToProfile**](docs/ProfilesManagementApi.md#httppermissionstoprofile) | **POST** /profiles/{id}/toprofile | 
*ProfilesManagementApi* | [**httpProfilesCreate**](docs/ProfilesManagementApi.md#httpprofilescreate) | **POST** /profiles | 
*ProfilesManagementApi* | [**httpProfilesDeleteById**](docs/ProfilesManagementApi.md#httpprofilesdeletebyid) | **DELETE** /profiles/{id} | 
*ProfilesManagementApi* | [**httpProfilesGetAll**](docs/ProfilesManagementApi.md#httpprofilesgetall) | **GET** /profiles | 
*ProfilesManagementApi* | [**httpProfilesGetById**](docs/ProfilesManagementApi.md#httpprofilesgetbyid) | **GET** /profiles/{id} | 
*ProfilesManagementApi* | [**httpProfilesUpdateById**](docs/ProfilesManagementApi.md#httpprofilesupdatebyid) | **POST** /profiles/{id} | 
*PublishingApi* | [**httpPublishedAssetsGetAll**](docs/PublishingApi.md#httppublishedassetsgetall) | **GET** /publish | 
*QuickshareManagementApi* | [**httpQuickShareGetById**](docs/QuickshareManagementApi.md#httpquicksharegetbyid) | **GET** /quickshares/{id} | 
*QuickshareManagementApi* | [**httpQuickSharesCreate**](docs/QuickshareManagementApi.md#httpquicksharescreate) | **POST** /quickshares | 
*QuickshareManagementApi* | [**httpQuickSharesDelete**](docs/QuickshareManagementApi.md#httpquicksharesdelete) | **DELETE** /quickshares | 
*QuickshareManagementApi* | [**httpQuickSharesDeleteById**](docs/QuickshareManagementApi.md#httpquicksharesdeletebyid) | **DELETE** /quickshares/{id} | 
*QuickshareManagementApi* | [**httpQuickSharesGet**](docs/QuickshareManagementApi.md#httpquicksharesget) | **GET** /quickshares | 
*QuickshareManagementApi* | [**httpQuickSharesUpdateById**](docs/QuickshareManagementApi.md#httpquicksharesupdatebyid) | **POST** /quickshares/{id} | 
*SavedSearchManagementApi* | [**httpSavedSearchesCreate**](docs/SavedSearchManagementApi.md#httpsavedsearchescreate) | **POST** /savedsearches | 
*SavedSearchManagementApi* | [**httpSavedSearchesDeleteById**](docs/SavedSearchManagementApi.md#httpsavedsearchesdeletebyid) | **DELETE** /savedsearches/{id} | 
*SavedSearchManagementApi* | [**httpSavedSearchesGetAll**](docs/SavedSearchManagementApi.md#httpsavedsearchesgetall) | **GET** /savedsearches | 
*SearchManagementApi* | [**httpAzureDeleteSearchCompletely**](docs/SearchManagementApi.md#httpazuredeletesearchcompletely) | **PATCH** /searchadmin/delete | 
*SearchManagementApi* | [**httpAzureRecreateGlobalIndex**](docs/SearchManagementApi.md#httpazurerecreateglobalindex) | **PATCH** /searchadmin/recreate | 
*SearchManagementApi* | [**httpGetSearchFacetByName**](docs/SearchManagementApi.md#httpgetsearchfacetbyname) | **GET** /search/facet | 
*SearchManagementApi* | [**httpGlobalSearch**](docs/SearchManagementApi.md#httpglobalsearch) | **GET** /search | 
*SearchManagementApi* | [**httpGlobalSearchPost**](docs/SearchManagementApi.md#httpglobalsearchpost) | **POST** /search | 
*SearchManagementApi* | [**httpPatchCleanSearchFromDeletedAssets**](docs/SearchManagementApi.md#httppatchcleansearchfromdeletedassets) | **PATCH** /searchadmin/clean | 
*SearchManagementApi* | [**httpPatchReIndexAssets**](docs/SearchManagementApi.md#httppatchreindexassets) | **PATCH** /searchadmin/reindex/{id} | 
*SearchManagementApi* | [**httpSearchAdminGetStatus**](docs/SearchManagementApi.md#httpsearchadmingetstatus) | **GET** /searchadmin/status | 
*SearchManagementApi* | [**httpSearchAdminRun**](docs/SearchManagementApi.md#httpsearchadminrun) | **PATCH** /searchadmin/run | 
*SearchSettingsOperationsApi* | [**httpSearchSettingsGet**](docs/SearchSettingsOperationsApi.md#httpsearchsettingsget) | **GET** /searchsettings | 
*SearchSettingsOperationsApi* | [**httpSearchSettingsPut**](docs/SearchSettingsOperationsApi.md#httpsearchsettingsput) | **PUT** /searchsettings | 
*SecureUploadApi* | [**httpGetSecureUploadApiKeyById**](docs/SecureUploadApi.md#httpgetsecureuploadapikeybyid) | **GET** /secureupload/{id}/apikey | 
*SecureUploadApi* | [**httpGetSecureUploadListOfUser**](docs/SecureUploadApi.md#httpgetsecureuploadlistofuser) | **GET** /secureupload | 
*SecureUploadApi* | [**httpSecureUploadCreateForUser**](docs/SecureUploadApi.md#httpsecureuploadcreateforuser) | **POST** /secureupload | 
*SecureUploadApi* | [**httpSecureUploadEntityCheckById**](docs/SecureUploadApi.md#httpsecureuploadentitycheckbyid) | **GET** /secureupload/{id} | 
*SecureUploadApi* | [**httpSecureUploadToCollectionsDeleteById**](docs/SecureUploadApi.md#httpsecureuploadtocollectionsdeletebyid) | **DELETE** /secureupload/{id} | 
*SecureUploadApi* | [**httpSecureUploadUpdateWithId**](docs/SecureUploadApi.md#httpsecureuploadupdatewithid) | **POST** /secureupload/{id} | 
*SignalRConnectionManagementApi* | [**httpSignalRNegotiate**](docs/SignalRConnectionManagementApi.md#httpsignalrnegotiate) | **POST** /signalr/negotiate | 
*SignalRConnectionManagementApi* | [**httpSignalRSendMessage**](docs/SignalRConnectionManagementApi.md#httpsignalrsendmessage) | **POST** /signalr/messages | 
*SignalRConnectionManagementApi* | [**httpSignalRSendMessageToUser**](docs/SignalRConnectionManagementApi.md#httpsignalrsendmessagetouser) | **POST** /signalr/info/{id} | 
*StaticDefinedListManagementApi* | [**httpStaticDefinedListsCreate**](docs/StaticDefinedListManagementApi.md#httpstaticdefinedlistscreate) | **POST** /staticdefinedlists | 
*StaticDefinedListManagementApi* | [**httpStaticDefinedListsDeleteById**](docs/StaticDefinedListManagementApi.md#httpstaticdefinedlistsdeletebyid) | **DELETE** /staticdefinedlists/{id} | 
*StaticDefinedListManagementApi* | [**httpStaticDefinedListsGetAll**](docs/StaticDefinedListManagementApi.md#httpstaticdefinedlistsgetall) | **GET** /staticdefinedlists | 
*StaticDefinedListManagementApi* | [**httpStaticDefinedListsGetById**](docs/StaticDefinedListManagementApi.md#httpstaticdefinedlistsgetbyid) | **GET** /staticdefinedlists/{id} | 
*StaticDefinedListManagementApi* | [**httpStaticDefinedListsUpdateById**](docs/StaticDefinedListManagementApi.md#httpstaticdefinedlistsupdatebyid) | **POST** /staticdefinedlists/{id} | 
*StockImportApi* | [**httpStockImportPixabay**](docs/StockImportApi.md#httpstockimportpixabay) | **GET** /stockimport/pixabay | 
*StockImportApi* | [**httpStockImportUnsplash**](docs/StockImportApi.md#httpstockimportunsplash) | **GET** /stockimport/unsplash | 
*StructureImportApi* | [**httpStructureCreateCollections**](docs/StructureImportApi.md#httpstructurecreatecollections) | **PUT** /structure | 
*TranslationManagementApi* | [**httpBulkTranslations**](docs/TranslationManagementApi.md#httpbulktranslations) | **POST** /translations | 
*TranslationManagementApi* | [**httpCognitiveTranslateText**](docs/TranslationManagementApi.md#httpcognitivetranslatetext) | **POST** /translations-ai | 
*TranslationManagementApi* | [**httpTranslationsById**](docs/TranslationManagementApi.md#httptranslationsbyid) | **GET** /translations/{id} | 
*TranslationManagementApi* | [**httpTranslationsByIdFilterByCustomField**](docs/TranslationManagementApi.md#httptranslationsbyidfilterbycustomfield) | **GET** /translations/{id}/custom/{customField} | 
*TranslationManagementApi* | [**httpTranslationsByIdFilterByProperty**](docs/TranslationManagementApi.md#httptranslationsbyidfilterbyproperty) | **GET** /translations/{id}/{property} | 
*TranslationManagementApi* | [**httpUpdateTranslationsById**](docs/TranslationManagementApi.md#httpupdatetranslationsbyid) | **POST** /translations/{id} | 
*WebAppDataApi* | [**httpGetDataCollectionType**](docs/WebAppDataApi.md#httpgetdatacollectiontype) | **GET** /data/collectiontype/{id} | 
*WebAppDataApi* | [**httpGetWebAppData**](docs/WebAppDataApi.md#httpgetwebappdata) | **GET** /webappdata/{id} | 
*WebAppDataApi* | [**httpPostDataCollectionType**](docs/WebAppDataApi.md#httppostdatacollectiontype) | **POST** /data/collectiontype/{id} | 
*WebAppDataApi* | [**httpPostWebAppData**](docs/WebAppDataApi.md#httppostwebappdata) | **POST** /webappdata/{id} | 
*WidgetLayoutManagementApi* | [**httpWidgetLayoutGet**](docs/WidgetLayoutManagementApi.md#httpwidgetlayoutget) | **GET** /dashboard/layout | 
*WidgetLayoutManagementApi* | [**httpWidgetLayoutUpdate**](docs/WidgetLayoutManagementApi.md#httpwidgetlayoutupdate) | **POST** /dashboard/layout | 
*WorkspaceManagementApi* | [**httpWorkspacesCreate**](docs/WorkspaceManagementApi.md#httpworkspacescreate) | **POST** /workspaces | 
*WorkspaceManagementApi* | [**httpWorkspacesDelete**](docs/WorkspaceManagementApi.md#httpworkspacesdelete) | **DELETE** /workspaces | 
*WorkspaceManagementApi* | [**httpWorkspacesDeleteById**](docs/WorkspaceManagementApi.md#httpworkspacesdeletebyid) | **DELETE** /workspaces/{id} | 
*WorkspaceManagementApi* | [**httpWorkspacesGet**](docs/WorkspaceManagementApi.md#httpworkspacesget) | **GET** /workspaces | 
*WorkspaceManagementApi* | [**httpWorkspacesGetById**](docs/WorkspaceManagementApi.md#httpworkspacesgetbyid) | **GET** /workspaces/{id} | 
*WorkspaceManagementApi* | [**httpWorkspacesUpdateById**](docs/WorkspaceManagementApi.md#httpworkspacesupdatebyid) | **POST** /workspaces/{id} | 
*WorkspaceManagementApi* | [**httpWorkspacesUpdatePermissionsById**](docs/WorkspaceManagementApi.md#httpworkspacesupdatepermissionsbyid) | **POST** /workspaces/{id}/permissions | 


### Models

- [AgravityErrorResponse](docs/AgravityErrorResponse.md)
- [AgravityInfoResponse](docs/AgravityInfoResponse.md)
- [AgravityPortalUser](docs/AgravityPortalUser.md)
- [AgravityUser](docs/AgravityUser.md)
- [AgravityUserDto](docs/AgravityUserDto.md)
- [AgravityUserOnlineStatus](docs/AgravityUserOnlineStatus.md)
- [AgravityVersion](docs/AgravityVersion.md)
- [AiAsset](docs/AiAsset.md)
- [AiAssetStatus](docs/AiAssetStatus.md)
- [AiFieldGeneration](docs/AiFieldGeneration.md)
- [AiFieldGenerationTryOutResult](docs/AiFieldGenerationTryOutResult.md)
- [AiModelDeployment](docs/AiModelDeployment.md)
- [AiSettings](docs/AiSettings.md)
- [AiTypeSettings](docs/AiTypeSettings.md)
- [AiVideoTypeSettings](docs/AiVideoTypeSettings.md)
- [AllWebAppData](docs/AllWebAppData.md)
- [ApiKeyResponse](docs/ApiKeyResponse.md)
- [AppConfigTableEntity](docs/AppConfigTableEntity.md)
- [Asset](docs/Asset.md)
- [AssetAiContent](docs/AssetAiContent.md)
- [AssetAvailability](docs/AssetAvailability.md)
- [AssetBlob](docs/AssetBlob.md)
- [AssetBlobC2pa](docs/AssetBlobC2pa.md)
- [AssetBulkCheckoutBody](docs/AssetBulkCheckoutBody.md)
- [AssetBulkCheckoutResult](docs/AssetBulkCheckoutResult.md)
- [AssetBulkUpdate](docs/AssetBulkUpdate.md)
- [AssetCheckout](docs/AssetCheckout.md)
- [AssetCheckoutFailure](docs/AssetCheckoutFailure.md)
- [AssetCheckoutWarningDetail](docs/AssetCheckoutWarningDetail.md)
- [AssetCollectionLink](docs/AssetCollectionLink.md)
- [AssetIconRule](docs/AssetIconRule.md)
- [AssetIdFormat](docs/AssetIdFormat.md)
- [AssetPageResult](docs/AssetPageResult.md)
- [AssetRelation](docs/AssetRelation.md)
- [AssetRelationType](docs/AssetRelationType.md)
- [AssetTextContent](docs/AssetTextContent.md)
- [AssetsOperationBody](docs/AssetsOperationBody.md)
- [AssistantChatMessage](docs/AssistantChatMessage.md)
- [AssistantChatRequest](docs/AssistantChatRequest.md)
- [AssistantChatResponse](docs/AssistantChatResponse.md)
- [AssistantFeedbackRequest](docs/AssistantFeedbackRequest.md)
- [AvailableExportFields](docs/AvailableExportFields.md)
- [AzSearchOptions](docs/AzSearchOptions.md)
- [AzureIdentity](docs/AzureIdentity.md)
- [BlobInfoObj](docs/BlobInfoObj.md)
- [CollTypeItem](docs/CollTypeItem.md)
- [CollTypeItemBlueprint](docs/CollTypeItemBlueprint.md)
- [CollTypeItemRef](docs/CollTypeItemRef.md)
- [Collection](docs/Collection.md)
- [CollectionType](docs/CollectionType.md)
- [CollectionUDL](docs/CollectionUDL.md)
- [CollectionUDLListEntity](docs/CollectionUDLListEntity.md)
- [CollectionUDLReference](docs/CollectionUDLReference.md)
- [Comment](docs/Comment.md)
- [CreateSftpUserResult](docs/CreateSftpUserResult.md)
- [DashboardWidget](docs/DashboardWidget.md)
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
- [EntityTranslations](docs/EntityTranslations.md)
- [ExcelExportTableEntity](docs/ExcelExportTableEntity.md)
- [ExcelImportTableEntity](docs/ExcelImportTableEntity.md)
- [ExportFieldDefinition](docs/ExportFieldDefinition.md)
- [Feature](docs/Feature.md)
- [FrontendAppConfig](docs/FrontendAppConfig.md)
- [GroupAllAppData](docs/GroupAllAppData.md)
- [HistoryEntry](docs/HistoryEntry.md)
- [HttpAssetExportFieldSelector](docs/HttpAssetExportFieldSelector.md)
- [HttpAssetExportInputParameter](docs/HttpAssetExportInputParameter.md)
- [HttpRequestAvailableExportFieldsInputParameter](docs/HttpRequestAvailableExportFieldsInputParameter.md)
- [InfoEntitySkillEnhanced](docs/InfoEntitySkillEnhanced.md)
- [InstancesItem](docs/InstancesItem.md)
- [ItemGroup](docs/ItemGroup.md)
- [Metadata](docs/Metadata.md)
- [MoveCollectionBody](docs/MoveCollectionBody.md)
- [NotificationSettingsEntry](docs/NotificationSettingsEntry.md)
- [PermissionChange](docs/PermissionChange.md)
- [PermissionEntity](docs/PermissionEntity.md)
- [PermissionSetting](docs/PermissionSetting.md)
- [PermissionToProfileBody](docs/PermissionToProfileBody.md)
- [Portal](docs/Portal.md)
- [PortalAuthentication](docs/PortalAuthentication.md)
- [PortalConfiguration](docs/PortalConfiguration.md)
- [PortalFields](docs/PortalFields.md)
- [PortalLinks](docs/PortalLinks.md)
- [PortalTheme](docs/PortalTheme.md)
- [PortalUserContext](docs/PortalUserContext.md)
- [Profile](docs/Profile.md)
- [PublishEntity](docs/PublishEntity.md)
- [PublishedAsset](docs/PublishedAsset.md)
- [QuickShare](docs/QuickShare.md)
- [QuickShareFull](docs/QuickShareFull.md)
- [RelatedAsset](docs/RelatedAsset.md)
- [ReportingAnalyticsCatalogResponse](docs/ReportingAnalyticsCatalogResponse.md)
- [ReportingAnalyticsMetricCatalogItem](docs/ReportingAnalyticsMetricCatalogItem.md)
- [ReportingAnalyticsMetricRequest](docs/ReportingAnalyticsMetricRequest.md)
- [ReportingAnalyticsMetricResult](docs/ReportingAnalyticsMetricResult.md)
- [ReportingAnalyticsRequest](docs/ReportingAnalyticsRequest.md)
- [ReportingAnalyticsResponse](docs/ReportingAnalyticsResponse.md)
- [ReportingNamedUsage](docs/ReportingNamedUsage.md)
- [ReportingSystemSnapshot](docs/ReportingSystemSnapshot.md)
- [ReportingTimeSeriesPoint](docs/ReportingTimeSeriesPoint.md)
- [ReverseAssetSearchFieldSettings](docs/ReverseAssetSearchFieldSettings.md)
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
- [SearchSettings](docs/SearchSettings.md)
- [SearchableItem](docs/SearchableItem.md)
- [SecureUploadEntity](docs/SecureUploadEntity.md)
- [SharedAllowedFormat](docs/SharedAllowedFormat.md)
- [SharedAsset](docs/SharedAsset.md)
- [SharedCollection](docs/SharedCollection.md)
- [SharedCollectionFull](docs/SharedCollectionFull.md)
- [SignalRConnectionInfo](docs/SignalRConnectionInfo.md)
- [StaticDefinedList](docs/StaticDefinedList.md)
- [TranscriptItem](docs/TranscriptItem.md)
- [Translation](docs/Translation.md)
- [TranslationRequest](docs/TranslationRequest.md)
- [VersionEntity](docs/VersionEntity.md)
- [VersionedAsset](docs/VersionedAsset.md)
- [VideoSummarySettings](docs/VideoSummarySettings.md)
- [WhereParam](docs/WhereParam.md)
- [WidgetLayout](docs/WidgetLayout.md)
- [WidgetProperties](docs/WidgetProperties.md)
- [Workspace](docs/Workspace.md)

### Authorization


Authentication schemes defined for the API:
<a id="msal_auth-implicit"></a>
#### msal_auth implicit


- **Type**: OAuth
- **Flow**: implicit
- **Authorization URL**: https://login.microsoftonline.com/de17a50c-d5f2-49b0-93b6-4ff2013c7e32/oauth2/v2.0/authorize
- **Scopes**: 
  - `api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation`: api://e15488f6-5879-4a60-b198-f29ee225bd49/user_impersonation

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
