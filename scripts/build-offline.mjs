import {readFileSync,writeFileSync} from 'node:fs';
const engine=readFileSync(new URL('../engine.mjs',import.meta.url),'utf8').replace(/^export /gm,'');
const index=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const bundled=index.replace(/<script type="module">\s*import \{[^}]+\} from '\.\/engine\.mjs';/,'<script>\n'+engine+'\n');
if(bundled===index||bundled.includes('import {')) throw Error('Could not bundle offline page');
const path=new URL('../play.html',import.meta.url);
if(process.argv.includes('--check')){if(readFileSync(path,'utf8')!==bundled)throw Error('play.html is stale: run node scripts/build-offline.mjs');}
else writeFileSync(path,bundled);
