// Build the published page from the source in src/.
//
//   npm install
//   node build.mjs            # bundle + inline into world.html
//   node build.mjs --build 67 # also set the version in src/data.ts and world-data.json
//   node build.mjs --check    # only verify the two version numbers agree
//   node build.mjs --slim     # same bundle without the embedded clips (see README-SOURCE.md)
//
// Two steps, the same two the page has always been built with:
//   1. esbuild bundles src/main.tsx into one JS file and one CSS file.
//   2. those two are inlined into a copy of index.html and written to world.html.
//
// The title swap is here because index.html is the original page and must not be
// edited: the built page carries its own title.

import { build } from 'esbuild';
import { readFile, writeFile, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

const TITLE = 'بيت سيلينا';
const argv = process.argv.slice(2);
const flag = (name) => {
    const i = argv.indexOf(name);
    return i >= 0 ? argv[i + 1] : undefined;
};
const wantBuild = flag('--build');
const checkOnly = argv.includes('--check');
const slim = argv.includes('--slim');

// --slim swaps clipdata.ts for an empty module, so the 59 embedded clips stay out of the page.
const slimPlugin = {
    name: 'slim-clipdata',
    setup(b) {
        b.onResolve({ filter: /^\.\/clipdata$/ }, () => ({ path: resolve('src/clipdata.slim.ts') }));
    },
};

async function versionOf(file, pattern) {
    const text = await readFile(file, 'utf8');
    const m = text.match(pattern);
    return m ? m[1] : null;
}

const dataBuild = () => versionOf('src/data.ts', /BUILD = '([^']+)'/);
const jsonBuild = async () =>
    existsSync('world-data.json')
        ? JSON.parse(await readFile('world-data.json', 'utf8')).build
        : null;

async function setVersion(v) {
    const data = await readFile('src/data.ts', 'utf8');
    await writeFile('src/data.ts', data.replace(/BUILD = '[^']+'/, `BUILD = '${v}'`), 'utf8');
    if (existsSync('world-data.json')) {
        const json = JSON.parse(await readFile('world-data.json', 'utf8'));
        json.build = v;
        await writeFile('world-data.json', JSON.stringify(json, null, 1), 'utf8');
    }
    console.log('version set to', v);
}

if (wantBuild) await setVersion(wantBuild);

// The version in the corner is the only defence against a cached page, so the two
// copies must agree or the build stops here.
const a = await dataBuild();
const b = await jsonBuild();
if (b !== null && a !== b) {
    console.error(`version mismatch: src/data.ts says ${a}, world-data.json says ${b}`);
    process.exit(1);
}
console.log('version', a, b === null ? '(no world-data.json here)' : `(json ${b})`);
if (checkOnly) process.exit(0);

await build({
    entryPoints: ['src/main.tsx'],
    bundle: true,
    platform: 'browser',
    minify: true,
    define: { 'process.env.NODE_ENV': '"production"' },
    loader: { '.css': 'css' },
    outfile: 'app.js',
    logLevel: 'warning',
    plugins: slim ? [slimPlugin] : [],
});

const js = await readFile('app.js', 'utf8');
const css = await readFile('app.css', 'utf8');
const shell = await readFile('index.html', 'utf8');
const head = shell.split('</head>')[0].replace('<title>pixel proof</title>', `<title>${TITLE}</title>`);
if (!head.includes(`<title>${TITLE}</title>`)) {
    console.error('index.html did not carry the expected <title>pixel proof</title>');
    process.exit(1);
}

const out = `${head}<style>${css}</style>\n</head>\n<body>\n<div id="root"></div>\n<script>${js}</script>\n</body></html>\n`;
await writeFile('world.html', out, 'utf8');
await rm('app.js', { force: true });
await rm('app.css', { force: true });
console.log(slim ? 'world.html (slim)' : 'world.html', out.length, 'bytes; js', js.length, 'css', css.length);
