// Checks a built SDK package folder exactly as it will be published:
//   node scripts/verify-package.mjs src/agravityAPI-ts-public [expectedVersion]
//   node scripts/verify-package.mjs src/agravityAPI-public/dist [expectedVersion]   (Angular: ng-packagr output)
// - every entry point named in package.json is in the tarball, and type declarations are there
// - no TypeScript sources are shipped instead of the build output
// - Node can load the package the way it resolves it (require() and import())
import { execSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const [dir, expectedVersion] = process.argv.slice(2);
if (!dir) {
	console.error('Usage: node scripts/verify-package.mjs <package folder> [expected version]');
	process.exit(2);
}
const publishDir = resolve(dir);
if (existsSync(join(publishDir, 'ng-package.json'))) {
	console.error(`${dir} is an Angular source folder: check and publish its "dist" folder instead`);
	process.exit(1);
}
const pkg = JSON.parse(readFileSync(join(publishDir, 'package.json'), 'utf8'));

const errors = [];
const check = (ok, message) => ok || errors.push(message);

const packOutput = JSON.parse(execSync('npm pack --dry-run --json --ignore-scripts', { cwd: publishDir, encoding: 'utf8' }));
// npm <= 11 returns an array, npm 12 an object keyed by package name
const packed = Array.isArray(packOutput) ? packOutput[0] : Object.values(packOutput)[0];
const files = new Set(packed.files.map((f) => f.path.replace(/^\.\//, '')));

const collectStrings = (value) => (typeof value === 'string' ? [value] : value && typeof value === 'object' ? Object.values(value).flatMap(collectStrings) : []);
const entryPoints = [...new Set([pkg.main, pkg.module, pkg.types, pkg.typings, ...collectStrings(pkg.exports)].filter(Boolean).map((p) => p.replace(/^\.\//, '')))];

check(entryPoints.length > 0, 'package.json names no entry point (main, module, types or exports)');
for (const entry of entryPoints) check(files.has(entry), `entry point "${entry}" is not in the tarball`);
check([...files].some((f) => f.endsWith('.d.ts')), 'tarball contains no type declarations (.d.ts)');
const sources = [...files].filter((f) => f.endsWith('.ts') && !f.endsWith('.d.ts'));
check(sources.length === 0, `tarball contains TypeScript sources, e.g. ${sources.slice(0, 3).join(', ')}`);
if (expectedVersion) check(pkg.version === expectedVersion, `version is ${pkg.version}, expected ${expectedVersion}`);

// what Node itself loads; "module" is only read by bundlers
const esmEntry = pkg.exports?.['.']?.import ?? pkg.exports?.['.']?.default ?? pkg.main;
const requireFromPackage = createRequire(join(publishDir, 'package.json'));
if (pkg.peerDependencies?.['@angular/core']) {
	// partially compiled Angular libraries need the JIT compiler when loaded without the Angular linker
	await import(pathToFileURL(requireFromPackage.resolve('@angular/compiler')).href);
}
const loaders = [];
if (pkg.main && !pkg.type) loaders.push(['require', () => requireFromPackage(join(publishDir, pkg.main))]);
if (esmEntry) loaders.push(['import', () => import(pathToFileURL(join(publishDir, esmEntry)).href)]);
for (const [how, load] of loaders) {
	try {
		const exported = Object.keys(await load());
		check(exported.length > 0, `${how}() of ${pkg.name} exports nothing`);
	} catch (e) {
		errors.push(`${how}() of ${pkg.name} failed: ${e.message}`);
	}
}

if (errors.length) {
	console.error(`${pkg.name}@${pkg.version} is not publishable:\n - ${errors.join('\n - ')}`);
	process.exit(1);
}
console.log(`${pkg.name}@${pkg.version}: ${files.size} files, entry points ${entryPoints.join(', ')}, loaded via ${loaders.map(([how]) => how).join(' and ')}`);
