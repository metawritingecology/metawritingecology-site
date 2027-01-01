// @ts-nocheck — Node's test runner has no ambient types in this repository.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { XMLValidator } from 'fast-xml-parser';

const source = readFileSync(new URL('../src/components/DesktopArticleEntries.astro', import.meta.url), 'utf8').replace(/\r\n/g, '\n');
const svgs = source.match(/<svg\b[\s\S]*?<\/svg>/g) ?? [];

test('homepage retains the accepted desktop SVG artwork without duplicate markup', () => {
  const hashes = svgs.map(svg => createHash('sha256').update(svg).digest('hex'));
  assert.equal(hashes.length, 3);
  assert.equal(hashes[0], '905e18b5041882f9522b63b3edd7f8fdc4245a0cf3920ec613c00652ce00516b');
  assert.equal(hashes[2], 'b5de80c13d60900fd286ca1f5ca41f2b4dfe4fd12b69fda2981de80b51db961a');
  assert.match(svgs[1], /class="history-art"[^>]*viewBox="250 215 1170 505"/);
  for (const svg of svgs) {
    assert.equal(XMLValidator.validate(svg), true);
    assert.match(svg, /aria-hidden="true"/);
    assert.match(svg, /focusable="false"/);
    assert.doesNotMatch(svg, /<image|data:image|<script/);
  }
  const ids = [...source.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(ids).size, ids.length);
});

function assertReadingLinks(markup: string) {
  const anchors = [...markup.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a\s*>/gi)];
  assert.equal(anchors.length, (markup.match(/<a\b[^>]*>/gi) ?? []).length, 'all links are closed');
  const paths = anchors.map(([, attrs, label]) => {
    assert.ok(label.replace(/<[^>]*>/g, '').trim() || /\baria-label="[^"\s][^"]*"/.test(attrs), 'each link has a label');
    const href = attrs.match(/\bhref="([^"]+)"/);
    assert.ok(href, 'each link has a quoted destination');
    return href[1];
  });
  assert.deepEqual(paths.sort(), [
    '/artistic-research/public-surface-case/the-first-northern-championships/',
    '/artistic-research/public-surface-case/the-first-northern-championships/#events',
    '/artistic-research/public-surface-case/the-first-northern-championships/#organisers-notice',
    '/artistic-research/#selected-public-reading',
    '/artistic-research/public-surface-case/2026-12-01/',
    '/artistic-research/public-surface-case/2026-12-01/#after-the-apology',
    '/artistic-research/public-surface-case/2026-12-02/',
    '/artistic-research/public-surface-case/2026-12-04-thirty-dollars-short/',
    '/artistic-research/public-surface-case/2026-12-04-who-stays/',
    '/artistic-research/public-surface-case/2026-12-05-a-new-position/',
    '/artistic-research/public-surface-case/2026-12-10-where-to-look/',
    '/artistic-research/public-surface-case/2026-12-12-purpose-of-payment/',
    '/artistic-research/public-surface-case/2026-12-13-the-age-of-those-who-speak/',
    '/artistic-research/public-surface-case/2026-12-14-the-sign/',
    '/artistic-research/public-surface-case/2026-12-14-the-name-they-marched-under/',
    '/artistic-research/public-surface-case/2027-01-01-a-place-still-reserved/',
    '/artistic-research/public-surface-case/2027-01-01-a-place-still-reserved/',
    '/artistic-research/public-surface-case/2026-12-29-who-signs-who-answers/',
    '/artistic-research/public-surface-case/2026-12-29-who-signs-who-answers/',
    '/artistic-research/public-surface-case/2026-12-27-the-second-contract/',
    '/artistic-research/public-surface-case/2026-12-22-what-comes-next-on-the-syllabus/',
    '/artistic-research/public-surface-case/2026-12-22-who-should-be-protected/',
    '/artistic-research/public-surface-case/2026-12-04/',
    '/artistic-research/public-surface-case/2026-08-18/',
    '/artistic-research/public-surface-case/2026-09-19/',
    '/artistic-research/public-surface-case/2026-10-04/',
    '/artistic-research/public-surface-case/2026-10-04-revisited/#latest-disciplinary-levels',
    '/artistic-research/public-surface-case/2026-10-04-revisited/#november-harm-reduction',
    '/artistic-research/public-surface-case/2026-10-04-revisited/#geneva-followup',
    '/artistic-research/public-surface-case/2026-10-04-revisited/',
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
    '/artistic-research/public-surface-case/2026-11-28/#recount-followup-heading',
    '/artistic-research/public-surface-case/2026-11-29-makes-no-difference-to-me/',
    '/artistic-research/public-surface-case/2026-11-30/',
    '/artistic-research/public-surface-case/2026-11-30/#tamsui-register-update',
    '/artistic-research/public-surface-case/2026-11-30/#zhongli-register-correction',
  ].sort());
}

test('the standalone Championships poster precedes two illustrated readings and the archive', () => {
  const start = source.indexOf('<article class="nc-card"');
  const archive = source.indexOf('<ul id="mwe-archive"');
  const main = source.slice(start, archive);
  const featured = [...main.matchAll(/<article class="guandu-plate homecoming-plate" aria-labelledby="([^"]+)"[\s\S]*?<\/article>/g)];
  assert.deepEqual(featured.map(([, id]) => id), ['a-place-still-reserved-title', 'who-signs-who-answers-title']);
  assert.match(featured[0][0], /a-place-still-reserved\/cover\.webp/);
  assert.match(featured[1][0], /who-signs-who-answers\/cover\.webp/);
  assert.doesNotMatch(source, /geneva-home-note/);
  const archiveMarkup = source.slice(archive, source.indexOf('</ul>', archive));
  const archiveLinks = [...archiveMarkup.matchAll(/<a class="mwe-card-link" href="([^"]+)"/g)].map(([, href]) => href);
  assert.deepEqual(archiveLinks.slice(0, 10), [
    '/artistic-research/public-surface-case/2026-12-27-the-second-contract/',
    '/artistic-research/public-surface-case/2026-11-30/#zhongli-register-correction',
    '/artistic-research/public-surface-case/2026-12-22-what-comes-next-on-the-syllabus/',
    '/artistic-research/public-surface-case/2026-12-22-who-should-be-protected/',
    '/artistic-research/public-surface-case/2026-10-04-revisited/#geneva-followup',
    '/artistic-research/public-surface-case/2026-12-14-the-name-they-marched-under/',
    '/artistic-research/public-surface-case/2026-12-14-the-sign/',
    '/artistic-research/public-surface-case/2026-12-13-the-age-of-those-who-speak/',
    '/artistic-research/public-surface-case/2026-11-28/#recount-followup-heading',
    '/artistic-research/public-surface-case/2026-12-12-purpose-of-payment/',
  ]);
  assert.equal(new Set(archiveLinks).size, 28);
  assert.equal((source.match(/<li class="mwe-card">/g) ?? []).length, 28);
  assertReadingLinks(source);
  const first = source.match(/<a\b[^>]*>[\s\S]*?<\/a>/)![0];
  assert.throws(() => assertReadingLinks(source + first));
  assert.match(source, /\.mwe-rail \.mwe-card\{flex:0 0 calc\(\(100% - \.55rem\)\/2\)/);
  assert.match(source, /@media\(max-width:650px\)\{\.mwe-rail \.mwe-card\{flex-basis:100%/);
  assert.doesNotMatch(source, /Layout preview|https:\/\/metawritingecology\.org/);
});

test('Kaohsiung uses the same reading link at all widths and keeps its picture on the homepage', () => {
  const art = readFileSync(new URL('../src/pages/artistic-research.md', import.meta.url), 'utf8');
  const article = readFileSync(new URL('../src/data/public-surface-case/2026-11-21/rendered-body.en.html', import.meta.url), 'utf8');
  const asset = '/assets/public-surface-case/2026-11-21/harbour-projection.webp';
  assert.ok(source.includes(`src="${asset}"`));
  assert.ok(!art.includes(asset), 'Art listing remains text-only');
  assert.ok(!article.includes(asset), 'article uses its own figures');
  assert.match(art, /Two concerts, three metro stops apart\./);
  assert.equal((article.match(/<li id="s\d+">/g) ?? []).length, 19);
  const sourceIds = new Set([...article.matchAll(/<li id="(s\d+)">/g)].map(m => m[1]));
  for (const [, ref] of article.matchAll(/href="#(s\d+)"/g)) assert.ok(sourceIds.has(ref), ref);
});

test('dated readings share the homepage date convention and remain in order', () => {
  const dates = ['2027-01-01', '2026-12-29', '2026-12-27', '2026-12-26', '2026-12-22', '2026-12-22', '2026-12-15', '2026-12-14', '2026-12-14', '2026-12-13', '2026-12-12', '2026-12-12', '2026-12-10', '2026-12-05', '2026-12-04', '2026-12-04', '2026-12-04', '2026-12-02', '2026-12-02', '2026-11-29', '2026-11-27', '2026-11-26', '2026-11-26', '2026-11-23', '2026-11-22', '2026-11-21', '2026-11-18', '2026-11-15', '2026-10-18', '2026-08-18'];
  const times = [...source.matchAll(/<time (?:class="mwe-date" )?datetime="([^"]+)">([^<]+)<\/time>/g)];
  assert.deepEqual(times.map(m => m[1]), dates);
  const format = new Intl.DateTimeFormat('en-GB', {day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'});
  const label = date => format.format(new Date(date));
  for (const [, date, text] of times) assert.ok(text.startsWith(label(date)), date);

  const pages = [
    ...['2026-07-25', '2026-07-31', '2026-08-07'].map(d => [d, `pages/artistic-research/public-slice/${d}.astro`]),
    ...['2026-08-18', '2026-08-22', '2026-09-19', '2026-10-04', '2026-10-04-revisited'].map(d => [d.slice(0, 10), `pages/artistic-research/public-surface-case/${d}.astro`]),
    ['2026-12-22', 'data/public-surface-case/what-comes-next-on-the-syllabus/rendered-body.en.html'],
    ['2026-12-27', 'data/public-surface-case/the-second-contract/rendered-body.en.html'],
    ['2026-12-29', 'data/public-surface-case/who-signs-who-answers/rendered-body.en.html'],
    ['2027-01-01', 'data/public-surface-case/a-place-still-reserved/rendered-body.en.html'],
    ['2026-12-22', 'data/public-surface-case/who-should-be-protected/rendered-body.en.html'],
    ['2026-12-14', 'data/public-surface-case/the-name-they-marched-under/rendered-body.en.html'],
    ['2026-12-14', 'data/public-surface-case/the-sign/rendered-body.en.html'],
    ['2026-12-13', 'data/public-surface-case/the-age-of-those-who-speak/rendered-body.en.html'],
    ['2026-12-12', 'data/public-surface-case/purpose-of-payment/rendered-body.en.html'],
    ['2026-12-10', 'data/public-surface-case/where-to-look/rendered-body.en.html'],
    ['2026-12-05', 'data/public-surface-case/a-new-position/rendered-body.en.html'],
    ['2026-12-04', 'data/public-surface-case/thirty-dollars-short/rendered-body.en.html'],
    ['2026-12-04', 'data/public-surface-case/who-stays/rendered-body.en.html'],
    ['2026-12-04', 'data/public-surface-case/why-rent-it-out/rendered-body.en.html'],
    ['2026-12-02', 'data/public-surface-case/for-the-sake-of-the-bigger-picture/rendered-body.en.html'],
    ...['2026-10-18', '2026-11-15', '2026-11-18', '2026-11-21', '2026-11-22', '2026-11-23', '2026-11-26'].map(d => [d, `data/public-surface-case/${d}/rendered-body.en.html`]),
  ];
  for (const [d, path] of pages) {
    const page = readFileSync(new URL(`../src/${path}`, import.meta.url), 'utf8');
    assert.ok(page.includes(`<time datetime="${d}">${label(d)}</time>`), path);
  }
});

test('homepage article cards use shared typography at all widths', () => {
  for (const role of ['h3', 'p', '.date', 'a']) {
    assert.ok(source.includes(`.scene-entry article ${role} { font-size:`) ||
              source.includes(`.scene-entry article ${role} { color: var(--muted); font-size:`), role);
  }
  assert.doesNotMatch(source, /\.(?:plate|guandu)-copy\s+h3\s*\{/);
});

test('the homecoming cover is homepage-only and both reading entries point to one clean article', () => {
  const art = readFileSync(new URL('../src/pages/artistic-research.md', import.meta.url), 'utf8');
  const article = readFileSync(new URL('../src/data/public-surface-case/2026-11-23/rendered-body.en.html', import.meta.url), 'utf8');
  const asset = '/assets/public-surface-case/2026-11-23/convergence-cover.svg';
  const svg = readFileSync(new URL('../public' + asset, import.meta.url), 'utf8');
  assert.ok(source.includes(`src="${asset}"`));
  assert.ok(art.includes('/artistic-research/public-surface-case/2026-11-23/'));
  assert.ok(!art.includes(asset));
  assert.doesNotMatch(article, /<(?:img|svg|figure)\b|unpublished draft|cover sample/i);
  assert.equal(XMLValidator.validate(svg), true);
  const ids = [...article.matchAll(/<li id="(s\d+)">/g)].map(m => m[1]);
  const refs = [...article.matchAll(/href="#(s\d+)"/g)].map(m => m[1]);
  assert.equal(ids.length, 11);
  assert.deepEqual(refs, ids);
  assert.match(source, /\.homecoming-plate img \{[^}]*object-fit: contain/);
});

test('Taipei neutrality uses a homepage-only cover and numbered article sources', () => {
  const route = '/artistic-research/public-surface-case/2026-11-26/';
  const asset = '/assets/public-surface-case/2026-11-26/balance-cover.svg';
  const art = readFileSync(new URL('../src/pages/artistic-research.md', import.meta.url), 'utf8');
  const article = readFileSync(new URL('../src/data/public-surface-case/2026-11-26/rendered-body.en.html', import.meta.url), 'utf8');
  const svg = readFileSync(new URL('../public' + asset, import.meta.url), 'utf8');
  assert.equal(source.split(asset).length - 1, 1);
  assert.ok(art.includes(route));
  assert.ok(!art.includes(asset));
  assert.doesNotMatch(article, /<(?:img|svg|figure)\b/);
  assert.equal(XMLValidator.validate(svg), true);
  const ids = [...article.matchAll(/<li id="(s\d+)">/g)].map(m => m[1]);
  const refs = [...article.matchAll(/href="#(s\d+)"/g)].map(m => m[1]);
  assert.deepEqual(ids, Array.from({length: 22}, (_, i) => 's' + (i + 1)));
  assert.deepEqual([...new Set(refs)], ids);
});

test('Between Two Pairs of Hands uses the existing reading width, the homepage-only cover, and approved sources', () => {
  const route = '/artistic-research/public-surface-case/2026-11-26-between-two-pairs-of-hands/';
  const asset = '/assets/public-surface-case/between-two-pairs-of-hands/cover.svg';
  const routeSource = readFileSync(new URL('../src/pages' + route.slice(0, -1) + '.astro', import.meta.url), 'utf8');
  const art = readFileSync(new URL('../src/pages/artistic-research.md', import.meta.url), 'utf8');
  const article = readFileSync(new URL('../src/data/public-surface-case/between-two-pairs-of-hands/rendered-body.en.html', import.meta.url), 'utf8');
  const svg = readFileSync(new URL('../public' + asset, import.meta.url), 'utf8');
  assert.ok(routeSource.includes('styles/public-surface-case-2026-11-26.css'));
  assert.match(article, /<article class="neutrality-case">/);
  assert.equal(source.split(asset).length - 1, 1);
  assert.ok(art.includes(route));
  assert.ok(!art.includes(asset));
  assert.doesNotMatch(article, /<(?:img|svg|figure)\b/);
  assert.equal(XMLValidator.validate(svg), true);
  assert.deepEqual([...article.matchAll(/<li id="(s\d+)">/g)].map(m => m[1]), Array.from({length: 9}, (_, i) => 's' + (i + 1)));
  assert.ok(article.includes('href="#s8"') && article.includes('href="#s9"'));
  assert.doesNotMatch(article, /wikisource|kodansha/);
});

test('How Taiwan Is Seen uses the shared reading layout and ends with four source groups', () => {
  const route = '/artistic-research/public-surface-case/2026-11-27/';
  const asset = '/assets/public-surface-case/how-taiwan-is-seen/cover.svg';
  const page = readFileSync(new URL('../src/pages' + route.slice(0, -1) + '.astro', import.meta.url), 'utf8');
  const art = readFileSync(new URL('../src/pages/artistic-research.md', import.meta.url), 'utf8');
  const article = readFileSync(new URL('../src/data/public-surface-case/how-taiwan-is-seen/rendered-body.en.html', import.meta.url), 'utf8');
  const svg = readFileSync(new URL('../public' + asset, import.meta.url), 'utf8');
  assert.ok(page.includes('styles/public-surface-case-2026-11-26.css'));
  assert.ok(article.includes('<article class="neutrality-case">'));
  assert.equal(source.split(asset).length - 1, 1);
  assert.ok(art.includes(route) && !art.includes(asset));
  assert.ok(!article.includes('<img') && !article.includes('<svg'));
  assert.equal(XMLValidator.validate(svg), true);
  const groups = ['s1', 's2', 's3', 's4'];
  assert.ok(groups.every(id => article.indexOf('id="' + id + '"') > article.indexOf('id="sources"')));
  const citations = article.slice(0, article.indexOf('id="sources"'));
  assert.doesNotMatch(citations, /href="https?:/);
  assert.deepEqual([...new Set([...citations.matchAll(/href="#(s\d+)"/g)].map(m => m[1]))], groups);
});

test('After the Count has one homepage cover, a text-only research entry, and a dated Korean follow-up', () => {
  const route = '/artistic-research/public-surface-case/2026-11-28/';
  const asset = '/assets/public-surface-case/after-the-count/cover.svg';
  const art = readFileSync(new URL('../src/pages/artistic-research.md', import.meta.url), 'utf8');
  const article = readFileSync(new URL('../src/data/public-surface-case/after-the-count/rendered-body.en.html', import.meta.url), 'utf8');
  const svg = readFileSync(new URL('../public' + asset, import.meta.url), 'utf8');
  assert.equal(source.split(asset).length - 1, 1);
  const tile = [...source.matchAll(/<li class="mwe-card">[\s\S]*?<\/li>/g)].map(match => match[0]).find(card => card.includes(asset));
  assert.ok(tile);
  assert.ok(tile.includes('<time class="mwe-date" datetime="2026-12-12">12 December 2026</time>'));
  assert.ok(tile.includes('<span class="mwe-date">Recount update</span>'));
  assert.ok(tile.includes(`href="${route}" aria-label="Original article: After the Count">Original article</a>`));
  assert.equal(tile.split(`href="${route}#recount-followup-heading"`).length - 1, 1);
  assert.ok(art.includes(route) && !art.includes(asset));
  assert.ok(!article.includes('<img') && !article.includes('<svg'));
  assert.ok(article.includes('664,586 votes, or 45.69 percent'));
  assert.ok(article.includes('11:29 p.m. Taiwan time'));
  assert.equal(XMLValidator.validate(svg), true);
  assert.deepEqual([...article.matchAll(/<li id="(s\d+)">/g)].map(match => match[1]), ['s1','s2','s3','s4','s5','s6','s7']);
});

test('Makes No Difference to Me uses one homepage cover and an independent text-only article', () => {
  const route = '/artistic-research/public-surface-case/2026-11-29-makes-no-difference-to-me/';
  const asset = '/assets/public-surface-case/makes-no-difference-to-me/cover.png';
  const research = readFileSync(new URL('../src/pages/artistic-research.md', import.meta.url), 'utf8');
  const article = readFileSync(new URL('../src/data/public-surface-case/makes-no-difference-to-me/rendered-body.en.html', import.meta.url), 'utf8');
  const cover = readFileSync(new URL('../public' + asset, import.meta.url));
  assert.equal(source.split(asset).length - 1, 1);
  assert.ok(research.includes(route) && !research.includes(asset));
  assert.ok(!/<(?:img|svg)\b/.test(article));
  assert.ok(article.includes('NT$6.85 billion'));
  assert.ok(article.includes('More than 7.4 million people voted yes.'));
  assert.ok(article.includes('Sources</h2>'));
  assert.equal(cover.toString('ascii', 1, 4), 'PNG');
});

test('The First Year of Several Countries uses the existing entry pattern and references stay local to the article', () => {
  const route = '/artistic-research/public-surface-case/2026-11-30/';
  const asset = '/assets/public-surface-case/the-first-year-of-several-countries/cover.webp';
  const research = readFileSync(new URL('../src/pages/artistic-research.md', import.meta.url), 'utf8');
  const article = readFileSync(new URL('../src/data/public-surface-case/the-first-year-of-several-countries/rendered-body.en.html', import.meta.url), 'utf8');
  assert.equal(source.split(asset).length - 1, 1);
  assert.ok(research.includes(route) && !research.includes(asset));
  assert.ok(!/<(?:img|svg)\b|threads\.(?:net|com)/i.test(article));
  const refs = [...article.matchAll(/href="#source-(\d+)"/g)].map(match => match[1]);
  assert.equal(new Set(refs).size, 9);
  for (const id of refs) assert.ok(article.includes('id="source-' + id + '"'));
  assert.ok(source.includes('class="mwe-card-link" href="' + route + '#zhongli-register-correction"'));
  assert.ok(source.includes('href="' + route + '#tamsui-register-update">6 December update</a>'));
  assert.ok(source.includes('href="' + route + '" aria-label="Original article: The First Year of Several Countries">Original article</a>'));
  const update = article.indexOf('id="tamsui-register-update"');
  const sources = article.indexOf('id="sources"');
  const correction = article.indexOf('id="zhongli-register-correction"');
  assert.ok(article.indexOf('29 November, 00:10.') < update && update < correction && correction < sources);
  const correctionCopy = article.slice(correction, sources);
  assert.match(correctionCopy, /The correct entry is FloLiDa\. Li from ZhongLi\./);
  assert.match(correctionCopy, /For the record, ZhongLi is ZhongLi\. Taoyuan is Taoyuan\./);
  assert.doesNotMatch(correctionCopy, /[\u3400-\u9fff]/);
  const page = readFileSync(new URL('../src/pages/artistic-research/public-surface-case/2026-11-30.astro', import.meta.url), 'utf8');
  assert.match(page, /\.neutrality-case \.register-correction h2 \{ color: #9aac91; \}/);
  assert.match(article.slice(sources), /ZhongLi correction: Public comments, 26 December 2026\./);
  assert.doesNotMatch(article.slice(sources), /ZhongLi correction:.*(?:social media|SNS)/i);
  assert.match(article.slice(update, sources), /<p lang="es"><i>Figuraba como Comisaría Central del Fuerte de Santo Domingo\.<\/i><\/p>/);
  assert.ok(article.slice(sources).includes('<!-- Upon review of the evidence presented, the allegation that this entry constitutes satire was not sustained. -->'));
  assert.doesNotMatch(article.slice(sources).replace(/<!--[\s\S]*?-->/g, ''), /The precinct entry is satirical|the allegation that this entry constitutes satire/);
  assert.equal(readFileSync(new URL('../public' + asset, import.meta.url)).toString('ascii', 8, 12), 'WEBP');
});

test('the Northern Championships has two reading entries and a separate non-collecting registration teaser', () => {
  const route = '/artistic-research/public-surface-case/the-first-northern-championships/';
  const registration = '/northern-championships-registration/';
  const asset = '/assets/northern-championships/stairs-and-ballot.svg';
  const art = readFileSync(new URL('../src/pages/artistic-research.md', import.meta.url), 'utf8');
  const poster = readFileSync(new URL('../src/pages' + route.slice(0, -1) + '.astro', import.meta.url), 'utf8');
  const teaser = readFileSync(new URL('../src/pages' + registration.slice(0, -1) + '.astro', import.meta.url), 'utf8');
  assert.equal(source.split(`href="${route}"`).length - 1, 1);
  assert.equal(source.split(`src="${asset}"`).length - 1, 1);
  assert.equal(XMLValidator.validate(readFileSync(new URL('../public' + asset, import.meta.url), 'utf8')), true);
  assert.ok(art.includes(`(${route})`) && !art.includes(asset));
  assert.ok(poster.includes(`href="${registration}"`));
  assert.match(poster, /href="https:\/\/web\.cec\.gov\.tw\/english\/"[^>]*>CEC<\/a>/);
  assert.match(poster, /Northern Championships Organising Committee/);
  assert.match(teaser, /will return in January 2028\./);
  assert.doesNotMatch(poster + teaser, /<(?:form|input)\b/);
});

test('Once It’s Been Said keeps the cover only on the homepage and links to the clean source', () => {
  const cover = '/assets/public-surface-case/once-its-been-said/cover.webp';
  const body = readFileSync(new URL('../src/data/public-surface-case/once-its-been-said/rendered-body.en.html', import.meta.url), 'utf8');
  const art = readFileSync(new URL('../src/pages/artistic-research.md', import.meta.url), 'utf8');
  assert.equal(source.split(cover).length - 1, 1);
  assert.ok(art.includes('/artistic-research/public-surface-case/2026-12-01/'));
  assert.ok(source.includes('class="mwe-card-link" href="/artistic-research/public-surface-case/2026-12-01/#after-the-apology"'));
  assert.ok(source.includes('href="/artistic-research/public-surface-case/2026-12-01/" aria-label="Original article: Once It’s Been Said">Original article</a>'));
  assert.ok(!art.includes(cover) && !body.includes(cover));
  assert.equal((body.match(/<blockquote>/g) ?? []).length, 3);
  assert.match(body, /href="https:\/\/youtu\.be\/DKY962Eeswg"/);
  assert.doesNotMatch(body, /\?si=|documented in screenshots/);
  const markers = [...body.matchAll(/href="#(source-\d+)"/g)].map(m => m[1]);
  assert.deepEqual(markers, [...body.matchAll(/id="(source-\d+)"/g)].map(m => m[1]));
});

test('the new reading uses a homepage-only cover and a text-only research entry', () => {
  const cover = '/assets/public-surface-case/for-the-sake-of-the-bigger-picture/after-the-polls-close.png';
  const body = readFileSync(new URL('../src/data/public-surface-case/for-the-sake-of-the-bigger-picture/rendered-body.en.html', import.meta.url), 'utf8');
  const art = readFileSync(new URL('../src/pages/artistic-research.md', import.meta.url), 'utf8');
  assert.equal(source.split(cover).length - 1, 1);
  assert.ok(art.includes('(/artistic-research/public-surface-case/2026-12-02/)'));
  assert.ok(!art.includes(cover) && !body.includes(cover));
  assert.deepEqual([...body.matchAll(/href="#(source-\d+)"/g)].map(m => m[1]), [...body.matchAll(/id="(source-\d+)"/g)].map(m => m[1]));
});

test('the two event stickers sit within their own events and the homepage update lands on the grid', () => {
  const poster = readFileSync(new URL('../src/pages/artistic-research/public-surface-case/the-first-northern-championships.astro', import.meta.url), 'utf8');
  assert.match(source, /href="[^"]*the-first-northern-championships\/#events"/);
  assert.match(poster, /class="nc-grid" id="events"/);
  assert.match(poster, /The Mochi Cup(?:(?!<\/section>)[\s\S])*?Utensils will be provided upon request/);
  assert.match(poster, /The Stair Descent(?:(?!<\/section>)[\s\S])*?stairway handrails on even-numbered floors will be removed/);
});

test('the competition card opens the latest organiser notice and retains the earlier event and original links', () => {
  const event = "/artistic-research/public-surface-case/the-first-northern-championships/";
  const poster = readFileSync(new URL('../src/pages'+event.slice(0,-1)+'.astro', import.meta.url), 'utf8');
  const update = source.indexOf(event+'#events');
  const notice = source.indexOf(event+'#organisers-notice');
  assert(update >= 0 && notice > update);
  assert.equal(source.split(event+'#organisers-notice').length, 2);
  assert.ok(source.includes('<h3><a href="' + event + '#organisers-notice">'));
  assert.ok(source.includes('href="' + event + '" class="nc-original-link">Original article</a>'));
  assert(source.includes("Also received: The 79 Party claims to have originated the event and has requested a note to that effect."));
  const bonus = poster.split('Bonus Points</h2>')[1]?.split('</section>')[0] ?? '';
  assert.match(bonus, /entrant has not yet started.<\/p>\s*<aside[^>]*id="organisers-notice"/);
  assert(bonus.includes("Organiser’s Notice"));
  assert(bonus.includes("The 79 Party has written to the organising committee to assert that it originated this event and to request that its claim be noted in the event announcement. The claim has been entered into the record. The competition rules remain unchanged."));
  assert.equal(poster.split('id="organisers-notice"').length, 2);
});

test('the competition feature retains its responsive headline rather than the generic link font', () => {
  assert.match(source, /\.scene-entry article\.nc-card h3 \{ font: 850 clamp\(1\.45rem, 5\.9vw, 4\.35rem\)\/\.97/);
  assert.match(source, /\.scene-entry article\.nc-card h3 a \{ font: inherit; \}/);
});

test('keyboard focus pauses archive rotation until explicit playback, without blocking manual controls', async t => {
  const { initHomepageArchive } = await import('../src/scripts/homepage-archive.ts');
  const calls: number[] = [];
  class Target extends EventTarget {
    matches() { return true; }
    setAttribute() {}
  }
  const rail = Object.assign(new Target(), {
    children: [0, 100, 200].map(left => ({ getBoundingClientRect: () => ({ left }) })),
    scrollLeft: 0, clientWidth: 100, scrollWidth: 300,
    getBoundingClientRect: () => ({ left: 0, width: 100 }),
    scrollTo: ({ left }) => calls.push(left),
  });
  const play = Object.assign(new Target(), { textContent: '' });
  const next = Object.assign(new Target(), { dataset: { dir: '1' } });
  const controls = Object.assign(new Target(), {
    hidden: true, querySelector: () => play, querySelectorAll: () => [next],
  });
  const document = Object.assign(new EventTarget(), {
    hidden: false, querySelector: name => name === '#mwe-archive' ? rail : controls,
  });
  const motion = Object.assign(new EventTarget(), { matches: false });
  let scheduled: (() => void) | undefined;
  const globals = { Element: Target, document, matchMedia: () => motion,
    sessionStorage: { getItem: () => null, setItem: () => {} },
    window: { setTimeout: fn => { scheduled = fn; return 1; } },
    clearTimeout: id => { if (id) scheduled = undefined; },
  };
  const originals = Object.entries(globals).map(([key]) => [key, Object.getOwnPropertyDescriptor(globalThis, key)]);
  t.after(() => { for (const [key, value] of originals) {
    if (value) Object.defineProperty(globalThis, key, value);
    else delete globalThis[key];
  }});
  for (const [key, value] of Object.entries(globals)) Object.defineProperty(globalThis, key, { value, configurable: true });
  t.mock.method(Math, 'random', () => 0);
  initHomepageArchive();
  assert.equal(play.textContent, 'Pause');
  assert.ok(scheduled);
  for (const area of [controls, rail]) {
    area.dispatchEvent(new Event('focusin'));
    assert.equal(play.textContent, 'Play');
    assert.equal(scheduled, undefined);
    area.dispatchEvent(new Event('focusout'));
    assert.equal(scheduled, undefined);
    next.dispatchEvent(new Event('click'));
    assert.equal(calls.pop(), 100);
    assert.equal(scheduled, undefined);
    play.dispatchEvent(new Event('click'));
    assert.equal(play.textContent, 'Pause');
    assert.ok(scheduled);
    scheduled();
    assert.equal(calls.pop(), 100);
  }
  motion.matches = true;
  motion.dispatchEvent(new Event('change'));
  assert.equal(play.textContent, 'Play');
  assert.equal(scheduled, undefined);
});

test('Bellwater sits before the archive and opens only the first published issue', () => {
  const component = readFileSync(new URL('../src/components/BellwaterHomepageEntry.astro', import.meta.url), 'utf8');
  const index = readFileSync(new URL('../src/pages/comics/bellwater/index.astro', import.meta.url), 'utf8');
  const reader = readFileSync(new URL('../src/pages/comics/bellwater/01.astro', import.meta.url), 'utf8');
  const styles = readFileSync(new URL('../src/styles/bellwater.css', import.meta.url), 'utf8');
  const latest = source.indexOf('aria-labelledby="who-signs-who-answers-title"');
  assert.ok(latest >= 0 && latest < source.indexOf('<BellwaterHomepageEntry />'));
  assert.ok(source.indexOf('<BellwaterHomepageEntry />') < source.indexOf('id="mwe-archive-title"'));
  assert.match(component, /class="bellwater-banner" href="\/comics\/bellwater\/"/);
  assert.match(component, /class="bellwater-plate" href="\/comics\/bellwater\/01\/"/);
  assert.match(component, /href="\/comics\/bellwater\/01\/">Read Issue 01/);
  assert.match(index, /href="\/#bellwater-entry"/);
  assert.match(index, /href="\/comics\/bellwater\/01\/">Read Issue 01/);
  assert.match(reader, /href="\/comics\/bellwater\/">← All issues/);
  assert.match(reader, /class="bellwater-zoom-trigger" href=\{issue\}/);
  assert.match(reader, /dialog\.showModal\(\)/);
  assert.match(styles, /@media\(max-width:650px\)[^\n]+\.bellwater-plate\{display:none\}/);
  const assets = new Set((component + index + reader).match(/\/assets\/bellwater\/[-a-z0-9.]+/g));
  assert.deepEqual([...assets].sort(), ['/assets/bellwater/homepage-banner.png', '/assets/bellwater/issue-01.png']);
  assert.doesNotMatch(component + index + reader, /data:image/);
});

test('the Issue 01 transcript follows the printed reading order and is reachable from zoom', () => {
  const reader = readFileSync(new URL('../src/pages/comics/bellwater/01.astro', import.meta.url), 'utf8');
  const transcript = reader.match(/<details[^>]+id="bellwater-transcript"[^>]*>([\s\S]*?)<\/details>/)?.[1];
  assert.ok(transcript);
  const printed = [
    'A Harbor Story • Issue 1', 'At Bellwater Harbor, work waits on the tide.',
    '1 • The Wait', 'Timber’s ready.', 'Then why wait?',
    '2 • The Passage', 'The landing lamp. Is the lane still closed?', 'We’ll check.',
    '3 • The Signal', 'I’ll signal the launch.', 'I’ll read the notice.', 'LANDING CLEAR',
    'Notice says clear. We’ll wait for the office to confirm.', 'CLEARANCE PENDING',
    'Regular Issue • 1964', 'Bellwater Press • Stories of the Working Waterfront',
  ];
  let cursor = 0;
  for (const line of printed) {
    const next = transcript.indexOf(line, cursor);
    assert.ok(next >= cursor, line);
    cursor = next + line.length;
  }
  assert.match(reader, /<details class="bellwater-transcript" id="bellwater-transcript">\s*<summary>Transcript<\/summary>/);
  assert.match(reader, /<form method="dialog">\s*<button value="transcript">Open transcript<\/button>/);
  assert.match(reader, /dialog\.returnValue = "";\s*dialog\.showModal\(\)/);
  assert.match(reader, /if \(dialog\.returnValue === "transcript"\) \{\s*transcript\.open = true;\s*summary\.focus\(\)/);
});

test('A New Position preserves its material cut-off and keeps external citations in Sources', () => {
 const page = readFileSync(new URL('../src/data/public-surface-case/a-new-position/rendered-body.en.html', import.meta.url), 'utf8');
 const [prose, notes] = page.split('<h2 id="sources">Sources</h2>');
 assert.match(prose, /2026-12-05T12:30:00\+08:00/);
 assert.doesNotMatch(prose, /href="https?:|Threads/);
 const noteIds = [...notes.matchAll(/<li id="(source-\d+)">/g)].map(m => m[1]);
 const citations = new Set([...prose.matchAll(/href="#(source-\d+)"/g)].map(m => m[1]));
 assert.equal(noteIds.length, 17);
 assert.deepEqual(new Set(noteIds), citations);
});

test('Where to Look keeps its illustration on the homepage and its sources at the end', () => {
  const route = '/artistic-research/public-surface-case/2026-12-10-where-to-look/';
  const art = readFileSync(new URL('../src/pages/artistic-research.md', import.meta.url), 'utf8');
  const article = readFileSync(new URL('../src/data/public-surface-case/where-to-look/rendered-body.en.html', import.meta.url), 'utf8');
  const asset = '/assets/public-surface-case/where-to-look/cover.webp';
  const [prose, notes] = article.split('<h2 id="sources">Sources</h2>');
  assert.ok(source.includes(`src="${asset}"`));
  assert.ok(art.includes(`[Enter Public Surface Case — Where to Look](${route})`));
  assert.ok(!art.includes(asset) && !article.includes(asset));
  assert.doesNotMatch(prose, /href="https?:|<img|screenshot/i);
  assert.match(prose, /The white robe was easy to describe, but it could be left out of the call\.<\/p>/);
  assert.equal((notes.match(/<li id="source-\d+">/g) ?? []).length, 4);
  assert.equal((notes.match(/href="https:/g) ?? []).length, 6);
  assert.doesNotMatch(notes, /utm_source|screenshot/i);
});

test('Purpose of Payment uses the reading shelf art and keeps sources after the approved ending', () => {
  const route = '/artistic-research/public-surface-case/2026-12-12-purpose-of-payment/';
  const art = readFileSync(new URL('../src/pages/artistic-research.md', import.meta.url), 'utf8');
  const article = readFileSync(new URL('../src/data/public-surface-case/purpose-of-payment/rendered-body.en.html', import.meta.url), 'utf8');
  const asset = '/assets/public-surface-case/purpose-of-payment/cover.webp';
  const [prose, notes] = article.split('<h2 id="sources">Sources</h2>');
  assert.ok(source.includes(`src="${asset}"`));
  assert.ok(art.includes(`[Enter Public Surface Case — Purpose of Payment](${route})`));
  assert.ok(!art.includes(asset) && !article.includes(asset));
  assert.doesNotMatch(article, /<!--|\b(?:draft|placeholder|screenshot|todo)\b/i);
  assert.doesNotMatch(prose, /href="https?:|<img/i);
  assert.match(prose, /Puma Shen \(Shen Po-yang\)/);
  assert.match(prose, /Maybe they like you\. Maybe they like your country\.<\/p>/);
  assert.equal((notes.match(/<li id="source-\d+">/g) ?? []).length, 4);
  assert.equal((notes.match(/href="https:/g) ?? []).length, 5);
});

test('In Transit stays between the featured readings and Bellwater, with a separate Fiction entry', () => {
  const entry = '<ShortFictionEntries placement="home" />';
  const after = source.indexOf('aria-labelledby="who-signs-who-answers-title"');
  assert.ok(after >= 0 && after < source.indexOf(entry));
  assert.ok(source.includes(entry + '\n<BellwaterHomepageEntry />'));
  const fiction = readFileSync(new URL('../src/pages/fiction.mdx', import.meta.url), 'utf8');
  assert.match(fiction, /<ShortFictionEntries placement="fiction" \/>[\s\n-]+## The Central Naming Tower/);
  const component = readFileSync(new URL('../src/components/InTransitEntry.astro', import.meta.url), 'utf8');
  assert.equal((component.match(/href="\/fiction\/in-transit\/"/g) ?? []).length, 2);
  const story = readFileSync(new URL('../src/pages/fiction/in-transit.astro', import.meta.url), 'utf8');
  assert.match(story, /<BaseLayout\b/);
  assert.match(story, /\(min-width: 1024px\) and \(hover: hover\) and \(pointer: fine\)[\s\S]+\.g6-story \{ max-width: 80ch; \}/);
  assert.equal((story.match(/<blockquote class="g6-record">/g) ?? []).length, 3);
  assert.doesNotMatch(component + story, /preview|\bdraft\b|noindex|\bSources\b/i);
});

test('Short Fiction shares one heading with G6 above One Address, Four Doors', () => {
  const component = readFileSync(new URL('../src/components/ShortFictionEntries.astro', import.meta.url), 'utf8');
  assert.equal((component.match(/<h2\b/g) ?? []).length, 1);
  assert.match(component, /<InTransitEntry placement=\{placement\} \/>\s+<OneAddressEntry placement=\{placement\} \/>/);
  const card = readFileSync(new URL('../src/components/OneAddressEntry.astro', import.meta.url), 'utf8');
  assert.match(card, /<a class="one-address-card" href=\{oneAddress.href\}>/);
  assert.match(card, /class="one-address-excerpt"/);
  assert.match(card, /@media \(max-width: 540px\)[\s\S]+grid-column: 1 \/ -1/);
  const svg = readFileSync(new URL('../public/assets/fiction/one-address-four-doors.svg', import.meta.url), 'utf8');
  assert.equal(XMLValidator.validate(svg), true);
  assert.equal((svg.match(/<use href="#porcelain-27" /g) ?? []).length, 4);
  const story = readFileSync(new URL('../src/pages/fiction/one-address-four-doors.astro', import.meta.url), 'utf8');
  assert.match(story, /<BaseLayout\b[\s\S]+oneAddress.paragraphs.map/);
  assert.match(story, /\.one-address-story \{ max-width: 80ch; \}/);
  const text = readFileSync(new URL('../src/data/oneAddressFourDoors.ts', import.meta.url), 'utf8');
  assert.match(text, /On Sunday there was one abandoned building across from the welfare office\./);
  assert.match(text, /He had faith, of course, even if it was no longer between his eyebrows\./);
  assert.match(text, /The money hadn’t come through yet\./);
  assert.doesNotMatch(card + story, /preview|\bdraft\b|\bSources\b/i);
});

test('A Correction follows the two existing stories and uses the same reading width', () => {
  const shortFiction = readFileSync(new URL('../src/components/ShortFictionEntries.astro', import.meta.url), 'utf8');
  assert.match(shortFiction, /<InTransitEntry placement=\{placement\} \/>\s+<OneAddressEntry placement=\{placement\} \/>\s+<ACorrectionEntry placement=\{placement\} \/>/);
  const oldStory = readFileSync(new URL('../src/pages/fiction/one-address-four-doors.astro', import.meta.url), 'utf8');
  const newStory = readFileSync(new URL('../src/pages/fiction/a-correction.astro', import.meta.url), 'utf8');
  const styles = (file: string) => file.split('<style>')[1].replaceAll('one-address', 'a-correction')
    .replaceAll('--address-', '--correction-').replace(/#[0-9a-f]{6}/gi, '<color>');
  assert.equal(styles(newStory), styles(oldStory));
  assert.match(newStory, /<em>A man dressed as The Mask outside City Hall\.<\/em>/);
  assert.match(newStory, /“Ya, ya, ya\. You even gave your character a family backstory\.”/);
  assert.doesNotMatch(newStory, /preview|\bdraft\b|\bSources\b/i);
});

test('The Age of Those Who Speak uses the shared case layout and both reading entries', () => {
 const route = '/artistic-research/public-surface-case/2026-12-13-the-age-of-those-who-speak/';
 const asset = '/assets/public-surface-case/the-age-of-those-who-speak/cover.webp';
 const art = readFileSync(new URL('../src/pages/artistic-research.md', import.meta.url), 'utf8');
 const page = readFileSync(new URL('../src/pages' + route.replace(/\/$/, '.astro'), import.meta.url), 'utf8');
 const body = readFileSync(new URL('../src/data/public-surface-case/the-age-of-those-who-speak/rendered-body.en.html', import.meta.url), 'utf8');
 assert.equal(source.split(asset).length - 1, 1);
 assert.ok(art.includes('[Enter Public Surface Case — The Age of Those Who Speak](' + route + ')'));
 assert.ok(!art.includes(asset) && !body.includes(asset));
 assert.ok(page.includes('public-surface-case-2026-11-26.css'));
 const [prose, notes] = body.split('<h2 id="sources">Sources</h2>');
 assert.match(prose, /Age of Those Who Speak for All That Lives\./);
 assert.equal((notes.match(/<li id="source-\d+">/g) ?? []).length, 9);
 assert.equal((prose.match(/href="#source-\d+"/g) ?? []).length, 11);
});

test('Public Surface Case citations use unbracketed superscript labels and valid targets', () => {
 const counts: [string, number][] = [
  ['2026-11-15', 9], ['2026-11-18', 18], ['2026-11-21', 23], ['2026-11-22', 17],
  ['2026-11-23', 9], ['2026-11-26', 14], ['after-the-count', 9], ['between-two-pairs-of-hands', 8],
  ['the-name-they-marched-under', 6], ['the-sign', 8], ['the-age-of-those-who-speak', 10], ['purpose-of-payment', 4], ['where-to-look', 4],
  ['makes-no-difference-to-me', 8], ['how-taiwan-is-seen', 5], ['2026-10-18', 36], ['2026-08-18', 1], ['2026-09-19', 5],
 ];
 for (const [name,count] of counts) {
  const path = ['2026-08-18','2026-09-19'].includes(name)
   ? '../src/pages/artistic-research/public-surface-case/' + name + '.astro'
   : '../src/data/public-surface-case/' + name + '/rendered-body.en.html';
  const markup = readFileSync(new URL(path, import.meta.url), 'utf8');
  const markers = ['2026-11-15','2026-11-18'].includes(name)
   ? [...markup.matchAll(/<a\b(?=[^>]*\bclass="(?:ref|source-citation)")(?=[^>]*\bhref="#source-\d+")[^>]*>[^<]*<\/a>/g)]
   : [...markup.matchAll(/<sup\b[^>]*>[\s\S]*?<\/sup>/g)].filter(([m]) => /href="#(?:s\d+|source-\d+|recount-source-\d+)"/.test(m));
  assert.equal(markers.length,count,name);
  for (const [marker] of markers) {
   assert.match(marker.replace(/<[^>]+>/g,'').trim(),/^R?\d+(?:,\s*R?\d+)*$/,name);
   for (const [,id] of marker.matchAll(/href="#([^"]+)"/g)) assert.equal(markup.split('id="' + id + '"').length,2,name + ': #' + id);
  }
 }
});

test('The Sign has two entry points, the existing article width and a Taipei source cutoff', () => {
 const route = '/artistic-research/public-surface-case/2026-12-14-the-sign/';
 const asset = '/assets/public-surface-case/the-sign/cover.webp';
 const art = readFileSync(new URL('../src/pages/artistic-research.md', import.meta.url), 'utf8');
 const page = readFileSync(new URL('../src/pages' + route.replace(/\/$/, '.astro'), import.meta.url), 'utf8');
 const body = readFileSync(new URL('../src/data/public-surface-case/the-sign/rendered-body.en.html', import.meta.url), 'utf8');
 assert.ok(page.includes('public-surface-case-2026-11-26.css'));
 assert.ok(art.includes('[Enter Public Surface Case — The Sign](' + route + ')'));
 assert.equal(source.split(asset).length - 1, 1);
 assert.ok(!art.includes(asset) && !body.includes(asset));
 assert.match(body, /<time datetime="2026-12-14T04:30:00\+08:00">14 December 2026, 04:30 \(Taiwan time\)<\/time>/);
 assert.ok(body.indexOf('There’s already a slogan.') < body.indexOf('<h2 id="sources">Sources</h2>'));
});

test('The Name They Marched Under uses the shared reading width, dated cutoff, and two entry points', () => {
 const route = '/artistic-research/public-surface-case/2026-12-14-the-name-they-marched-under/';
 const asset = '/assets/public-surface-case/the-name-they-marched-under/cover.webp';
 const art = readFileSync(new URL('../src/pages/artistic-research.md', import.meta.url), 'utf8');
 const page = readFileSync(new URL('../src/pages' + route.replace(/\/$/, '.astro'), import.meta.url), 'utf8');
 const body = readFileSync(new URL('../src/data/public-surface-case/the-name-they-marched-under/rendered-body.en.html', import.meta.url), 'utf8');
 assert.ok(page.includes('public-surface-case-2026-11-26.css'));
 assert.ok(art.includes('[Enter Public Surface Case — The Name They Marched Under](' + route + ')'));
 assert.equal(source.split(asset).length - 1, 1);
 assert.ok(!art.includes(asset) && !body.includes(asset));
 assert.match(body, /<time datetime="2026-12-14T15:30:00\+08:00">14 December 2026, 15:30 \(Taiwan time\)<\/time>/);
 assert.ok(body.indexOf('Chiang Kai-shek wouldn’t have approved.') < body.indexOf('<h2 id="sources">Sources</h2>'));
});

test('Who Should Be Protected keeps its cover on the homepage and its article date by itself', () => {
  const body = readFileSync(new URL('../src/data/public-surface-case/who-should-be-protected/rendered-body.en.html', import.meta.url), 'utf8');
  assert.equal(source.split('/assets/public-surface-case/who-should-be-protected/cover.webp').length - 1, 1);
  assert.doesNotMatch(body, /Source cutoff|<figure\b|<img\b/i);
  assert.match(body, /<time datetime="2026-12-22">22 December 2026<\/time>/);
  assert.equal((body.match(/<li id="source-\d+"/g) ?? []).length, 10);
});

test('Syllabus uses the notebook cover only on the homepage and preserves the eleven endnotes', () => {
  const body = readFileSync(new URL('../src/data/public-surface-case/what-comes-next-on-the-syllabus/rendered-body.en.html', import.meta.url), 'utf8');
  const listing = readFileSync(new URL('../src/pages/artistic-research.md', import.meta.url), 'utf8');
  assert.equal(source.split('/assets/public-surface-case/what-comes-next-on-the-syllabus/cover.webp').length - 1, 1);
  assert.ok(listing.includes('/artistic-research/public-surface-case/2026-12-22-what-comes-next-on-the-syllabus/'));
  assert.doesNotMatch(body, /<img\b|Source cutoff/i);
  assert.equal((body.match(/<li id="source-\d+"/g) ?? []).length, 11);
  for (let i=1;i<=11;i++) assert.ok(body.includes('href="#source-'+i+'"'));
});

test('The Second Contract uses its approved cover outside the article and nine linked endnotes', () => {
  const body=readFileSync(new URL('../src/data/public-surface-case/the-second-contract/rendered-body.en.html',import.meta.url),'utf8');
  const listing=readFileSync(new URL('../src/pages/artistic-research.md',import.meta.url),'utf8');
  assert.equal(source.split('/assets/public-surface-case/the-second-contract/cover.webp').length-1,1);
  assert.ok(listing.indexOf('27 December 2026 — The Second Contract') < listing.indexOf('22 December 2026 — What Comes Next on the Syllabus?'));
  assert.ok(listing.includes('/artistic-research/public-surface-case/2026-12-27-the-second-contract/'));
  assert.doesNotMatch(body, /<img\b|Source cutoff/i);
  assert.equal((body.match(/<li id="source-\d+"/g) ?? []).length,9);
  for(let i=1;i<=9;i++) assert.ok(body.includes('href="#source-'+i+'"'));
});


test('Who Signs, Who Answers? remains a featured reading with the approved cover and eight linked endnotes', () => {
  const body = readFileSync(new URL('../src/data/public-surface-case/who-signs-who-answers/rendered-body.en.html', import.meta.url), 'utf8');
  const listing = readFileSync(new URL('../src/pages/artistic-research.md', import.meta.url), 'utf8');
  const asset = '/assets/public-surface-case/who-signs-who-answers/cover.webp';
  assert.equal(source.split(asset).length - 1, 1);
  assert.ok(listing.indexOf('29 December 2026 — Who Signs, Who Answers?') < listing.indexOf('27 December 2026 — The Second Contract'));
  assert.ok(listing.includes('/artistic-research/public-surface-case/2026-12-29-who-signs-who-answers/'));
  assert.doesNotMatch(body, /<img\b|Source cutoff/i);
  assert.equal((body.match(/<li id="source-\d+"/g) ?? []).length, 8);
  for (let i = 1; i <= 8; i++) {
    assert.ok(body.includes('href="#source-' + i + '"'));
    assert.ok(body.includes('id="source-' + i + '"'));
  }
});

test('A Place Still Reserved is first, shares the dated case shell, and links every approved endnote', () => {
  const body=readFileSync(new URL('../src/data/public-surface-case/a-place-still-reserved/rendered-body.en.html',import.meta.url),'utf8');
  const page=readFileSync(new URL('../src/pages/artistic-research/public-surface-case/2027-01-01-a-place-still-reserved.astro',import.meta.url),'utf8');
  const listing=readFileSync(new URL('../src/pages/artistic-research.md',import.meta.url),'utf8');
  const asset='/assets/public-surface-case/a-place-still-reserved/cover.webp';
  assert.equal(source.split(asset).length-1,1);
  assert.ok(listing.indexOf('1 January 2027 — A Place Still Reserved') < listing.indexOf('29 December 2026 — Who Signs, Who Answers?'));
  assert.ok(listing.includes('/artistic-research/public-surface-case/2027-01-01-a-place-still-reserved/'));
  assert.doesNotMatch(body, /<img\b|utm_source|Source cutoff/i);
  assert.match(page,/public-surface-case-2026-11-26\.css/);
  assert.match(body,/class="neutrality-case"/);
  assert.equal((body.match(/<li id="source-\d+"/g) ?? []).length,11);
  for(let i=1;i<=11;i++) assert.ok(body.includes('href="#source-'+i+'"'));
  assert.ok(body.includes('A dictator passes through the capital in a procession. A masked revolutionary appears before the crowd and kills him.'));
});
