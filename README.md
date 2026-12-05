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

The workflow publishes with npm trusted publishing: no npm token is stored in GitHub.
Every package has a trusted publisher on npmjs.com (GitHub Actions, organization `agravityio`, repository `agravity-sdk-typescript`, workflow `npm-packages.yml`, allowed action `npm publish`).
`repository.url` in each `package.json` must match this repository, which `generateAPI.ps1` sets.

To add a new package, it must exist on npm before a trusted publisher can be configured:
publish its first version with a short-lived granular access token, then configure the trusted publisher (needs npm 11.15+ and 2FA on your account):

```console
npm login
npm trust github @agravity/<name> --file npm-packages.yml --repo agravityio/agravity-sdk-typescript --allow-publish
```

A new trusted publisher expires if no publish succeeds with it within 2 days, so configure it right before a release.
