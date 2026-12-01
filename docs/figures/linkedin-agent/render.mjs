// Requires the Graphviz `dot` executable. No application/runtime dependency.
// Run: node docs/figures/linkedin-agent/render.mjs [output-directory]
import fs from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url));
const out=process.argv[2] || path.resolve(here,'../../../public/projects/evidence');
await fs.mkdir(out,{recursive:true});
for(const name of ['architecture','workflow']) {
  const raw=execFileSync('dot',['-Tsvg',path.join(here,`${name}.dot`)],{encoding:'utf8'});
  const start=raw.indexOf('<svg');
  const openEnd=raw.indexOf('>',start);
  const viewBox=raw.slice(start,openEnd).match(/viewBox="([^"]+)"/)[1];
  const body=raw.slice(openEnd+1,raw.lastIndexOf('</svg>'));
  const title=name==='architecture'?'ReAct browser agent architecture':'Prompt-directed agent workflow';
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="960" viewBox="0 0 1200 960" role="img" aria-labelledby="figure-title"><title id="figure-title">${title}</title><desc>Graphviz figure based on the archived LinkedIn Recruitment Agent source. Static architecture, not a recorded execution trace.</desc><rect width="1200" height="960" fill="#fff"/><svg x="40" y="40" width="1120" height="880" viewBox="${viewBox}" preserveAspectRatio="xMidYMid meet">${body}</svg></svg>`;
  await fs.writeFile(path.join(out,`linkedin-agent-${name}.svg`),svg);
  console.log(`Rendered linkedin-agent-${name}.svg`);
}
