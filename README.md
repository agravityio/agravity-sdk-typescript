# agravity-sdk-typescript

The SDK generated from OpenAPI to be used by TypeScript clients.

| Package | For | Generator |
| --- | --- | --- |
| `@agravity/private` | Angular apps, authenticated users | `typescript-angular` |
| `@agravity/public` | Angular apps, API key | `typescript-angular` |
| `@agravity/ts-private` | Node 18+ and any other TypeScript/JavaScript project, authenticated users | `typescript-fetch` |
| `@agravity/ts-public` | Node 18+ and any other TypeScript/JavaScript project, API key | `typescript-fetch` |

The package version is always the backend version: `generateAPI.ps1` reads it from the running backend.

## Release

You need Java (for `openapi-generator-cli.jar`), Node.js, git and the backend in the version to release.

1. Create a branch from `main`.
   Commit changes to `generateAPI.ps1` or the workflow before the next step: the changelog entry is built from the commit messages since the last version tag.
2. Start the backend (private API on port 7071, public API on port 7072).
3. Set `AGRAVITY_OAUTH2_TOKEN` (the whole `Authorization` header for the private API, `Bearer …`) and `OPENAPI_GENERATOR` (path to `openapi-generator-cli.jar`), then run `./generateAPI.ps1`. It:
   - regenerates the four packages in `src`,
   - asks whether to copy the Angular packages to the portal (`..\..\portal_unleashed`, or the path in `apiPath.txt`),
   - adds an entry for the version to `changelog.md` and opens it in VS Code.

   `-NoPrompt` skips the questions and the copy to the portal; `-NoPrompt -CopyToPortal` copies without asking.
4. Review the changelog entry, commit everything as `AgravityAPI <version>`, push and open a pull request.
   The workflow `npm packages` builds and checks all four packages; merge when it passes.
5. Tag the merge commit with the version and push the tag:

   ```console
   git switch main
   git pull
   git tag <version>
   git push origin <version>
   ```

   The workflow builds and checks the packages again and publishes them to npm (`gh run watch` follows it).
   npm can take a few minutes to show the new version.
   Prereleases (`12.0.4-alpha.1`) get the npm dist-tag `alpha` instead of `latest`.
   Re-running a failed release skips the packages that were already published.

A published version can't be replaced. If one is broken, publish a fixed version and deprecate the broken one:
`npm deprecate "@agravity/<name>@<version>" "<reason>"`.

Only the workflow publishes: locally you generate and commit, never run `npm publish` (the one exception is the first version of a new package, see below).
To check a build locally: `node scripts/verify-package.mjs src/agravityAPI-public/dist` or `node scripts/verify-package.mjs src/agravityAPI-ts-public`.

### One-time setup

The workflow publishes with npm trusted publishing: no npm token is stored in GitHub.
Every package has a trusted publisher on npmjs.com (GitHub Actions, organization `agravityio`, repository `agravity-sdk-typescript`, workflow `npm-packages.yml`, allowed action `npm publish`).
`repository.url` in each `package.json` must match this repository, which `generateAPI.ps1` sets.

Only needed when a fifth package is added; the four existing ones are set up.
npm accepts a trusted publisher only for a package that already exists, so the new package's first version has to be published by hand,
with a short-lived granular access token (an Angular package from its build output: `npm publish ./dist --access public`), then configure the trusted publisher (needs npm 11.15+ and 2FA on your account):

```console
npm login
npm trust github @agravity/<name> --file npm-packages.yml --repo agravityio/agravity-sdk-typescript --allow-publish
```

A new trusted publisher expires if no publish succeeds with it within 2 days, so configure it right before a release.
