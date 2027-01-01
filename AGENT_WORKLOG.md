# Agent Worklog

This public summary records changes, validation and remaining limitations at the time of each entry. Later entries may supersede earlier candidates or add evidence; a historical pending status is not a statement of current readiness. Implementation checks and independent review are distinguished. Private operational details are omitted.

## Entry Format

Each entry records the task and affected surfaces, results, validation scope and unresolved limitations. Test results apply only to the candidate and environment described.

### 2026-09-20 - Public worklog redaction

Removed private operational details from the public worklog and its supporting documentation. The historical archive was removed from the published repository. Application code and public website content were unchanged. Tests were not run because this was documentation-only cleanup. Earlier Git history was not rewritten.

### 2026-10-04 - Independent Public Surface Case

Added the October 4 case, Artistic Research introduction and link, server-rendered reading branches, dated assets and exact sitemap exclusion. The manuscript, earlier specimens, root dependencies and production configuration were preserved.

Validation: The original pull-request head passed the full repository CI check suite.

### 2026-10-04 - Source completeness and print-state fixes

Preserved source-section prose in its authored order and restored each disclosure's original state after printing. Regression coverage includes prose around numbered sources, repeated printing, cancelled or closed print dialogs and subsequent cycles.

Validation: The full repository check suite passed with 1,185 tests and zero failures; the indexing stage passed 247 tests. CI for the follow-up commit was still pending at this entry.

### 2026-10-05 - October 4 revisited page and bounded indexing update

Added the revisited essay with seven earlier additions and three separately coloured October 5 updates, preserving the original text and URL. Changes cover the new page, data, styles, interaction asset, Artistic Research entry, selected dated-route indexing contracts and tests. Other indexing exclusions were preserved.

Validation: Nineteen artifact-integrity, event-model and static-print checks passed. The 19-file proposal reproduced the reviewed source snapshots. Independent source review found no draft-content blocker after attribution and print-fallback corrections. That review was sequential and concerned a pre-commit artifact, not an exact committed head.

Remaining: Full build and exact-head CI; rendered metadata and response headers; keyboard/mobile behaviour; browser and JavaScript-on/off printing. Linux site-ci remains the full-chain readiness authority.

### 2026-10-05 - Revisited stylesheet order and print regression coverage

Loaded the October 5 palette after shared/revisited styles. Added event-model tests executing both shipped handlers with multiple listeners, mixed disclosure states, absent original-app initialisation, repeated printing, cancellation and later cycles. Scoped CSS fallback and import-order mutation checks were added. The original essay and all ten additions were unchanged.

Validation: Three focused regressions passed. The preceding head passed Linux site-ci and the hosting build. The repaired head still required fresh CI and review. Actual browser print layout remained unverified.

### 2026-10-05 - Composed-reading preservation regressions and entry boundaries

Restored authored-comparison, source-evidence and non-causality qualifications in the Artistic Research introduction. Added checks for byte-identical recovery of the original after removing the seven earlier and three later insertions, unique IDs, resolved fragments, closed source disclosures and visible main paragraphs. Negative cases cover altered text, duplicate IDs, broken fragments and prose moved inside disclosures. Essay bodies were unchanged.

Validation: Two focused tests and their negative cases passed. The preceding head passed Linux site-ci; the new head required fresh CI and review. The preceding review confirmed stylesheet order and requested the additional checks and boundaries. Actual browser printing and complete accessibility coverage remained outstanding.

### 2026-10-05 - Publication-state cleanup and distinct reading groups

Removed two obsolete publication-state statements from the original manuscript and synchronised original/revisited renderings and metadata. Source-distinction, case-date and cutoff qualifications remained. A reversal test restores exactly the removed strings and verifies the original hashes.

Added distinct headings for earlier Public Slices and the later reading groups, preserving the introduction except for disclosure of this cleanup. Added a scoped print hover-colour override and a regression that rejects its removal. Other essay/addition text and the homepage were unchanged.

Validation: Five focused preservation, grouping and print tests passed. The isolated original renderer was not run. The preceding head passed Linux CI; this head required fresh CI and review. Actual print-engine and complete accessibility evidence remained outstanding. Prior review threads were not treated as resolved merely by this entry.

### 2026-10-05 - Historical quotation and short film transition

Added a two-sentence reference to the 2009 film *Prayers for Bobby* and a separately dated 18 September 2010 quotation from Chen Chun-ju. The Chinese quotation, labelled English translation and separate source/date limitations distinguish the event from the source's 27 September publication. The film is not presented as influencing the speaker; neither historical scene is described as responding to the 2026 case.

Removed a redundant new explanation. The seven earlier additions, three October 5 additions, historical source and film transition remain distinct. The existing argument and homepage were otherwise unchanged.

Validation: Twelve artifact checks and five bounded candidate contracts passed. Composition checks remove the new blocks and compare the remainder exactly with the current original. Full build and independent review of these additions had not run; exact-head CI and fresh review remained required. Earlier approval did not cover this new material.

### 2026-10-05 - Preserve explicit GitHub source-policy restrictions

Restricted the pinned-manuscript exception to the default repository policy. Explicit empty or narrower allowlists reject the URL; an explicit website-repository allowlist follows ordinary validation. Added validator and occurrence-classifier regressions for all three cases. Article, metadata, CSS and interaction behaviour were unchanged.

Validation: Seven focused assertions passed. The preceding head passed Linux site-ci and the hosting build. This repair required fresh exact-head CI and review. Real printing, accessibility and production-response verification remained incomplete.

### 2026-10-07 - Desktop homepage article entries

Integrated editorial artwork and copy as two reading groups after the homepage introduction, using a shared component. Existing prose, navigation, search, metadata, global styles and diagnostic components were preserved. This version displayed the entries only at widths of at least 1024 CSS pixels; narrower layouts remained unchanged.

Validation: Removing the new component/import exactly recovered the original homepage. Both desktop SVGs and three links matched the accepted preview; SVG XML was valid. Standalone preview rendering and article-link keyboard focus were checked. Integrated build/browser verification, exact-head CI and review remained pending. Mobile/touch variants were outside this version's scope.

### 2026-10-12 - Responsive homepage article entries

Completed the responsive homepage layout and repaired cascade continuity, check-tail integration and duplicate-link regressions. The two mobile SVGs and existing desktop SVGs were preserved exactly, sharing three article links. At widths up to 700 CSS pixels, mobile artwork follows the copy; above that, the desktop composition applies. Global reading width, prose, navigation and URLs were unchanged. Search closing restores focus to its opening control; the original issue had left focus on the document body.

Validation history: The preceding candidate passed 1,195 tests (1,194 passed, zero failed, one platform skip), build, static checks and build verifiers. Its built-worker browser checks passed 179 cases. A separate sequential review returned seven non-blocking findings; it did not approve the later repair.

Repair validation: Full check passed 1,199 tests (1,198 passed, zero failed, one permission-capability skip). Four homepage tests ran at the preserved pipeline tail. Build, static checks and verifiers passed. The browser matrix and reference comparisons passed 179 checks, with five additional focus/re-entry cases, for 184 total. Desktop and mobile reference images matched their respective accepted sources.

Limits: Exact 700/701 boundaries passed. Requested fractional layout widths remained untested because available viewport controls rounded or rejected them; failed attempts were excluded from pass counts. No useful-control focus fallback is claimed when the opener has been removed or the body opened the modal. Fresh independent difference review, exact-head CI, physical-device/Safari coverage and publication-process verification remained outstanding. Windows line-ending failures were corrected by restoring committed bytes, without changing tracked source or persistent Git settings.

### 2026-10-13 - Local desktop homepage width candidate

Prepared a card-only desktop-width candidate: the entry component grows from 712px to a 1064px cap on fine-pointer, hover-capable viewports of at least 1024px. SVG proportions remain intact and copy is capped at 460px. Touch/mobile styles, prose, article pages and navigation were unchanged. Taller cards were a visible design tradeoff.

Validation: Full local check passed 1,199 tests (1,198 passed, zero failed, one platform skip), including build and verifiers. Four SVG/link preservation tests passed. Browser behaviour checks passed across desktop/mobile sizes, repeated resizing, links, history, focus and search. Strict image comparisons retained two small SVG raster differences at 390px and 701px; the cause was unresolved at this entry.

Limits: Captures were synthetic local browser evidence, not physical-screen acceptance. Direct physical-screen observation failed before browser enumeration. Independent review and exact-candidate CI remained outstanding. This candidate was superseded by the following wider-scope entry.

### 2026-10-13 - Shared desktop site width; supersedes card-only candidate

Expanded the candidate to shared desktop containers, including title, navigation, preface and footer. Ordinary outer width is 1112px, with about 1064px of content; paragraphs retain an 80ch cap and the homepage preface uses the content width. Standalone readings share the outer width, while authored inner reading caps remain distinct. Existing wider graph workspaces retain their accommodation. Phone, touch and print rules are preserved. Copy, links, navigation entries and metadata were unchanged.

Validation: Full local check passed 1,199 tests (1,198 passed, zero failed, one Windows skip). A fresh build contained the expected width. Representative built-worker regression passed 134 checks across ordinary and custom layouts, graphs and the error page. A navigation alignment assertion was corrected because it compared top edges rather than aligned centres; a local preview crash was retained as a failed attempt.

Image investigation: Matched baseline/candidate DOM, styles and geometry showed three exact-zero full-page comparisons and repeat captures at each of 390px and 701px. Earlier element-image differences were consistent with raster/coordinate quantisation; the exact browser-internal cause remained inferred, and original failures were retained.

Limits: Independent review and exact-head CI were pending. Synthetic renders did not establish physical-screen acceptance; direct observation remained unavailable.

### 2026-10-13 - Shared-width exact check and independent-review capacity hold

The frozen source candidate passed the exact-commit full check: 1,199 tests, 1,198 passed, zero failed and one platform skip. Representative browser checks passed 134/134; six strict-zero full-page comparison pairs remained valid evidence.

The independent-review attempt failed because reviewer capacity was unavailable. It produced no completed review or findings and is not review approval. Exact-head CI and the required independent review remained outstanding. Physical-screen acceptance was still unverified.

### 2026-10-13 - Shared navigation and site footer on eight dated readings

Added shared navigation/search/header and site footer to eight standalone readings, preserving authored presentation, article footers, metadata/indexing and scripts. Prototype and error pages remain unchanged exceptions. Shared components appear exactly once; added chrome is hidden in print. Article footers use note semantics to avoid duplicate site landmarks. Search can restore focus to chart elements.

Two initial CSS-scoping attempts caused 16 spacing failures; they were corrected without relaxing comparisons. October pages remain standalone. Dependencies, production settings and navigation entries were unchanged.

Validation: Final local full check passed 1,214 tests (1,213 passed, zero failed, one existing Windows permission skip), plus build, static checks and verifiers. Fifteen source contracts passed, including preservation and negative cases. Rendered shell verification passed 54/54 routes. Browser baseline/candidate comparisons passed 243 checks plus 72 supplementary checks, 315 total, including all former spacing failures and responsive, keyboard, focus, navigation, disclosure and print-restoration cases.

Limits: These are local synthetic browser results, not physical-device acceptance. Independent review and exact-head CI were pending; Safari, physical devices and actual paper output remained untested. Initial failed artifacts were retained.

### 2026-10-13 - Dated-page independent-review capacity hold

The candidate retained the previously checked runtime/test sources. Line endings were restored to authored LF conventions, and all 15 preservation contracts passed again. No semantic source changes followed the 315 browser checks and local 1,214-test check.

A further independent-review attempt failed because reviewer capacity was unavailable. It produced no completed review or findings. Exact-head CI could provide separate build evidence, but could not replace the pending review. Manuscript, indexing, prototype and error-page content remained unchanged.

### 2026-10-14 - Independent review of the dated-page shell

A sequential independent review completed with no findings. All 22 bounded source items, delivered in 42 parts, were read; 43 successful reads including the manifest were checked for byte identity, completeness and scope. No runtime/test source changed after review.

The reviewer did not execute tests. The 315 browser checks and 1,214/1,214 Linux test passes remain implementation/CI evidence, not reviewer-run tests. Earlier failed review attempts remain historical failures. The following documentation-only change still required its own exact-head CI. Safari, physical-device and actual paper-output limits remained unresolved.

### 2026-10-18 - France public-surface reading and approved entry points

Added the English France/Taiwan/Hong Kong reading, homepage entry and Artistic Research introduction. The article uses the date-only route and has no inline illustration; the geometric SVG appears only on the homepage. The original 04:01 UTC snapshot and 04:23 UTC event-record cutoff remain distinct from later editing time.

The page preserves French/Chinese terms and the dated event hashtag. Canonical, language, structured metadata, indexing and shared-shell registration follow existing contracts. Earlier content, four existing SVGs, navigation, dependencies, lockfile and check pipeline were preserved. All 54 citations retain source/rendered URL parity. Fragment validation uses actual section IDs and retains missing-fragment negative cases.

Validation: Pinned-toolchain installation, Astro and TypeScript checks passed. Initial focused tests passed 305/305. A later source-contract batch passed 1,212/1,212, with no failures or skips. Diff and touched-prose checks passed. Full check stopped during Cloudflare prerender setup because network-interface enumeration failed; a retry could not start. No full-build or browser pass is claimed.

A sequential source review found no actionable content/preservation issue and identified a test-extraction false positive that was corrected. This was not a separate-lineage independent review and did not run browser tests or recheck external sources. Exact-head CI, hosted-preview/browser verification and a later release decision remained outstanding.

### 2026-11-15 - Guandu dated reading

Added the English Guandu reading, selected homepage illustration and Artistic Research listing. Updated dated-route metadata, shared-shell registration and related tests. Existing content and navigation are preserved; the illustration appears only on the homepage. Numbered references follow the existing reference typography.

Validation: Astro and TypeScript checks passed. Focused metadata, homepage, shared-shell, adjacency-metadata and indexing tests passed 316/316. Charset, pipeline-preservation and diff checks passed. Static desktop and mobile previews were inspected. Full build remains unverified because the local build environment failed during Cloudflare prerender setup.

Remaining: Successful full build and exact-commit CI verification. No independent review is claimed; static preview inspection is not an integrated runtime browser pass.

## Active Log Notice

This is the active public worklog. Repository guidance is in `AGENTS.md`.

### 2026-11-18 — Beiyang dated reading and entry surfaces

Agent: Codex. Implemented the author-approved English reading at the 18 November dated route, with a homepage card and Artistic Research entry. The approved illustration appears only on those two entry surfaces, not in the article. Removed draft/editorial presentation notices; preserved article wording, two broadcast passages, case-date metadata, 18 citations and 15 source entries. Shared site navigation and earlier content remain unchanged. Added scoped styling, route/shell registration and updated expected route/link contracts; no dependency or pipeline changes.

Pre-append inventory: based on main 0c42d0010c447cfda5d2cd0d8243bc863ac73361. Remote open-PR query returned none. Relevant sanitize-guandu-worklog work is merged_via_pr: GitHub PR #170 reports merged on 15 November, merge commit d913779f9cfd7f997722460af54c8fc68ffc2f06. Local Guandu candidate trees match the earlier integrated source tree except historical worklog records; those branches and records were not modified. Remaining remote branch names were inventoried without inferring unmerged status from ancestry. Historical dependency branches are a separate queue, not included in this content change.

Files: new dated page, rendered article, scoped style and PNG asset; homepage component, Artistic Research markdown, metadata registry, shell route contract and four corresponding tests. Existing worklog bytes were preserved as an exact prefix.

Validation: pinned pnpm frozen-lockfile installation; Astro check 0 errors and 0 warnings (4 hints); TypeScript check passed; 328 focused metadata, indexing, homepage, shared-shell, charset and pipeline-structure tests passed. Diff whitespace, article-text/citation preservation, source fragments, image identity and entry-only image placement checks passed. Full check stopped during Cloudflare prerender setup at `uv_interface_addresses returned Unknown system error 1`; no full build or integrated browser pass is claimed. Offline three-surface preview is a static review artifact, not production-build evidence.

No independent review is claimed. Reviewer interface: unknown; reviewer lineage: unknown; review mode: unknown; reviewed commit: unknown; review evidence reference: unknown. Exact-head CI and author review remain pending. This change prepares a draft PR only; no merge, production deployment or publication is authorized by this entry.

### 2026-11-18 — Beiyang CI route-count follow-up

Agent: Codex. With author approval, corrected two missed fixed-count checks after the new reading increased the site to 49 indexable routes and 51 registered routes; the two noindex routes remain unchanged. Added the 18 November route to the named rendered metadata-verification list and a regression assertion for that coverage. Article content, entry images, navigation, dependency inputs and the frozen check pipeline are unchanged.

Inventory refresh: PR #174 is the only open PR returned by GitHub; its base remains 0c42d0010c447cfda5d2cd0d8243bc863ac73361 and the previous Guandu work remains verified merged via PR #170. This is a continuation of the same content branch, not an integration of other work. Historical worklog bytes are preserved.

Failure evidence: Site CI run 44346321176, job 134949568375, reported `FAIL INDEXABLE_COUNT exactly 48 indexable routes — 49`; the unmodified adjacency metadata test separately reproduced `49 !== 48`. Modified files: scripts/verify-metadata-build.mjs and tests/public-surface-adjacency-map/metadataIndexing.test.ts. Validation: 302 focused metadata/indexing/adjacency/pipeline tests passed, including the new named-route regression test; git diff --check passed. Full rendered verification remains delegated to exact-head Linux CI because the local Cloudflare environment cannot complete the production build; broader local lifecycle suites were not yet complete at this checkpoint. No independent review or CI pass claimed. No merge or deployment.

### 2026-11-18 — Match the Artistic Research text-only list

Agent: Codex. At the author's request, removed only the Beiyang illustration element from the Artistic Research listing, retaining its dated heading, description and article link in the same text-only form as adjacent entries. The homepage preview illustration and image-free article are unchanged.

Pre-append inventory: current main 14de4471907a3c1a6f1f7be028c7297c0f7064d9 includes merged PR #174 (GitHub merge timestamp 18 November 17:08:29 UTC); open-PR query returned none. Earlier Guandu work remains merged via PR #170. No other branch was integrated, rewritten or deleted. Historical worklog bytes remain an exact prefix.

Files changed: src/pages/artistic-research.md and this appended record. Validation: 322 homepage, shared-shell, indexing, metadata and charset tests passed; exact-diff assertion confirms one image element and its following blank line are the only page changes; homepage image retained and article image-free checks passed; git diff --check passed. Full-build verification is left to exact-head CI due to the previously recorded local Cloudflare environment limitation. No independent review claimed. Separate follow-up draft PR only; no merge or deployment.

### 2026-11-21 — Kaohsiung dated reading and entry surfaces

Agent: Codex. Prepared the author-requested English reading, homepage card with the projection illustration, and a text-only Artistic Research entry. The dated article retains its two internal figures. Existing works, earlier cards and top navigation remain unchanged. The article identifies public commentary and first-person accounts without identifying private material supplied to the editor, and does not embed screenshots.

Pre-append inventory: main 4f1196982fb9d506d3b8e4f597c37e67ed4a0f03. PR #176 is an existing, separately held Beiyang correction; its stylesheet and regression test are not incorporated in this draft. Dependabot PRs #171, #172 and #173 are a separate queue. No other open feature PR was returned. No other branch was integrated, rewritten or deleted.

Files: homepage and Artistic Research entries; dated Astro page, English HTML payload, scoped CSS and two WebP assets; route and shared-shell registration and accompanying build-verifier and test expectations. Dependencies, check pipeline and worklog history are preserved.

Validation: 340 focused tests passed; Astro check 0 errors, 0 warnings (4 existing hints); git diff --check and citation fragment checks passed. Local build compiled the Vite bundles but stopped in Cloudflare prerender setup at `uv_interface_addresses returned Unknown system error 1`. Exact-head Linux CI and author review remain outstanding. No independent review of the integrated commit is claimed: reviewer interface, reviewer lineage, review mode, reviewed commit and review evidence reference are unknown. Draft for review only; no merge or deployment.

### 2026-11-21 — Bring the Kaohsiung welcome anecdote into the closing comparison

Agent: Gary (OpenAI). At the author's request, kept the World Games Station wayfinding in the transport opening and moved the Mallorca visitor and the quiet offer of help to the closing Liuhe–Lima comparison. The original source references, ending, illustrations, homepage and Artistic Research entry are unchanged. No screenshots or new factual claims were added.

Pre-append inventory: continuing draft PR #177, whose base is 4f1196982fb9d506d3b8e4f597c37e67ed4a0f03. Beiyang draft PR #176 remains on hold and unchanged; PRs #171–173 are the separate dependency queue. No other open feature PR was returned. The entire previous worklog is preserved.

Files changed: src/data/public-surface-case/2026-11-21/rendered-body.en.html and this appended record. Validation: 38 focused shell, homepage and charset tests; citation-target and worklog-prefix checks; git diff --check. Full build not rerun for this prose edit. No independent review, merge or deployment.

### 2026-11-21 — Keep recognition separate from contact in the Liuhe passage

Agent: Gary (OpenAI). Added one interpretive paragraph after the Liuhe footage passage, using the phone and the decision not to follow to express the author's point about learned restraint. It is written as a possibility, not an account of a specific spectator or a claim about a whole city. No wildlife analogy, new sources, screenshots or factual claims were added.

Pre-append inventory: continued draft PR #177 at 36c7c228abfd22e7cfe258376d5330c45b57392b, based on main 4f1196982fb9d506d3b8e4f597c37e67ed4a0f03. The separately held Beiyang draft #176 and dependency PRs #171–173 were not integrated. All earlier worklog entries are preserved.

Files changed: src/data/public-surface-case/2026-11-21/rendered-body.en.html and this appended record. Validation: 38 focused shell, homepage and charset tests passed; single-paragraph insertion, unchanged link and anchor checks, and git diff --check passed. No full build or independent review claimed. No merge or deployment.

### 2026-11-21 — Align homepage typography and dated reading labels

Agent: Gary (OpenAI). Unified the date presentation in the homepage reading cards, the Artistic Research index and all twelve dated reading headers (the Beiyang header already complied). The six homepage cards now share title, summary, date and link typography at every width. Kept artwork, card order, reading destinations and evidentiary cutoff values. No article body was rewritten; the homepage scope is the public reading cards.

Pre-append inventory: continued draft PR #177 at 2bb6fc3cca69acc4feed769d283ae3d15ed13e05 with main at 4f1196982fb9d506d3b8e4f597c37e67ed4a0f03. Beiyang draft #176 remains separately held; dependency PRs #171–173 were not integrated. All earlier worklog entries are preserved.

Files changed: DesktopArticleEntries.astro, the Artistic Research index, the dated slice/case header templates or payloads, exact date-only shell normalization fixture, homepage and preservation assertions, and this worklog. Validation: 345 focused tests passed; Astro check found 0 errors, 0 warnings and 4 existing hints. Original shell digests, artwork hashes and reading link destinations remain tested. git diff --check passed. Local headless Chromium could not start because its process socket was denied; no browser visual pass or exact-head CI pass is claimed here. No independent review, merge or deployment.


## 2026-11-18 — Beiyang article skip-link visibility
- Agent: ChatGPT assigned engineering task.
- Authorization: author requested removal of the visible Skip to article label; preserve accessible navigation where needed. No merge or deployment authorized.
- Inventory before append: main 4f119698 contains merged PR #175; #174 and #170 previously confirmed merged. GitHub open PR inventory empty. No other relevant unmerged work identified; existing branches and worklog history preserved.
- Change: dated Beiyang stylesheet hides its direct-child skip link offscreen, reveals it on keyboard focus, following the existing 18 October article pattern. Anchor and article target unchanged; no shared component or article copy changes.
- Files: dated stylesheet, shared-shell regression test, this append-only worklog.
- Validation: shared-shell and metadata contract tests, Astro check, diff whitespace check; exact-head Linux Site CI is full readiness authority. Local Cloudflare build is known blocked by uv_interface_addresses in this executor.
- Risk: keyboard focus intentionally reveals the navigation link; ordinary article reading no longer displays it. Other pages unaffected. No independent review; reviewer interface/lineage/mode/commit/evidence unknown.

### 2026-11-21 — Reconcile the Beiyang shortcut fix with current main

Agent: Gary (OpenAI). Author approved updating PR #176 and merging after checks. Carried forward only the prior Beiyang skip-link stylesheet and exact keyboard-accessibility assertion. Maintained the earlier date-format and homepage work; neither the article nor the target anchor changed.

Pre-append inventory: main 90516a4080947c09cee1ac5a3abeb54d70214e4f contains merged PR #177; PR #176 is the active branch, and #171–173 are dependency PRs. Main's worklog is preserved as a byte prefix. The original #176 worklog entry is appended unchanged.

Files: src/styles/public-surface-case-2026-11-18.css, tests/shared-shell.test.ts and this worklog. Local shared-shell, homepage and charset validation: 41 tests passed. git diff --check passed. Exact-head Site CI and deployment were not yet verified at this checkpoint. No independent review claimed.

### 2026-11-21 — Limit the #173 XML tooling upgrade to its intended scope

Agent: Gary (OpenAI). The owner authorized sequential dependency maintenance (#173, then #171, then #172), each gated by full CI. Updated the development-only fast-xml-parser pin from 5.12.0 to 5.12.1 and its required fast-xml-builder resolution from 1.3.1 to 1.3.2. Excluded unrelated Astro, Prism and Prettier lockfile churn from the original automated diff. Kept the exact dependency and lockfile guards; only updated the authorized pin and audited lockfile SHA-256.

Inventory: main 83a5ecfb80bd6ddfcf5c79d268712a8f63a384ae contains merged #176 and #177; #171 and #172 remain separate dependency work in the user's approved sequence. Main worklog is preserved byte-for-byte as a prefix. Files: package.json, pnpm-lock.yaml, tests/public-surface-adjacency-map/renderingBoundary.test.ts and this worklog. Local validation: selected lockfile hunks apply exactly and match reviewed byte count and SHA-256; exact-head full Linux CI required before merging. No live action performed by this patch.
Local guard suite on the assembled candidate: 13 checks passed (existing TypeScript evaluator; the new dependency installation is left to CI).

### 2026-11-21 — Constrain the refreshed #171 Cloudflare and Wrangler update

Agent: Gary (OpenAI). Continued the owner-approved dependency sequence after #173. Dependabot refreshed #171 to Cloudflare adapter 14.4.8 and Wrangler 4.164.0. Carried forward those exact two approved direct dependency updates and their required transitive closure, excluding unrelated Astro/MDX and checker changes. Preserved the exact direct-version and lockfile-identity guards, updating only the intended pins and audited lock identity.

Inventory: main 83ee64db5618487bb0afbf8d148e675d1a606347 includes #173, #176 and #177; #171 is current and #172 remains separate. Files: package.json, pnpm-lock.yaml, renderingBoundary.test.ts, and this append-only worklog. Frozen pnpm 10.34.5 installation and 21 local boundary/homepage checks passed. Audited lockfile: 148368 bytes, SHA-256 83daad2fba194630a404cdbc7b9e5d0e57baffa8a56340443dddc75ce9a65cc1. Full exact-head Site CI remains the merge gate. No manual deployment.

### 2026-11-21 — Complete the authorized Astro tooling update in #178

Agent: Gary (OpenAI). The owner approved Sitemap in #178 after Dependabot replaced #172. Updated the three direct pins only: Astro 7.4.12, MDX 8.1.6, and Sitemap 3.7.5. Kept the already merged Cloudflare 14.4.8, Wrangler 4.164.0 and XML tooling pins; rebound the adapter peer to the new Astro. Used the published astro2tsx 0.1.4 package to pair emnapi core/runtime 1.11.3 in the checker graph, without a global override. Kept the exact dependency-version and lockfile identity checks.

Inventory: main f128c5282f883e868e06f32d5ddfc886663ba61b includes #171, #173, #176 and #177. #172 was closed unmerged by Dependabot; #178 is the only open PR in the inventory. Main worklog is preserved byte-for-byte. Files: package.json, pnpm-lock.yaml, renderingBoundary.test.ts and this worklog. Frozen installation with pnpm 10.34.5, 21 local boundary/homepage tests and astro check (0 errors, 0 warnings) passed. Audited lockfile: 134938 bytes, SHA-256 0edbad78a24856cc5373861f40d33904711024280bf94059cfa634303c2f1d08. Full exact-head Linux CI is required before merge. No manual deployment.

### 2026-11-21 — Remove redundant bottom navigation on the two newest readings

Agent: Gary (OpenAI). At the owner's request, removed the standalone bottom-link block from the Beiyang and Kaohsiung case pages because the shared header already links Artistic Research. Retained the shared footer, keyboard skip link and content target, article copy, dates, sources, and artwork. Reviewed older readings: a few early Public Slices use a separately arranged return link, and several dated cases use a footer note for an evidence boundary. No old pages were changed.

Pre-append inventory: main 91a7422d8802da046c8f8a11b4f7db02c28039fd contains #176–#178, and the open PR query returned none. Historical worklog bytes are preserved.

Files: the 18 and 21 November Astro shells, tests/shared-shell.test.ts, and this append-only record. Validation: 42 focused tests passed and astro check reported 0 errors and 0 warnings (4 existing hints). No independent review or exact-head full Site CI pass yet. Draft only; no merge or deployment.

### 2026-11-22 - The Name on the Ballot

Prepared the dated English reading with the shared article header and footer, numbered sources, and the existing article palette and type. Added the illustrated homepage entry and text-only Artistic Research entry in date order. Registered the new route and extended the existing homepage, shell, and indexing checks without changing the check pipeline.

Validation: Dot prepared the local candidate. The focused contracts passed 312 tests. A two-page Astro static build verified the new and adjacent reading with the same shared page structure. The full Cloudflare build remains subject to repository CI; no production deployment or independent review was performed.

### 2026-11-22 - Beiyang reading layout alignment

Aligned the Beiyang article's title and reading gutters with the adjacent dated articles, and condensed the source list without changing the prose, contents links, 15 source targets, or 20 external source URLs. Changes are confined to the Beiyang rendered entry and its dedicated stylesheet.

Validation: Dot verified preservation of the article and link targets, and rendered the updated route in the focused Astro static build. No production deployment or independent review was performed.

### 2026-11-22 - Synchronize route-count checks for PR #181

Agent: Gary (OpenAI). Updated the adjacency metadata regression test to expect 51 indexable routes and the same two noindex previews, and to verify explicitly that both the Beiyang and Ballot readings are named in the rendered metadata verifier and registered as indexable. No route, article, style, dependency, or check-pipeline changes.

Pre-append inventory: PR #181 was the only open pull request. The relevant Beiyang, Kaohsiung, footer and Taipei follow-up work (#174–#177, #179–#180) is merged via PR. Routine dependency refs were excluded from the feature gate.

Files: tests/public-surface-adjacency-map/metadataIndexing.test.ts and this append-only entry. Reproduced both assertions before the fix; 323 focused tests passed afterward. Local full check reached the Cloudflare Vite build and stopped on the runner's network-interface system error; exact-head GitHub Site CI remains the full verification. No independent review, merge or production deployment.

### 2026-11-22 - Restore the Beiyang keyboard skip-link styling

Agent: Gary (OpenAI). Site CI run 44996772552 cleared the metadata assertions and found that the revised Beiyang stylesheet omitted the existing off-screen and visible-on-focus skip-link rules. Restored the original two scoped rules without changing the new reading layout or article content. The shell test retains its original accessibility assertions.

Inventory unchanged: #181 is separate from the merged Beiyang and adjacent reading work. Files: src/styles/public-surface-case-2026-11-18.css and this append-only entry. 323 focused tests passed after testing with the revised stylesheet actually in place. Full GitHub Site CI is the remaining check; no independent review, merge or deployment.

### 2026-11-23 — Prepare After the Votes Are Counted

Agent: Gary (OpenAI). The owner approved the existing convergence illustration and requested preparation of the homepage, Artistic Research index, and article. Added the cover only to the homepage card, a text entry to the Artistic Research index, and a clean dated article with a single centred reading width. Kept the shared navigation, keyboard skip link, site footer, and eleven source references.

Pre-append inventory: main d7d388bba6b8a37e2311cd9b632bf985ba1b78ae includes merged editorial PR #181; relevant remote branch names did not reveal another homecoming candidate. Open PR inventory returned only dependency work (#182 and #183), not included. The historical worklog is preserved as an exact byte prefix.

Files: DesktopArticleEntries.astro, the Artistic Research index, the new dated Astro page, HTML body, CSS and SVG, metadata registry and matching shell/indexing/layout checks. Validation: 340 focused tests passed, static Astro preview built 60 pages, browser verified both entries, a full 580 × 338 cover, no horizontal overflow at the tested widths, and an aligned headline, body, and sources. Production Cloudflare build was blocked by the local uv_interface_addresses permission error; exact-head CI was not run. No independent review of the resulting patch, PR, merge or production deployment.

### 2026-11-23 — Apply the approved manuscript to After the Votes Are Counted

Agent: Gary (OpenAI). Replaced the staged English article body with the author's approved manuscript, keeping its final paragraph and eleven numbered source entries. No further changes to the prepared homepage card, Artistic Research entry, art, route, or layout. The author requested a pull request, not a merge or deployment.

Pre-append inventory: remote main remained d7d388b; the prior editorial work is merged via PR #181. The only open PRs were dependency updates (#182 and #183), excluded from this change. Preserved the main worklog as an exact byte prefix.

Files: the dated rendered-body.en.html and this append-only entry. Checked the approved wording against the article output, the two entry links, homepage-only cover, and canonical URL. The local static build generated 60 pages, Astro diagnostics had no errors or warnings, and TypeScript passed. Full local check could not complete at the Cloudflare build stage because the runner denied network-interface enumeration (uv_interface_addresses); GitHub Site CI remains the full check.

Focused result: all 340 tests for the homepage, shell, character encoding, metadata, and indexing passed. The separate Wrangler-based metadata-verifier lifecycle suite did not complete locally; one case timed out. That suite remains for Site CI.

### 2026-11-23 — Integrate the approved Cloudflare and Wrangler baseline for #182

Agent: Gary (OpenAI). The owner authorized handling #182 first and #183 separately after it. Updated only the two direct pins in #182: the Cloudflare adapter 14.4.8 to 14.4.9 and Wrangler 4.164.0 to 4.165.0. Re-resolved from the existing main lockfile using pnpm 10.34.5, retained only the reachable deploy-tooling changes, and restored the unchanged imports' 398 resolved snapshots, including the checker and language-server's emnapi 1.11.3 peer binding. The existing compatible Vite plugin stays at 1.70.0; Astro, MDX, Sitemap and the frozen check chain remain unchanged. Updated only the approved Guard 9 baseline pins and audited lock identity.

Pre-append inventory: main 2261c2e75ecb59c37e7e45e55971d5d104946b77 includes merged editorial PR #184. The only other open dependency PR is #183, separately queued; no work from it was integrated. The #182 candidate retains both original bot head 2bae307814fc4dd60a5a79407459ac512273494a and current main as ancestors. This worklog preserves main as an exact byte prefix.

Files: package.json, pnpm-lock.yaml, tests/public-surface-adjacency-map/renderingBoundary.test.ts, and this worklog. Lockfile: 143113 bytes, SHA-256 2c59b6e16da08a0b3e2c36ea2408624a9c756f2a7f568c26ac23abca53723307. Frozen installation passed with pnpm 10.34.5; the Guard 9 and frozen pipeline suites passed 19 checks, Astro diagnostics reported zero errors and zero warnings (four existing hints), and TypeScript passed. The local checker ran on Linux with Node 24.22.3; exact-head GitHub Site CI on Node 22 is required before merge. No manual deployment.

### 2026-11-23 — Integrate the approved Astro and Sitemap baseline for #183

Agent: Gary (OpenAI). After #182 was merged, applied the owner's authorization for #183: Astro 7.4.12 to 7.4.13 and Sitemap 3.7.5 to 3.7.6. Rebound only the Astro peers of Cloudflare 14.4.9 and MDX 8.1.6, and retained the #182 Wrangler 4.165.0 and Cloudflare closure and the #178 checker/language-server emnapi 1.11.3 context. The new Astro subtree takes runtime 0.1.2, Rolldown 1.3.3 and its native bindings and OXC types. Vite 8.3.8 keeps its separate Rolldown 1.2.19. Existing reachable lock snapshots keep their accepted resolutions; only the two direct pins and their required reachable closure changed. The frozen check pipeline was not altered.

Pre-append inventory: main 8ea4544adeadc2e75a0b8432fc8ad3063265f35a contains merged PRs #182 and #184; #183 was the only open PR. The candidate merges current main into original bot head 652fde8194356c9293a7909305e56c6b4a8da5a0 and retains both as ancestors. Historical worklog is preserved as an exact byte prefix.

Files: package.json, pnpm-lock.yaml, tests/public-surface-adjacency-map/renderingBoundary.test.ts, and this worklog. Guard 9 lock identity: 149921 bytes, SHA-256 d2424fb6c0a50926b95d56787d23945eee2d31d46ccc95b37cf9cec5c6722ff4. Frozen installation with pnpm 10.34.5, all 316 focused checks, Astro diagnostics (zero errors and warnings), and TypeScript after Astro type generation passed on local Linux Node 24.22.3. Both baseline and candidate sitemap-enabled static builds generated 60 pages and the same 52 canonical sitemap URLs. Exact-head full GitHub Site CI on Node 22 is required before merge. No manual deployment.


### 2026-11-26 — Prepare the Taipei administrative-neutrality case for review

Agent: Gary (OpenAI). Prepared the owner-requested English case, its homepage-only balance illustration and Artistic Research entry, plus the first-use name in the 22 November case. The new case matches the recent dated article shell and 46-rem reading column. It dates and attributes the observed traffic controls, campaign statements and planned transport changes separately.

Files: new 26 November article, stylesheet and SVG; homepage entry, Artistic Research listing, registry, recent shell and discovery verification, 22 November rendered copy, and this append. No workflow, dependency, or deployment changes. Pre-append inventory: origin/main f4a3434ba050bd46e06b14da55a5dfb7610d3e93; GitHub search showed no open PRs. Relevant historical editorial and slice branches were identified; no conflicting 26 November branch was found. No branch was pushed.

Checks: frozen installation and Astro build passed on Windows / Node 24.18.0. Homepage responsive 10, metadata contract 28, shell contract 18, frozen pipeline 6, indexing/discovery 257 passed with one Windows skip. The existing October fixtures were read in their original Git LF format for the byte-sensitive tests; no changes to those files are part of this candidate. Rendered metadata 1438/1438 and shared shell 61/61 passed. Full Linux Site CI and independent review are pending. Review interface, lineage, mode and reviewed commit: not applicable; no independent reviewer was run. Evidence: local checks above. Draft remains local and must not be pushed or deployed while the publication hold is in effect.

### 2026-11-26: Revise the Taipei neutrality case after editorial review

Agent: Gary (OpenAI). With the owner's approval, clarified how Beiping East Road preceded the planned Ren'ai Road event, corrected the March 2025 recall chronology, and anchored the lead to both municipal transit notices. The draft distinguishes the survey's G6 from political identity and makes the reason for the France comparison explicit. Renumbered the sources in order of first appearance and updated the existing count assertion. The article layout, art, navigation, and earlier articles were left unchanged.

Pre-append inventory: origin/main f4a3434ba050bd46e06b14da55a5dfb7610d3e93 is unchanged; no open GitHub PRs. Prior relevant dated work is merged; the separate post-election work remains on hold and outside this change. No dependency or workflow changes.

Independent editorial review covered the manuscript and source labels, not the underlying sources. Full Linux Site CI was pending at the time of review.

### 2026-11-26: Retain the survey method without linking to results

Agent: Gary (OpenAI). The owner approved opening a draft PR with the G6 classification method retained and the direct link to the poll results removed. The source identification remains as plain text. The 22 November first-use Puma Shen correction stays in scope. This candidate is based directly on main so the unpublished linked version is not in the PR history. No merge or deployment was requested.

### 2026-11-26: Synchronise the adjacency metadata test for PR #185

Agent: Gary (OpenAI). With owner approval, added the 26 November case to the named checks and updated the fixed counts to 53 indexable routes and 55 total routes. The same two noindex previews remain. The targeted adjacency metadata tests passed locally. No article, production registry, workflow, deployment, or merge changes.

### 2026-11-26: Separate private review provenance from the shared worklog

Agent: Gary (OpenAI). With the owner's authorization to align repository review disclosure rules, updated `AGENTS.md` and appended this worklog entry. Full private provenance remains in restricted records; the shared log records scope and limitations without private identifiers. This does not relax review requirements or revise any historical entry.

Validation: reviewed the two-file documentation diff, confirmed the existing worklog is an exact byte prefix, and checked the new text for private identifiers. No code or workflow changed. Repository CI, where configured, is separate. No merge or deployment. Next eligible action: owner review.

### 2026-11-26: Add Between Two Pairs of Hands

Agent: Gary (OpenAI). Added the approved English reading, the pale ochre cover on the homepage only, and a text entry in Artistic Research. The reading reuses the 26 November article shell and stylesheet without changing either existing reference. Updated the route registration and its shell, homepage and metadata checks. No dependencies, workflows or existing article copy changed.

Pre-append inventory: no open PRs in the site repository; the recent relevant dated editorial PRs were merged.

Verification: compared the published reference layout and the matching candidate preview at 1280 and 390 CSS px. Prose widths matched at 736 and 327 CSS px in the test browser, respectively. An independent review covered an earlier illustration draft only, not this manuscript or proposed change. Opening for review only; no merge or deployment.

Local verification: 332 targeted checks passed. The full local check stopped in the Cloudflare build on an environment network-interface error; Site CI remains the full-suite authority.

### 2026-11-27: Add How Taiwan Is Seen

Agent: Gary (OpenAI). Added an English reading with endnotes, a homepage-only cover, and a text entry in Artistic Research. Reused the existing reading layout and updated route checks. The earlier readings and their URLs are unchanged.

Validation: 69 focused checks passed. Broader local verification was not clean; full Site CI is pending.

### 2026-11-27: Align the Between Two Pairs of Hands URL

Agent: Gary (OpenAI). Moved the reading to a date-plus-title URL, updated its entry links and kept a permanent redirect from its former address. The article text and the other 26 November reading are unchanged.

### 2026-11-28: Add After the Count

Agent: Gary (OpenAI). Added the approved English reading, its homepage-only cover, and a text entry in Artistic Research. Registered the new route and updated the corresponding checks. No open PRs were found; the preceding dated readings are already integrated.

Validation: 328 focused tests passed. The local Cloudflare build stopped at an environment network-interface error; full Site CI is pending.

Follow-up: Added a keyboard skip link before navigation on the 28 November reading. 328 focused checks passed.

### 2026-11-29: Add Makes No Difference to Me

Agent: Gary (OpenAI). Added the independent English reading, its homepage cover, and a text-only Artistic Research entry. Updated the route and its checks.

Validation: Astro build and focused route and layout checks passed. Full CI and review pending.

### 2026-11-30: Add The Work Between the Slices

Agent-assisted edit. Added the second AI-use slice and its Artistic Research entry, with route metadata and checks. The homepage is unchanged. The chart shows relative use only.

Inventory: no open PRs; prior slice and related editorial branches are merged. Validation: 338 focused checks passed; chart, links, and images checked. Independent review and Site CI pending.

### 2026-11-30: Add The First Year of Several Countries

Agent: Gary (OpenAI). Added the English article, its homepage cover, and the Artistic Research entry. Updated the date-based route and its checks.

Validation: Static preview built; 331 focused tests passed. Site CI pending.

### 2026-11-30: The First Northern Championships

Added the fictional poster, its homepage and Artistic Research entries, and a static return-date teaser.

### 2026-12-01: Add a Korean follow-up to After the Count

Agent-assisted edit. Added a separately dated note on South Korean coverage and discussion. The original reading, route and election-night cutoff are unchanged.

Validation: Static build, focused tests and desktop and mobile browser checks passed. Full Site CI and review pending.

### 2026-12-01: Homepage archive and dated reading

Agent-assisted edit. Updated the homepage feature area and archive, added the dated reading and its Artistic Research entry, and added two notices to the competition poster. Updated the route metadata and checks.

Validation: 331 focused tests, a static build, and desktop and mobile browser checks passed. The production adapter could not finish locally; full Site CI is pending.

Follow-up: Restored the homepage event headline styling. Responsive browser checks and 332 focused tests passed.

Follow-up: Keyboard focus pauses the homepage archive until Play is activated. Manual navigation and reduced-motion defaults are unchanged. Added a rotation regression test and synchronized the homepage check with the published Korean follow-up.

Validation: Static build and 354 focused tests passed.

### 2026-12-02: Add After the Apology

Agent-assisted edit. Added a dated follow-up and its styles to Once It’s Been Said. Original text, sources and route are unchanged.

Validation: 400 px and desktop rendering checked. Full Site CI pending.

### 2026-12-02: Add For the Sake of the Bigger Picture

Agent-assisted edit. Added a dated reading, its homepage illustration and text-only Artistic Research entry; moved the previous feature into the archive. Aligned the standard essay reading columns without changing the poster or interactive readings.

Validation: Astro build and focused tests passed. Full Site CI pending.

Follow-up: Matched standard desktop prose to the 4 October original while retaining the mobile layout. Desktop and mobile checked in Chrome.

Follow-up: Restored the original mobile gutters for the 18 October and 15 November readings. Chrome verified the 400 px layout and the unchanged desktop alignment.


### 2026-12-02: Organize Artistic Research reading

Agent-assisted layout. Reordered the Artistic Research index, added its public navigation link in llms.txt, and updated the catalog test. Clarified how dated follow-ups are added. Kept boundary statements, URLs and metadata.

Validation: Astro build, desktop and mobile navigation without page scripts, 340 focused tests, and rendered sitemap and metadata checks passed. Full Site CI pending.

### 2026-12-02: Share favicon links across artistic readings

Agent-assisted fix. Reused the existing site icons on the home layout and 23 standalone artistic readings; article content and layout are unchanged.

Validation: Astro build, rendered HTML and PNG asset checks, and focused tests passed.

### 2026-12-03: Add a Northern Championships organiser notice

Agent-assisted edit. Added a new homepage notice link and a separate letter in Bonus Points. Existing competition provisions and artwork are unchanged.

Validation: Astro build, link and fragment tests, and desktop and mobile rendering passed.

### 2026-12-03: Add mobile case-list navigation

Agent-assisted edit. Added a mobile return link at the end of each Public Surface Case. The link goes directly to the case list in Artistic Research and is hidden on desktop.

Validation: Astro build, rendered mobile and desktop case checks, and focused tests passed.

### 2026-12-04: Add Why Rent It Out? and The Lantern at Bellwater

Agent-assisted edit. Added the article and its homepage and Artistic Research entries, plus the Bellwater homepage feature, issue index, and Issue 01 reader.

Validation: Astro build, sitemap verification, 338 focused tests, and desktop/mobile browser checks passed.

### 2026-12-04: Add the Bellwater Issue 01 transcript

Agent-assisted edit. Added a transcript and made it reachable from the enlarged reader. Focused tests and mobile/desktop keyboard checks passed.

### 2026-12-04: Align Why Rent It Out? citations

Agent-assisted edit. Removed the source return arrows, retaining all four numbered citations. Focused link and shared-shell checks passed.

### 2026-12-04: Add Who Stays?

Agent-assisted edit. Added the article, its homepage and Artistic Research entries, and the new archive position for the former feature. Focused tests and desktop/mobile layout and link checks passed.

### 2026-12-04: Add Thirty Dollars Short

Agent-assisted edit. Added the dated case, its homepage line illustration and Artistic Research entry; moved Why Rent It Out? to the archive. Preserved both homepage feature widths, the pinned event, the Bellwater entry, and the shared mobile return. All 339 focused tests and the Astro type check passed. The local Cloudflare build stopped at network-interface discovery; repository CI remains the full-build check.

### 2026-12-05: Add A New Position

Agent-assisted edit. Added the dated Public Surface Case, its homepage line illustration and text-only Artistic Research entry. Kept two featured readings and moved Who Stays? to the homepage archive. The article uses the existing reading template and numbered sources, with a 12:30 Taiwan-time source cutoff.

Validation: 329 focused tests and an Astro static preview build passed. The local Cloudflare build did not complete; the full build remains for repository CI.

Follow-up: Synchronized the adjacency metadata tests with the 69 indexable routes and registered the new article in the shared-shell contract. No article text, artwork, or layout changed. All 341 focused tests and rendered shared-shell checks for 27 dated pages passed.

### 2026-12-09: Add the Tamsui register update

Agent-assisted edit. Added a dated English/Spanish addendum before Sources in The First Year of Several Countries. The article's original prose, publication date, and source entries are unchanged; the new source note distinguishes the satirical precinct from the historical fort. In the homepage reading shelf, promoted the updated essay above A New Position and moved Thirty Dollars Short to the archive. The event and registration entries, Bellwater, and the Artistic Research index are unchanged.

Files changed: the dated article route and body, DesktopArticleEntries.astro, tests/homepage-responsive.test.ts, and this worklog.

Validation: checked original prose and source entries byte-for-byte, unchanged poster markup and archive behavior code, and clean diff whitespace. Site CI is required before merge.

### 2026-12-10: Add Where to Look

Agent-assisted edit. Added the approved dated Public Surface Case in the existing reading layout, with its sources at the end, a text entry in Artistic Research, and the gray-plum cover in the homepage reading shelf. Kept The First Year of Several Countries in the second featured position and moved A New Position to the front of the existing archive. In the Tamsui source note, retained the museum citation and replaced the visible aside with an in-universe editorial comment in the source markup. The Tamsui narrative and date, event entries, and Bellwater are unchanged.

Files changed: the new dated route, body and cover; the Tamsui article body; homepage and Artistic Research entries; route metadata, shell and indexing checks; and this worklog.

Validation: 342 focused tests and a static preview build passed. Verified both entry links, the rendered article shell and sources, the retained Tamsui citation, and lossless cover pixels. The local Cloudflare build could not complete because its runtime could not inspect network interfaces; full Site CI remains required.

### 2026-12-09: Preserve the dependency baseline for PR #210

Agent-assisted dependency maintenance. In PR #210, keep the approved Cloudflare adapter (14.4.10) and Wrangler (4.171.0) pins. Refresh the lockfile and the exact-baseline declarations in the rendering boundary test without changing the frozen check pipeline or prohibited-package rules. Preserve unrelated importer resolutions, including the Astro checker and language-server peer context. The adapter requires its Vite 8.4 line; Astro's existing Vite resolution is unchanged.

Validation: Compared the locked dependency graph and direct pins with the previous baseline, verified the new lock identity and unchanged worklog prefix, and checked for prohibited packages. The frozen install, site build and full test suite remain subject to Linux Site CI. No independent review of the final revision was completed at the time of this entry.

### 2026-12-10: Reconcile the PR #210 worklog with main

Agent-assisted integration. Preserved the current main worklog as an exact prefix and appended the existing PR #210 entry unchanged. Only the worklog required conflict resolution. The PR's package manifest, lockfile, and rendering baseline test are unchanged from its passing candidate. The refreshed branch retains the setup-node update and editorial changes already merged to main; Site CI must pass again on the new head.

### 2026-12-10: Add In Transit

Agent-assisted edit. Added the short story in Fiction, with entries on the Fiction index and the homepage reading shelf. Used the existing Fiction reading width and left the featured articles, archive, and comics order unchanged.

Files changed: the story and entry component, homepage and Fiction entry points, route metadata and its checks, and this worklog.

Validation: 365 focused tests and a static build passed. Verified the two rendered entry links, story text, shared reading width, canonical URL, and sitemap. Full Site CI remains pending.

### 2026-12-11: Add One Address, Four Doors

Agent-assisted edit. Added the approved short fiction with the existing Fiction reading width. The homepage and Fiction index share a Short Fiction section, with In Transit first and the new story second. The homepage adds four matching address plates; the existing G6 artwork, featured readings, and Bellwater order remain unchanged.

Files changed: the story text and route, Short Fiction entry components and address-plate illustration, the two entry points, route metadata and its checks, and this worklog.

Validation: 322 focused tests, Astro and TypeScript checks, and the static review build passed. Verified both rendered entries, all 13 paragraphs, the navigation back to Fiction, and the canonical and sitemap URLs. The local environment could not initialize the production Cloudflare adapter; Site CI and deployment validation remain pending.

### 2026-12-12: Add A Correction

Agent-assisted edit. Added the approved short fiction and flat stair illustration. Appended A Correction after In Transit and One Address, Four Doors in the shared Short Fiction entries without changing their order or artwork.

Files changed: the story route, homepage illustration and Short Fiction components, route metadata and its checks, and this worklog.

Validation: matched the desktop 80ch cap and mobile layout rules to One Address, Four Doors. Checked all 20 approved paragraphs, illustration integrity, route and entry order, and source compilation. Full Site CI remains pending.

### 2026-12-12: Add Purpose of Payment

Agent-assisted editorial update. Added the dated Public Surface Case with its sources at the end, a text entry in Artistic Research, and the approved cover on the homepage. Kept Where to Look as the second featured case and moved The First Year of Several Countries to the front of the archive. The pinned event, Fiction, and Bellwater are unchanged.

Files changed: the article route, body, and cover; the homepage and Artistic Research entries; route, indexing, and shell checks; and this worklog.

Validation: 352 focused tests, Astro and TypeScript checks, and a static build passed. Verified the rendered entries, clean article copy, shared article shell, canonical URL, sitemap, and lossless cover conversion. Full Site CI remains required; the local Cloudflare adapter could not inspect network interfaces.

### 2026-12-12: Add a recount follow-up to After the Count

Agent-assisted editorial update. Added a separately dated, muted teal follow-up with an 18:00 Taiwan time source cutoff. It distinguishes completed recount work from unpublished official tallies and preserves the election-night text, the Korean follow-up, and the existing source numbering.

Files changed: the case body, dated route stylesheet import, recount stylesheet, and this worklog.

Validation: checked the original body and worklog prefix for exact preservation, the new source links and references, and the note's text contrast against its background. The note uses the existing responsive article geometry. Full Site CI remains pending.

Follow-up validation: the existing article check enforces its seven historical source identifiers. The recount now has a separately labeled source list, and the unchanged historical sequence and new links were checked. Site CI is running again.

## 2026-12-12: Feature the After the Count recount update

- Agent: ChatGPT; moved the existing story into the first featured reading after the competition poster and moved Where to Look to the first archive tile. The update date is labeled separately from the original case date.
- Files: `src/components/DesktopArticleEntries.astro`, `tests/homepage-responsive.test.ts`, and this worklog. No article, cover artwork, or navigation changed.
- Checks: verified featured and archive order, unique destinations and covers, the date label, and the preserved worklog prefix. Site CI will verify the full repository. Dependency-only PRs remain separate; no unresolved content changes in this scope.

## 2026-12-12: Update reading navigation

- Agent: ChatGPT. Added two existing readings to `public/llms.txt` and the AI Reading Guide. Homepage, articles, and public boundaries unchanged.
- Checks: verified both destinations and the preserved worklog prefix. Site CI pending.

## 2026-12-13: Screen In Transit after the story

- Added the G6 Relay screening card below the unchanged story, with voice and music credits.
- Checks: local build and film byte-range responses verified. Full Site CI pending.

### 2026-12-13 - Add a dated Public Surface Case

Added a dated case page with the shared reading layout and entries on Home and Artistic Research. Standardized source superscripts across eight prior cases and linked previously unmarked sources in six cases and one follow-up. The original article text and source URLs were preserved.

Validation: Focused source, indexing and shared-shell tests passed on the candidate. Desktop and mobile previews verified the two entries and matched the existing article geometry. Production verification is left to CI.

- Agent: ChatGPT. Files: case routes and citation markup, cover, reading entries, and site checks.
- Checks: Site CI and Workers preview passed on the reviewed revision. Recounted 11 links in 10 superscripts.
- Review: [Copilot Lite](https://github.com/metawritingecology/metawritingecology-site/pull/221#pullrequestreview-6316922405), sequential, model lineage unknown, at [`1c25116`](https://github.com/metawritingecology/metawritingecology-site/commit/1c251161f346c97a03f414326490b366e0e79fc2). Two count findings did not reproduce; the missing worklog fields are addressed here.
- Open: updated CI pending. Risk: worklog only; no article or test changes.

### 2026-12-13 - Refine reading links and search results

- Agent: ChatGPT. Updated homepage follow-up links, fiction and research navigation, search result presentation, and the notation guide link.
- Checks: 338 targeted tests and route previews passed. Open: preview only. Search indexing settings unchanged in this revision.
- Files: `AGENT_WORKLOG.md`, `public/llms.txt`, `src/components/DesktopArticleEntries.astro`, `src/components/PublicSearchModal.astro`, `src/layouts/BaseLayout.astro`, `src/pages/artistic-research.md`, `src/pages/fiction.mdx`, `src/styles/global.css`, `tests/homepage-responsive.test.ts`, and `tests/indexing-discovery.test.ts`.
- Validation: 338 focused tests, Site CI, and the Workers preview passed on the reviewed revision. Open: CI for this worklog-only follow-up. Search indexing settings were unchanged; reader uptake of the `llms.txt` hint was not tested.
- Review: [Copilot Lite pull-request review](https://github.com/metawritingecology/metawritingecology-site/pull/222#pullrequestreview-6317593191), sequential, lineage unknown, on [`2b0a710b`](https://github.com/metawritingecology/metawritingecology-site/commit/2b0a710bda0812f7a7f7534a0592af11e7c4a08b). The only finding concerned this worklog.

### 2026-12-13 - Serve llms.txt as UTF-8

- Agent: ChatGPT. In `public/_headers`, set the UTF-8 charset for `/llms.txt` only; its text is unchanged.
- Checks: confirmed valid UTF-8 source, the exact header rule, and the preserved worklog prefix. Workers preview pending; no site-wide header change.

### 2026-12-13 - Add A Missing Angle

- Agent: ChatGPT. Added a standalone text and film page with an entry at the end of Artistic Research. Homepage and existing readings are unchanged.
- Files: Artistic Research page and entry, route metadata, and indexing checks.
- Checks: 327 focused tests and static previews for both routes passed. Full site CI and signed-out playback are pending.

### 2026-12-14 - Scope the paper lotus film's frame policy

- Agent: ChatGPT. Allowed the YouTube privacy-enhanced frame only in the paper lotus page's Report-Only CSP. Enforced headers and the static default are unchanged.
- Files: `src/middleware.ts`, `src/lib/reportOnlyCsp.ts`, `tests/security-resilience.test.ts`, and this worklog. 473 targeted tests passed; Site CI and deployed playback are pending.
- Review: [Copilot Lite](https://github.com/metawritingecology/metawritingecology-site/pull/224#discussion_r4905069587), sequential, model lineage unknown, on `128fa38f6c79eeb02f3988554cdb690f07d48685`. This follow-up addresses the one frame-policy finding.

### 2026-12-14 - Add The Sign

- Agent: ChatGPT. Added the dated case with a 04:30 Taiwan time source cutoff, its approved cover on Home, and a text entry in Artistic Research.
- Files: case route and body, cover, Home and Artistic Research entries, shared-shell and indexing checks, and this worklog.
- Checks: Chromium preview matched the previous case's reading width at 320, 390, 768 and 1440px, without horizontal overflow. Checked the source anchors and entry targets. Full Site CI pending; no shared style or policy changes.

### 2026-12-14 - Sync index counts for The Sign

- Agent: ChatGPT. Updated three metadata/indexing tests and the build verifier to expect 77 indexable routes and two noindex routes. The route registry and page are unchanged.
- Checks: verified the expected counts against the new route and checked the scoped diff. Full Site CI pending.

### 2026-12-14 - Add The Name They Marched Under

- Agent: ChatGPT. Added the dated case and cover, plus entries on Home and Artistic Research.
- Files: case page, article body, cover, reading entries, route checks, and this worklog.
- Checks: 351 focused tests passed. Chromium previews matched The Sign’s reading width from 320 to 1440px, with no horizontal overflow. Both entry links and all six source links worked. Full Site CI pending; shared styles unchanged.

### 2026-12-15 - Add the Geneva follow-up

- Agent: ChatGPT. Added a dated Geneva note and two citations to the revisited page; restored a Home feature linking to the follow-up. The original October page and earlier update layers remain unchanged.
- Files: revisited page, December reading fragment, scoped styles, Home entry component, and worklog.
- Checks: confirmed the insert point, citation targets, and exact preservation of the earlier reading after removing the insertions.
- Open: rendered preview, Site CI, and review pending. No route or shared-style changes.

### 2026-12-15 - Restore the revisited page’s static composition

- Agent: ChatGPT. Moved the December note and sources into the revisited reading’s existing dated-insertion format. The homepage, wording, and colors are unchanged.
- Files: revisited page and composed text, composition test, and worklog; removed the separate fragment.
- Checks: removing the two December insertions recovers the earlier composition byte-for-byte. Extended the original preservation test to cover the new anchors and citations; Site CI and review pending.

### 2026-12-15 - Keep the Geneva entry compact on Home

- Agent: ChatGPT. Replaced the extra Geneva card with one text link above the cards. The original archive links and artwork remain unchanged.
- Files: Home entry component, homepage link test, and worklog.
- Checks: verified the existing Home markup is unchanged apart from the new link and its styles. Site CI and review pending.

### 2026-12-16 - Preserve the revisited page navigation

- Agent: ChatGPT. Removed the redundant in-page December shortcut; Home still links directly to the Geneva note.
- Files: revisited page template and worklog. Verified byte-for-byte equality between the template and main. Site CI and review pending.

### 2026-12-14 - Time & TIME

- Agent: ChatGPT. Made Claude Code an explicitly assigned implementation option and added routine Grok review under the Codex review rules.
- Context: Questions about the advertised Claude Max 5×/20× usage and the [TIME interview](https://time.com/article/2026/12/10/person-of-the-year-2026-dario-amodei/). Time didn’t add up. TIME didn’t ring true.
- Files: `AGENTS.md`, `CLAUDE.md`, and this worklog. Checked the documentation diff and exact worklog prefix. No runtime, access, or subscription settings changed.

### 2026-12-16 - Add the Soil & Groundwater Policy Atlas preview

- Agent: ChatGPT. Added a title link under Artistic Research → Other Work and the preview page with its own chart assets and route metadata. Home and site-wide navigation are unchanged.
- Boundary: The charts use illustrative data only. Project records, reported outcomes and source references are excluded. The preview is not included in the sitemap.
- Checks: 287 metadata and indexing tests passed. The worklog append and preview asset scope were checked. Local compilation completed before an environment limitation stopped Cloudflare prerendering; full Site CI remains pending.
- Review: A private review assessed placement and presentation of an earlier preview, not this pull-request revision.

### 2026-12-16 - Keep mobile atlas selections visible

- Agent: ChatGPT. Updated the atlas sunburst script so selecting a work type or example below the mobile viewport scrolls the page to it. The desktop list still scrolls within its own panel. Chart data and presentation copy are unchanged.
- Checks: JavaScript syntax and eight focused scroll cases passed. Browser layout was not part of these checks; full Site CI pending.
- Review: [Copilot Lite](https://github.com/metawritingecology/metawritingecology-site/pull/232#discussion_r4945916003), sequential review of `d8e2dc8022017b1bb47525ed16cf8009db4063a7`; model family not disclosed. The review identified the missing page scroll, not a data issue.

### 2026-12-16 - Add A Field of Readings

- Agent: ChatGPT. Added the air-quality preview and its Artistic Research → Other Work entry. Home is unchanged. The page is excluded from indexing and sitemaps.
- Files: preview route, scoped styles, public-data assets, Artistic Research entry, indexing rules and tests, and this worklog.
- Checks: 299 focused tests passed. The payload contains public 2025 daily PM₂.₅ means and valid-hour counts for 11 stations plus cropped basemap geometry. No hourly measurements or project records are included. Local compilation reached Cloudflare prerendering but was blocked by environment permissions; full Site CI and independent PR review pending (reviewer, lineage, mode, reviewed commit and evidence not yet available).

### 2026-12-22 - Prepare Who Should Be Protected? for preview

- Agent: ChatGPT. Prepared the English public-surface case with the selected cover, endnotes, and the shared reading layout and date style. Added an Artistic Research entry and placed its homepage card after the Northern Championships. The draft retains two featured readings and moves The Name They Marched Under to the top of the archive without removing its entry or image. Navigation is unchanged.
- Files: homepage entries, Artistic Research index, case route and body, cover, route metadata and corresponding focused tests and verification list.
- Checks: 352 focused homepage, route metadata, indexing, adjacency metadata and shared-shell tests passed. Width was checked against the shared stylesheet, not measured in a browser. Local compilation reached Cloudflare prerendering, which was blocked by the environment. Full Site CI and owner approval remain pending. Nothing was published.

### 2026-12-22 - Keep the new illustration on the homepage only

- Agent: ChatGPT. Following owner feedback, removed the source-cutoff line and inline cover from the case. Its article date, endnotes and shared layout remain unchanged. The homepage card retains the original illustration.
- Files and checks: case body and route styles, homepage regression test, and this worklog. All 32 focused homepage tests passed. Private preview only; no publication or full CI run.

### 2026-12-22 - Register the new case with shared-shell verification

- Agent: ChatGPT. Fixed the Site CI route-classification failure by registering the case as a dated route without a separate article footer. Updated the matching route-coverage test. Article content and page layout are unchanged.
- Checks: 22 shared-shell tests and 32 homepage tests passed; the article body with the dated shell markers passes the footer contract. Full Site CI will rerun on the PR branch.

### 2026-12-22 - Correct the Steinegger citation

- Agent: ChatGPT. Replaced the LinkedIn profile with Steinegger's public Bluesky statement and aligned the wording with what the post actually discloses about the unsolicited emails. No changes to layout, cover, navigation, or other citations.
- Checks: verified the primary post and the article's numbered endnote. GitHub Site CI and review of this revision are pending.
- Review: [GitHub Copilot Lite](https://github.com/metawritingecology/metawritingecology-site/pull/235#pullrequestreview-6445438555), sequential review of `d91b69aa2e3c58966e8dbb9f6431e39d22995aa6`; model family not disclosed. The review identified the citation mismatch in that earlier revision.

### 2026-12-22 - Prepare What Comes Next on the Syllabus? for preview

- Agent: ChatGPT. Prepared a separate English Public Surface Case with the existing dark article shell, a single case date, and linked endnotes. The rooftop illustration is a separate cover asset, not part of the reading column. The previous case, shared CSS, navigation, and homepage are unchanged.
- Files: the new dated preview route, rendered article fragment, WebP cover, and this worklog. The preview is marked noindex and remains local. No branch push, production route registration, publication, or deployment.
- Checks: 54 existing homepage and shared-shell tests passed. Chromium compared the standalone rendering against the published previous case using its compiled site styles at 320, 390, 768, 1024, and 1440 px. Reading widths matched at all five widths without horizontal overflow; the eleven endnotes and all in-text citation targets were present.
- Pre-append inventory: the relevant dated-case and reading-layout branches were matched to merged PRs, including #235. The open queue held only dependency PRs (#194, #229, #234), excluded from this content preview. Historical worklog bytes were preserved; rollover threshold not reached.
- Open: owner preview and cover placement. Site CI has not been run for this local preview; the full Cloudflare dev environment did not start.

### 2026-12-22 - Simplify the Syllabus preview cover

- Agent: ChatGPT. Replaced the rooftop scene in the local preview with one unlettered exercise book against a dark, quiet background, following the visual scale of The Sign and The Name They Marched Under.
- Files and checks: updated only the new WebP cover and appended this entry. Checked the 3:2 master and the 160 × 100 thumbnail. Article copy, reading width, older artwork, and the live site are untouched. Owner cover approval and Site CI remain pending.

### 2026-12-22 - Use a cool palette for the Syllabus cover

- Agent: ChatGPT. Following owner feedback, replaced the existing preview cover palette with dark indigo and dusty lavender-grey. The notebook composition, article, layout, and live site are unchanged.
- Checks: verified the 1536 × 1024 cover and preserved worklog prefix. Preview only; no PR or publication.

### 2026-12-22 - Synchronize the Syllabus slice for review

- Agent: ChatGPT. Added the indigo notebook card at the top of the existing homepage archive without disturbing the two featured cards, and added the dated text entry to Artistic Research. Divided the article into reading sections without changing its paragraphs, date, source order, width, or typography; the cover remains outside the article.
- Files: homepage and reading index, new Astro route and HTML fragment, existing preview cover, route metadata, rendered metadata and shared-shell contracts, focused tests, and this worklog. The staged case would join the existing sitemap through the standard route policy upon approval; the offline preview remains noindex. No change to the global navigation, featured cards, crawler guidance files, or search configuration.
- Checks: 354 focused tests passed. Chromium matched the previous case at all five viewport sizes (320, 390, 768, 1024, and 1440 px), with no horizontal overflow. All eleven endnotes resolve in the page. Prior Worklog bytes and earlier case files are unchanged. Full Site CI and post-deployment search discovery have not been run.
- Pre-append inventory: remote non-dependency refs are unchanged from the last review, and the open PR queue still contains only dependency updates. No PR, push, merge, or deployment for this local review.

### 2026-12-22 - Correct the featured homepage reading order

- Agent: ChatGPT. Placed What Comes Next on the Syllabus? directly under the Championships poster with the existing notebook cover, followed by Who Should Be Protected? with its existing hard-drive cover. Moved the Geneva follow-up, The Syringe Changes Its Place in the Sentence, to the first archive card and kept its illustration and related links.
- Files: homepage entry component, homepage regression tests, and this append-only worklog. Article bodies, routes, Artistic Research index, and shared styles are unchanged.
- Checks: 55 homepage and shared-shell tests passed. The local production build compiled the entries but hit the sandbox's network-interface restriction during Cloudflare prerender; the full build remains for Site CI.
- Pre-append inventory: the related work is merged via PRs #160, #164, #230, #231, #235, and #236. The open queue contains dependency PRs only (#194, #229, #234). No unrelated integration or deployment in this change.

### 2026-12-26 - Prepare the ZhongLi register correction and featured reading order

- Agent: ChatGPT. Added the owner-approved short English FloLiDa spelling correction after the Tamsui update, with a muted sage-grey heading distinct from the original gold and Tamsui blue, following owner review of the amber preview. The original article, its date, existing Tamsui text and source links remain unchanged. Following owner feedback, the new source note reads "ZhongLi correction: Public comments, 26 December 2026." No raw screenshots or account identities are reproduced.
- Files: existing rendered article fragment, dated page's scoped style, homepage entry component, homepage regression tests, and this worklog. Per the owner's correction to the earlier local archive-only candidate, placed The First Year of Several Countries first after the Championships poster, dated 26 December and linked to the new correction; preserved links to the original article and Tamsui update. What Comes Next on the Syllabus? is the second featured reading. Who Should Be Protected? retains its cover and moves to the first archive position; the Geneva follow-up is second. Other archive entries, artwork, poster, Artistic Research index, global navigation and unrelated article bodies are unchanged.
- Checks: 315 homepage, shared-shell and indexing-discovery tests passed on the final local ordering. Reversing the article insertions recovers the original bytes, internal anchors resolve, and the new heading contrast against the site background is 7.87:1. Local build compiled server entrypoints but was blocked at Cloudflare prerender by the environment's network-interface restriction. Local Chromium could not launch because its executable was absent; rendered visual validation and full Site CI remain pending.
- Pre-append inventory: related original article and Tamsui branches have merged PRs; the open PR queue contains only dependency updates. The remote branch inventory was checked and the worklog is below the rollover threshold. The published worklog is preserved byte-for-byte; this local candidate replaces only the earlier uncommitted draft entry. No PR, push, merge, or deployment.

### 2026-12-28 - Add The Second Contract to the selected readings

- Agent: ChatGPT. Added the owner-approved English Public Surface Case dated 27 December 2026 with its nine linked sources and the approved muted dark green two-contract cover. The original text is retained; the cover is used only for the homepage reading card. The new case appears first below the Championships poster, the existing ZhongLi correction stays second, and What Comes Next on the Syllabus? becomes the first archive card. The Artistic Research reading list starts with the new case; existing entries, navigation, shared article styles and earlier case bodies are preserved.
- Files: homepage entry component, Artistic Research reading index, new dated Astro route and HTML fragment, WebP cover, route metadata and shared-shell verification lists, focused tests, and this append-only worklog.
- Checks: 355 homepage, shared-shell, indexing and metadata tests passed. A separate static export rendered the homepage, new article and Artistic Research list, confirming card order, cover asset, rendered article text and all nine source targets. Production server entrypoints compiled but Cloudflare prerender remained blocked by the local network-interface restriction. Local Chromium executable was unavailable; full Site CI and rendered viewport verification remain pending.
- Pre-append inventory: the latest relevant content and layout PRs (#230, #231, #232, #233, #235, #236, #237 and #238) are confirmed merged. The known open PRs #194, #229 and #234 are dependency updates, excluded from this content change. The remote main was fetched, and historical worklog bytes are preserved. Rollover threshold not reached. No unrelated work, merge, or deployment.

### 2026-12-29 - Add Who Signs, Who Answers? to the selected readings

- Agent: ChatGPT. Added the owner-approved English Public Surface Case dated 29 December 2026, its eight linked endnotes, and the approved burgundy two-lamp cover. The text is retained and the cover appears only on the homepage. The new reading is first below the Championships poster, The Second Contract is second, and The First Year of Several Countries moves to the first archive card with its correction, original article, and December update links intact. Added the new case first in Artistic Research. Existing article bodies, shared styles, and navigation are unchanged.
- Files: homepage entry component, Artistic Research index, dated Astro route, rendered article fragment, WebP cover, route metadata and shared-shell verification, focused regression tests, and this append-only worklog.
- Checks: 356 focused homepage, indexing, metadata, adjacency metadata and shared-shell tests passed. A separate static export successfully rendered the homepage, Artistic Research and the dated article; checked the two featured cards, 27 archive cards, all eight citation targets and the cover asset. Production entrypoints compiled; Cloudflare prerender was blocked by the known local network-interface restriction. Full production Site CI remains pending; rendered viewport dimensions were not independently measured.
- Pre-append inventory: remote main and branch list checked; relevant recent content/layout work through PR #239 is merged. Open PRs #229, #234 and #240 are dependency updates, excluded from this content change. Worklog is below rollover threshold and historical bytes are preserved. No unrelated integration, merge or deployment.

### 2027-01-01 - Prepare A Place Still Reserved for selected readings

- Agent: ChatGPT. Prepared the owner-reviewed English Public Surface Case dated 1 January 2027, its eleven linked endnotes and the approved slate-blue crystal coffin cover. The Last Procession remains as approved. The opening now includes the original temporary-repose expectation of an eventual burial in Zhejiang, sourced to the existing public reporting. The new reading is first below the Championships poster, Who Signs, Who Answers? remains second, and The Second Contract moves to the first archive card. The Artistic Research entry is first in the dated list. The article uses the existing shared shell and reading-width stylesheet; no shared styling, existing article bodies, or top navigation changed.
- Files: homepage entry component, Artistic Research index, dated Astro route, rendered article fragment, WebP cover, route metadata and shared-shell verification, focused regression tests, and append-only worklog.
- Checks: 357 focused homepage, indexing, metadata, adjacency metadata and shared-shell tests passed. A separate static export rendered five pages. Verified identical external and inline article styles and shell against the two previous readings, two homepage links and one Artistic Research link to the new canonical route, 28 archive cards, eleven internal endnotes with fifteen external references, and the cover asset. Actual viewport pixel measurements were unavailable in the local environment because the browser executable was missing. The production Site CI has not run for this candidate.
- Pre-append inventory: remote main and branch references checked; prior content work through PR #241 is merged and its tree matches the earlier local candidate. The three open PRs are dependency updates, excluded from this content change. The worklog remains below the rollover threshold and historical bytes are preserved. An independent article-only reading informed the latest owner-directed text; that review did not cover repository changes. No unrelated integration, public push, PR, merge or deployment performed.
