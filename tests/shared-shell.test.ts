// @ts-nocheck — Node contract tests; no new dependencies.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { DATED_SHELL_ROUTES, SHELL_EXCEPTIONS, shellCounts, assertShellCounts } from '../scripts/lib/shared-shell-contract.mjs';
const read = path => readFileSync(new URL('../'+path,import.meta.url),'utf8').replace(/\r\n/g,'\n');
const sha = s => createHash('sha256').update(s).digest('hex');
const baseline=JSON.parse(read('tests/fixtures/dated-shell-baseline.json'));
const approvedDatePresentation=JSON.parse(read('tests/fixtures/dated-shell-date-format.json'));

test('shell route coverage is the approved dated routes and two preserved exceptions',()=>{
 assert.deepEqual(DATED_SHELL_ROUTES,[
  '/artistic-research/public-slice/2026-07-25/','/artistic-research/public-slice/2026-07-31/','/artistic-research/public-slice/2026-08-07/',
  '/artistic-research/public-slice/2026-11-28/',
  '/artistic-research/public-surface-case/2026-08-18/','/artistic-research/public-surface-case/2026-08-22/','/artistic-research/public-surface-case/2026-09-19/',
  '/artistic-research/public-surface-case/2026-10-04/','/artistic-research/public-surface-case/2026-10-04-revisited/',
  '/artistic-research/public-surface-case/2026-10-18/',
  '/artistic-research/public-surface-case/2026-11-15/',
  '/artistic-research/public-surface-case/2026-11-18/',
  '/artistic-research/public-surface-case/2026-11-21/',
  '/artistic-research/public-surface-case/2026-11-22/',
  '/artistic-research/public-surface-case/2026-11-23/',
  '/artistic-research/public-surface-case/2026-11-26/',
  '/artistic-research/public-surface-case/2026-11-26-between-two-pairs-of-hands/',
  '/artistic-research/public-surface-case/2026-11-27/',
  '/artistic-research/public-surface-case/2026-11-28/',
  '/artistic-research/public-surface-case/2026-11-29-makes-no-difference-to-me/',
  '/artistic-research/public-surface-case/2026-11-30/',
  '/artistic-research/public-surface-case/2026-12-01/',
  '/artistic-research/public-surface-case/2026-12-02/',
  '/artistic-research/public-surface-case/2026-12-04/',
  '/artistic-research/public-surface-case/2026-12-04-who-stays/',
  '/artistic-research/public-surface-case/2026-12-04-thirty-dollars-short/',
  '/artistic-research/public-surface-case/2026-12-05-a-new-position/',
  '/artistic-research/public-surface-case/2026-12-10-where-to-look/',
  '/artistic-research/public-surface-case/2026-12-12-purpose-of-payment/',
  '/artistic-research/public-surface-case/2026-12-13-the-age-of-those-who-speak/',
  '/artistic-research/public-surface-case/2026-12-14-the-sign/',
  '/artistic-research/public-surface-case/2026-12-14-the-name-they-marched-under/',
  '/artistic-research/public-surface-case/2026-12-22-who-should-be-protected/',
  '/artistic-research/public-surface-case/2026-12-22-what-comes-next-on-the-syllabus/',
  '/artistic-research/public-surface-case/2026-12-27-the-second-contract/',
  '/artistic-research/public-surface-case/2026-12-29-who-signs-who-answers/',
  '/artistic-research/public-surface-case/2027-01-01-a-place-still-reserved/'
 ]);
 assert.deepEqual(SHELL_EXCEPTIONS,['/language-pressure-test-lab-prototype/','/404/']);
});

function removeApprovedIntegration(source, path) {
 const approvedCitations=JSON.parse(read('tests/fixtures/dated-shell-citation-format.json'));
 for (const [original, approved] of approvedCitations[path] ?? []) {
  assert.equal(source.split(approved).length, 2, 'exactly one approved citation line');
  source=source.replace(approved,original);
 }

 // Revert only the exact November additions to the revisited shell before verifying the historical digest.
 if (path === 'src/pages/artistic-research/public-surface-case/2026-10-04-revisited.astro') {
  const november = JSON.parse(read('tests/fixtures/revisited-november-shell.json'));
  for (const [original, approved] of november.reverse()) {
   assert.equal(source.split(approved).length, 2, 'exactly one approved November shell edit');
   source = source.replace(approved, original);
  }
 }

 // Revert only exact date-presentation changes before checking the historical digest.
 for (const [original, approved] of approvedDatePresentation[path] ?? []) {
  assert.equal(source.split(approved).length, 2, 'exactly one approved date presentation');
  source=source.replace(approved,original);
 }
 let s=source.replace('import FaviconLinks from "../../../components/FaviconLinks.astro";\n','')
  .replace(/^([ \t]*)<head>\n\1  <FaviconLinks \/>\n/m,'$1<head>\n')
  .replace('import SiteHeader from "../../../components/SiteHeader.astro";\n','')
  .replace('import SiteFooter from "../../../components/SiteFooter.astro";\n','')
  .replace('\n    <SiteHeader articleShell />','').replace('    <SiteFooter articleShell />\n','')
  .replace('<footer role="note">','<footer>');
 for (const [a,b] of [[':global(:where(main)) a{','a{'],[':global(:where(main)) a:hover{','a:hover{'],[':global(:where(main)) a:focus-visible,:global(:where(main)) summary:focus-visible{','a:focus-visible,summary:focus-visible{'],[':global(:where(main)) h1,:global(:where(main)) h2,:global(:where(main)) h3{','h1,h2,h3{'],[':global(:where(main)) p{margin:0}','p{margin:0}'],['footer:not(.site-footer){','footer{']]) s=s.replace(a,b);
 return s;
}
for (const [path,expected] of Object.entries(baseline.pages)) {
 test(`${path}: original complete page survives only approved shell, CSS, date-presentation and citation-format changes`,()=>{
  const s=read(path);
  assert.equal((s.match(/<SiteHeader\b/g)||[]).length,1);
  assert.equal((s.match(/<SiteFooter\b/g)||[]).length,1);
  assert.match(s,/<SiteHeader articleShell \/>/);assert.match(s,/<SiteFooter articleShell \/>/);
  assert.doesNotMatch(s,/<BaseLayout\b/);
  assert.equal(sha(removeApprovedIntegration(s,path)),expected,'head metadata, article text, local footer, scripts and ordering preserved');
  assert.notEqual(sha(removeApprovedIntegration(s.replace('<main','<main data-unapproved-change'),path)),expected,'unapproved markup cannot disappear in normalization');
 });
}
for (const [path,expected] of Object.entries(baseline.exceptions)) test(`${path}: exception is unchanged`,()=>assert.equal(sha(read(path)),expected));

test('extracted shared markup retains the exact original header/search and footer content',()=>{
 for (const [path,tag,key] of [['src/components/SiteHeader.astro','header','shared_header_whitespace_normalized'],['src/components/SiteFooter.astro','footer','shared_footer_whitespace_normalized']]) {
  const s=read(path);
  const raw=s.slice(s.indexOf(`<${tag} class="site-${tag}"`),s.indexOf(`</${tag}>`)+tag.length+3)
   .replace(' data-article-shell={articleShell ? "" : undefined}','').replace(' aria-label={articleShell ? "Site information" : undefined}','');
  assert.equal(sha(raw.replace(/\s+/g,' ')),baseline[key]);
 }
 const layout=read('src/layouts/BaseLayout.astro');assert.equal((layout.match(/<SiteHeader \/>/g)||[]).length,1);assert.equal((layout.match(/<SiteFooter \/>/g)||[]).length,1);
 assert.doesNotMatch(layout,/PublicSearchModal/);
});
test('dated case broad element styles are scoped without changing original article styles',()=>{
 const s=read('src/styles/public-surface-case-2026-10-04.css');
 const original=s.replace(/(\.case-2026-10-04 )main (?=(?:a|p|h[1-6]|button|input|select|textarea|ul|ol|li|summary|form|nav|header|footer)(?:[\s:{\[,]))/g,'$1');
 assert.equal(sha(original),baseline.case_stylesheet);
});


test('shared favicon links cover the standard layout and all standalone dated readings',()=>{
 const component=read('src/components/FaviconLinks.astro').trim().split('\n');
 assert.deepEqual(component,[
  '<link rel="icon" type="image/png" href="/favicon.png" />',
  '<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />',
  '<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />',
  '<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />'
 ]);
 for(const line of component){
  const [,url]=line.match(/href="([^"]+)"/);
  const bytes=readFileSync(new URL('../public'+url,import.meta.url));
  assert.equal(bytes.subarray(0,8).toString('hex'),'89504e470d0a1a0a',url);
  const size=line.match(/sizes="(\d+)x\1"/)?.[1];
  if(size) assert.deepEqual([bytes.readUInt32BE(16),bytes.readUInt32BE(20)],[Number(size),Number(size)],url);
 }
 const paths=['src/layouts/BaseLayout.astro',...DATED_SHELL_ROUTES.map(route=>'src/pages'+route.slice(0,-1)+'.astro')];
 for(const p of paths) {
  const source=read(p), head=source.match(/<head>([\s\S]*?)<\/head>/)?.[1];
  assert.equal((source.match(/<FaviconLinks \/>/g)||[]).length,1,p);
  assert.match(head,/<FaviconLinks \/>/,p);
  assert.doesNotMatch(head,/<link\b[^>]*\brel="(?:icon|apple-touch-icon)"/,p);
 }
});

const valid='<header class="site-header"><nav class="site-nav"><button data-search-modal-trigger></button></nav><div data-public-search><section class="public-search__dialog"><input data-search-input></section></div></header><footer class="site-footer"></footer>';
test('rendered shell counter recognizes real markup, boolean attrs and quoted angle brackets',()=>{
 assertShellCounts(shellCounts(valid),{present:true,dated:false},'/');
 assertShellCounts(shellCounts(valid.replace('<header','<header data-description="x > y"')),{present:true,dated:false},'/');
 assertShellCounts(shellCounts(valid.replace('<header ','<header data-article-shell ').replace('<footer ','<footer data-article-shell ')+'<footer role="note">Original article boundary</footer>'),{present:true,dated:true},'/dated');
});
test('the second usage slice has the dated site shell without a separate article footer',()=>{
 const route='/artistic-research/public-slice/2026-11-28/';
 const html=valid.replace('<header ','<header data-article-shell ').replace('<footer ','<footer data-article-shell ');
 assertShellCounts(shellCounts(html),{present:true,dated:true},route);
 assert.throws(()=>assertShellCounts(shellCounts(html+'<footer role="note">Unexpected article footer</footer>'),{present:true,dated:true},route),/original article footer count/);
});
test('A New Position uses the shared shell without a separate article footer',()=>{
 const route='/artistic-research/public-surface-case/2026-12-05-a-new-position/';
 const page=read('src/pages'+route.slice(0,-1)+'.astro');
 for (const component of ['SiteHeader','SiteFooter']) assert.equal(page.split('<'+component+' articleShell />').length,2);
 const body=read('src/data/public-surface-case/a-new-position/rendered-body.en.html');
 const html=valid.replace('<header ','<header data-article-shell ').replace('<footer ','<footer data-article-shell ')+body;
 assertShellCounts(shellCounts(html),{present:true,dated:true},route);
 assert.throws(()=>assertShellCounts(shellCounts(html+'<footer role="note">Unexpected article footer</footer>'),{present:true,dated:true},route),/original article footer count/);
});
test('rendered shell counter rejects missing/duplicate shells and ignores script/comment spoofs',()=>{
 for(const s of [valid+valid,valid.replace('class="site-footer"','data-class="site-footer"'),valid.replace('class="site-nav"','class="site-nav-copy"')]) assert.throws(()=>assertShellCounts(shellCounts(s),{present:true,dated:false},'/'));
 assertShellCounts(shellCounts(valid+'<!--'+valid+'--><script>const template='+JSON.stringify(valid)+'</script><style>.x{content:'+JSON.stringify(valid)+'}</style>'),{present:true,dated:false},'/');
 assertShellCounts(shellCounts('<main><header>Article</header><footer>Article boundary</footer></main>'),{present:false,dated:false},'/exception');
});

test('18 October article is text-only, citation-preserving and free of editing labels', () => {
 const body=read('src/data/public-surface-case/2026-10-18/rendered-body.en.html');
 const manuscript=read('src/data/public-surface-case/2026-10-18/article.en.md');
 const page=read('src/pages/artistic-research/public-surface-case/2026-10-18.astro');
 assert.equal((body.match(/<h1\b/g)||[]).length,1);
 assert.equal((body.match(/class="m-num">Movement \d{2}</g)||[]).length,9);
 assert.doesNotMatch(body,/<(?:img|svg|figure|figcaption)\b/i);
 assert.doesNotMatch(body+'\n'+manuscript,/\b(?:draft|editorial version|version history|final-edit)\b/i);
 assert.match(body,/17 octobre 2026 \(#17octobre\)/);
 assert.equal((body.match(/#17octobre/g)||[]).length,1);
 assert.match(body,/Event record through 18 October 2026, 04:23 UTC/);
 const sourceLinks=[...manuscript.matchAll(/\[[^\]]+\]\((https?:\/\/[^\s)]+)\)/g)].map(m=>m[1]);
 const renderedLinks=[...body.matchAll(/<a href="(https?:\/\/[^"]+)"/g)].map(m=>m[1].replace(/&amp;/g,'&'));
 assert.equal(sourceLinks.length,54);
 assert.deepEqual(renderedLinks.map(url=>new URL(url).href).sort(),sourceLinks.map(url=>new URL(url).href).sort());
 assert.match(page,/<SiteHeader articleShell \/>/);
 assert.match(page,/<SiteFooter articleShell \/>/);
 assert.match(page,/France Protests 2026: When History Returns to the Street/);
 assert.doesNotMatch(page,/noindex|og:|twitter:/i);
});


test('Beiyang skip link remains keyboard-accessible but is visually hidden until focused',()=>{
 const page=read('src/pages/artistic-research/public-surface-case/2026-11-18.astro');
 const css=read('src/styles/public-surface-case-2026-11-18.css');
 assert.match(page, /<a class="skip" href="#article">Skip to article<\/a>/);
 assert.match(page, /<main id="article"/);
 assert.match(css, /body > a\.skip\{position:absolute;left:-10000px\}/);
 assert.match(css, /body > a\.skip:focus\{left:12px;top:12px;z-index:10;/);
 assert.doesNotMatch(css, /body > a\.skip[^}]*display\s*:\s*none/);
});


test('The recent dated cases use the top navigation and shared footer without redundant bottom links', () => {
 assert.match(read('src/components/SiteHeader.astro'), /href="\/artistic-research\/"[^>]*>Artistic Research<\/a>/);
 for (const date of ['2026-11-18','2026-11-21','2026-11-22', '2026-11-23', '2026-11-26']) {
  const page=read(`src/pages/artistic-research/public-surface-case/${date}.astro`);
  assert.equal((page.match(/<SiteHeader articleShell \/>/g)||[]).length,1);
  assert.equal((page.match(/<SiteFooter articleShell \/>/g)||[]).length,1);
  assert.match(page,/<a class="skip" href="#article">Skip to article<\/a>/);
  assert.match(page,/<main id="article"/);
  assert.doesNotMatch(page,/Back to the beginning|Return to Artistic Research/);
 }
});

test('every public surface case uses the shared case-list return link at the end', () => {
 const dir='src/pages/artistic-research/public-surface-case/';
 const names=readdirSync(new URL('../'+dir,import.meta.url)).filter(name=>name.endsWith('.astro'));
 assert(names.includes('the-first-northern-championships.astro'));
 assert(names.includes('2026-08-18.astro'));
 for(const name of names) assert.match(read(dir+name), /<(?:SiteFooter articleShell|BaseLayout)\b/, name);
 assert.match(read('src/layouts/BaseLayout.astro'), /<SiteFooter \/>/);
 const footer=read('src/components/SiteFooter.astro');
 assert.match(footer, /showCaseReturn &&\s*\(\s*<nav\b[\s\S]*?href="\/artistic-research\/#public-surface-case">Back to Public Surface Cases<\/a>[\s\S]*?<footer/);
 assert.match(footer, /display: none;[\s\S]*?@media screen and \(max-width: 760px\)[\s\S]*?display: block/);
 assert.match(read('src/pages/artistic-research.md'), /^### Public Surface Case$/m);
});
