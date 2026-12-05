# agravity-sdk-typescript

The SDK generated from OpenAPI to be used by TypeScript clients.

| Package | For | Generator |
| --- | --- | --- |
| `@agravity/private` | Angular apps, authenticated users | `typescript-angular` |
| `@agravity/public` | Angular apps, API key | `typescript-angular` |
| `@agravity/ts-private` | Node 18+ and any other TypeScript/JavaScript project, authenticated users | `typescript-fetch` |
| `@agravity/ts-public` | Node 18+ and any other TypeScript/JavaScript project, API key | `typescript-fetch` |

The package version is always the backend version.

## Release

1. Start the backend in the version to release (private API on port 7071, public API on 7072).
2. Set `AGRAVITY_OAUTH2_TOKEN` and `OPENAPI_GENERATOR` (path to `openapi-generator-cli.jar`), then run `./generateAPI.ps1`.
   It regenerates `src`, offers to copy the Angular packages to the portal, and adds a changelog entry.
3. Edit `changelog.md`, commit, open a pull request and merge it to `main`.
   The workflow `npm packages` builds and checks all four packages on the pull request.
4. Tag the merge commit with the version and push the tag:

   ```console
   git tag 12.0.4
   git push origin 12.0.4
   ```

   The workflow builds and checks the packages again and publishes them to npm.
   Prereleases (`12.0.4-alpha.1`) get the npm dist-tag `alpha` instead of `latest`.
   Re-running a failed release skips the packages that were already published.

Never publish by hand from a package folder: the Angular packages must be published from their `dist` folder (the ng-packagr output).
To check a build locally: `node scripts/verify-package.mjs src/agravityAPI-public/dist` or `node scripts/verify-package.mjs src/agravityAPI-ts-public`.

### One-time setup

The workflow publishes with the repository secret `NPM_TOKEN`: an npm granular access token with read and write access to the `@agravity` scope.
Once a package exists on npm, you can configure npm trusted publishing for it (repository `agravityio/agravity-sdk-typescript`, workflow `npm-packages.yml`); the token is then no longer needed for that package.
