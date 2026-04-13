const fs = require('fs');
const path = require('path');

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (!token.startsWith('--')) continue;
    const key = token.slice(2);
    const value = argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[i + 1] : true;
    args[key] = value;
    if (value !== true) i += 1;
  }
  return args;
}

function usageAndExit(message) {
  if (message) {
    console.error(`Error: ${message}`);
  }
  console.log(
    [
      'Usage:',
      'node scripts/updateAltSource.js --source <path> --version <x.y.z> --build <n> --url <downloadURL> --size <bytes> [--notes "..."] [--date YYYY-MM-DD] [--bundle-id com.example.app] [--min-os 15.0]',
      '',
      'Example:',
      'node scripts/updateAltSource.js --source altstore/classic-source.json --version 1.0.1 --build 2 --url https://example.com/app-1.0.1.ipa --size 12345678 --notes "Bug fixes"',
    ].join('\n'),
  );
  process.exit(message ? 1 : 0);
}

const args = parseArgs(process.argv.slice(2));
if (args.help || args.h) usageAndExit();

const sourcePath = args.source;
const version = args.version;
const buildVersion = args.build;
const downloadURL = args.url;
const sizeRaw = args.size;

if (!sourcePath || !version || !buildVersion || !downloadURL || !sizeRaw) {
  usageAndExit('Missing one of required args: --source --version --build --url --size');
}

const bundleId = args['bundle-id'] || 'com.pengu.englishwordstrainer';
const releaseDate = args.date || new Date().toISOString().slice(0, 10);
const notes = args.notes || `Release ${version} (${buildVersion})`;
const minOSVersion = args['min-os'];
const size = Number(sizeRaw);

if (!Number.isFinite(size) || size < 0) {
  usageAndExit('--size must be a non-negative number of bytes');
}

const absoluteSourcePath = path.resolve(sourcePath);
if (!fs.existsSync(absoluteSourcePath)) {
  usageAndExit(`Source file not found: ${absoluteSourcePath}`);
}

const data = JSON.parse(fs.readFileSync(absoluteSourcePath, 'utf8'));
if (!Array.isArray(data.apps)) {
  usageAndExit('Invalid source: missing apps[]');
}

const app = data.apps.find((item) => item.bundleIdentifier === bundleId);
if (!app) {
  usageAndExit(`App with bundleIdentifier ${bundleId} not found in source`);
}

if (!Array.isArray(app.versions)) {
  app.versions = [];
}

const versionEntry = {
  version,
  buildVersion,
  date: releaseDate,
  localizedDescription: notes,
  downloadURL,
  size,
};

if (minOSVersion) {
  versionEntry.minOSVersion = String(minOSVersion);
}

app.versions = app.versions.filter(
  (item) => !(item.version === version && String(item.buildVersion) === String(buildVersion)),
);
app.versions.unshift(versionEntry);

fs.writeFileSync(absoluteSourcePath, `${JSON.stringify(data, null, 2)}\n`, 'utf8');
console.log(`Updated ${sourcePath} with ${version} (${buildVersion}) for ${bundleId}`);
