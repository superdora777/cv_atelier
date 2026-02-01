import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const tokenDir = path.join(rootDir, 'src', 'tokens');
const outCss = path.join(rootDir, 'src', 'styles', 'tokens.generated.css');
const outRegistry = path.join(rootDir, 'src', 'styles', 'tokens.registry.json');

const toKebab = (value) =>
  value
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .toLowerCase();

const flatten = (obj, parts = []) => {
  if (obj === null || obj === undefined) {
    return [];
  }

  if (typeof obj !== 'object' || Array.isArray(obj)) {
    return [[parts.map(toKebab).join('-'), String(obj)]];
  }

  return Object.entries(obj).flatMap(([key, value]) => flatten(value, [...parts, key]));
};

const readJson = (filePath) => JSON.parse(fs.readFileSync(filePath, 'utf8'));

const readJsonFiles = (dirPath) => {
  if (!fs.existsSync(dirPath)) {
    return [];
  }

  return fs
    .readdirSync(dirPath)
    .filter((file) => file.endsWith('.json'))
    .sort()
    .map((file) => ({
      name: path.basename(file, '.json'),
      value: readJson(path.join(dirPath, file)),
    }));
};

const buildDecls = (prefix, tokenObj) =>
  flatten(tokenObj).map(([token, value]) => ({
    name: `--${prefix}-${token}`,
    value,
  }));

const cssBlock = (selector, declarations) => {
  if (declarations.length === 0) {
    return '';
  }

  const lines = declarations.map((decl) => `  ${decl.name}: ${decl.value};`).join('\n');
  return `${selector} {\n${lines}\n}`;
};

const primitiveFiles = readJsonFiles(path.join(tokenDir, 'primitives'));
const semanticBase = readJson(path.join(tokenDir, 'semantic', 'base.json'));
const themeFiles = readJsonFiles(path.join(tokenDir, 'themes'));
const densityFiles = readJsonFiles(path.join(tokenDir, 'density'));
const templateFiles = readJsonFiles(path.join(tokenDir, 'templates'));
const accentFiles = readJsonFiles(path.join(tokenDir, 'accent'));

const primitiveDecls = primitiveFiles.flatMap((entry) =>
  buildDecls(`p-${entry.name}`, entry.value),
);
const semanticDecls = buildDecls('s', semanticBase);

const blocks = [
  '/* AUTO-GENERATED FILE: do not edit directly. */',
  cssBlock(':root', [...primitiveDecls, ...semanticDecls]),
  ...themeFiles.map((theme) =>
    cssBlock(`:root[data-theme="${theme.name}"]`, buildDecls('s', theme.value)),
  ),
  ...densityFiles.map((density) =>
    cssBlock(`:root[data-density="${density.name}"]`, buildDecls('s', density.value)),
  ),
  ...templateFiles.map((template) =>
    cssBlock(`:root[data-template="${template.name}"]`, buildDecls('cv', template.value)),
  ),
  ...accentFiles.map((accent) =>
    cssBlock(`:root[data-accent="${accent.name}"]`, buildDecls('s', accent.value)),
  ),
]
  .filter(Boolean)
  .join('\n\n');

const registry = {
  primitives: primitiveDecls,
  semantic: semanticDecls,
  themes: Object.fromEntries(themeFiles.map((theme) => [theme.name, buildDecls('s', theme.value)])),
  density: Object.fromEntries(
    densityFiles.map((density) => [density.name, buildDecls('s', density.value)]),
  ),
  templates: Object.fromEntries(
    templateFiles.map((template) => [template.name, buildDecls('cv', template.value)]),
  ),
  accents: Object.fromEntries(
    accentFiles.map((accent) => [accent.name, buildDecls('s', accent.value)]),
  ),
};

fs.writeFileSync(outCss, `${blocks}\n`, 'utf8');
fs.writeFileSync(outRegistry, JSON.stringify(registry, null, 2), 'utf8');
console.log(
  `Generated ${path.relative(rootDir, outCss)} and ${path.relative(rootDir, outRegistry)}`,
);
