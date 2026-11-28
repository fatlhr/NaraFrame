# NaraFrame — Development Plan

Revision 2.4 · Updated 2026-11-09 · MVP 2 integrated at `a701c39`

**Current status.** M4 is closed through #64. M5.1 passed its technical gates and received Fatih's visual approval on 2026-11-06. [PR #65](https://github.com/fatlhr/NaraFrame/pull/65) delivers that scope. The visual authoring and character queue is closed. The Bedah 2.5D, Motion Comic, Story and Motion Explainer styles and the Mechanic’s Bench rename passed local package acceptance. The [gallery rebuild](#distribution-follow-ups-for-the-public-style-chooser) pairs the approved README gallery with npm `0.3.0`. [Render benchmarks](#render-benchmarks-acceptance) are complete with benchmark evidence. Evidence-backed engine changes are conditional and Studio requires separate approval. The [0.4.0 character motion release](#release-040-acceptance-2026-11-09) shipped Story and Stickman Ink rigs. Fatih approved the [English-first README refresh](#english-first-readme-review-candidate), merged through #104. [Frame repeatability](#frame-repeatability) passed with a bounded release comparison.

[spec.md](spec.md) is the product contract. [refine-spec.md](refine-spec.md) records production findings and decisions. [History](history/README.md) preserves the long M0–M3 record, old discovery, and the local Batch F closure before this rewrite.

## 0. Baseline and prior closures

MVP 1 comprises M0–M3. M2 closed for technical scope only. M3's numbered production batches and subsequent explicit recipe binding/text-fit work are integrated. This is not a retrospective approval of deferred visual or publication claims.

| Integrated group | PR / main checkpoint | Disposition |
|---|---|---|
| M0–M2 foundations | Historical task records; M2 closure #22 / `93c0a67` | Technical scope closed; D-VIS open. |
| M3.1-A interruption/recovery | #23 / `8463764` | Graceful render interruption protected; SIGKILL descendants remain open. |
| M3.P0 audio / documentation | #24 / `b1875e2`; #25 / `a54d8b6` | Integrated real export/audio correction and revised production direction. |
| Batch A, M3.P1a/P1b/P2a | #26 / `9ec2b69` | Modes/native preview integrated; parameterized Remotion route accepted technically. |
| Batch B, M3.P2b/P3 | #27 / `0789c47` | Trusted recipes, exact-byte staging, declarative brand contracts. |
| Batch C, M3.P4 | #28 / `00a3269` | ACCEPTED_INTERNAL; three LBC finals, not publication clearance. |
| Batch D, M3.P5 | #29 / `ef88eb7` | CLOSED / INTEGRATED; post-merge review recorded as post-merge, not pre-merge sign-off. |
| Batch E, M3.E | #30 / `cfa244e` | CLOSED / INTEGRATED; explicit recipe identity/palette binding. |
| Batch F, M3.F | #31 / `e008490` | CLOSED / INTEGRATED; declared-slot text fit and slot-scoped cache invalidation. |

The snapshot includes the local **Batch F integration closure** and earlier handoffs. It preserves SHA/tree checks, failures, corrections, evidence provenance, and historical task checkboxes rather than silently marking unsupported ones complete.

### Acceptance carried forward

- NF-AC-06: current revision and reuse evidence is recorded in M3.R2. Standalone historical repeatability benchmarking was retired by the 2026-11-05 scope decision. Historical pixel variants and harness caveats remain recorded.
- NF-AC-16/17 and D-VIS: see the 2026-11-05 CLOSED_NOT_PLANNED and CLOSED_ARCHIVED dispositions. The archived outputs retain their usage restrictions.
- NF-AC-18: MET in recorded technical fixtures for audio modes, native preview, and narrated boundaries.
- NF-AC-19: technical route accepted. The historical parity verdict is CLOSED_NOT_PLANNED under the 2026-11-05 scope decision.
- NF-AC-20: ACCEPTED_INTERNAL. Public photo rights remain unresolved.
- Batch E/F: declared binding/slot protection only, not arbitrary recipe validation or a sandbox.

The fuller open register is in [refine-spec.md](refine-spec.md). It remains backlog unless a scoped task explicitly adopts an item.

## 1. Execution rules

1. Follow FDD per user-visible feature: define model and runnable acceptance, implement the real path, show output/manual acceptance, add focused tests, then run integration checks before merge.
2. Use the pinned Node/pnpm and existing CLI. Core stays independent of Remotion. Schema additions remain compatible with source version 1 and existing opted-out projects/recipes.
3. Skill and library changes require fresh-context authoring evidence. Do not count Markdown review or a scene built by someone who read the renderer as proof of that acceptance.
4. Read the public skill/schema first. If authoring requires private source inspection, record the gap rather than hiding the cost in a successful trial.
5. Preserve first drafts before feedback. Use a representative shot or contact sheet before full renders. At most two planned internal correction passes per trial checkpoint; report remaining issues.
6. Freeze engine, built runtime, skill, profile, library/recipe, media, and timing before acceptance trials. Hashes and trust scope belong in the handoff. A fix during freeze starts a distinct approved attempt; retain failed attempts.
7. Track elapsed/active time separately when available, correction count, reused media/builds, and provider calls. Unknown fields stay unknown.
8. No new generation cost by default. Recipe trust, replacing a master, Git integration, and publication need their own authority. Aesthetic acceptance belongs to Fatih.
9. Updated by Fatih on 2026-10-14: confirm the next work package before execution, especially costly operations. During MVP 2 development use the authorized output/manual path and focused unit/integration checks; keep `pnpm verify` as the integration check. Defer E2E to the final M4.5 closure, including when a development batch changes renderer/runtime boundaries. Record skipped/deferred gates and existing failures honestly; deferral is not a pass. Obtain confirmation before the final E2E run. This supersedes the earlier per-batch E2E schedule, not historical evidence.
10. Keep implementation decisions in these documents. Do not create a parallel roadmap or advertise planned work in `schema.capabilities`.

**MVP 2 Git exception authorized by Fatih — 2026-10-14:** keep `main` at the integrated baseline while developing the remaining three-batch sequence. Commit each completed batch, create the next branch from main, then cherry-pick the predecessor's cumulative MVP 2 commits before adding that batch's work. This explicitly supersedes the usual requirement to merge a predecessor before starting the next numbered task. Preserve each batch branch/checkpoint; do not rebase/discard user work or silently integrate main. Final E2E and acceptable final output precede main integration. Commit/cherry-pick and development are authorized; no intermediate push/PR/merge is requested.

Current `pnpm naraframe` acceptance commands run from the repository root. M4.5's installed-engine commands intentionally run from an isolated consumer directory. Production project paths stay outside the repository. `SCENE_ID`, `SOURCE_REVISION`, and `BUILD_ID` come from project/status, not literal IDs to hard-code. New commands and packaging syntax are proposed contracts until implementation/manual evidence; do not advertise them as available.

## 2. M4 — MVP 2: Skill-led recurring production

**Goal:** make repeated content production easier and visually deliberate through better skill instructions, reusable library data, and the minimum supporting engine contracts. The 2026-10-15 addition includes preparing engine/skill distribution and onboarding for use outside this development checkout, with or without Claude/Codex.

**Not authorized by this plan:** M4 feature implementation, recipe trust for new code, or paid generation. All tasks start PLANNED. Fatih's separate 2026-10-13 authorization covers commit/push/PR/squash-merge of this cleanup/documentation package only.

Subsequent authorizations: Fatih approved Batch 1 implementation and accepted its output; on 2026-10-14 he authorized committing it and continuing Batch 2, then Batch 3, under the cherry-pick workflow above. New paid calls, new recipe trust, and publication remain separate decisions.

On 2026-10-15 he authorized the M4.4 commit and inclusion of distribution/cleanup/README in the current scope. This turn implements documentation/research only for that addition. Confirm the expanded M4.5 package before code/install/render work; do not create another roadmap or separate relay task for each internal step. Public npm/GitHub release, changing repository visibility, marketplace submission, licensing and machine-wide installs remain separate decisions.

| Task | Status | Dependencies | Main acceptance | Review batch |
|---|---|---|---|---|
| M4.1 Art direction and production vocabulary | OWNER_ACCEPTED / INTEGRATED `a701c39` | Integrated M3 baseline | NF-AC-21, fresh-context representative shot | 1 |
| M4.2 Captions separate from narration | OWNER_ACCEPTED / INTEGRATED `a701c39`; final serial E2E passed | M4.1 | NF-AC-22, none/selected/full with intact audio/reuse | 1 |
| M4.3 Library and pinned assets | OWNER_REVIEWED / INTEGRATED `a701c39` | M4.1–M4.2 committed/cherry-picked under owner exception | NF-AC-23, editable pinned imports and reuse/undo | 2 |
| M4.4 Prepared audio and series identity | TECHNICALLY_READY / INTEGRATED `a701c39` | Batch 2 cumulative commits cherry-picked through `15d67c1` | NF-AC-24, verified master/timing and reusable identity | 3 |
| M4.5 Distribution, production trial and MVP 2 handoff | CLOSED / INTEGRATED `a701c39`; exported, not published | M4.1–M4.4 | NF-AC-25–27, approved MP4, consumer engine/skill installation and onboarding | 3 |

### M4.1 — Art direction and production vocabulary

**Reason:** agents currently spend too much effort reconstructing layout and motion technique. The skill should translate narration into explanatory objects and shot relationships using the capabilities already shipped.

**Scope:** skill-led. Library examples support the skill; no new motion primitive is assumed. Cover beat purpose, main object, framing, hierarchy, choreography, pace changes, and continuity through focus/direction. Distinguish a neutral cut from a missed transition. Include editable examples for object explanation, a route/diagram, data comparison, spatial pullback, headline emphasis, and a quiet shot. Use profile preferences without imposing one creative template globally.

**Acceptance command:**

```bash
pnpm naraframe validate ../NaraFrame-projects/mvp2/art-direction --stage plan --json
pnpm naraframe preview ../NaraFrame-projects/mvp2/art-direction --draft --scene representative --json
```

Expected: an 8–12 second shot with a recognizable explanatory object, deliberate type hierarchy and motion. A fresh session authors it from brief, skill, public schema, and listed assets without renderer-source reading or repeated supervisor help. Its first draft is saved before owner feedback. This proves the authoring path, not Bang Motion equivalence.

- [x] Define a short authoring procedure and bounded visual vocabulary before editing skill/examples.
- [x] State which existing declarative or trusted-recipe path each pattern uses; list editable parameters, dependencies, and limits.
- [x] Include examples that change explanation/framing, not just colors on the same card.
- [x] Run one fresh-context authoring trial; record exactly what the agent read, commands, help, timing, and corrections.
- [x] Save first draft, contact sheet, source, and frame/shot evidence; obtain owner review of the representative output.
  - Saved first draft and revised output. After reviewing the supplied preview, Fatih explicitly accepted M4.1 as authoring evidence on 2026-10-14. Fresh authoring used controller-assisted renderer escalation/runtime setup, not private renderer reads; this remains bounded supported authoring evidence, not a claim of repeated independent success or Bang Motion parity.
- [x] Revise headline and camera tempo through ordinary project revisions, without private renderer edits.
- [x] Add focused example/schema checks and a skill regression trial for any discovered authoring gap.
- [x] Check legacy examples and registry truth; run `pnpm verify` for integration. No full renderer E2E unless a runtime boundary actually changes.

**Out of scope:** a new effects engine, universal motion quotas, global realistic-art requirements, automatic copy generation guarantees, or a new provider.

### M4.2 — Captions separate from narration

**Reason:** caption policy cannot safely be expressed with zero-width characters or off-screen elements. It needs an explicit contract independent of spoken text and voice generation.

**Scope:** skill explains when captions add value; profile owns styling/layout defaults and intentional locks; engine implements additive `none/selected/full`, selection/timing, rendering, preflight, and render keys. Settle exact schema and precedence in the feature model. Omitted policy on legacy projects preserves the current caption behavior. Selected captions use verified phrase/local timing without pretending to be word timing.

**Batch 1 feature model (2026-10-13):** additive `captions.json.mode` is `none`, `selected`, or `full`; precedence is this declaration, then `profile.render.captions.mode`, then legacy `full`. Profile locks on `render.captions` or `render.captions.mode` reject a differing source mode, including draft/scoped previews. Existing `naraframe.json.overrides` remains the only style override path and retains its allow/lock checks. No caption policy can remove narration.

`captions.json.selections` contains unique `{blockId, phraseId, startOffsetMs?, endOffsetMs?}` targets. Offsets are phrase-local, measured milliseconds, bounded by the phrase; omission uses its complete verified range. `selected` with no entries means no captions. Invalid/unknown targets or inverted/out-of-range windows produce directed errors, not invented word timing. Existing display corrections remain independent of selection and narration text. Full/scoped compilation uses the same resolved cues and frame rounding, then clips to the scene when scoped.

Styling extends the existing profile caption tokens with optional `sideOffset`, `scrimOpacity`, and `lineHeight`; legacy defaults stay 48 design pixels, 0.72, and 1.3. Font family/weight and colors still come from profile typography/palette. Renderer and preflight consume the same resolved style. No cues means the compiled captions object is absent, with no caption measurement/collision region. Renderer behavior changes bump the engine identity; voice generation identity does not change.

**Acceptance commands:** use three source revisions of one narrated fixture, saving status/build evidence per revision.

```bash
pnpm naraframe validate ../NaraFrame-projects/mvp2/captions --stage plan --json
pnpm naraframe preview ../NaraFrame-projects/mvp2/captions --draft --json
pnpm naraframe preview ../NaraFrame-projects/mvp2/captions --resolution 1080 --json
```

Expected: full captions follow narration; selected captions appear only at declared cues; none leaves no glyph, scrim, reserved layout region, or caption-only preflight box. Frame count, narration timing, master hash, and voice generation key remain intact. Caption changes invalidate visuals, not voice.

- [x] Model policy, selection, layout/style inheritance and override/lock semantics; define migration defaults.
- [x] Implement the CLI authoring/preview path and teach it in skill with plain-language revision examples.
- [x] Have a fresh session apply an ordinary caption-policy/style revision using the skill and public schema, without reading the renderer.
- [x] Show none/selected/full at 540 and 1080, including cue boundaries, empty selections, multi-line text, and profile overrides.
- [x] Inspect pixels/layout, not merely absence of text in JSON; compare scrim-on/off and reserved-space behavior.
- [x] Prove unchanged narration/audio and voice key; undo restores source and reuses the matching prior build.
- [x] Add regressions for legacy defaults, invalid selections, boundary timing, style/locks, preflight, cache invalidation and undo.
- [x] Run `pnpm verify`; preserve focused checks and consolidated Batch 1 evidence. Serial full E2E deferred to M4.5 by Fatih on 2026-10-14, not marked passed.
- [x] Advertise only implemented caption forms with named evidence in the candidate registry; collect Batch 1's consolidated handoff. Git integration still requires authorization.

**Out of scope:** karaoke/word-level native motion, audio rewriting, or forcing Bang Nalar's caption position/font onto other profiles.

### M4.3 — Library and pinned assets

**Reason:** a recurring series should change copy, media, and pose without recreating artwork technique. Shared catalog updates must not invalidate an approved episode invisibly.

**Scope:** skill chooses library-first patterns and checks suitability; library supplies stable IDs, versions, parameter contracts and media metadata; engine supports explicit import snapshots/references and their revision/key/binding behavior where needed. The feature model chooses the smallest import interface. A catalog is an authoring source, not a live runtime dependency.

Metadata covers viewport/ROI, focal point, padding, and named attachment anchors for supported asset/pose/prop use. Declare units and transform ownership. Do not assume metadata can infer anatomy or repair every crop. Versioned recipes retain existing trust rules; provenance and license travel with imported assets.

**Feature model — 2026-10-14:** local passive `catalog.json` has schemaVersion1, stable catalog ID/version/provenance, ready asset dependencies, optional local recipe dependencies, and named/versioned scene patterns. Patterns are ordinary source-v1 scene templates with typed string/number/asset parameters bound to explicit JSON pointers; no expressions, remote dependencies, mutable `current`, or alternative motion runtime. Importing expands the template into editable scene data, not a new runtime visual type.

- Public `library inspect CATALOG` reports patterns/dependencies/provenance. `library stage PROJECT --from CATALOG --pattern ID --version VERSION --instance ID --scene SCENE --params PARAMS.json` captures bytes and produces a new staging artifact; it does not mutate the project. The result includes the source revision to pass to existing `edit --from STAGING --expect REVISION`. A version is required, dependencies are checked before staging, and captured bytes rather than later rereads are copied.
- Optional `naraframe.json.libraryImports` carries each instance's selected pattern/template/parameter contract/current values, exact catalog/pattern hashes and asset/recipe dependency receipts. Assets and recipe files are local source dependencies and use existing revision snapshots. Omission keeps legacy source shape/keys. Catalog edits cannot affect an imported project at validate/render time. `library stage PROJECT --instance ID --params PARAMS.json` uses only this pinned local snapshot; an explicit catalog update uses `--from ... --version ... --update`. An existing instance cannot be silently replaced. Refuse regeneration over a hand-edited scene with a directed local-edit conflict rather than dropping those edits; the author can keep ordinary manual edits or review a separately staged replacement.
- Ready PNG assets may declare opt-in `layout`: source-pixel dimensions, viewport, ROI, focal point, padding, and named anchors. Bounds/finite numbers and actual PNG dimensions are validated. The skill distinguishes informational ROI/padding from an explicit viewport crop. Original media bytes remain unchanged. Passive SVG remains supported as a catalog asset; PNG-specific layout/crop is not advertised for SVG/audio.
- One demonstrated engine gap is deliberate source-pixel cropping for declarative PNG layers (currently available only inside recipe parameters). Add optional image-layer `crop`; compile/renderer/preflight and a public pure image-placement helper share its source-to-frame geometry, with a slot-scoped crop rules marker in compiled data. Legacy image behavior/keys stay unchanged; do not bump the global renderer identity unless the actual implementation also changes legacy behavior. Validate against actual PNG dimensions, including scaled 540/1080 frames.
- Named attachment descriptors belong to the pinned pattern's authoring contract. Staging maps target and prop anchors through the same crop/fit/focal geometry into sibling local frames. They produce explicit source coordinates; no dynamic rig or cross-parent/camera follow is promised. Refuse unsupported layout/coordinate relationships. A common parent group can move the assembled parts. Pose substitution through pinned parameters re-stages both artwork and attachment placement, then existing edit/undo handles the revision.
- Recipe files/manifests are captured, checked and snapshotted, but library import never writes or transfers trust authorization. New/changed code still requires project/hash-scoped owner trust. Bindings, licenses and provenance are retained, never inferred as compatible or publicly licensed.

**Additional runnable acceptance:**

```bash
pnpm naraframe library inspect library/starter/catalog.json --json
pnpm naraframe library stage ../NaraFrame-projects/mvp2/library --from library/starter/catalog.json --pattern anchored-note --version 1.0.0 --instance lesson --scene asset-swap --params PARAMS.json --json
pnpm naraframe edit ../NaraFrame-projects/mvp2/library --from STAGING --expect SOURCE_REVISION --json
```

Ship a small starter catalog: an anchored explanatory-object pattern with two padded schematic poses and a prop, plus a second purposeful diagram/note pattern using available motion. Repository-authored examples are technical illustrations, not claims of human-photo rights or competitive visual quality. Prove two project imports, ordinary copy/crop/pose revisions, local re-staging after hiding/changing the catalog, explicit catalog update, stale approval, undo/reuse, and unchanged original media. Then run focused coverage and one `pnpm verify`; no E2E, provider call, or unapproved recipe trust. Fresh-context trial reads skill/catalog/public schema/its own project, not renderer source.

**Acceptance artifact:** an imported-library snapshot receipt containing stable IDs/version/hash, source provenance, resolved local dependencies, and explicit update disposition. Then:

```bash
pnpm naraframe validate ../NaraFrame-projects/mvp2/library --stage plan --json
pnpm naraframe preview ../NaraFrame-projects/mvp2/library --draft --scene asset-swap --json
pnpm naraframe status ../NaraFrame-projects/mvp2/library --json
pnpm naraframe undo ../NaraFrame-projects/mvp2/library --json
```

Expected: fresh-context library-first authoring can substitute copy/assets/pose through ordinary revisions. Crops and attachments remain intentional. Advancing the catalog does not change the pinned old source, approval, or build key. An explicit update is a reviewable revision; undo and media/build reuse are demonstrated.

- [x] Model library/version/import authority and opt-in metadata before choosing storage or adding CLI surface. Feature model above (2026-10-14), recorded before implementation.
- [x] Prepare a small useful pattern set with parameter documentation, pinned dependencies, and editable source; no parallel motion framework. `library/starter`: `anchored-note@1.0.0`, `path-note@1.0.0`, README and deterministic `author-pngs.mjs`.
- [x] Add asset ROI/focal/anchor examples including padding, a pose change, and a prop attachment. Two padded 320×400 poses and a note prop with source-pixel layout and named anchors.
- [x] Import into two episodes; prove local snapshots are complete and independent of later catalog edits. proof-a/proof-b and the external project; hidden then advanced catalog left pinned source and fingerprint stable (`library-manual-evidence.json`).
- [x] Compare copy-only, asset/crop, and pose revisions; inspect reused vs affected dependencies honestly. Each reused original media 3/3 and changed the one affected scene.
- [x] Prove old-project stability, explicit update/trust handling, stale approval, undo, and reuse. Explicit 1.1.0 update/undo; recipe trust never imported (temporary fixtures); synthetic stale-approval fixture; live undo then 1080 preview reuse.
- [x] Run a fresh-context trial using skill/catalog instructions only; save first draft and help/correction log. `work/m4-batch-2/fresh-author-report.md` (path-note only; crop/attachment not exercised by the fresh author).
- [x] Add focused tests for invalid IDs/versions/paths, metadata units/bounds, missing dependencies, snapshots, keys, bindings and undo. `library.test.ts` (17), `image-placement.test.ts`, `capabilities.test.ts`, renderer `browser-bundle.test.ts`.
- [x] Run focused coverage and `pnpm verify`; collect Batch 2's handoff. E2E deferred to final M4.5 closure under the 2026-10-14 owner instruction (not a pass). Controller focused 59/59 and verify 312/369, exit 0.

**Out of scope:** mutable `current` imports, remote assets at render time, automatic character rigging, or animation primitives deferred below.

### M4.4 — Prepared audio and series identity

**Reason:** accepted audio should be usable without regenerating it. A repeatable series also needs reusable identity with a clear timeline and occasional deliberate exceptions.

**Scope:** skill manages preparation/listening checks; library/profile provides versioned intro/signature/sign-off presets and override records; engine adds only missing import/receipt/timeline support. Reuse existing audio import paths first. Do not invent a replacement TTS/alignment service.

Prepared timing records source hash, text binding, units, cue boundaries, alignment method, verification state, and uncertainties. Listening review is required; silence detection is a tool, not authority. A master and block narration have different replacement scopes. Word data can be retained without implying native word-motion enforcement.

Series presets use supported composition/media. Intro omission or sign-off replacement is a recorded override, not a hidden source hack. Timeline shifts, gaps, and numbering are explicit. Do not introduce video layers just to satisfy this task.

**Feature model — 2026-10-14, authorized task:** reuse existing narration blocks, local media, scene partition, captions and revision snapshots. Add the minimum public preparation interface; do not change the narration clock or renderer.

- `audio stage PROJECT --from CLIP --timing PACKAGE.json --block ID --json` captures the clip and timing package once, probes the captured audio, and returns untouched-project staging plus source revision for ordinary `edit --from ... --expect ...`. Store unchanged bytes under a content-addressed audio path. No normalization, stretching, silence insertion, synthesis or provider call. Reject invalid packages and unsupported audio with directed diagnostics.
- The passive package declares schemaVersion 1, `units: "milliseconds"`, source `audioSha256`, intended `text`, local `phrases` (optional existing words), `pauseAfterMs`, alignment method/source, optional known voice-style signature/license, and verification. Duration is measured from captured media. Cues must fit it; supplied word ranges must be ordered and inside their phrase. Retaining words does not establish native word-motion enforcement.
- Opt-in `prepared` on a ready narration block records audio/text/timing hashes, measured duration, units, alignment provenance, uncertainties and `verification` (`pending` or `verified`). Verified requires an actual listening attestation with reviewer and timestamp. The engine validates receipt integrity, not what someone heard. Pending is a draft warning and a production/export blocker, and must not assert confirmed `generation.textSha256`. Verified import uses the existing normalized narration text hash and only a truthfully known voice-style signature; never borrow the current profile's style signature.
- Check receipt hashes against the current block text/phrase/word timing, measured duration and referenced asset hash. Timing hash covers measured audio duration plus local phrases/words, not `pauseAfterMs`: a visual trailing hold may change without claiming a new listening review. Stale bindings reject; keep block-based scoped handling. Blocks without this opt-in retain their behavior/keys. Receipt-only edits change source/approval authority but not identical pixels or generation identity; real text/audio/pause changes follow existing keys. Import is a preparation step, not a production-readiness or permission declaration.
- Series identity is a local versioned catalog under `library/series/study-notes/`, using ordinary declarative scenes and complete scalar episode values. Intro overlays the opening, signature persists, and sign-off uses the trailing `pauseAfterMs` hold. Explicit intro-opacity (0 omit / 1 show), sign-off copy/start and rundown are pinned in `libraryImports`; profile fonts/palette/locks remain authoritative. There is no new identity runtime or trust. This variant prepends no time: omission shifts audio by zero; changing the trailing hold changes total duration explicitly without changing the spoken clip. Standalone silent pre-roll or arbitrary unvoiced scenes are not claimed.
- Short acceptance reuses M4.2's 5851 ms coral clip, SHA `6aadd6f0e65d02ba53f8f986854c05f07323f255b92c8eb9d5b69688dd3ebc4a`, phrases `[0,2731)` and `[3019,5851)`. Fatih answered “Sudah didengar, teks dan batas cocok” on 2026-10-14, authorizing this listening attestation only. Prepare two episodes using the same preset, then omit intro/change sign-off/hold through recorded values. Compare master hashes and voice keys after visual/caption edits, undo and stale approval. Synthetic verification/approval records belong only in temporary regression fixtures, never owner evidence.

Additional acceptance before the existing validate/preview commands:

```bash
pnpm naraframe audio stage ../NaraFrame-projects/mvp2/prepared-audio --from EXISTING_CLIP --timing TIMING_PACKAGE.json --block question --json
pnpm naraframe edit ../NaraFrame-projects/mvp2/prepared-audio --from STAGING --expect SOURCE_REVISION --json
pnpm naraframe library inspect library/series/study-notes/catalog.json --json
```

First prove staging/validation without rendering. Then inspect a short preview against the listening evidence, add focused coverage and run one `pnpm verify`. No E2E. M4.5 and its costly final gate are separate from this checkpoint.

**Acceptance commands:**

```bash
pnpm naraframe validate ../NaraFrame-projects/mvp2/prepared-audio --stage production --json
pnpm naraframe preview ../NaraFrame-projects/mvp2/prepared-audio --resolution 1080 --json
pnpm naraframe preview ../NaraFrame-projects/mvp2/prepared-audio --draft --scene opening --resolution 1080 --json
```

Expected: a verified local master imports unchanged with usable phrase/cue bindings. Series identity is reused on a second episode; an explicit identity override produces the expected timeline. Visual/caption revisions keep master bytes and voice reuse unchanged. Cue/audio comparisons separate encoded offsets from input timing.

- [x] Model prepared-audio receipt and timing verification, supported preset fields, and override precedence. Existing narration clock, optional receipt, complete pinned identity values.
- [x] Import existing audio without provider calls; record file/text hashes and verification by listening. Fatih's confirmation, captured input 5851 ms, unchanged master.
- [x] Inspect cues against the actual audio and check scene boundaries, pauses, and scoped/full consistency. Owner listening plus parent frame/decoded-audio audit; full/scoped 206/206 frames identical, decoded lag 0 ms.
- [x] Use the same identity preset twice, then record an intentional override and inspect its timing impact. General-explainer episode 6851 ms; fresh current-issues draft omits intro/changes sign-off with a 1200 ms hold (7051 ms). Known voice-style mismatch stays visible and blocks production on that second profile.
- [x] Revise visual copy/assets/caption policy without changing or regenerating the spoken master. This bounded preset has no image assets: identity copy/intro values and caption policy exercised; asset substitution evidence belongs to M4.3. No new master or provider call.
- [x] Prove undo, media reuse, cache invalidation and approval staleness for changes that do affect audio or identity. Actual caption edit/undo/reuse and unchanged voice key; identity/hold keys and stale approval covered in temporary synthetic regression fixtures, not invented owner approval.
- [x] Add regression cases for units, stale text/hash binding, invalid cue bounds, preset pinning, overrides, and key behavior. 56 focused integration cases across four files, capability unit 17/17; captured-source mutation and known/unknown style controls included.
- [x] Run focused coverage and `pnpm verify`; preserve evidence for Batch 3. Parent verify exits 0: Biome 212 files, unit 312, integration 398, typecheck/build. E2E deferred to final M4.5 closure under the 2026-10-14 owner instruction.

**Out of scope:** automatic new paid generation, repairing spoken content without permission, global intro duration, or claims of word-accurate motion without the required data/implementation.

### M4.5 — Distribution, production trial and MVP 2 handoff

**Reason:** skill/library improvements count when another user/session can install and use them through production and ordinary revisions. Engine operation must remain independent of Claude/Codex, including a different profile.

**Scope:** one consolidated delivery package: versioned engine distribution, the canonical skill with host adapters, consumer onboarding, motion QA/editorial packaging, then frozen production trial and recoverable cleanup. Library supplies maintained patterns/assets. Packaging changes happen before freeze; no incidental feature work inside the frozen trial. Keep current source installation working and engine/core independent of host apps and Remotion respectively.

#### Numbered work inside Batch 3

| Step | Status | Work and acceptance |
|---|---|---|
| M4.5.1 Distribution discovery and model | RECORDED and applied in the integrated distribution | `refine-spec.md` section 8: private workspace/package/path gaps, official host installation routes, source CLI checks from `/private/tmp`, release authority/rights boundaries. |
| M4.5.2 Installable engine artifact | INTEGRATED | Candidate-4 was installed offline on macOS arm64 and used for both trial exports. Consumer checks covered doctor, schema, create, profiles, library and an installed starter preview. |
| M4.5.3 Canonical skill and host installation | INTEGRATED. Explicit installed Codex invocation verified in M4.R1. | Copied skill, receipt and launcher verified in isolated Codex and Claude directories. The 2026-11-05 CLOSED_ACCEPTED_LIMIT disposition covers automatic discovery and separate cross-host activation. |
| M4.5.4 Product README and consumer guide | INTEGRATED through C1, refreshed in #61 and #63 | Public README and installation guides cover supported setup and workflows. M4.5.5 records the frozen trial. M4.R1 checks the project-local installed route. |
| M4.5.5 Frozen production/onboarding trial | CLOSED: attempt 2 exported and owner-accepted; attempt 1 retained; fix `8b22c94` | Freeze the installable engine, skill, profile/library/media and runtime; retain the original NF-AC-25 story/revision/profile requirements below. Demonstrate terminal-only source→preview→approved MP4 as well as fresh-context skill authoring. Use bounded examples and one consolidated review. |
| M4.5.6 Cleanup, final gate and delivery | CLOSED: verify and serial E2E passed, covers retaken from finals, recoverable cleanup executed | After proof is preserved, inventory/archive remaining development experiments and disposable cache with checksum/location index and recovery instructions. Verify before recoverable removal; protect maintained samples/tests/library/history, all external projects, Git/worktrees/stash and AGENTS. Run one approved serial final E2E at closure, audit package contents and hand off versioned artifacts/limitations. Git integration and public publication remain separate. |

**Packaging acceptance model (implemented local candidate and evidence below):**

**Implementation model — 2026-10-15, authorized “next”:** use one local npm-compatible aggregate artifact, retaining compiled CLI/core/renderer module boundaries and pinning runtime dependencies. Bundle the private workspace packages as real captured files (not symlinks back to the checkout); declare pinned third-party dependencies or their captured runtime closure. Do not vendor dev tooling or the entire pnpm store. `scripts/pack-engine.mjs` emits a tarball plus content/rights metadata to an explicit scratch output; npm publication is not part of that command. Keep repository packages private; local candidate metadata may use 0.1.0 with no public availability claim. Initial consumer installation uses offline/cache-local setup; ask before an unavailable network dependency fetch.

Expose `naraframe version --json` with engine version, `skillApiVersion: 1`, source schema version, render-engine identity and installed resource root. It uses the existing structured command-result contract. Resolve built-in profiles/library/demo and recipe React/Remotion from installed resources/modules, retaining source-checkout behavior. No renderer timing/pixel/approval/trust change is intended. A demonstrated runtime change gets deliberate cache treatment rather than a cosmetic engine bump.

`scripts/install-skill.mjs` is a local helper shipped with the artifact, not a paid service or new host dependency. Inputs: `--host codex|claude`, `--scope project|user`, explicit `--project` or optional test/user root, `--engine-entry` (defaults to this engine's compiled entry), `--dry-run`, `--update` or `--remove`, and `--json`. Project installs go to `.agents/skills/naraframe` or `.claude/skills/naraframe`; user installs use the host's documented personal directory. Acceptance only installs under isolated roots, never the real personal folders without explicit permission.

Copy one canonical skill with all relative references/examples. Add an install receipt and an argv-safe Node launcher in the installed folder; it records the chosen engine/version/API/resource root and checks that binding before invoking CLI. Source use remains `pnpm naraframe`; installed skill uses its launcher from any project cwd. Updates/removal require an owned, unchanged receipt/file inventory and refuse unrelated or locally edited destinations, including symlinks. Do not edit host security config or production projects. Installer failure leaves an existing install intact; staging/backup under the exact target parent is recoverable. No silent upgrade through a mutable checkout or catalog.

Ship a maintained neutral, local starter built from supported data with an explicit rights record; keep private media out. Installation tests cover missing/incompatible engine, conflicting/edited destination, missing reference, paths with spaces, dry-run/no mutation and rollback-safe update/removal. Actual Claude/Codex activation is a separate human/fresh-session observation, not a filesystem-test claim.

```bash
# Candidate artifact path/name is recorded by M4.5.2; no registry publish here.
npm install --prefix CONSUMER_DIR PACKED_ENGINE_TGZ
CONSUMER_DIR/node_modules/.bin/naraframe doctor --json
CONSUMER_DIR/node_modules/.bin/naraframe schema --json
CONSUMER_DIR/node_modules/.bin/naraframe create PROJECT_PATH --profile current-issues --json
```

Run from outside the source repository with absolute paths. Network/dependency installation is an explicitly confirmed setup step; rendering afterwards uses local media. Bundle compiled core/renderer entry points, required module resolution, profiles, library and authorized starter files correctly rather than relying on `workspace:*`, hard-coded developer paths or symlinked checkout node_modules. Support the evidenced macOS runtime first; do not claim Windows/Linux until real platform checks exist. Do not silently widen runtime pins or replace the renderer.

Inspectable skill acceptance: installed `SKILL.md` plus each relative reference/example exists under the selected `.agents/skills/naraframe` or `.claude/skills/naraframe` location; engine version/path is explicit; installing/updating does not mutate production projects, host security rules or an unrelated existing skill. Filesystem tests do not prove a Claude/Codex session activated the skill. Record both host versions and actual activation evidence when supplied; unknown stays unknown.

**Release/cleanup contract:** npm metadata/ownership and repository code license need owner decisions before public publication. Inventory redistribution rights for fonts, media and recipes; internal LBC/TutorLog production artifacts and personal assets stay excluded. A package allowlist excludes work/gates, generated MP4/cache, secrets, user config, history-heavy experiments and private media. Preserve gate evidence until final acceptance; do not make this cleanup erase failures. Archive to an explicitly indexed MVP 2 checkpoint before moving source scratch/cache to recoverable Trash. No recursive deletion of workspace or global cache. Re-check active bundling/render first.

**Trial:** short episodes (roughly 15–30 seconds, brief-dependent), using the smallest set that exercises the required revisions and a second profile on compatible content. Use verified prepared voice for at least one episode. Replace brand-bound assets/text explicitly when switching profile. Save first drafts before feedback; no provider cost by default. A neutral/silent-only trial cannot stand in for prepared voice reuse evidence.

**Acceptance commands:**

```bash
pnpm naraframe validate ../NaraFrame-projects/mvp2/production/episode-01 --stage production --json
pnpm naraframe preview ../NaraFrame-projects/mvp2/production/episode-01 --resolution 1080 --json
pnpm naraframe render ../NaraFrame-projects/mvp2/production/episode-01 --approve-preview BUILD_ID --json
pnpm naraframe status ../NaraFrame-projects/mvp2/production/episode-01 --json
```

Expected: a fresh-context agent reaches owner-approved MP4 through skill and public interfaces, without reading private renderer source or needing repeated supervisory relay. Revisions, undo/reuse, and the second profile are evidenced. Review covers composition/type, illustration, purposeful motion, continuity, and explanation without inventing a parity verdict.

- [x] Freeze source trees, all built runtime files, skill, profiles, library/recipe hashes, trust scope, media, audio/timing and runtime versions.
- [x] Complete consumer artifact/skill install/update checks before that freeze, including installed resource resolution, unknown/mismatched engine version, collision-safe installs and standalone CLI behavior.
- [x] Verify package allowlist, resource rights register, README commands/links and source/installed routes; distinguish local release readiness from public publication.
- [x] Record fresh-context reading/command boundaries, first drafts, elapsed/active time, corrections, reuse and provider usage.
- [x] Use a representative shot/contact sheet before full previews; review moving frames as well as stills.
- [x] Exercise headline, motion tempo, object/asset, caption, and profile revisions through ordinary source edits; show undo and reuse.
- [x] Check identity fields, undeclared recipe params, source/claim limits, media rights, and listening evidence. Do not infer public rights from internal approval.
- [x] Produce contact sheets, a cover artifact and delivery notes with sources, limitations, caption/post copy and final build receipts.
- [x] Obtain owner visual acceptance, then export and verify pointer/approval/source/hash, streams, duration/frame count and full decode.
- [x] Report technical, visual, export and publication statuses separately. Simulated platform overlays are QA aids, not guarantees about every platform UI.
- [x] Add focused regressions for accepted defects; if a defect forces runtime changes, retain the attempt and start a newly approved freeze.
- [x] Run `pnpm verify` and one serial full E2E for closure; document failures/caveats without retry-until-green or weakened assertions.
- [x] Archive experiments recoverably after preserving acceptance/gate evidence; verify checksum index and protected source/user state.
- [x] Consolidate Batch 3 handoff and NF-AC-21–27 disposition; request integration separately.

See the [M4.R2 reconciliation](#m4r2-closure-reconciliation-2026-11-06) for evidence and limits for each item, in order.

**Out of scope:** GUI/hosted runtime/MCP service, stable public SDK expansion, automatic posting, a universal platform layout, new providers, open-ended polish, automatic package/marketplace publication, or declaring older D-VIS/rights/parity gates passed by proxy.

## 3. Review batches and closure

| Batch | Contains | Owner relay |
|---|---|---|
| 1 | M4.1 + M4.2 | One consolidated technical review, with saved authoring/output evidence and caption acceptance. |
| 2 | M4.3 | One review of import/version/metadata authority, editable patterns and frozen proof. |
| 3 | M4.4 + expanded M4.5 | One final review of prepared audio/identity, consumer distribution/onboarding, cleanup and production handoff. Visual/export/publication approvals remain separate owner decisions. |

Use Fatih's 2026-10-14 MVP 2 exception: each next batch branch starts from unchanged main and cherry-picks its predecessor's cumulative batch commits. Keep main untouched until final acceptance. Within an authorized batch, execute its steps without relaying each small command through Fatih; confirm expensive work first. Bring findings together at READY_FOR_REVIEW; stop for materially new authority, a blocking defect outside scope, or a required owner output decision.

MVP 2 closure requires recorded acceptance for NF-AC-21–27 under the 2026-10-15 scope addition, compatible legacy behavior, current capability documentation, consumer onboarding and the operating handoff. Public registry/marketplace publication is not a closure requirement. Any narrowed acceptance needs an explicit owner decision recorded as such. Deferred visual/publication/backlog items remain deferred unless separately accepted.

## 4. Later backlog (not MVP 2 requirements)

### Milestone closure audit — 2026-11-05

Fatih requires earlier milestone closure before later milestone work. M5 remains paused at commit 23b5777. The original audit found 27 rows, including missing evidence, accepted technical limits, obsolete content benchmarks and actual product risks.

**Owner-authorized relevance filter.** On 2026-11-05 Fatih first requested priority triage, then explicitly narrowed the selection to the NaraFrame product being carried forward: brief/profile/local media, reusable skill/library, editable episodes and reliable CLI output. Twenty of the 27 audit rows are administratively closed. Seven retained rows are consolidated into four product tasks and one documentation-closure task under their original milestones. This supersedes the initial W1-W10 queue. Existing outputs, failed evidence and media restrictions are preserved; no closed acceptance is labelled passed.

CLOSED_NOT_PLANNED retires a task. CLOSED_ACCEPTED_LIMIT records a documented operating limitation. CLOSED_ARCHIVED ends work on a historical asset while retaining its usage restrictions. These closures are authorized scope decisions for this dated register. They are distinct from passing a test or accepting a visual output.

| Original milestone / finding | Current scope | Priority / disposition | Reason and boundary |
|---|---|---|---|
| M2.4.4 / NF-AC-16 | Retire the original Medan reference-opening and full-video competitor benchmark. | CLOSED_NOT_PLANNED | An old content benchmark has low value for recurring profile production. No visual verdict is granted. |
| M2.4.4 / D-VIS | Archive the Medan claim correction and final export/publication task. | CLOSED_ARCHIVED | The old video stays unpublished. Reuse requires fresh sourcing and rights decisions. |
| M2.4.5 / NF-AC-17 | Retire the original LBC publication-candidate benchmark. | CLOSED_NOT_PLANNED | Use episode-specific briefs and owner review on future production. |
| M2.4.4 | Retire the missing historical test-checkbox reconstruction. | CLOSED_NOT_PLANNED | Preserve the evidence gap. Current feature regressions own current behavior. |
| M2.4.5 F3 | Drop named-revision undo expansion. | CLOSED_NOT_PLANNED | Existing history and sequential undo cover the demonstrated workflow. |
| M2.4.2 / M3.P4 | Accept manual media/style compatibility review. | CLOSED_ACCEPTED_LIMIT | Keep explicit bindings and owner review. Automatic aesthetic compatibility is outside the contract. |
| M2.4.5 F4 / M3.E | Drop expanded reuse counts and automatic removal of leftover media. | CLOSED_ACCEPTED_LIMIT | Retained media is recoverable. Existing dry-run cleanup and reported build reuse remain the operating path. |
| M2.4.5a / M2 closure | Expose useful SYSTEM_ERROR causes without leaking secrets. | HIGH / M2.R1 | Repeated local render/setup failures are hard to diagnose today. |
| M2.4.5-F1 | Accept unsupported focus/backdrop/occlusion contrast coverage. | CLOSED_ACCEPTED_LIMIT | Retain unverified diagnostics and preview inspection. Any demonstrated false pass is a concrete new defect. |
| M2.4.5-F2 | Accept overflow repair before later collision measurement. | CLOSED_ACCEPTED_LIMIT | The initial error blocks rendering and directs an ordinary repair. |
| M3.1 / F-A2 | Close dedicated SIGKILL descendant investigation for current scope. | CLOSED_ACCEPTED_LIMIT | The retained recovery limitation remains documented. Normal supported interruption/recovery and owned-process cleanup retain their existing contracts. |
| M3.1 / issue #16 | Close dedicated legacy E2E-harness expansion. | CLOSED_NOT_PLANNED | Keep normal feature diagnostics and required regression/integration gates. A new reproducible product failure receives its own scoped defect. |
| M3.1 / M3.P5 | Close historical timeout and missing-log reconstruction. | CLOSED_ACCEPTED_LIMIT | Historical evidence remains incomplete. New required checks still preserve raw failures. |
| M3.1 / word-level timing | Close native word-level enforcement expansion for current production. | CLOSED_ACCEPTED_LIMIT | Built-in profiles use wordLevelRequired=false and verified phrase timing. Enforcing a true setting is unsupported and cannot be claimed. |
| M3.P1a / NF-AC-18 | Archive the old audio-balance/music-rights review. | CLOSED_ARCHIVED | The benchmark media has no new publication permission. Future delivery includes its own listening and rights review. |
| M3.P2a-P2b / NF-AC-19 | Retire the TutorLog versus Bang Motion parity verdict. | CLOSED_NOT_PLANNED | The technical authoring route remains accepted; no comparative quality claim is granted. |
| M3.P4 / NF-AC-20 | Archive the historical LBC photo publication clearance task. | CLOSED_ARCHIVED | Keep the media limited to its recorded internal approval. Public use still needs explicit rights clearance. |
| M3.P4 / M4.4-M4.5 | Prove narrated branded revision and unchanged voice reuse. | HIGH / M3.R1 | Profile-led repeated production depends on preserving accepted takes and correct voice identity. |
| M3.P5 / NF-AC-06 | Include current source/key consistency and output integrity in the normal preview/revision/approval path. | HIGH / M3.R2; MERGED | Existing integrity checks and one current source/build proof are acceptance inside M3.R2. Retire standalone repeat-render benchmarking. |
| M3.P5 / NF-CO-02 | Close historical active-time and comparative-cost backfilling. | CLOSED_ACCEPTED_LIMIT | Unknown measurements stay unknown. Existing receipts and available run metrics remain required for future work. |
| M3.E | Verify current source, preview, approval and final-build identity through the supported CLI. | HIGH / M3.R2 | Protect real revision/reuse safety. The historical tutorlog artifact is evidence to retain, with no obligation to recreate its obsolete environment. |
| M3.E-M3.F | Close generalized recipe analysis and noisy-report expansion. | CLOSED_ACCEPTED_LIMIT | Declared bindings and text slots retain their protections. Trusted-code, undeclared-content and line-breaking limits stay documented. |
| M4.5.3 | Close automatic host discovery and cross-host activation as a separate gate. | CLOSED_ACCEPTED_LIMIT | The skill is explicitly invoked and remains optional over an independent CLI. M4.R1 verifies one actual installed first-run route. |
| M4.5.5-M4.5.6 | Reconcile the 14 unchecked closure entries against existing evidence. | MEDIUM / M4.R2 | Use the actual exports, acceptance, gates and archive. Rerun only a required check whose evidence is genuinely missing. |
| M4 follow-up B6d | Smoke-test the documented npx skills add route. | MEDIUM / M4.R1 | The public installation instruction should work in a clean consumer context. |
| M4 follow-up B7 | Close the full-schema-read optimization. | CLOSED_NOT_PLANNED | The public route works and produces illustrated output. A stricter reading budget needs measured production demand. |
| M4 follow-up / 0.1.2 | Smoke-test the actual minimum Node 22 runtime. | MEDIUM / M4.R1 | Minimum supported runtime is a concrete distribution promise. |

### Required closure queue before M5

The following are new follow-up task IDs inside the original M2-M4 milestones. They replace W1-W10 as the active queue. Keep their original finding references for traceability. Implement one task at a time in this order and use the existing CLI, guides and feature-delivery gates.

| Task | Product outcome | Original finding | Priority |
|---|---|---|---|
| M2.R1 | A failed local command gives a useful diagnosis and next action. | W1 / M2.4.5a | HIGH |
| M3.R1 | A visual revision preserves an accepted branded voice take and its reuse identity. | W5 / M3.P4, carried into M4.4 | HIGH |
| M3.R2 | Preview, source, approval and final output consistently refer to the same revision and dependencies. | W7 plus relevant W6 acceptance / M3.E and NF-AC-06 | HIGH |
| M4.R1 | A new user can install the engine/skill and produce a first preview through the documented route. | W10 plus the explicit installed invocation from W9 / M4 distribution | MEDIUM |
| M4.R2 | The M4 closure checklist accurately reflects the evidence and current accepted scope. | W8 / M4.5.5-M4.5.6 | MEDIUM |

#### M2.R1 — Actionable CLI failure

- [x] Model the safe diagnostic boundary using an actual local failure. Keep the existing issue/exit-code contract and secret redaction.
- [x] Exercise the real CLI, then fix the concrete failing component report. A useful starting command is NARAFRAME_BROWSER_EXECUTABLE=/missing/naraframe-browser naraframe preview "$PROJECT" --draft --scene "$SCENE_ID" --json on an otherwise valid short project.
- [x] Verify that the nonzero result identifies the browser/render/setup stage and a useful next action. Add the focused regression after the manual path and run applicable integration checks.

#### M3.R1 — Branded voice revision and reuse

- [x] Use one profile and a short rights-cleared prepared-voice episode. Record source revision and voice byte/key identity before changing visuals.
- [x] Run naraframe edit "$PROJECT" --from "$STAGING" --expect "$SOURCE_REVISION" --json, then naraframe preview "$PROJECT" --draft --json and naraframe undo "$PROJECT" --json.
- [x] Inspect the changed visual and retained voice/timing. Prove the accepted audio is reused, undo restores the prior source and an intentional voice-style change produces the existing stale-binding/invalidation behavior. No new provider, narration model or word animation is part of this task.
- [x] Protect the demonstrated behavior with focused coverage and the applicable gates.

#### M3.R2 — Current build, approval and reuse consistency

- [x] Use a short current project to record sourceRevision, assemblyKey, build ID and reported artifacts. Reuse the existing source/key and frame-integrity logic.
- [x] Run naraframe preview "$PROJECT" --resolution 1080 --json, make one ordinary source edit, then exercise naraframe render "$PROJECT" --approve-preview "$OLD_BUILD_ID" --json in the controlled acceptance fixture. Expected result is a stale-approval refusal before final output is published.
- [x] Prove the matching current preview can follow the normal approved-output path, changed render dependencies invalidate reuse, and unchanged media keys remain reusable. Verify manifests/pointers and actual output integrity.
- [x] Preserve the older tutorlog mismatch evidence with its limitations. Acceptance is on the supported current path. Add regression coverage for any concrete defect and run the required checks.

#### M4.R1 — Installed first-run workflow

- [x] In a clean consumer directory, install the complete engine and canonical skill through the documented route, including npx skills add. Record exact versions and resource resolution.
- [x] Under the actual minimum supported Node 22 runtime, run naraframe doctor --json, naraframe create "$PROJECT" --profile general-explainer --template starter --json, naraframe validate "$PROJECT" --stage plan --json and naraframe preview "$PROJECT" --draft --json.
- [x] Explicitly invoke the installed skill in the selected supported host and inspect its reported preview artifact. Installation success requires a complete resource set and a working CLI invocation. Automatic host discovery and a separate cross-host matrix are outside this task.
- [x] Correct a reproduced first-run failure through its existing owner guide or runtime component, then protect it with focused checks. Record the host/runtime route actually exercised.

#### M4.R2 — Close the M4 status record

- [x] Map all 14 retained closure checkboxes to the recorded trial exports, acceptance, gates, archive and handoff or to the explicit owner-authorized scope closure.
- [x] Correct substantiated status errors and retain exact evidence links/limits. An administrative closure is never labelled a test pass or publication approval.
- [x] Confirm M2.R1, M3.R1, M3.R2 and M4.R1 have reviewable receipts before recording earlier-milestone closure. Bring the technical and owner-review dispositions into this existing plan.

M0 and M1 have no separately numbered active task open. The [M4.R2 reconciliation](#m4r2-closure-reconciliation-2026-11-06) records closure for the five retained tasks and preserves the 2026-11-05 owner dispositions. Raw gate preservation and supported graceful interruption remain ordinary feature-verification duties.

**Closed from the former queue.** Dedicated W2 SIGKILL forensics, W3 historical harness investigations, W4 native word-level enforcement, W6 standalone repeat-render benchmarking and W9 automatic/cross-host activation are closed for current scope. Only the specific source/build-integrity acceptance from W6 and explicit installed invocation from W9 are incorporated above.

**Future candidates closed for current planning.** Spring, repeater/stagger, cross-scene continuity primitives, animated masks, video layers, native word-level animation, shadow colour tokens, generalized recipe QA and extra data-format primitives remain CLOSED_NOT_PLANNED. Reopen only for a demonstrated production need and an explicit bounded scope decision.

**M5.1 resumed on 2026-11-06.** M4 closure is recorded in [M4.R2](#m4r2-closure-reconciliation-2026-11-06). The [M5.1 checklist](#m51--profile-composition-quality) governs the remaining gates. The previous checkpoint at `23b5777` is retained.

The [visual authoring and character profile candidates](#7-visual-authoring-and-character-profiles--future-candidates) are recorded for later work under the same milestone gate.

### Retained backlog and historical follow-ups

The dated records below preserve history. The current relevance filter and active task queue above govern execution.

- Profile composition quality: [M5.1](#m51--profile-composition-quality), PLANNED from 2026-10-26 production feedback; skill, library and opt-in profile checks in one proposed batch.
- Spring, repeater, cross-scene continuity primitives, animated masks, video layer and word-level motion.
- Generic recipe collision/contrast, unbound identity/claim inference, non-space line-breaking coverage.
- Reliability: pixel repeatability, SIGKILL orphan handling, issue #16 diagnostics/cancellation, harness timeouts and full raw gate logs.
- Targeted undo, fuller reuse reporting, leftover assets after undo, older final-key mismatch.
- D-VIS, Bang Motion parity, publication rights, and unresolved historical claims.

**MVP 2 follow-ups (scheduled 2026-10-16/17 from the M4.5 trial and review; evidence in the M4.5 closure section):**

| ID | Finding | Expected outcome |
|---|---|---|
| F1 (DONE, B1) | Visual preflight samples scene-final/entry frames only, so text pushed off frame by a `match-cut` zoom, or entry motion that starts outside the safe area, passes validate and preview silently. | Text and safe-area checks cover transition and entry-motion frames, with a regression built from the trial seam. |
| F2 (DONE, B3) | Narration cannot be removed through `edit`; the author had to delete `narration.json` by hand after `SCENE_NARRATION_MISSING`. | An ordinary, revision-recorded way to make a voiced project silent. |
| F3 (DONE, B3) | `profile apply` lists `regenerate-narration` for a project without narration and does not name layers bound to palette slots, image plates or literal colours that clash with the new direction. | The dry run reports only relevant effects and names the affected layers and assets. |
| F4 (DONE, B4) | `shape.stroke.color` accepts only hex while path strokes accept palette tokens; `reveal` direction and `strong` emphasis are undocumented or indistinct under some profiles; the skill lacks a revision list and an explanation of why a reused preview gets a new build id. | Consistent colour tokens and documented motion/emphasis semantics in the skill. |
| F5 (DONE, B5; Chrome helpers may still outlive Chrome) | `node` and Chrome crashpad processes sometimes stay alive 7–9 minutes after parallel renders (output unaffected). | Diagnosed; commands exit promptly or the cause is documented. |
| F6 (DONE, B2) | Claim labelling is trust-based. `requireSourcing` only raises `SOURCE_MISSING` from warning to error for blocks or scenes labelled `carriesFactualClaim: true`; the engine does not detect claims. The skill never mentions `carriesFactualClaim`, `sourceIds` or `requireSourcing`, and every art-direction example scene sets `carriesFactualClaim: false`, which authors copy. Both trial episodes therefore labelled causal statements as non-claims, and a strict profile could not catch it. | The skill explains when to label a claim and how to cite sources; examples stop defaulting to `false` without explanation; validation adds an info note when a profile requires sourcing but no scene or block is labelled as a claim. No automatic claim detection is promised. |
| F7 (DONE, B6b) | A skill without a working engine fails poorly. The launcher prints a Node stack trace before `SKILL_ENGINE_MISSING` (its `version` probe inherits stderr) and gives no next step. A skill folder copied without an engine (for example from GitHub) has no install receipt; it is sent to `pnpm naraframe`, fails, and reports a "system blocker" with no concrete install route. | Missing-engine paths end in one clean message. The skill opens with an engine check; when no engine is available the agent offers to install it and, after one yes from the user, performs the setup itself (manual steps stay documented). A clearly labelled director-only plan is available only if the user prefers to wait (see the B6 model). |

**Delivery order (owner, 2026-10-17):** one batch per relevance, each confirmed by Fatih before commit, push and squash-merge: B1 = F1, B2 = F6, B3 = F2 + F3, B4 = F4, B5 = F5, then B6 = F7 together with C1, because the public README and the skill must give the same install route.

**B1 / F1 model — motion-aware text checks in visual preflight.** Cause: `TEXT_OUTSIDE_CANVAS` in `visual-preflight.ts` runs only when a scene has a camera or a `transform`/`follow` beat, so a `match-cut` zoom (scene transition state) or an entry `reveal` never reaches it, although the transition's final frame is sampled. Model:
- The canvas check (error, existing `TEXT_OUTSIDE_CANVAS`) runs on every sampled frame for text at on-screen opacity ≥ 0.9, folding layer motion, group, plane, camera and scene-transition state as today. Fading `push-through` stays below that threshold where it travels.
- New sampled frames: the start and midpoint of each transition window (exit tail and entry head).
- Motion safe-zone check (warning, `TEXT_OUTSIDE_SAFE_ZONE` with the frame): text at on-screen opacity ≥ 0.5 whose static frame is inside the safe zone but whose on-screen bounds leave it, on sampled frames outside transition windows. Camera-framed world text keeps its existing exemption.
- Builds checked by the weaker rules are not reused: a deliberate key/identity treatment, recorded with the change.
- Acceptance: (1) a copy of the trial episode-01 reverted to its pre-correction source is refused by `preview` with `TEXT_OUTSIDE_CANVAS` for the `cause` headline in the match-cut window, and the corrected source previews; (2) a copy of episode-02 at its correction-2 source warns `TEXT_OUTSIDE_SAFE_ZONE` for the scene-2 text during its reveal; (3) unit cases for match-cut off-canvas, fading push-through accepted, slide-in reveal warning, static text unchanged; (4) existing integration and fixtures stay green with no new issues on maintained samples.

**B1 / F1 evidence — 2026-10-17 (branch `f1-preflight-motion-frames`; owner-approved and integrated through its own PR):**
- The canvas check is ungated (on-screen opacity ≥ 0.9, every sampled frame). Transition windows are sampled at start and midpoint through a shared `sceneTransitionWindowsFor`, so sampled and applied windows cannot drift. The motion `TEXT_OUTSIDE_SAFE_ZONE` warning measures the painted glyph extent rather than the box, because full-width boxes always touch the safe edge.
- Cache treatment: `PREFLIGHT_TEXT_RULES = "naraframe-preflight-text/2"` enters the render key of scenes with text layers only, following the Batch F text-fit marker. Pixels are unchanged, so `RENDER_ENGINE` stays `naraframe-draft/13`. Builds checked under the old rules are neither reused nor reported current, so existing production previews read as stale by design.
- Acceptance:
  - episode-01 reverted to `a8a488f8…`: refused with `TEXT_OUTSIDE_CANVAS` for `headline` at frame 229 (scoped `cause`) and 432 (full). Supervisor re-ran the scoped case independently and got the same result. The corrected source previews (`576be4d406f3-80f0385a-0d0`) and reuses.
  - episode-02 correction 2 restored from its own revision object (same revision `aff48e87…`): warns at frame 141 and still previews. The current source does not warn.
  - The maintained Krakatau draft/narrated and current-issues samples raise no new issues.
- Real defect found in a maintained fixture: `test-fixtures/project-general-explainer` `comparison-copy` (x 88–992) left the canvas under its match-cut zoom. It is narrowed to x 128 / width 824, matching the panel text inset. Its `stat-number` now warns `TEXT_OUTSIDE_SAFE_ZONE` while its 1.06 emphasis plays; the warning is kept as a real finding.
- An existing unit test's reveal was slowed (25→40 frames) because the new `transition-out-start` sample showed two genuinely overlapping opaque layers.
- Gates (logs `work/gate-logs/f1/`):
  - lint, typecheck and build exit 0;
  - unit 339/339, including 12 new tests;
  - integration 428/428;
  - full serial E2E 14 files / 24 tests, 1085 s, exit 0 (log SHA-256 `72c30ffb…`).
- Chrome had auto-updated to 155.0.8059.84 by this run; the M4.5 freeze recorded .40. The engine does not pin the browser.
- Known limits: the canvas error still uses the full text box, which is conservative. Checks run on sampled frames only. Exit-beat travel that stays at least half opaque can warn.

**B2 / F6 model — explicit claim labelling.** The engine trusts `carriesFactualClaim`; it never detects claims, and that stays true. The gap is guidance and a silent strict profile. Model:
- Skill: a short "Claims and sources" section saying what counts as a factual claim. A factual claim is a statement about the world presented as true: causes, quantities, dates, places, named people or events. Questions, instructions, opinions marked as such, and on-screen labels are not claims. The section covers how to declare `sources` and cite `sourceIds` on scenes or narration blocks, what `requireSourcing` changes (`SOURCE_MISSING` becomes an error), and that an unsourced restatement needs the owner's decision recorded in the project notes rather than a silent `false`.
- Examples: the art-direction example scenes keep `carriesFactualClaim: false` only where they make no claim, and the guide says why. If an example states a fact, it is labelled and cites a declared example source.
- Validation: when the active profile sets `requireSourcing: true` and no scene or narration block is labelled `carriesFactualClaim: true`, `validate` and later stages report one info issue, `CLAIMS_UNLABELLED`. The issue says the engine cannot see claims, and asks the author to confirm that the episode makes none or to label and source them. It never blocks.
- No render key, schema or approval change.
- Acceptance:
  1. `validate` on a copy of trial episode-02 (contrast, all `false`) reports `CLAIMS_UNLABELLED`.
  2. A copy of episode-01 (general-explainer, sourcing not required) does not.
  3. A contrast fixture with one labelled, sourced claim reports neither `CLAIMS_UNLABELLED` nor `SOURCE_MISSING`.
  4. The same fixture with the source removed reports `SOURCE_MISSING` as an error.
  5. Unit, integration and skill-example checks stay green.

**B2 / F6 evidence — 2026-10-17 (branch `f6-claim-labelling`; owner-approved and integrated through its own PR):**
- `checkSourceProvenance` raises `CLAIMS_UNLABELLED` once, as an info issue on `scenes.json` `/scenes`, through the normal compile issues (validate, preview, render, status).
- The production-check early return in `runner.ts` now deduplicates issues. Before this, a failed draft-plus-final compile printed each issue twice, which is a pre-existing duplication of `SOURCE_MISSING`.
- The skill gains "Claims and sources". In the art-direction examples, `object-explanation` is labelled and cites a declared placeholder source. The other five examples state their "No claim" reason in the scene note, and `check-art-direction.mjs` enforces labelled-cites-declared-source.
- Acceptance, re-run by the supervisor:
  - copy of episode-02: `CLAIMS_UNLABELLED` info, success;
  - copy of episode-01: none;
  - labelled + sourced fixture: neither code;
  - source removed: `SOURCE_MISSING` error, exit 1;
  - the art-direction check passes with schema input.
- Gates: `pnpm verify` exit 0 (Biome 226, unit 345/345 including 6 new, integration 431/431 including 3 new). E2E is not rerun: there is no render change, and E2E issue assertions filter info. Logs are in `work/gate-logs/f6/`.

**B3 / F2 + F3 model — silent edits and a profile-switch report that names what changes.**
- **F2:**
  - `edit` accepts a repeatable `--remove <path>`, limited to the optional source files `narration.json` and `captions.json`.
  - Removal applies to the validation candidate before validation, and to the working copy only after the snapshot is written. The revision records the file's absence, so `undo` restores it.
  - An edit may consist of removals only.
  - Removing a required or absent file is refused with a structured issue, and nothing changes.
  - `SCENE_NARRATION_MISSING`'s suggestion points to this route, and the skill documents "make a voiced project silent" as one staged `naraframe.json` change plus `--remove narration.json`.
- **F3:**
  - `profile apply --dry-run` lists `regenerate-narration` only when the project has narration.
  - The plan gains an additive review section naming:
    - layers whose colours reference palette tokens that change value, with scene, layer, property, token, before and after;
    - layers with literal colours that the switch will not repaint, when the palette or direction changes;
    - image layers to review, with scene, layer and asset, when the palette, direction or illustration signature changes. `replace-assets` names them.
  - No apply behaviour, schema version or render key changes.
- **Acceptance:**
  1. On a copy of trial episode-01, staging `audioMode: silent` with `--remove narration.json` yields a valid silent revision. `undo` brings narration back, and the bad cases are refused.
  2. On that silent copy, `profile apply contrast --dry-run` omits `regenerate-narration` and lists the coral layers bound to `palette.text`, the literal coral/algae colours and the reef plate image. These are the items the trial author found only by previewing.
  3. Unit and integration coverage for both. Existing profile-switch tests stay green.

**B3 / F2 + F3 evidence — 2026-10-17 (branch `b3-silent-edit-profile-report`; owner-approved and integrated through its own PR):**
- **F2 surface:** `edit <project> --expect <rev> [--from <dir>] [--remove narration.json|captions.json]...`, with `--from` optional when something is removed.
  - Refusals change nothing: `REMOVE_NOT_ALLOWED` (required, unknown or unsafe path), `REMOVE_TARGET_ABSENT`, and `REMOVE_AND_STAGED`. Usage errors exit 3.
  - Removal unlinks the hard-linked candidate before validation and touches the working copy only after the snapshot. JSON reports `removedFiles`.
  - `SCENE_NARRATION_MISSING` and the narration `AUDIO_MODE_CONFLICT` now point to the route.
  - The CLI usage text gained its missing `edit` line.
- **F3 surface:** `regenerate-narration` appears only when the project has narration.
  - Dry run and apply carry an additive `plan.review` with `paletteBound` (token, before, after), `literalColors` and `imageLayers`. The section is omitted when nothing applies.
  - The text output summarises it per token.
  - Shadow colours, scene-level media visuals and recipe params are not listed; recipe params stay in `plan.bindings`.
- **Acceptance:**
  - On a copy of trial episode-01, staged `audioMode: silent` with `--remove narration.json` alone was refused: its selected captions target removed phrases, so nothing changed. Adding `--remove captions.json`, or staging `captions.json` as `mode: none`, gave a valid silent revision. The skill says so.
  - `undo` restored both files byte for byte, and redo reproduced the same revision id. Required, absent and staged-and-removed cases were refused.
  - The contrast dry run on the silent copy omits `regenerate-narration`. It reports `palette.text #F2EFE6 → #16202B` repainting 39 layers (the trial's white coral), literal `#D27D4A`/`#7A3F17` on 57 layers, and the reef plate on 3 layers. The supervisor re-ran this independently.
  - The production episodes were not touched; their revisions are still `3ff723d6…` and `d41ecb8d…`.
- **Gates:** `pnpm verify` exit 0 (Biome 229, unit 350/350, integration 453/453). Two existing assertions dropped `regenerate-narration` deliberately, because those created projects have no narration.
- **E2E subset:** the six files that exercise `edit`/`profile apply`/narration codes (caption-policy, font-readiness, recipe-brand-switch, recipe-production, recipe-text-fit, reference-projects) passed 10/10 in 426 s. There is no render change, so the full suite was not rerun. Logs are in `work/gate-logs/b3/`.

**B4 / F4 model — consistent colour tokens, documented motion and emphasis, revision history.**
- **Stroke colours:** shape (and image) `stroke.color` accepts the same palette tokens as path strokes. Tokens resolve through the profile palette in the renderer and in contrast and preflight checks exactly as path strokes do. Hex stays valid. The F3 review already reads tokens on these properties.
- **Motion and emphasis documented in the skill:**
  - `reveal` direction semantics: which edge the layer starts from and how distance applies.
  - `strong`: +200 font weight, capped at 900. With faces that have only regular and bold (for example system Arial), headings at weight 600 or more already render bold, so `strong` can be indistinct. Use `accent` or `quiet` contrast instead.
  - Why a reused preview gets a new build id while its MP4 bytes are reused, and how to recognise reuse (`reusedFromBuildId`).
- **Revision history:** a read-only `history <project> [--limit n] [--json]` command lists the current revision chain from the current revision backwards: id, parent, kind (edit, undo, capture, profile apply…), summary and time, with the current revision marked. `undo` targets stay as they are. The skill points to it before `undo`.
- **Acceptance:**
  1. A shape with `stroke.color: "palette.accent"` validates and renders in the profile accent under two profiles.
  2. `history` on a copy of trial episode-01 lists the revision chain and matches `revisions/` metadata. Undo is a pointer move with no redo, so revisions stepped away from are on disk but not in the chain.
  3. Skill text reviewed against the actual renderer behaviour (reveal offsets and strong weights) with a scoped preview still per claim.
  4. Unit, integration and focused render tests. A full E2E run happens only if render keys change.

**B4 / F4 evidence — 2026-10-17 (branch `b4-colour-motion-docs`; owner-approved and integrated through its own PR):**
- **Stroke tokens:** shape and image strokes use a new `LayerStrokeSchema` (`ColorValueSchema`), resolved by the compiler's existing `resolveColor` exactly as path strokes are; the renderer needed no change. The profile's `appearance.stroke` stays hex-only. An unknown token is refused identically on shape, image and path.
- **Render keys:** a dump of scene keys, assembly keys and compiled-draft hashes for 10 projects (fixtures, samples, both trial episodes, art-direction, captions, prepared-audio, library) is byte-identical before and after. A token that resolves to the same colour as a hex gives the same keys.
- **Pixels:** a scoped preview with `stroke.color: "palette.accent"` sampled `#fb5c36` under current-issues (accent `#FF5A36`) and `#0c7a76` under contrast (`#0B7A75`); the differences are H.264 rounding. Image-layer strokes are covered at compile level only.
- **Skill, each claim backed by a scoped preview still (`work/m4-followups/b4/stills/`, checked by the supervisor):**
  - `reveal` `direction` is the travel direction: `up` starts below its frame, `right` starts to the left. `exit` mirrors this.
  - `strong` is base weight +200 and is indistinct from plain text at base weight ≥ 600 in regular/bold-only faces such as system Arial.
  - A reused preview keeps its assembly-key prefix with a new attempt suffix, and `reusedFromBuildId` names the source.
- **`history <project> [--limit n] [--json]`:** read-only. It follows the current chain through `parentId`, takes no lock and captures nothing.
  - The text marks the current revision with `*`.
  - Errors: `REVISION_HISTORY_MISSING`, `REVISION_CORRUPT`, `CLI_USAGE`.
  - On a copy of trial episode-01 it lists 11 revisions with current `3ff723d6…`, and the copy's `revisions/` is byte-identical to production afterwards.
  - Revision kinds are `baseline`, `edit` and `manual-capture`; a profile apply shows as `edit` and its summary names it.
- **Gates:** `pnpm verify` exit 0 (Biome 231, unit 352/352, integration 463/463). E2E is not run because no render key or compiled draft changed. Logs are in `work/gate-logs/b4/`.
- **Left for later:** shadow colours stay hex-only. `README.md` lacks `history`, and C1 rewrites it.

**B5 / F5 model — commands exit promptly after rendering (diagnosis first).** In the M4.5 corruption diagnosis, `node` and orphaned `chrome_crashpad_handler` processes stayed alive 7–9 minutes after `preview` wrote its JSON result. This happened in parallel renders and once in a serial loaded run; the output was unaffected. The cause is unknown.
- **Diagnose before changing code.**
  - Reproduce on the current main (serial capture, concurrency 1), with the time from the final JSON line to process exit measured for single, back-to-back and two-parallel renders, plus the process tree and leftover Chrome and crashpad processes 30 s after exit.
  - Identify what keeps the process alive, for example open handles or timers, a browser or compositor not closed, or a server still listening.
  - The diagnosis may show that the cause is outside NaraFrame (Chrome's crashpad handler outliving its parent by design). In that case document it and stop; do not mask it.
- **Fix only the identified cause.** Close or release the resource in the normal path and on failure or interruption. A forced `process.exit` that could skip publication cleanup is not a fix.
- **Acceptance:** after the fix, preview and render commands exit within a few seconds of their result in single, back-to-back and parallel runs, and no Chrome or crashpad process started by the command remains 30 s later. Interruption and recovery behaviour is unchanged. A regression check covers the identified cause.

**B5 / F5 evidence — 2026-10-18 (branch `b5-lingering-processes`; owner-approved and integrated through its own PR):**
- **Reproduced on the pre-fix main:** the time from the final JSON line to process exit was 2.9 s median (max 5.4 s) for single runs and 3.5 s median for back-to-back runs. Two of three parallel pairs never exited within a 150 s cap; one earlier uncapped pair lived 15 min 18 s. The load scenario did not linger.
- **Root cause:** Remotion starts Chrome with piped stdout and stderr and keeps those pipes referenced. On close it kills Chrome's process group, but Chrome's crashpad handler and the Google updater helpers it launches (`--wake-all`, `--wake`, `--crash-handler`) sit outside that group and inherit the pipe. Node therefore stayed alive until the last helper exited.
  - Evidence: `process.getActiveResourcesInfo()` showed pipe handles for up to 111 s after the result, and `lsof` matched the stuck node's socket peer in a ppid-1 crashpad handler and updater helpers (`work/m4-followups/b5/diag/`).
  - NaraFrame's own spawns (ffmpeg, ffprobe) had finished before the result.
- **Fix:** `render-draft.ts` opens each browser itself (`openBrowser`) for composition selection and for the render, passes it as `puppeteerInstance`, and releases it in `finally`: an awaited `close`, then `runner.forgetEventLoop()`.
  - Close errors cannot replace the render outcome, and there is no forced exit.
  - Preflight now runs before the render browser opens, so a rejected draft never launches it.
- **Result after the fix:** exit 0.026 s after the result for single and back-to-back runs, 0.034–0.06 s for parallel pairs and 0.04 s under load. SIGINT mid-render still exits 130 with one `COMMAND_INTERRUPTED` result.
- **Acceptance not fully met:** after parallel runs, Chrome's crashpad handler and updater helpers can still outlive Chrome by minutes. They belong to Chrome and the OS, carry an empty environment and ppid 1, and are deliberately not hunted down. They no longer keep NaraFrame alive.
- **Options left for later:** `chrome-headless-shell` or Chrome for Testing through `NARAFRAME_BROWSER_EXECUTABLE`, or an updater-disabling launch flag, which is untested.
- **Remotion internals:** `runner.forgetEventLoop` is public on Remotion 4.0.521's browser handle but internal-leaning, so re-check it on a Remotion upgrade. A replacement browser that Remotion launches after a crash is not ours to release.
- **Regression:** `render-browser-release.test.ts` (8 tests, mocked Remotion) covers release on success, selection failure, render failure and interruption, no render browser on preflight rejection, and tolerant release.
- **Frames:** frame md5s matched between a before run and two of three after runs. Before-run variance also exists, which is the known repeatability item NF-AC-06.
- **Gates:**
  - The corepack pnpm cache had disappeared, so the supervisor ran the `verify` sequence and E2E through the same `node_modules/.bin` binaries. pnpm 12.3.4 was then restored through corepack with Fatih's permission.
  - Biome 232 files, unit 360/360, integration 463/463, `verify-exit 0`.
  - Full serial E2E 14 files / 24 tests, 1007 s, exit 0 (1085 s before the fix). Logs are in `work/gate-logs/b5/`.

**B6 / F7 model — a skill that still helps without an engine (draft, to be confirmed when B6 starts).**
- **Engine check first.** The skill decides its route before any authoring:
  - installed launcher (receipt present);
  - built source checkout;
  - no engine.
  The check is a quiet probe (`doctor --json` through the chosen route) and treats a failure as "no engine", not as an error to retry.
- **No engine → the agent installs it (primary route).** The user should not need to read documentation first. The agent explains in one short message:
  - that NaraFrame needs its local engine to check and render videos;
  - what it will install, where (default a per-user folder such as `~/.naraframe/engine/<version>`), roughly how much space and time it takes;
  - which system tools are missing.
  After **one** yes from the user, it runs the whole setup itself:
  - check prerequisites (pinned Node, Chrome/Chromium, FFmpeg/FFprobe), proposing the platform's usual install for any that are missing;
  - fetch the pinned engine version from the project's published source and verify its checksum before use;
  - install offline-style into the chosen folder;
  - run `doctor`;
  - bind the skill through the shipped installer, adopting a copied skill folder when its files match the canonical skill and refusing edited ones as today.

  Manual installation stays documented for people who prefer it. Nothing is fetched or installed before that yes, and a failed step leaves an existing install untouched and reports the one next step.
- **Distribution prerequisite.** Agent-led setup needs a published, checksummed engine source that the skill can name. Options are a release asset of the packed archive or a tagged source build. Publishing it, and the licence it ships under, are owner decisions tied to C1. Until then the route can run only from a local archive or a checkout.
- **Director-only mode, only on request.** If the user wants to continue without the engine, the skill produces a planning document instead of a project:
  - audience and takeaway;
  - a shot rundown with one explanatory object per beat;
  - on-screen text and caption choices;
  - claims that need sources;
  - timing intent.
  It is marked "not validated, not rendered". It writes no `scenes.json` or other engine source, because the schema comes from the engine and an unvalidated source would look finished when it is not. Once an engine is installed, the plan is the brief for a normal project.
- **Launcher:** the `version` probe no longer inherits the engine's stderr. Every bootstrap failure prints one line with its code plus a next step pointing to `installation.md`, keeping exit 2.
- **Acceptance:**
  1. A copied skill folder with no engine, in a fresh agent session, asks once, installs the engine and binds the skill after a yes, then runs `doctor` green. That run happens on a clean user account or machine profile, without reading documentation.
  2. Declining gives a director-only plan only when asked.
  3. An installed skill whose engine was removed prints one clean line with a next step, and no stack trace.
  4. Installer and launcher regressions stay green.

**References for B6/C1 (owner-supplied, read 2026-10-17; patterns only, no copied text or assets):**
- **`bangtutorial/bang-motion`** (MIT; an agent skill, no engine):
  - the README sells outcomes first: an icon, "works with" badges, a hero image, a style gallery of stills with one-line captions, "Why", "What you can make", workflow and example prompts;
  - installation comes last;
  - it ships a `.claude-plugin` marketplace manifest.
- **`heygen-com/hyperframes`** (Apache-2.0; engine plus skills):
  - the engine is an npm package run through `npx`;
  - skills install through the Claude plugin marketplace (`claude plugin install …`) or `npx skills add`;
  - the quick start is agent-first;
  - it has versioned releases plus SECURITY, CONTRIBUTING and CODE_OF_CONDUCT files.
- **`buildwithhanif/hyperframe-pro`** (MIT; a production layer on HyperFrames):
  - a short README covering why it exists, a one-line plugin install with explicit requirements, the loop, and what it is not.
- **Implications for NaraFrame:**
  1. An npm-published engine run through `npx` with a pinned version is the simplest agent-led install route (registry integrity instead of a hand-rolled checksum). A Claude plugin marketplace entry is the simplest skill route. Both are publication decisions.
  2. NaraFrame renders with Remotion, which has its own licence: free for individuals and small companies, with a company licence required above that threshold. A NaraFrame code licence (for example MIT or Apache-2.0, as in the references) does not change that. The README and installer must state it plainly before anyone installs. Verify the current Remotion terms at the time of C1.
  3. The README follows the outcome-first order: hero still and gallery from synthetic or rights-cleared examples, what you can make, how it works with an agent, example prompts, then install and requirements (macOS arm64, Node, Chrome, FFmpeg).

**B6 decisions and split (owner, 2026-10-18):** the engine is published on npm and NaraFrame's code is MIT-licensed. B6 ships as three reviewable PRs: B6a licence and npm package shape, B6b F7 (skill engine check and agent-led install from npm), B6c C1 (public README with marketing skills and images). `npm publish` needs the owner's npm account and is run by the owner after B6a–B6c are on main; the agent prepares the exact commands.

**B6a model — MIT licence and a publishable npm package.**
- **Licence:**
  - A root `LICENSE` with the MIT text covers NaraFrame's own code.
  - Package metadata says `MIT`.
  - Third-party packages keep their own licences. Remotion 4.0.521's licence is free for individuals, organisations with up to 3 employees, non-profits and evaluation, and requires a company licence above that. It forbids copying or modifying Remotion code to sell, licence or sublicense a derivative.
- **Package shape:**
  - The published package `naraframe` (the name is free on npm as of 2026-10-18) contains only NaraFrame's compiled CLI, core and renderer modules plus maintained resources: profiles, library, starter, skill and installer.
  - Third-party runtime packages, including Remotion and React, are declared as regular dependencies pinned to exact versions, so npm installs them from the registry under their own licences. The local aggregate archive that captured 259 third-party placements is not the published form.
  - The `bin` is `naraframe`, with `engines.node` pinned to the supported runtime. `os`/`cpu` stay unrestricted unless install fails elsewhere; documentation states macOS arm64 as the only verified platform.
- **Engine identity:** `version --json` and the skill receipt keep working from an npm install. `engineIdentity` covers NaraFrame's own modules and resources plus the pinned dependency versions.
- **Acceptance:**
  1. `npm pack` produces a tarball whose file list contains no third-party package code and no private, work or test-fixture files.
  2. In a clean temporary consumer directory, `npm install <tarball>` (third-party dependencies fetched from the public registry), `npx naraframe doctor --json`, `create` and one scoped draft preview succeed, and the skill installer binds to it.
  3. The source checkout routes and existing packaging tests stay green, or are updated deliberately.
  4. No publish.

**B6a evidence — 2026-10-18 (branch `b6a-mit-npm-package`; owner-approved and integrated through its own PR):**
- **Licence:** root `LICENSE` is MIT, `Copyright (c) 2026 Fatiha Rahmat` (owner's GitHub name). `THIRD-PARTY-NOTICES.md` lists the nine direct dependencies with versions and licences and calls out Remotion's free/company tiers and derivative restriction. It also notes the platform compositor binaries and that Chrome, FFmpeg and fonts are user-installed. `starter/RIGHTS.json` now states MIT.
- **Package:** `pnpm pack:npm` (`pack-engine.mjs --registry`) builds `naraframe@0.1.0`.
  - 231 KB, 129 files.
  - NaraFrame's compiled core and renderer are bundled under `node_modules/@naraframe/*` (`bundleDependencies`). Third-party runtime packages are exact-version `dependencies` fetched from the registry, with no vendored third-party code.
  - `bin: naraframe` and `engines.node 24.20.x`.
  - A post-pack guard and a test reject third-party `node_modules`, work, fixtures, samples, logs and personal path strings.
  - The offline aggregate mode is kept; its private archive now says `SEE LICENSE IN LICENSE`.
- **`engineIdentity`:** it now also hashes each third-party dependency's declared pin and installed version. This closes a gap: the source checkout previously hashed none. Two independent installs of the tarball, and an extraction elsewhere, gave the same identity.
- **Acceptance:** in a clean consumer directory whose path contains a space, with an isolated npm cache:
  - `npm install` added 252 packages in about 20 s (391 MB);
  - `version`, `doctor` (8/8), `create`, `library stage` + `edit`, and `validate` all succeeded;
  - a scoped draft preview rendered 540x960, 120 frames, with the frame-integrity guard passing;
  - the skill installer bound to it and its launcher reported the same identity.
- **Skill docs:** six example paths that named `../NaraFrame-projects/…` became `../…`.
- **Gates:** `pnpm verify` exit 0, re-run by the supervisor (Biome 233, unit 360/360, integration 470/470, including 7 new npm-package tests). No render change, so no E2E.
- **Findings for B6b/C1 and publication:**
  - Bare `npx naraframe create … --profile …` is swallowed by npm's own `--profile` flag; documentation and the skill use `npx -y naraframe@<version> …`.
  - Transitive dependencies are not pinned; an `npm-shrinkwrap.json` would pin the whole tree.
  - Yarn Berry ignores `bundleDependencies`.
  - npm skips esbuild's postinstall, which rendering does not need.
  - Only macOS arm64 is verified.
  - `doctor` expects a writable package root, so a root-owned global install reports a filesystem issue.
- **Owner decisions (2026-10-18):** add an `npm-shrinkwrap.json` so an agent-led install gets the whole dependency tree pinned (done in B6b); keep `engines.node 24.20.x`, which only warns on other Node 24 releases.

**B6b implementation model — F7 on top of the npm package (2026-10-18).**
- **Pinned dependency tree:** `pnpm pack:npm` also writes an `npm-shrinkwrap.json` into the package, generated with registry access at pack time, so an install resolves the whole tree to fixed versions. Tests check that it exists, matches the declared direct pins and contains no `@naraframe/*` registry entries.
- **Engine setup script:** `skills/naraframe/scripts/setup-engine.mjs` ships inside the skill. It needs only Node and npm.
  - It checks prerequisites (Node 24 line, npm, Chrome or Chromium, FFmpeg/FFprobe) and reports each missing one with the usual platform command, without running it.
  - It installs the engine with `npm install --prefix <dir> naraframe@<version>`. The default `<dir>` is `~/.naraframe/engine/<version>`, and the default version is the one the skill folder declares.
  - For tests and pre-publication use, the source can be overridden with an explicit local tarball.
  - It then binds the skill through the engine's installer and runs `doctor`.
  - Every step is idempotent: an existing healthy engine is reused, and a failure leaves an existing install untouched and prints one next step. It writes nothing outside the chosen engine folder and the skill folder.
  - It never runs before the user has agreed.
- **Copied skill folder:** the installer gains an explicit adopt path for a skill folder without a receipt whose files are byte-identical to the canonical skill of that engine version. Edited or unknown folders are still refused.
- **Skill flow:**
  - Before authoring, the skill picks its route: install receipt, built source checkout, or none.
  - With no engine, the agent sends one plain message saying what will be installed, where, roughly how big it is and which system tools are missing, then waits for one yes. After that it runs the setup script and any listed prerequisite installs, then continues the user's request.
  - On a no, it offers the director-only plan described in the B6 model, labelled not validated and not rendered, and writes no engine source.
  - Docs use `npx -y naraframe@<version>` for one-off commands.
- **Launcher:** the `version` probe pipes the engine's stderr. Every bootstrap failure prints one line, `CODE: message. Next: …`, pointing to `installation.md`, and keeps exit 2.
- **Acceptance:**
  1. In a fresh temporary project containing only a copied skill folder and no engine, a fresh-context agent told only "make a short explainer about X" asks once. After a scripted yes, it installs from the local package tarball, adopts and binds the skill, runs `doctor` green and reaches a validated project. Pre-publication runs use the tarball override, and the npm default is exercised after publish.
  2. The same setup with a no yields a director-only plan and no engine source.
  3. An installed skill with its engine removed prints one clean line and no stack trace.
  4. Setup is idempotent on a second run.
  5. Installer, launcher, packaging and existing gates stay green.

**B6b evidence — 2026-10-18 (branch `b6b-skill-without-engine`; owner-approved with correction pass 1 and integrated through its own PR):**
- **Implementation:**
  - `pnpm pack:npm` writes an `npm-shrinkwrap.json`: 299 entries, 296 registry packages with `resolved` and `integrity`, and the two bundled `@naraframe/*` marked `inBundle`. A consumer install matched it on every version. The tarball is 274 KB with 132 files, and the pack is reproducible (SHA-256 `3eb15f85…` from both the executor and the supervisor).
  - `skills/naraframe/scripts/setup-engine.mjs` adds `--check`, install into `~/.naraframe/engine/<version>` (staged and swapped, restoring on failure), adopt-and-bind, then `doctor`. It reuses a healthy engine and reports missing tools without installing them. It requires Node 24.20.0 to match `doctor`.
  - `skills/naraframe/engine.json` pins the engine version, and the pack fails if it drifts.
  - The installer gains `--adopt`, accepted only for a receipt-less folder byte-identical to the engine's canonical skill.
  - The launcher prints exactly one `CODE: message. Next: …` line and exits 2, with no stack traces.
  - The skill gains a route choice, a no-engine flow (one plain consent message, then setup) and a director-only plan.
- **Executor acceptance:** a copied skill folder plus the local tarball gave `--check` with no writes; setup in 23 s (237 MB) adopted the skill and turned `doctor` green; a second run reused everything in 1 s; with the engine removed, one clean launcher line appeared.
- **Fresh-agent onboarding (supervisor):** two new Sonnet agents with only a copied skill folder, a scratch HOME and the request "Buatkan video explainer pendek … kenapa langit berwarna biru". The real `~/.naraframe` stayed untouched.
  - **Yes path:** one plain consent message about 13 s in, then setup from the local tarball (about 42 s), the skill adopted, and `doctor` green. A validated project followed, then draft preview `167d6118b5b3-550e24b2-165` (540x960, 465 frames, frame integrity clean; supervisor viewed key frames).
    - Engine ready about 65 s after start; draft about 3.5 min after start.
  - **No path:** the same consent message; after "no", an offer of a director-only plan. With "boleh", the agent wrote `rencana-video-langit-biru.md`, labelled "Belum divalidasi, belum dirender", and no engine source files.
- **Friction they reported (not fixed in B6b; candidates for B6c or a later batch):**
  - Jargon in the consent message.
  - The install question comes before any word about the video itself.
  - No guidance on a default profile when the user names none; `current-issues` is the only built-in and requires sourcing.
  - No guidance on where to place the project folder or how to populate the first source before any revision exists.
  - The CLI has no `--help`.
  - The single-column contact sheet is hard to read.
  - Warnings print twice (stderr and JSON).
  - The npm default source is untested until publish.
- **Gates:** `pnpm verify` exit 0, re-run by the supervisor (Biome 236, unit 360/360, integration 497/497, including 27 new setup, installer and package tests). No render change, so no E2E.

**B6b correction pass 1 — nothing written into the skill folder (owner-approved 2026-10-18).** Claude Code installs plugin skills into a versioned cache (`~/.claude/plugins/cache/<marketplace>/<plugin>/<version>/`) and documents "Don't write state there"; the folder is replaced on update. Skill installs through `npx skills add`, Codex `.agents/skills` or a plain copy should behave the same. Correction:
- **Static launcher:** the skill ships `scripts/naraframe.mjs` as an ordinary file rather than a generated one.
  - With no receipt, it reads the engine version from `engine.json` and locates the engine at `$NARAFRAME_HOME/engine/<version>`, with `NARAFRAME_HOME` defaulting to `~/.naraframe`.
  - It checks `version --json` against the pinned version and forwards argv.
  - When an `installation.json` receipt is present (explicit installer route), it keeps today's receipt binding and identity checks.
- **`setup-engine.mjs`:** by default it writes only under `NARAFRAME_HOME`, never into the skill folder. Adopting or binding through the installer becomes an explicit opt-in for manual project installs.
- **Skill text:** no instruction depends on writing to the skill folder. Scripts are referenced through the skill folder, as `${CLAUDE_SKILL_DIR}` for Claude plugin skills, so they resolve from a plugin cache.
- **Acceptance:**
  1. A copied skill folder made read-only (simulating a plugin cache) goes through `--check`, setup, launcher `version` and `doctor` green, with no file in the skill folder changed (tree hash before and after).
  2. The receipt route still works.
  3. Earlier B6b tests and gates stay green or are updated deliberately.

**B6b correction 1 evidence — 2026-10-18:**
- **Implementation:**
  - The static launcher `skills/naraframe/scripts/naraframe.mjs` follows the receipt binding when an `installation.json` is present. Otherwise it resolves `$NARAFRAME_HOME/engine/<engine.json version>` and checks version and APIs.
  - `setup-engine.mjs` writes only under `NARAFRAME_HOME` by default, with `--bind-skill` as an explicit opt-in.
  - The installer copies the canonical launcher instead of generating one.
- **Executor acceptance:** a `chmod -R a-w` copy went through check, setup (19.5 s), launcher `version` and `doctor` 8/8 with the skill tree hash unchanged. The receipt route and `--bind-skill` adopt still work.
- **Fresh-agent retest (supervisor):** both runs used a read-only skill folder, a scratch HOME and the same request. The supervisor's tree hashes of both skill folders were unchanged afterwards, and the real `~/.naraframe` stayed absent.
  - **Yes path:** one consent message; setup (33 s); engine ready at about 65 s; a validated project at about 176 s; first draft `fa0d966570d9-7f7a1e37-74c` at about 222 s. One ordinary `edit` revision followed (clearing `TEXT_OUTSIDE_SAFE_ZONE`), then draft `c00ad34f29cc-e1f3dcf6-de4`: 450 frames, 0 integrity outliers, key frames viewed by the supervisor.
  - **No path:** one consent message, then the director-only offer. With "boleh", the agent wrote a plain-text plan and no engine source. The read-only folder caused no errors.
- **Gates:** `pnpm verify` exit 0, re-run by the supervisor (Biome 237, unit 360/360, integration 508/508).
- **Onboarding friction from both runs (for B6c, B6d or a later batch; not fixed here):**
  - There is no command that lists built-in profiles, and no guidance on a default profile. `current-issues` is news-styled and requires sourcing. `profiles/series` and `profiles/starter` look like profiles but fail `profile inspect`.
  - Consent wording still leans on jargon, and a "no" leads to a second question; one message could offer both options.
  - The director-only plan has no template and no resume hint.
  - The skill does not state that transitions play on scene exit.
  - `--help` says "advertised M0 commands".
  - SKILL.md is 38 KB, so first-time agents read it in pieces.
  - An unverified source URL was cited to satisfy `requireSourcing`, which needs the owner's check in real use.

**B6 order revised (owner, 2026-10-18):** B6c = first-run onboarding and profiles, B6d = distribution channels (Claude plugin marketplace, `npx skills add`, Codex and other agents), B6e = public README (C1). Public copy names no other engines or skills; it states NaraFrame's own strengths.

**B6c model — a new user understands NaraFrame and picks the right profile in the first minutes.**
- **What NaraFrame is, told early:** the skill opens with a short "Start here" section that the agent can relay in plain words. The points are:
  - NaraFrame makes vertical explainer videos for a recurring series;
  - a profile keeps the look, type, voice style and sourcing rules consistent across episodes;
  - each episode goes preview → owner approval → export of exactly the approved version;
  - work is reused (unchanged scenes are not re-rendered, prepared audio is imported once, library patterns are pinned, and a series can switch profile with a dry-run report);
  - the engine checks text fit, safe areas, transitions and corrupted frames before anything is exported.
- **Choosing a profile:** the agent asks one question, whether this is a one-off video or a series.
  - One-off or unspecified → the neutral built-in explainer profile.
  - News or current affairs → `current-issues`, which requires sources.
  - A series or brand → a local profile copied from a built-in into the user's workspace, with palette, type and direction edited, then `create --profile <path>`.
  - The agent never invents sources to satisfy a profile; it asks.
- **Engine support:**
  - `profile list [--json]` lists the built-in profiles with id, version, a one-line purpose, whether sourcing is required, preferred duration and voice style.
  - The neutral explainer profile (today a test fixture, `general-explainer`) becomes a built-in after a rights check of everything it references.
  - CLI usage errors drop internal wording such as "advertised M0 commands".
- **Consent and director-only plan:**
  - The no-engine consent becomes one plain-language message that offers both options at once: install now, or a plan only.
  - The skill ships a short director-plan template whose last line tells the user how to continue later.
  - The skill states that a scene's transition plays as it exits.
- **Acceptance:**
  1. `profile list` and its tests.
  2. The new built-in profile validates, creates a project and previews.
  3. A fresh agent asked for a one-off science explainer explains the flow briefly, picks the neutral profile and does not cite unverified sources.
  4. A fresh agent asked for "a weekly series for my channel" sets up a local series profile before the first episode.
  5. Gates stay green.

**B6c evidence — 2026-10-18 (branch `b6c-onboarding-profiles`; owner-approved with correction pass 1 and integrated through its own PR):**
- **Implementation:**
  - `profile list [--json]` reports id, version, a summary (the first sentence of `direction.md`, so the strict lock schema stays unchanged), whether sourcing is required, preferred duration and voice style.
  - `general-explainer` moved from test fixtures to `profiles/` byte-identical. The rights check found no font, image or audio files, only system font names and repo-authored text. It is recorded in the distribution rights and notices, and both pack modes ship it.
  - CLI usage errors no longer mention internal milestones.
  - The skill gains "Start here" (12 lines, no other products named), "Choosing a profile", a single consent message with two numbered options, `examples/director-plan.md` with a resume line, and the rule that a scene's transition plays as it exits.
  - The supervisor fixed two README lines that still pointed at the old fixture path.
- **Gates:** `pnpm verify` exit 0, re-run by the supervisor (Biome 241, unit 364/364, integration 518/518).
- **Fresh agents** (read-only copied skill, scratch HOME, local tarball; both skill folders were byte-identical to the repo skill afterwards; the real `~/.naraframe` stayed absent):
  - **One-off ("kenapa es mengapung", 20 s, silent):**
    - The agent explained the flow in plain Indonesian and asked the one-off/series question, then sent the two-option install message.
    - It chose `general-explainer` and invented no source: claims were labelled and the scene notes record that the owner has none.
    - Engine ready at about 46 s; draft `7eb2348120f1-672a2676-7de` about 3.7 min after start.
  - **Weekly series ("Sains Santai", dark green and yellow, silent):**
    - The agent combined the explanation and install offer into one message, then asked for the series details.
    - It copied `general-explainer` to `<workspace>/profiles/sains-santai`, recoloured it and rewrote `direction.md`. `profile inspect` passed.
    - The episode was created with `--profile ./profiles/sains-santai` (locked `sains-santai@1.0.0`, local source) and revised once through `edit`.
    - Draft `c6406df24de9-ca25b419-1b5`: 915 frames, 0 integrity outliers, series look confirmed by the supervisor.
    - Engine ready at 42 s, series profile at 72 s, draft at 252 s.
- **Remaining friction (for B6e docs or a later batch):**
  - The skill does not say that the first `scenes.json` is written directly and only later changes go through `edit`.
  - It does not say which profile fields are safe to change for a series; the stroke colour follows the surface colour.
  - Variety warnings pull against deliberate repeated structures.
  - There is no field to record an owner's "no source" decision, so `SOURCE_MISSING` warnings persist.
  - `PANEL_DEAD_SPACE` fires on drawn objects such as water.
  - The tall single-column contact sheet needs ffmpeg to review.
  - Human-readable text on stderr sits alongside the JSON on stdout.
  - The order of series questions versus the install offer is a judgement call.

**B6c correction pass 1 — remove onboarding friction the simplest way (owner, 2026-10-18).** Principle: the user answers ordinary questions; the agent and engine do the technical work. Fixes:
1. **One first message.** A short explanation, the one-off-or-series question and the install options (when no engine) go together in one message. Series details are asked after the engine is ready.
2. **`profile new`:** a command creates a series profile in the user's workspace from a built-in profile, a series name and up to three colours (background, accent, optionally text).
   - The engine derives dependent values, such as the stroke and surface contrast, so the colours stay consistent.
   - It writes a short `direction.md` template in plain language.
   - It runs the same checks as `profile inspect`.
3. **First source:** one sentence in the skill. A new project's first `scenes.json` is written directly; later changes go through `edit`.
4. **Owner "no sources" decision:** a project-level record of the owner's choice to go without sources (who, when, a short reason), set after asking once.
   - It replaces per-scene `SOURCE_MISSING` warnings with one info issue.
   - It never relaxes a profile that requires sourcing.
   - Claims stay labelled.
5. **Variety warnings:** the skill says they are suggestions, not to be chased for a deliberately repeated structure.
6. **`PANEL_DEAD_SPACE`:** it applies only to backdrop panels that actually hold content, not to drawn objects such as water or a line. Narrowest engine change, with a regression for the trial case.
7. **Storyboard image:** a grid image of the checked frames is added next to each build for at-a-glance review. The existing contact sheet stays unchanged, so earlier builds and reuse stay valid.
8. **JSON output:** with `--json`, the human-readable summary is no longer printed to stderr. Errors still exit non-zero with structured issues.

**Acceptance:** each fix has focused tests and gates stay green. Two fresh agents (one-off and weekly series, read-only skill) repeat the B6c scenarios: one first message, the series created with `profile new` from a name and colours, and no repeated `SOURCE_MISSING` noise after the owner's decision.

**B6c correction 1 evidence — 2026-10-18:**
- **Fixes:**
  - One combined first message.
  - `profile new <dir> --from <id> --name … --background … --accent … [--text] [--language]`, which derives text, panel and stroke colours with contrast checks (text ≥ 4.5, accent ≥ 3), writes a plain `direction.md` and refuses unsafe inputs without leaving files.
  - Optional `naraframe.json` `sourcing.ownerDecision: "no-sources"`: with `requireSourcing` false, per-claim `SOURCE_MISSING` collapses into one `SOURCES_WAIVED` info; with it true, nothing changes.
  - A skill note that variety warnings are suggestions.
  - `PANEL_DEAD_SPACE` applies only to panels wholly containing a text or image layer; the Krakatau case is unchanged.
  - An optional `storyboard.png` grid in new preview builds. It is hashed and validated when present, older builds and reuse stay valid, and `contact-sheet.png` is unchanged.
  - With `--json`, issue text is no longer printed to stderr as well. Render and export progress lines stay on stderr; the first E2E run showed that removing them broke interruption timing and hid progress from agents.
- **Supervisor fixes:**
  - Storyboard time labels sit in a strip under each frame (cell 270x504) instead of over the frame, so headlines and captions stay visible. Checked on a real render.
  - Skill sentences on the storyboard as the first review image, turning colour words into hex values and saying which were picked, the `--language` form, running from the workspace folder, `decidedBy` defaulting to "owner", and what each transition looks like (checked against `motion.ts`).
- **Render keys:** no pixel or render-key change. A scene reused from an older build keeps its old `PANEL_DEAD_SPACE` warning in its report until re-rendered.
- **Gates:** `pnpm verify` exit 0 (Biome 243, unit 370/370, integration 529/529). Skill tests 54/54 after the supervisor's doc edits.
- **First full E2E failed (2/24, retained, log SHA-256 prefix `d5fe1e98`):**
  - `interruption-recovery` waits for progress on stderr, which the `--json` quiet change had removed. Progress was restored, which is a real regression fix.
  - `owner-flow` asserts the exact build artifact list and now expects `storyboard.png`, a deliberate change.
  - Verify and full E2E were then re-run: `pnpm verify` exit 0 (Biome 243, unit 370/370, integration 529/529), and full serial E2E 14 files / 24 tests passed in 983 s, ending 14:30:09 WIB (log SHA-256 prefix `1bb26321`).
- **Fresh-agent retest (read-only skill, scratch HOME, local tarball):**
  - **One-off:** one message before any work, `general-explainer`, the owner's no-sources decision asked once and recorded (only `SOURCES_WAIVED` remains), draft `0ea9aa49eafd-6428d532-22a` in about 4 min.
  - **Weekly series:** one message before any work. `profile new` built `sains-santai` from a name and two colours, needing only `direction.md` wording by hand. The episode was pinned to it, preflight passed first time, decision recorded, draft `fcd690978a8e-afc5ed60-6ed` in about 4 min 20 s.
- **Follow-ups (not in B6c):**
  - The storyboard tiles every checked frame (about 6,200 px tall for 28 s); it should show key frames per scene.
  - There is no minimal first-scene template for a new profile or language.
  - Colours outside the palette, such as a blue for water, need literal hex values and are not repainted on a profile switch.

**B6d model — one-line skill installation on every common route.**
- **Claude Code plugin:** `.claude-plugin/plugin.json` and `.claude-plugin/marketplace.json` at the repository root, with plugin and marketplace both named `naraframe` and source `./`. The existing `skills/naraframe/SKILL.md` is discovered by the default `skills/` scan.
  - Install: `/plugin marketplace add fatlhr/NaraFrame`, then `/plugin install naraframe@naraframe`; the skill is invoked as `/naraframe:naraframe`.
  - The plugin version follows the engine version in `skills/naraframe/engine.json`, and a test keeps them equal.
  - License MIT, author Fatiha Rahmat, description in NaraFrame's own words.
- **`npx skills add` and Codex:** the repository layout (`skills/<name>/SKILL.md` with `name` and `description` frontmatter) is what these tools scan. Codex reads skills from `.agents/skills` (project) or `~/.agents/skills` (user).
- **Other agents and plain chat:** copy `skills/naraframe` and point the agent's instructions at its `SKILL.md`. Because the skill writes nothing into its own folder, any copy works.
- **Acceptance:**
  1. `claude plugin validate` passes on the repository.
  2. A marketplace added from the local checkout installs the plugin into an isolated Claude config directory (never the owner's real one), with the skill present in the plugin cache.
  3. A test checks the manifest fields, the version match, the skill frontmatter and that no excluded material (work, fixtures with private media) is required.
  4. Real GitHub-based installs and `npx skills add` are verified after the repository is public; they are not run before, because executing a third-party installer is outside the agent's allowed actions.
- The user-facing installation table is written in the public README (B6e).

**B6d evidence — 2026-10-18 (branch `b6d-distribution-channels`; owner-approved and integrated through its own PR):**
- **Manifests:** `.claude-plugin/plugin.json` and `marketplace.json` both pass `claude plugin validate` (Claude Code 2.1.289). Plugin and marketplace are named `naraframe`, the source is `./`, version 0.1.0 matches `engine.json`, licence MIT, author Fatiha Rahmat, and the copy names no other products.
- **Isolated install** (`CLAUDE_CONFIG_DIR` in the scratchpad; the owner's `~/.claude` was untouched):
  - A marketplace added from a clean `git clone` installed `naraframe@naraframe` into a 6.6 MB cache with exactly one `SKILL.md`. `claude plugin details` reports one skill, `naraframe`, at about 31 always-on tokens.
  - Finding: a marketplace added from a raw working directory copies untracked files too (16 GB here, deleted afterwards). Real GitHub installs clone tracked files only, and contributors testing locally should add a clean clone.
- **Skill trigger:** the frontmatter description now matches ordinary requests ("make … a short vertical explainer video … recurring social media series … consistent look across a video series") instead of naming NaraFrame only.
- **Tests:** `plugin-manifest.test.ts` (3) checks the marketplace entry, version equality with `engine.json`, and the skill frontmatter.
- **Gates:** `pnpm verify` exit 0 (Biome 246, unit 373/373, integration 529/529). No render change.
- **Not run before publication:** `/plugin marketplace add fatlhr/NaraFrame` from GitHub (the repository is private) and `npx skills add` (it executes a third-party installer, which the agent does not run). The layout matches what both document. Codex uses `.agents/skills`; the shipped installer's `--host codex` route was verified in M4.5.3.

**B6e / C1 evidence — 2026-10-18 (branch `b6e-public-readme`; owner-reviewed and integrated through its own PR):**
- **Process:** `marketing:draft-content` (landing-page shape, owner's voice: direct, friendly, honest, no other products named), then `marketing:brand-review`.
- **The review caught two false claims before publication, fixed in the README and in the skill's "Start here":**
  - "unchanged scenes are not re-rendered": scene keys only feed the reuse report. Only an unchanged build is reused, or a single scene previewed.
  - "content outside the safe area stops the export": safe-area findings are warnings.
  - It also added an early-release (0.1.0) line.
- **README:** outcome-first, covering why, how it works in four steps, one look per series, example requests, install (Claude Code plugin; Codex and other agents by folder copy; without an agent → technical guide), requirements, limits, licence (MIT plus Remotion's terms) and links. No personal paths or projects.
- **Technical guide:** the former 510-line README moved to `docs/guide.md`, with relative links adjusted, `../NaraFrame-projects` example paths renamed to `../my-videos`, and a pointer to the plugin route.
- **Images** (`docs/assets/readme/`, 104–185 KB each):
  - `hero.png`: four frames of the owner-approved 1080 export of the demo "Kenapa es mengapung di air?".
  - `two-looks.png`: the same two scenes from that export and from an owner-approved export after `profile apply` to the "Sains Santai" series profile.
  - `storyboard.png`: the first two rows of the series demo's preview storyboard, keeping its DRAFT label because it is a preview artifact.
  - The demos were authored by fresh agents from the repository's own profiles, with drawn shapes and system font names only, and no third-party media.
- **Demo exports** (owner approval 2026-10-18 for README images): `es-mengapung` `6ffc820f6beb-ae936181-9d7`, `kucing-kotak` `b8c87fb722fb-4aebd58e-50a`, `es-mengapung-sains` `07b276808be0-32f7eb2b-b44`. All are 1080x1920, full decode clean, 0 integrity outliers, with no DRAFT label in the finals. Sources live in `work/m4-followups/b6e/demo/`.
- **Release order (owner action):**
  1. `npm publish` the `naraframe` package.
  2. Then make the repository public. Before that, the agent-led setup default (`naraframe@0.1.0` from npm) and the GitHub plugin install cannot work for others.
  3. After publication, verify `/plugin marketplace add fatlhr/NaraFrame`, `npx skills add` and a fresh setup without `--source`.

**Revision cost measurement — 2026-10-18 (for the README claim):** two fresh Sonnet agents with the same read-only skill and installed engine, same target. The request changed the density scene's title to "Es 8% lebih ringan dari air" and made the bars rise twice as slowly; both stopped at the draft preview.
- **A, revising the existing `es-mengapung` project through `edit`:** 101,777 tokens, 127.9 s, 14 tool calls. It read only the density scene's part of `scenes.json`, and the engine reported 3 of 4 scenes unchanged (draft `7136a9e093a8-1530e3d2-580`).
- **B, rebuilding the same video from a full brief:** 125,252 tokens, 226.7 s, 19 tool calls, including one `TEXT_OVERFLOW` fix (draft `a8398ccf4e17-16a49b02-e0e`).
- **Result:** the revision used about 19% fewer tokens and finished about 1.8x faster.
- **Most of the remaining cost is fixed per session.** Both agents loaded the 43 KB `SKILL.md`, and every tool turn carries that context.
- **Follow-up F8 candidate:** slim `SKILL.md` by moving rarely used detail into guides loaded on demand, then re-measure with the same test.
- Avoided renders save machine time, not tokens. Revisions inside the same session as the first draft were not measured.

**B6e README presentation (owner review, 2026-10-18):** badges, one emoji per section heading, tables, collapsible details (FAQ, other agents, example session), explicit HTML anchors for navigation (verified with GitHub's Markdown renderer), and a simple five-step flowchart image (`docs/assets/readme/flow.png`, drawn as `flow.svg` and rasterised with local Chrome; no third-party diagram tool was run).

**B6e README additions (owner review, 2026-10-18):** new sections "What you can make", "What you save" (measured first-draft time and revision savings), "Style gallery", "The menus behind the looks" (profiles, shot patterns, moves, transitions, captions, sound, series extras) and "Questions", plus a Mermaid flowchart and an example session. Every claim was checked against shipped behaviour. The gallery has two real cards from approved exports (science explainer, weekly series) and four labelled placeholders.

**G1 (scheduled, separate task) — real gallery cards:** fresh agents make four demos from repository resources only, then the supervisor reviews frames and the owner approves the exports:
- a news explainer in `current-issues`, with sources;
- a paper-and-ink explainer in the contrast profile;
- a route or process with the `path-note` pattern;
- a picture with pointers with the `anchored-note` pattern and a repository synthetic plate.

Their final frames replace the README placeholders.

**G1 run (2026-10-19, supervisor takes over after an earlier attempt by another agent was dropped; restarted from main `0c34de9` on `g1-gallery`):**
- **Quality bar:** a gallery tile has to look like a real episode, not an engine test.
  - Every scene has a drawn object, diagram or picture, and there is no text-only slide.
  - Motion is varied, with at least one camera move and one non-cut transition.
  - The video runs 20–30 s and is silent.
  - Every factual claim is labelled and cites a source the agent actually opened. There is no `no-sources` waiver, because only the owner can give one.
- **Demos, all in Indonesian like the existing gallery:**
  - **News:** `current-issues`, the 2023 El Niño and Indonesia's long dry season, sourced from official pages.
  - **Paper and ink:** a light profile from `profile new --from general-explainer` (warm paper background, ink-red accent), why bread dough rises.
  - **Route or process:** `general-explainer`, starting from the `path-note` pattern and extended into a drawn route, how river water becomes tap water.
  - **Picture with pointers:** `general-explainer` with a synthetic plate. The agent draws a bicycle as SVG, rasterises it with local Chrome, and pins notes to it using the `anchored-note` technique of an image with attached notes. The starter's schematic poses are too crude for a gallery tile.
- **Flow:**
  1. Fresh Sonnet agents work from a read-only skill copy with a scratch HOME, two at a time to keep render load low.
  2. The supervisor reviews storyboards and frames, with at most two correction rounds per demo.
  3. The owner approves the drafts, then the 1080 finals are exported.
  4. One frame of each final becomes a 360x640 README tile, then a PR.
- **G1 result (2026-10-19):** four fresh Sonnet agents worked from a read-only skill copy of `0c34de9` with a scratch HOME. The supervisor reviewed frames of every draft. Sources and project files are in `work/m4-followups/g1/demo/`; review frames are in `work/m4-followups/g1/review/`.

  | Demo | Look | Final | Sources |
  | --- | --- | --- | --- |
  | News: El Niño 2023 and the dry season | `current-issues` | `69a5d97b6c16-c4db8cfd-fc1`, 894 frames | NOAA Climate.gov ×2, NOAA CPC, BMKG ×2 |
  | Paper and ink: why bread dough rises | "Kertas & Tinta", `#F3ECDD` / `#B23A2B` | `a161cf234117-b53eda3a-bbe`, 870 frames | Wikipedia (Bread, Baker's yeast, Gluten) |
  | Route: river water to the tap | "Jernih", `#0B3C49` / `#FF7F50` | `bac7ea0a6653-4f8876e2-313`, 882 frames | CDC, US EPA |
  | Picture with pointers: parts of a bicycle | "Ungu Malam", `#2A1F3D` / `#F5B83D` | `15cb543ed860-b5038f94-28e`, 885 frames | Wikipedia (Bicycle, chain, gearing, brake) |

  - **Every final:** 1080x1920, silent, a full decode with no errors and no DRAFT label, 0 integrity outliers in the drafts, and `validate --stage production` ready with info notes only (`CONTRAST_UNVERIFIED`).
  - **Export route:** each went through `preview --resolution 1080`, then `render --approve-preview`.
  - **News:**
    - The agent did not claim a *longer* dry season, because no 2023 source it opened says so.
    - The supervisor re-read the NOAA CPC page (+0.8 °C weekly Niño-3.4) and the BMKG page (63% of zones in dry season, drier than the previous three years, peak in August–September).
  - **Paper and ink:** the oven rise is attributed to steam from water in the bubbles, as the Bread page says, not to the CO₂ expanding.
  - **Route:**
    - It starts from a staged `path-note@1.0.0` scene, extended to six stations.
    - After the owner asked for a different palette, it was switched with `profile new` and `profile apply`. The dry run reported 92 palette-bound properties and 187 literal colours; the literal colours were then retokenised or recoloured through `edit`.
  - **Bicycle:**
    - The picture is the agent's own SVG, rasterised to a 4140x2220 PNG with local Chrome, using the anchored-note technique of world pins with leaders.
    - The owner asked to change the palette without touching the picture. `profile apply` repainted 108 palette-bound properties and found 0 literal colours. The PNG's own ground line is hidden with an image `crop`, and the PNG sha256 is unchanged (`ae00a098…`).
    - "A bigger rear cog means easier pedalling" is an inference from the gearing page, and it is recorded in the scene note.
  - **Engine findings, checked by the supervisor; neither became a task:**
    - `library stage` writes its staging copy to the system temp folder (`mkdtemp(tmpdir())`), not the project's folder. `audio stage` does the same; it is the documented staging route, and `edit --from` reads the returned path.
      - It only matters for an agent told never to write to `/tmp`. If it matters later, the fix is a small `--staging-dir` option.
    - "A stale `naraframe.json` in `edit` staging silently reverts a profile switch" was the route agent's concern, not something it observed.
      - The supervisor tested it on a copy of the route project: `edit` with the old `profile` was refused with `STAGED_SOURCE_INVALID` and `PROFILE_MISMATCH`, and nothing changed. The engine already guards this.
  - **README:** the four placeholders are replaced by tiles taken from the finals (`gallery-news|paper|route|pointers.png`, 360x640), and the gallery intro now matches how the demos were made.

**B7 model — skill formula from the reference study (owner-approved 2026-10-18; PR order owner-approved: skill restructure first, engine aids second).**
- **Reference study** (`bangtutorial/bang-motion`, `heygen-com/hyperframes`): a router skill with a capability map and "use when" tables, job guides loaded on demand, and checks an agent can verify itself. NaraFrame adopts the pattern; the content stays NaraFrame's own.
- **PR1 — skill restructure (`b7-skill-restructure`):**
  - `SKILL.md` becomes a router ≤ 20 KB (target 15–18): Start here, a first-match table where a specific edit to an existing project goes straight to the revision route, the engine routes and the one-message no-engine consent, choosing a profile, the cheapest-first verification ladder (validate plan → scoped draft → full draft → inspect → production validate → render), a compact claims/sources summary, the result contract and command allowlist, and the guide index.
  - New guides loaded on demand: `authoring.md` (creation workflow, production vocabulary, space/camera/timing/poses, claims detail, visual forms and layer mechanics), `revisions.md` (edit/expect/reuse/remove, history/undo, the correction loop, profile switches), `export.md` (preview inspection, scoped previews, resolution, reuse, audio modes and soundtrack, approval and render). Existing guides stay unchanged.
  - The frontmatter description also triggers on revision phrases.
  - The old-section → new-home mapping is recorded and every block is verified to land somewhere.
  - Formula test: SKILL.md ≤ 20 KB, description triggers, every relative link resolves.
  - Acceptance: the same-day A/B revision test and both onboarding scenarios re-run with the new skill; gates green.
- **PR1 supervisor review (2026-10-18):**
  - Router 14.4 KB (from 44.0 KB), the first-match table with the revision route, one-message consent, the ladder, claims summary, allowlist with `history`, and revision-trigger description all match the model. 47/47 error codes of the old skill are present.
  - One dropped sentence (trusted-recipe dry-run `plan.bindings.recipeParams` states and `recipeCoverage`) was restored in `revisions.md`, and `content-map.md` was corrected.
  - The work moved from uncommitted `main` to `b7-skill-restructure`.
  - Separately, `main` failed Biome because B6e's `flow.svg` had no `<title>`. It was added after B6e's last verify, which was a supervisor mistake. The fix, with a title that matches the five-step image, ships as its own hotfix PR rather than inside PR1.
  - `pnpm verify` exit 0 on the branch (Biome 248, unit 377/377, integration 529/529).
- **PR1 integrated:** PR #49, squash-merged as `1359b32` after the hotfix PR #48 (`298a5c3`).
- **PR1 fresh-agent measurement (2026-10-18, supervisor):**
  - **Setup:** fresh Sonnet subagents with read-only `git archive` copies of the old skill (`24804e8`, 44,019 B) and the new router (`1359b32`, 14,422 B), a scratch HOME and NARAFRAME_HOME, and an engine installed by `setup-engine.mjs --source` from a fresh `pnpm pack:npm` (18 s).
    - Skill tree hashes were unchanged afterwards, and the real `~/.naraframe` stayed absent.
    - The vendored `pack-pr1` tarball is rejected by `setup-engine` (`SETUP_ENGINE_INVALID`); only the registry pack installs.
  - **A/B revision test:** same request as B6e on two copies of `es-mengapung`, run one after the other.

    | | Old skill | New router |
    | --- | --- | --- |
    | Final context | 100,420 tokens | 92,856 tokens (−7.5%) |
    | Input summed over turns | 900,526 | 724,823 (−19.5%) |
    | Time | 108.4 s | 93.4 s |
    | Tool calls | 10 | 10 |

    - The B6e baseline was 101,777 tokens / 127.9 s / 14 tool calls.
    - Both used `doctor`, `status`, one `edit` (3 of 4 scenes reused), `validate` and `preview --draft`. Both drafts had 600 frames and 0 integrity outliers.
    - The new arm read `revisions.md` and `export.md` and skipped `authoring.md`.
    - The harness's own context is 64,292 tokens before any skill read, so the skill-dependent share fell by about 21%.
    - Evidence: `work/m4-followups/b7/runs/pr1-ab/`.
  - **Onboarding, one-off (sky):**
    - First reply at 26.5 s: the Start-here points, "engine already installed", and only the one-off/series question.
    - After "one-off": `general-explainer`, then `create`, then `schema --json`, then one `SCHEMA_INVALID` fix.
    - Draft `8f643206bb03-85089f56-f02`: 38 s, 1140 frames, 0 outliers. 113,895 tokens, 15 tool calls.
    - The sources question was deferred until after the draft.
  - **Onboarding, series (weekly science account):**
    - The agent took "mingguan" as a series and asked for name, colours and language instead of asking the one-off question.
    - It ran `profile new` (it said which hex values it picked) and filled `direction.md` before `create`.
    - One `SCHEMA_INVALID` fix and one `edit`. Draft `0543a9866ffb-2e60f626-4e2`: 30 s, 900 frames, 0 outliers. 135,695 tokens, 24 tool calls. It ended with the one-time sources question.
    - The supervisor viewed all three new storyboards. Evidence: `work/m4-followups/b7/runs/pr1-onboarding/`.
  - **For PR2:** both onboarding agents dumped `schema --json` and failed their first `validate` on missing or unknown fields, which is what `create --template starter` targets.
- **PR2 — engine aids (`b7-engine-aids`):**
  - `outline [project] [--json]`, read-only: plan load only; invalid → exit 1 with issues; valid → `data.outline` with project (including `currentRevision`), each scene's ids, duration, role, transition, camera, narration anchor, claims, note, layer ids with text and frame, and beat ids with timings and params, narration blocks with phrases (word lists excluded), captions mode and asset ids/kinds. Human output: one project line and one line per scene.
  - `create <name> --profile <p> --template starter [--json]`: one built-in template value now (`starter`); an unknown value is a usage error listing the supported names. The content is a typed core constant: three claim-free scenes (~26 s total, inside both built-in profiles' 15–30 s), palette tokens only, no bindings or narration, with notes that teach the structure.
  - Skill diff: the revision route starts from `outline`; the authoring route offers `create --template starter`.
  - Acceptance: the A/B revision test with `outline` and the onboarding scenario with `--template` (no 150 KB schema dump); gates green.
- **PR2 implementation and review (2026-10-18):**
  - **`outline [project] [--scene <id>] [--json]`:**
    - It is read-only and loads only the plan. It is built by the pure `buildOutline` and `narrowOutlineToScene` in `packages/core/src/project/outline.ts`.
    - `currentRevision` equals `status` and `validate`'s `sourceRevision`; the supervisor checked this on a scratch `es-mengapung`.
    - `--scene` keeps one scene in full, with only the narration blocks and assets it uses. An unknown id gives `SCENE_NOT_FOUND`, as `preview --scene` does.
    - Human output is one line per scene, plus one line per layer and per beat with `--scene`.
  - **`create --template starter`:**
    - It is a typed core constant (`templates.ts`): hook, explanation and payoff scenes, 25,500 ms, palette tokens only, no assets, narration or recipes, and a `cut` on the last scene.
    - It validates with zero issues under `general-explainer`. Under `current-issues` the only issue is the info `CLAIMS_UNLABELLED`.
    - An unknown or missing value is a usage error that lists `starter`.
  - **Supervisor changes:**
    - The template carries no `carriesFactualClaim` label, so agents are never shown a `false` to copy; the engine treats an absent label as no claim.
    - `outline --scene` was added after measurement showed the full JSON outline costs more than it saves.
    - `authoring.md` now says the starter is text only and that each scene needs its drawn object.
  - **Skill:**
    - The revision route is `status`, then human `outline`, then `outline --scene <id> --json`, then a targeted `jq` staged copy, then `edit`.
    - The authoring route starts from `--template starter`.
    - `SKILL.md` is 14,610 B with `outline [--scene <id>]` on the allowlist.
  - **Gates:**
    - `pnpm verify` exit 0, run by the supervisor before the `--scene` change (Biome 253, unit 380/380, integration 544/544) and by the executor after it (unit 383/383, integration 547/547).
    - After the final wording edit: Biome clean, skill and template tests green.
    - One earlier run had a one-off failure in `recipe-project.test.ts`, where one of three concurrent trust appends was lost. It was raised as a separate task and is not in this PR.
  - **Measurements** (`work/m4-followups/b7/runs/pr2/`), same revision request:

    | Run | Final context | Time | Tool calls |
    | --- | --- | --- | --- |
    | Old skill | 100,420 tokens | 108.4 s | 10 |
    | PR1 router | 92,856 tokens | 93.4 s | 10 |
    | PR2, full `outline --json` | 97,247 tokens | 118.0 s | 12 |
    | PR2, `outline` + `--scene` | 90,534 tokens | 106.4 s | 10 |

    - Draft `7136a9e093a8-524661c6-796`: 600 frames, 0 outliers.
    - The token saving is the router's. `outline --scene` keeps the route explicit at no extra cost.
  - **Onboarding with `--template`:**
    - No schema dump, and the first `validate` had no errors. The sources question was asked once before the preview.
    - Draft `c03a4489c365-598d43c2-b87`: 25.5 s, 765 frames, 0 outliers. About 109k tokens, 16 tool calls.
    - The video came out as a text-only slideshow, which led to the `authoring.md` sentence above.
- **Visual re-test (2026-10-23, supervisor):** the same one-off request ("kenapa langit berwarna biru", one-off, no sources by the simulated owner), run by a fresh Sonnet agent with a read-only skill from main `f6fb866`. The prompt said nothing about visuals.
  - **Result:** every scene had a drawn diagram.
    - A sky panel with the sun.
    - A prism splitting a beam into six rays.
    - Molecules with a straight red ray against a zigzag blue ray, each followed by a dot.
    - Short noon and long dusk light paths.
    - Day and dusk sky panels in the payoff.
  - **Draft:** `6821d58b71eb-6adfa253-ae6`, 42.5 s, 1275 frames, 0 outliers. The supervisor viewed frames of all five scenes. The skill tree hash was unchanged. 142,909 tokens, 21 tool calls.
  - **Still open:** the agent used `--template starter` but also dumped `schema --json`. The earlier template run did not, so the starter does not reliably replace the schema read. One preview was rejected with `TEXT_OUTSIDE_CANVAS` from a `match-cut` zoom and fixed through `edit`.
  - **Evidence:** `work/m4-followups/b7/runs/visual-retest/`.
- **Fix: lost recipe-trust appends (2026-10-24):**
  - **Cause:** `withProjectLock` creates the lock file before it writes the holder's pid. A second writer that read the still-empty file treated it as stale, deleted it and ran its own read-modify-write. It could then overwrite another append.
  - **Fix:** an unreadable lock is treated as held while it is newer than 5 s. An older one is still taken over, so a crash between the two steps cannot wedge a project. Every `withProjectLock` user benefits: `edit`, `undo`, `profile apply` and trust appends.
  - **Regression tests in `revisions.test.ts`:**
    - A fresh empty lock gives `PROJECT_LOCKED` and the work does not run.
    - An old empty lock is taken over.
  - **Stress** (concurrent appends to a fresh project):
    - Before the fix: 1 trial with a lost append in 300 at width 8, and 1 in 1000.
    - After the fix: 0 in 1000 at width 3, 0 in 1000 at width 8, and 0 in 3000 at width 8.
  - **Gates:** `pnpm verify` exit 0 (Biome 253, unit 383/383, integration 549/549).
  - **Not covered:** two writers that both find the *same dead* owner can still both take over. That needs a crash first, and no failure has been seen from it.
- **Release: `naraframe@0.1.0` published, then fixed as 0.1.1 (2026-10-24):**
  - **Published:** the owner published 0.1.0 with 2FA; shasum `13cefd9c…`, the same as the local tarball.
  - **Supervisor check:** a clean install of 0.1.0 from npm fails. `npm install naraframe@0.1.0` adds one package, the engine stops with `Cannot find package 'zod'`, and `setup-engine` reports `SETUP_ENGINE_INVALID`.
  - **Cause:**
    - The B6b `npm-shrinkwrap.json` listed the bundled `@naraframe/*` packages together with their dependencies.
    - For a registry package npm reads that shrinkwrap and treats every dependency of a bundled package as bundled too. That marked 301 entries `inBundle`, so nothing was fetched.
    - File and URL installs ignore a shipped shrinkwrap, which is why every earlier local test passed.
  - **Fix (owner chose the best-practice option):**
    - The package ships no shrinkwrap. Direct dependencies stay exact pins; transitive versions resolve normally, as for most npm CLIs.
    - The version goes to 0.1.1 in the pack, `engine.json`, the plugin manifests, the README, the guide and the tests.
    - `installation.md` drops the shrinkwrap claim.
  - **New release check:** `pnpm check:registry-install <tgz>` (`scripts/check-registry-install.mjs`).
    - It installs the tarball through a local registry that passes other packages through to npmjs, then runs `version --json`.
    - Result: 0.1.0 fails with `REGISTRY_INSTALL_FAILED … Cannot find package 'zod'`, and 0.1.1 is ok. The release steps are in `docs/guide.md`.
  - **Tests:** `npm-package.test.ts` now asserts that no shrinkwrap or lockfile is shipped, replacing the shrinkwrap-shape test that had passed without catching this.
  - **Gates:** `pnpm verify` exit 0 (Biome 254, unit 383/383, integration 549/549).
  - **Owner next:**
    1. Publish 0.1.1.
    2. `npm deprecate naraframe@0.1.0 "Broken install, use 0.1.1"`.
    3. Make the repository public.
    4. The supervisor verifies a clean `setup-engine` from npm and the plugin route.
- **Release verified (2026-10-24, supervisor):**
  - **Done by the owner:**
    - `naraframe@0.1.1` published, shasum `e2bb29c6…`, the same as the tarball packed from main `59f8db6` that passed `check:registry-install`.
    - 0.1.0 deprecated ("Broken install, use 0.1.1").
    - The repository made public.
  - **Repository:** visibility `PUBLIC`. The GitHub page and the raw README return 200 without login.
  - **npm, from a clean scratch HOME with a read-only skill from main, without `--source`:**
    - 0.1.1 was available about 2 minutes after publishing. `setup-engine --json` was ready in 64 s, and `version` reports 0.1.1. `doctor` is ready (node, packages, browser, ffmpeg, ffprobe, font, filesystem, renderer).
    - `create --template starter`, then `validate`, then `preview --draft` rendered `f1e23f479ed2-5d500def-1cc` (765 frames, 0 integrity outliers) in 57 s.
  - **Claude Code plugin, with a scratch `CLAUDE_CONFIG_DIR`:**
    - `claude plugin marketplace add fatlhr/NaraFrame` and `claude plugin install naraframe@naraframe` installed plugin 0.1.1, whose skill `engine.json` names 0.1.1.
    - The README uninstall commands removed the plugin and the marketplace.
  - **Other agents:** an anonymous `git clone --depth 1` of the public repository and the README's copy into `~/.agents/skills/` work.
  - **Not verified:** `npx skills add`, a third-party CLI, was not run.
- **Node requirement relaxed (2026-10-24, owner request, 0.1.2):**
  - **Why:** the engine accepted only Node 24.20.0 exactly. Most people run another Node, the owner included (23.10), and the agent would have to install and keep a second Node active for every command.
  - **Evidence that the pin was not needed:**
    - The Node version is recorded with each build but is not part of its render key.
    - Remotion and zod declare no `engines` range.
    - Under Node 23.10 the npm-installed engine created, validated and rendered the starter. Its `preview.mp4` was byte-identical to the Node 24.20 render (`66c9e49c…`).
  - **Change:**
    - `doctor` and `setup-engine` accept Node 22 or newer (`MINIMUM_NODE`, and `"node": ">=22"` in `engine.json`). The npm `engines` field is derived from `engine.json`. The install hints suggest the current LTS.
    - Development stays pinned by `.node-version` (24.20.0), and packing still requires it.
    - Version 0.1.2 across the pack, `engine.json`, the plugin manifests, the README, the guide and the tests.
  - **Tests:**
    - A new `node-requirement.test.ts` checks the comparison: 22, 23, 24 and 26 pass; 21, 20 and 18 are refused.
    - `engine-setup.test.ts` ties the skill minimum to the doctor's.
    - `npm-package.test.ts` ties `engines` to `engine.json`.
  - **End-to-end under Node 23.10 with a clean HOME:**
    - `check:registry-install` ok.
    - `setup-engine` ready in 66 s, and `doctor` ready ("Node 23.10.0").
    - The starter draft rendered with an identical hash.
  - **Not yet run:** Node 22 itself, because it is not installed on this machine.

**Closing task C1 — public README (after F1–F6, owner request 2026-10-17):** rewrite the repository README for a public audience before the repository is opened. Remove references to the owner's personal paths, projects and accounts; lead with what NaraFrame does for a creator in plain language, then installation and use of the engine and skill; add relevant images (stills/contact sheets or short loops from rights-cleared or synthetic examples only, never the trial's uncleared media or private LBC/TutorLog material). Keep claims tied to current behaviour, note the macOS arm64 limit and that no registry release exists. Publishing the repository, a code licence and asset redistribution rights stay separate owner decisions.

Each needs its own demand/evidence and authorization. None is automatically a new task just because M4 is documented.

## 5. Cleanup and documentation package — 2026-10-13

**Scope authorized:** archive scratch/evidence and cache recoverably, snapshot documents, compact active documentation, record M4, redirect README production examples. No engine, skill, test, dependency or feature behavior changes.

- [x] Capture old spec/refine/plan/discovery exactly, including the local Batch F closure, under `docs/history/2026-10-13/`; verify their hashes in `snapshots.json`.
- [x] Inventory `work/`: 36,228 regular files, 3,412,492,972 bytes; preserve symlink targets and relative paths.
- [x] Copy to `/Users/fatih/Code/Playground/NaraFrame-archive/2026-10-13/work/`; compare every file hash and symlink target, then recheck unchanged source.
- [x] Record original/destination mapping and verification in the archive's `index.json`.
- [x] Confirm no active bundling/render; move original `work/` to `/Users/fatih/.Trash/naraframe-work-2026-10-13` and Webpack cache to `/Users/fatih/.Trash/naraframe-webpack-2026-10-13`.
- [x] Make discovery historical; retain existing source/runtime/tests/fixtures/profiles and both Krakatau samples.
- [x] Rewrite active spec/refine/plan and record M4.1–M4.5 PLANNED with three review batches.
- [x] Redirect README production examples outside the repository; retain English product/install/use documentation.
- [x] Verify active links, historical snapshot hashes, protected source/skill/test/AGENTS hashes, samples, worktree, stash and pre-existing refs.
- [x] Run `git diff --check`, pinned build/typecheck and `doctor --json`; record exact results below.

Archive and Trash moves are recoverable. Trash does not free disk space until the user empties it; this package does not empty Trash. Restore an old project from the external archive (or the Trash copy), not from a fresh empty scratch directory. Historical `work/...` references resolve against that archived root.

### Handoff record — cleanup / MVP 2 documentation

Status: **CLOSED / INTEGRATED**, PR #33 / `aab831c`. Branch `cleanup-mvp2-docs`; code baseline `e008490`. Cleanup, documentation and scoped verification complete. Fatih authorized commit/push/merge on 2026-10-13 after the READY_FOR_REVIEW handoff. Subsequent Batch 1 authorization is recorded separately below.

Evidence run in this cleanup: 36,228 file checksums and symlink targets matched; four immutable document snapshots include local closure; 231 tracked non-document files unchanged against the starting snapshot, including source/skill/tests and the user's dirty AGENTS.md. Both sample inventories, HEAD, worktree registration and branch/stash refs match the baseline after creation of this task branch. Original scratch and cache are recoverable in Trash.

Verification: `pnpm typecheck` and `pnpm build` exit 0 with Node 24.20.0 / pnpm 12.3.4. `pnpm naraframe doctor --json` exit 0, ready, zero issues, eight ready checks, no download/render. All 43 active local links and historical snapshot hashes match; `git diff --check` exits 0. The [verification receipt](history/2026-10-13/cleanup-verification.json) records baseline and archive hashes. Unit/integration/E2E suites and rendering were not rerun for this documentation-only package; old gate results in history remain historical evidence.

Protected: unrelated `AGENTS.md`, `.git`, Miss Ayu linked worktree, stash, old branches, samples and runtime source. README was already untracked at task start and is included as the English product document in this authorized integration. Stage documentation paths explicitly; exclude AGENTS.md, generated runtime, work/ and external archive contents. Use a PR and squash-merge with an exact-head guard, then sync main without discarding user changes. The verification receipt records the earlier cleanup checkpoint, before Git authorization.

### Handoff record — Batch 1 / M4.1 + M4.2 (2026-10-14)

Status: **OWNER_ACCEPTED / COMMIT_AUTHORIZED; final E2E deferred**. Branch `m4-batch-1` from `aab831c`, no push/merge. Independent task reviews and whole-branch review found no remaining critical/important source defect. Fatih accepted NF-AC-21's representative authoring output and confirmed the caption behavior, then authorized committing Batch 1 and cherry-picking it into the next batch branch. Main integration is withheld until the end of MVP 2; historical failures remain disclosed.

**M4.1:** compact shot rundown/vocabulary in skill; six source-v1 editable patterns plus public-schema check helper. Baseline used old skill; fresh updated author read skill/reference/examples, public schema/CLI and its own profile/project only. Controller handled renderer escalation and one runtime/PATH repair; active time/cost are unknown after a usage interruption. This is supported authoring evidence, not a claim of repeated completely independent success. First draft saved before the two ordinary headline/camera revisions. Technique examples were rendered and manually inspected; numeric line-box overflow found in an initial example was corrected through edit, failed source preserved and regression check demonstrated. The earlier request for an explanation was not treated as approval; the subsequent explicit owner acceptance is recorded below.

- Detailed source/reads/commands/corrections: `work/m4-batch-1/task-1-report.md`, `art-direction/baseline-report.md`, `art-direction/updated-report.md`.
- Preserved first updated draft: `fabcdcb9f309-677ff2c7-e33`; final ordinary revision: `241db472…`, build `d3e2ca4888d4-d9b2f5ff-482` (10 s, engine 11 during the skill-only trial).
- Exact external acceptance: `../NaraFrame-projects/mvp2/art-direction`; validate and scoped preview successful, same source revision, candidate engine 12 build `2d06b51b0f22-4d6b36b9-804`. `external-art-validate.json` / `external-art-preview.json` preserve outputs. Only the deliberate short-duration recommendation remains. Six-example total/cut/viewpoint/dead-space/route-contrast advisories remain disclosed, not suppressed. No parity or publication approval.

**M4.2:** none/selected/full, phrase-local selections, profile defaults and locks, inherited styling and allowed overrides. Shared frame-window calculation and measured wrapping; none/empty selected omit the caption object. Renderer version 12 invalidates old visual caches while leaving voice generation identity untouched. Independent review exposed a positive1ms full/scoped mismatch; correction rounds globally before clipping and includes preceding-block cues, with same/cross-block regressions. Old dist probe and failed exact-pixel audit retained. No dependency/provider/audio rewrite or new recipe trust.

- Public manual evidence: `work/m4-batch-1/caption-evidence/` (initial audit), `external-caption-evidence/` (final acceptance). Final external project `../NaraFrame-projects/mvp2/captions` ran three source revisions at 540/1080, status/edit/validate/preview, scrim-only change, and undo/reuse. All final audit checks true. The initial bitwise crop oracle was too strict for separately encoded MP4; original failed result retained. Qualified MSE/PSNR checks verify cue presence/absence and stable geometry, not raw pixel repeatability.
- Full source `a88b0858…`: native `33cd099612ef-b0ccaf8d-b38`; selected `56699478…`: native `d8cd6917d23b-722fc719-22f`; none `55d57c20…`: native `7e7574096bba-c9081d22-8c2`.
- All modes retain 185 frames, narration hash `d0f5dc26…`, voice key `010e0b6b…` and master `6aadd6f0…`; decoded PCM hashes are identical. Selected cue appears only frames9–53 ([9,54)); full includes both original phrases. None has no glyph/scrim/measurement/collision region; scene geometry remains fixed within stated compressed-pixel tolerance. Undo selected/full names the matching prior build and identical copied MP4.
- Fresh-context ordinary policy/style revision: `caption-fresh-report.md`; one edit, no source correction, no renderer/private-code read. Native `119686b0079b-2188a8c0-7f6`, first phrase only9–53, font40designpx, scrim0; input master and decoded preview audio unchanged. Technical fixture contrast is not an owner design approval.

**Freeze/evidence provenance:** `work/m4-batch-1/freeze-1.json` and `freeze-after-trial.json` agree for source/runtime/skill/profile/narration/media. Core source `2c15c797…`; core dist253 files `ebfa98e0…`; CLI dist33 files `fc891fcc…`; renderer dist53 files `c0123918…`; skill5 files `1d3eb473…`. Node24.20.0 / pnpm12.3.4 / Remotion4.0.521 / Chrome155. Existing supplied audio only, no generation provider. Actual owner active time and monetary/token cost unmeasured.

**Checks:** focused final task checks passed (48 caption/narration/scoped/preflight; 63 with registry/example checks before the boundary regression). `pnpm verify` exit0: Biome197, 303 unit / 351 integration, typecheck/build. Complete raw log `work/gate-logs/m4-batch-1/verify.log`, SHA `a53586d165e58d2803c1f21616baa966c8b03761ea15c04a49b074c71b6a9ce1`. Doctor ready; diff check clean. Final task/whole-branch reviews are `task-1-review.md`, `task-2-review.md`, `batch-review.md`; reviewer reports distinguish code inspection from tests read rather than rerun.

**Continuation audit — 2026-10-14:** runtime/core/renderer/skill trees, external profile, narration and media still match freeze 1 (`freeze-resume.json`). The caption E2E fixture now conditionally adds `render.captions`; the original unconditional append duplicated a path already present in the supplied profile. This is test setup, not an engine defect, and its original failure remains recorded. Current test SHA `6cdb9d49d62869d87bd6fb0b6941d0330400353e2a73f121a2adb380dd183e90`. Focused resume checks: four affected unit/integration files, 44/44, exit0 (`focused-resume.log`). No runtime or skill change during this continuation.

- First serial E2E (`e2e.log`, SHA `6bb51540372e5d388cd35df0084e4269a0943ed57074ad52346e65696e91c979`): exit1, 22/24, 12/14 files, 1106.38 s. Caption policy failed before rendering because of that duplicate override. Interruption/recovery failed at the recovery `--rerender` process's 180 s timeout; baseline render and interruption assertions completed first. The timeout snapshot contained the Node CLI, with no recorded Chrome survivor; teardown reported no cleanup failure. Cause remains unproven. Owner-flow passed in this run; do not misreport it as a repeatability failure.
- A second serial run was already active when supervision resumed (`e2e-after-fixture-fix.log`, launched by the continued session at approximately 06:47 with `caffeinate -i`). It spans clamshell sleep at 06:58 and a 17:50 wake, recorded in `resume-sleep-events.log`; reference scenario 1 reports 39,270,066 ms. This run cannot establish a clean uninterrupted full-suite gate. Remaining checks are being collected, not replaced by a retry-until-green run. No additional full suite/render launched by the supervisor.
- At 17:57, available disk was 858 MiB; a later check showed 8.5 GiB. The supervisor did not delete files or free that space. Disk pressure is an observed constraint, not a proven cause of either timeout. No archive, Trash, unrelated process, or user file was deleted. Before another clean full gate, verify disk headroom and an uninterrupted host; keep the failed/sleep-affected logs and unchanged assertions.

The resumed test file passes a focused Biome check; `fixture-guard-probe.json` reproduces the original duplicate-path rejection and accepts the guarded fixture. `git diff --check` remains clean. Miss Ayu is still detached at `00942b5`, and stash@{0} remains the old unrequested word-timing work. Historical cleanup evidence has been moved back under its own handoff heading; it is not evidence for this feature batch.

The sleep-affected second run subsequently stopped without a final summary or wrapper exit line. Its Vitest/CLI/wrapper processes are no longer present; how they stopped is unknown. Partial log also names a silent-export failure; it lacks the final error stack. Do not infer passing tests from absent failed-test lines.

**Bounded final check:** only caption-policy and the named silent-export case ran in isolation after the old run stopped, with unchanged assertions/timeouts, pinned runtime and no concurrent render. `e2e-targeted-resume.log`: exit0, two files / 2 passed, 2 deliberately unselected tests skipped, 106.53 s. Caption policy now exercises full/selected/none, native preview, cue boundaries, unchanged master/PCM/voice key, empty-selection reuse, stale approval and undo. Silent export passes without a code change. That isolated result does not explain its earlier failure and does not replace a clean full-suite gate; interruption timeout and the sleep-affected run remain disclosed.

**Owner acceptance — 2026-10-14:** Fatih: “M4.1 diterima untuk bukti authoring, caption sudah sesuai.” This applies to representative build `2d06b51b0f22-4d6b36b9-804` and the linked full/selected/none native caption builds `33cd099612ef-b0ccaf8d-b38`, `d8cd6917d23b-722fc719-22f`, `7e7574096bba-c9081d22-8c2`. M4.1's owner-review checkbox is now complete; M4.2's displayed behavior is accepted. Scope remains authoring/feature evidence, not competitive visual parity, publication, export approval, a full-gate waiver, or Git authorization.

**Stopped gate — 2026-10-14:** one serial `pnpm test:e2e` began using pinned Node24.20.0 / pnpm12.3.4 with `caffeinate -dims` at 18:33 WIB, AC power, load about 2.4, 5.5 GiB available, no other NaraFrame render/test active. `freeze-final-gate-start.json` confirms source/dist/skill still match the reviewed freeze. Fatih then instructed that actions be confirmed first and E2E deferred to the end of MVP 2. The supervisor stopped the exact Vitest runner with SIGINT; session exit130, not a test verdict. Raw log `work/gate-logs/m4-batch-1/e2e-clean-final.log` is retained. A subsequent process check found no remaining runner or test Chrome/CLI. No assertions/timeouts or runtime code changed. No Git operation occurred.

**Authorized next step — 2026-10-14:** commit this accepted batch with explicit paths excluding AGENTS/work; create `m4-batch-2` from unchanged main and cherry-pick this commit. Develop M4.3 there, then use the same pattern for Batch 3. Do not push/merge/sync main now. Final E2E belongs to M4.5 and requires confirmation; earlier failures are not retrospectively passed. The current code/skill freeze is unchanged; the only resumed test correction is the guarded fixture setup.

**Pre-commit verification:** fresh pinned `pnpm verify` exit0 at 18:47 WIB: Biome197, 303 unit / 351 integration, typecheck/build; raw `work/gate-logs/m4-batch-1/verify-commit.log`. No E2E rerun. Staging is limited to the Batch 1 source/test/skill/README/three active documents; exclude user AGENTS and scratch evidence. Commit/cherry-pick preserves the owner-approved feature candidate and does not move main.

**Local commit/cherry-pick closure:** `m4-batch-1` commit `eb7a7d59c87478d4504bf817996c3ef5cc0aadf0`, exactly 27 task files, author Fatih, no agent identity/trailer. New `m4-batch-2` from main contains cherry-pick `d4f9d82cc11915553d9cffaefcc161fb3db4f331`; both trees are `b2f8edf42aea608cd985d098bafb35893d045a7b`. Local main and origin/main remain `aab831cd0a30ea53ba6274556729060d8ff29ba5`. No push, PR, merge, stash, discard or main sync. AGENTS SHA `c55c4025…` remains unchanged and uncommitted. This closure note is local Batch 2 documentation and will travel with its eventual commit.

**Preservation / boundaries:** AGENTS SHA `c55c4025…` unchanged from entry; Miss Ayu worktree at `00942b5`, old stash and branches preserved. Only numbered batch scope and supporting docs/tests changed. Existing repeatability/reliability caveats, D-VIS and publication rights remain open. No final export/production approval. Git integration still requires separate authorization; owner acceptance does not close M4 or waive remaining integration gates.

### Handoff — Batch 2 / M4.3 (2026-10-14)

Status: **READY_FOR_REVIEW; commit awaits Fatih's explicit approval.** No separate supervisor reviews this batch; Fatih reviews it directly. Branch `m4-batch-2`, base checkpoint `d4f9d82` (Batch 1 cherry-pick), unchanged-main base `aab831c`. Implementation, manual acceptance and the fresh-context trial were done by Codex; it stopped at its usage limit before the controller steps. Claude (controller) then reviewed the candidate, ran focused checks and `pnpm verify`, and wrote this handoff. The plan's MVP 2 Git exception authorizes batch commits, but Fatih's standing instruction requires explicit approval before any commit, so nothing is committed, pushed or merged.

**Candidate** (`work/m4-batch-2/candidate.json`): tracked code diff vs `d4f9d82` `087cfe42185d…`, 13 new source/test/library files with hashes, dist trees cli `b32e6c94b9f8…`, core `b3ba1063ba8c…`, renderer `c10799566381…`, skill tree `2a804a17a7f6…` (6 files), `library/` tree `5f5ba20f674b…`, starter catalog `b0e0f3bc8ead…`; Node 24.20.0, pnpm 12.3.4, Remotion 4.0.521.

**What changed.** Core: `schema/library.ts` (passive catalog schema 1), `library/stage.ts` (`inspectLibrary`, `stageLibrary`: capture-once with hash checks, namespaced asset IDs/paths, pinned `libraryImports` receipts, local regeneration, explicit `--update`, local-edit conflict, candidate validation on a hard-linked copy), `asset/image-placement.ts` (pure crop/fit/focal placement, browser-safe subpath `@naraframe/core/image-placement`), PNG `layout` and image-layer `crop` in schemas, compile marker `naraframe-image-crop/1` with source size only on cropped slots, capabilities for proven forms. CLI `library inspect|stage`. Renderer: cropped image path and preflight through the shared helper; uncropped legacy images unchanged; no global renderer bump. Skill: `library.md` and SKILL.md links. Starter catalog under `library/starter`. Not changed: recipe trust rules, audio, motion runtime.

**Evidence (Codex, public CLI; `work/m4-batch-2/task-report.md`, `library-manual-evidence.json`, `fresh-author-report.md`).** First native 1080 preview failed before frames with `SYSTEM_ERROR`; a direct entry bundle showed the core root import pulled `node:child_process` into the browser bundle; fixed with the browser-safe subpath and protected by `browser-bundle.test.ts` (failed attempt retained). External project `../NaraFrame-projects/mvp2/library`: import `anchored-note@1.0.0` → 1080 preview `f435ded12330-49393991-fdf` (crop and left-hand attachment); pinned re-stage (title, `pose-right`, `crop-x` 70) → revision `4cab08f8…`, media 3/3 reused, 540 preview `5e906d5fd36f-8d370416-5cb` (prop moved to the right hand); undo → `7072667b…`, 1080 preview reused `f435ded12330-49393991-fdf` as `f435ded12330-15802d08-208` with the same MP4. Second project imported `path-note`; copy, crop and pose revisions each with edit/status/undo; catalog hidden then advanced without changing pinned source or fingerprint; pinned staging without any catalog; explicit 1.1.0 update and undo; duplicate instance and local-edit regeneration refused; original PNG bytes unchanged. Recipe import (temporary fixtures only): code captured and snapshotted, `RECIPE_NOT_TRUSTED` until trusted, trust never imported. Stale approval shown on a synthetic fixture; no real owner approval was created.

**Fresh-context trial** (`fresh-author-report.md`): read only SKILL.md, library.md, the catalog, its own project and public profile listing; imported `path-note`, 1080 preview `83a54e2e6747-71910345-427` (first draft preserved), pinned copy re-stage, undo and status. Help: one profile pointer from the coordinator, one invalid `--help` recovery, one status retry under a sandbox restriction; zero source repairs. Limits: the fresh author did not exercise crop, pose or attachment (path-note only); the revised copy was not rendered; schema output was too large to read whole (skill now says to save and grep it).

**Controller findings.** Code review of `stage.ts`, the CLI command and the renderer crop path found no blocking defect (dependency paths through the safe resolver, pointer writes refuse prototype keys, candidate validation writes only to unlinked copies, legacy image path untouched). Fixed: seven `noNonNullAssertion` lint warnings in `libraryCommand` (behaviour-neutral refactor). Catalog drift: `library/starter/catalog.json` was edited at 19:29, after the trials, adding `binding: "neutral"` and `origin`/license to the three asset entries without a version change; patterns, provenance, asset bytes and layout are unchanged (pattern hashes `ccf8a4d0…` and `22d81ea6…` match the pins). Trial evidence therefore pins catalog `56431c6d…`; the shipped catalog is `b0e0f3bc…`. A public-CLI check of the shipped catalog (inspect → stage → edit → validate, no render; `work/m4-batch-2/shipped-catalog-check.json`) passes and its receipt carries the neutral bindings and origin. Owner decision (Fatih, 2026-10-14): accepted as pre-release metadata; the catalog stays `schematic-starter@1.0.0` at `b0e0f3bc…`, and the trial evidence keeps its recorded pin `56431c6d…`.

**Gates** (`work/gate-logs/m4-batch-2/`): Codex focused 4 files 42/42; controller focused 6 files 59/59 (`focused-controller.log`: image-placement, capabilities, library, browser-bundle, CLI command-contract, revision-commands); `pnpm verify` exit 0, Biome 205 files, unit 312/312, integration 369/369 (`verify.log`, SHA-256 `cba262e080b9…`). E2E deferred to M4.5 closure by owner instruction; not run, not passed. No provider call, no recipe trust, no Git write.

**Limits.** Import copies the whole small catalog (no per-pattern dependency closure). Parameters are complete scalar values, not expressions. Attachments: unrotated siblings in one absolute parent and plane only; chains, cycles, cross-parent or dynamic rigs refused. SVG/audio stay passive without layout/crop. Crop is a view; files are never edited. Manual edits block regeneration (stage a separate instance to compare). Schematic examples make no claim about artwork quality, human identity or publication rights. Open from earlier: NF-AC-06 repeatability, interruption caveat, D-VIS.

**Local commit closure — 2026-10-14:** Fatih approved the commit. `m4-batch-2` commit `9c01b1eaf408c446ca2fd60cfca8ef5eb6694b69` on top of `d4f9d82`, 32 task files, author Fatih, no agent identity/trailer; `AGENTS.md` and `work/` excluded. Before staging the candidate still matched `work/m4-batch-2/candidate.json` (only documentation changed after the gates). Local main and origin/main remain `aab831c`; no PR, merge, stash or discard. At Fatih's request the branch was then pushed: `origin/m4-batch-2` = `9c01b1e` (`m4-batch-1` was not pushed). This note is local and will travel with the next batch's commit.

**Follow-up review — 2026-10-14: CHANGES_REQUESTED.** Fatih asked for a check before moving to M4.4. The reviewer independently inspected the commit, current diff, snapshot/attachment/crop paths, and gate logs; the 13 candidate file fingerprints still match and verify.log SHA is `cba262e080b92db5ecd01543464e8a9a27cde13edfe04f92373a694a1e7424dd`. The recorded 312/369 verify result is controller evidence, not a suite rerun in this review. AGENTS remains `c55c4025…`, and only the pre-existing local closure note was dirty before review.

- P2: `stage.ts` tests an anchor against the layer frame, but not the cropped viewport. Under `contain`, letterbox space can contain a mapped point whose source anchor was clipped out. Repro: copy the starter catalog, set pose-left's hand anchor to `(40,190)`, retain crop `(60,50,200,300)`, and set the object frame to `(140,640,800,840)`. Staging through the public CLI incorrectly succeeds. The image fits at scale 2.8 with 120 px of left letterbox; the mapped anchor is `(64,392)`, inside the frame but outside the painted crop's x interval `[120,680]`. The actual renderer clips that point away. Evidence: `work/m4-batch-2/review-letterbox.mjs` and `work/gate-logs/m4-batch-2/anchor-review-before.json` (success true, no issues, not applied).
- Bounded correction: require the source anchor to be inside the selected crop as well as its mapped point inside the visible frame; keep `LIBRARY_ANCHOR_CLIPPED`. Add a letterboxed-contain regression and a visible-anchor control; keep existing cover behavior. No renderer, key, trust, media, library version or dependency change is needed. A focused public probe and focused tests are sufficient to establish this correction before the ordinary integration check; no render/E2E rerun without need.
- No engine/skill/test/Git mutation in this review. Scratch diagnostic fixtures were generated in temporary directories only. Batch 3 remains unstarted pending correction authority; preserve the existing commit and evidence.

**Anchor correction — 2026-10-14: VERIFIED / UNCOMMITTED.** Fatih authorized the bounded correction with “bereskan”. `applyAttachments` now checks the source anchor against the selected crop, then retains its existing fitted-frame check. Letterbox space no longer makes clipped points appear usable. Only `packages/core/src/library/stage.ts` and its integration test changed; no renderer, engine identity, cache key, catalog, media, skill, dependency or trust change.

- Regression: four clipped anchors (left/right/top/bottom, all mapped inside letterbox frames) failed against the old implementation with `expected true to be false`; the visible-anchor control passed. After the guard, the complete library integration file passes 22/22, including existing cover/crop/pinning/undo cases. Logs: `anchor-regression-red.log`, `anchor-regression-green.log` under `work/gate-logs/m4-batch-2/`.
- Actual compiled CLI: the reproduced catalog now returns exit 1, `LIBRARY_ANCHOR_CLIPPED`, invalid readiness and no staging artifact (`anchor-review-cli-after.json`); previously success true/no issues (`anchor-review-before.json`). The helper probe also rejects without staging (`anchor-review-after.json`). No edit or render was applied to the diagnostic project.
- Fresh pinned `pnpm verify` exits 0: Biome 205 files, unit 312/312, integration 374/374, typecheck/build. Complete log: `anchor-verify.log`. No render or E2E was run. Existing accepted output and earlier failed evidence remain intact. Unrelated AGENTS and the local Batch 2 closure are preserved.
- Technical blocker is closed. Commit/push/new branch operations were not performed in this correction; M4.4 remains next, unstarted, with the approved batch/cherry-pick workflow and separate confirmation for costly final operations.

### Handoff record — Batch 3 / M4.4 (2026-10-15)

**Status:** TECHNICALLY_READY / UNCOMMITTED; M4.5 is queued, not started by this checkpoint. Fatih authorized the correction commit and M4.4 continuation. No push/PR/merge is authorized here; main remains `aab831cd0a30ea53ba6274556729060d8ff29ba5`.

**Batch transition:** Batch 2's bounded anchor correction is committed as `57ac91faad3a410b6ed2bca27af66f68fd74373e` (three explicit paths: plan, stage helper, library integration tests). The precommit library file passed 22/22 and build passed; the earlier full verify 312/374 is retained, not rerun for the commit. `m4-batch-3` was created from unchanged main and received the three cumulative commits as `3a1d91f`, `655044d`, `15d67c1`. Batch 2 and Batch 3 trees match at `4eb1d80bafbc0b75e4499156a3e690be9c4d81b8`. Earlier “uncommitted/unstarted” entries above are historical checkpoints.

**Listening evidence:** Fatih answered “Sudah didengar, teks dan batas cocok”; recorded at `2026-10-14T16:55:36Z` (2026-10-14 23:55:36 WIB). This attests the reused coral clip and its two phrase boundaries only, not new audio or publication. The original master stays read-only. Prepared receipt checks validate the attestation's bindings, not listening itself.

**Work split:** backend/public staging and series catalog implementation; parent skill/reference and consolidated acceptance. Evidence under `work/m4-batch-3/`, gates under `work/gate-logs/m4-batch-3/`. Development uses only the authorized short output path, focused checks and one verify. E2E stays deferred until final M4.5 confirmation. No provider, dependency, new recipe trust or final export.

Unrelated `AGENTS.md` SHA `c55c4025c99a042ccf845402f5b1c53284edc02c0059d70b43d0d211c5a771cb`, Miss Ayu worktree, old stash/branches and archived evidence remain untouched.

**Implemented/public evidence:** `audio stage` captures clip/package once, probes the captured media, returns guarded-edit staging and refuses mismatched hash/intended text/cues/mode. Opt-in pending receipts are draft warnings and production blockers without a confirmed generation binding; verified receipts require real listening metadata, current hashes and truthful known style. Public schema and registry expose only proven staging/receipt capabilities. Core stays Remotion-free; renderer, narration clock, dependency and engine identity are unchanged. Series catalog uses existing library source/pins, not recipe execution/trust. Detailed implementation/manual command record: `work/m4-batch-3/m4-4-report.md` (implementer evidence; parent did not rerun every reported command).

**Parent output/revision audit:** source-only external acceptance project `../NaraFrame-projects/mvp2/prepared-audio`, production validation ready with only deliberately short-duration recommendation. Native full `b51208404019-0eba0381-820` and scoped `ad463c1c10d4-9270636f-ad6`: 206 frames / 6.866667 encoded seconds; parent inspected contact sheets (intro exit, persistent signature, trailing sign-off and cues). Decoded RGB hashes match on all 206 frames; normalized decoded mono PCM correlation `0.9999919633`, best lag 0 ms at 12 kHz within a ±100 ms search. This is one fixture measurement, not a universal encoding guarantee. Actual input timing remains 5851 ms plus 1000 ms hold. Logs: `full-1080.json`, `scoped-1080.json`; audit: `media-audit.json`.

Caption-none revision yields `41f7b52ecd6d-0e97320a-516`; undo restores source and reuses full `b51208404019-0eba0381-820` as `b51208404019-3026fb0e-034` in 752 ms, MP4 hash identical. Before/after/undo master SHA, voice key `010e0b6b…` and timing hash `c186981f…` match (`revision-evidence.json`). Initial parent caption fixture omitted required `corrections: []`, so edit was refused before any mutation/render; corrected fixture then passed. This is a setup correction, not an engine defect; no failed preview was relabelled successful. Real owner preview approval was not created; approval staleness is synthetic-test evidence only.

**Fresh-context skill/library proof:** independent author read skill/routed references, public schema/catalog/CLI and its own project only; no renderer/private source or prior project reads except the explicitly supplied master. Thirteen public calls produced validated first source, preserved under `fresh-author/first-validated-source`, and ordinary note edit with voice/scene 1/1 reuse (`fresh-author-report.md`). The catalog changed while candidate authoring was underway; the author inspected/pinned actual staged bytes rather than claiming a frozen trial. Parent copied source-only to `../NaraFrame-projects/mvp2/prepared-audio-second` and rendered draft `1394141c048e-d32ff8ba-afd` (212 frames, 540×960). Contact sheet confirms omitted intro, persistent signature and “Pelajari lagi besok” in the 1200 ms hold. Known teaching voice vs editorial current-issues style remains `VOICE_STYLE_MISMATCH`; that draft is not production-ready and no relabel/regeneration was performed. Its source citation is the supplied narration, not independently researched scientific/publication evidence.

**Review/gate:** independent consolidated source review found no concrete blocker (`review-report.md`); it inspected contracts/tests and supplied parent logs, but ran no suite/render/probe. Additional bounded test coverage then protected source mutation during probe, pending-with-generation, verified-without-generation and known/unknown style. Implementer focused 56/56 integration + capability 17/17. Parent's single final `pnpm verify` exits 0: Biome 212, unit 312/312, integration 398/398, typecheck/build. Log `work/gate-logs/m4-batch-3/verify.log`, SHA `9a94daaf440573471aec081c7776037710445a1c030e5fd7192943668971cab2`. `git diff --check` clean. Skill frontmatter/routed links inspected and fresh-author proof succeeded; standalone `quick_validate.py` could not start because ambient Python lacks PyYAML, with no dependency installed. Candidate source/dist/catalog/media hashes recorded in `checkpoint.json`; code/skill stay uncommitted.

**Limits/effort:** four short fresh renders (full/scoped native, caption variant, second draft) plus one pixel reuse; measured render command times 19.8/19.8/20.1/17.4 s, reuse 0.752 s. Manual import/preflight setup failures and test-harness mistakes are retained/reported, not claimed product failures or erased. Owner active time, agent active time and token cost unknown; paid provider calls 0, prior generation spend untracked. No E2E, final export, visual parity, publication claim, new trust or main integration. Next is M4.5 with separate confirmation for costly final operations, not another engine feature by default.

**Commit authorization — 2026-10-15:** Fatih requested “commit” before distribution-scope discovery. All 21 code/test/skill/catalog fingerprints still match the reviewed checkpoint; final verify log hash matches. Fresh precommit focused integration 56/56 and build exit 0 (`work/gate-logs/m4-batch-3/precommit.log`), `git diff --check` clean. Stage only the 24 M4.4 source/document paths; exclude unrelated AGENTS, README and work. No push/PR/merge. The requested distribution/cleanup/onboarding scope will be recorded after this checkpoint commit, not mixed into its implementation.

**Commit closure:** `4b49ebe4974fa70907e0d85148d24ccf6257f763` on `m4-batch-3`, Fatih author/committer, exactly 24 explicit paths, no agent trailer/identity, work or AGENTS. Main/origin-main remain `aab831c`. “Uncommitted” statuses above describe the precommit checkpoint. No push/PR/merge or E2E.

### Active handoff — expanded M4.5 preparation (2026-10-15)

**Status:** READY_FOR_REVIEW for the M4.5.2–4 packaging/onboarding checkpoint, uncommitted. Scope excludes npm publication, host-wide installation, license selection or costly final render/E2E. Current in-place Batch 3 is the explicitly selected workspace; no new worktree and no main changes. Offline isolated artifact installation was part of the authorized consumer acceptance, not a baseline dependency fetch. The prior discovery-only entry is preserved as the starting checkpoint.

**Discovery checkpoint (before implementation):** inspected workspace package metadata/bin/resource resolution, skill folder and README; fetched official Codex/Claude skill, plugin and npm package docs (links and source conclusions in refine section 8). Actual CLI doctor from `/private/tmp` returned ready; absolute-path create with bundled current-issues profile succeeded in isolated `/private/tmp/naraframe-standalone-Dz7BLa/episode`. Neither used an agent session, paid provider, download or render. They still loaded the existing checkout, so clean consumer installation was then PLANNED. `work/` was approximately 12 MB at that discovery checkpoint; it was inventoried read-only, not removed.

**Recommended next package:** M4.5.2–6 as one consolidated Batch 3 delivery after scope confirmation, not five owner relays. Portable CLI artifact + one canonical skill with host adapters is preferred over repo-only links or a hosted MCP/GUI. Existing source/JSON/trust/approval routes stay valid. Build packaging first, then freeze/produce output, preserve receipts, and archive experiments after acceptance. Finish with one separately approved serial E2E and integration decision.

**Documents:** spec/refine/plan and README updates are local after the M4.4 commit. Include them in the next authorized implementation commit; do not create a standalone administrative PR. AGENTS remains owner work and is excluded. Owner must choose code license/redistribution terms before public release; that decision does not authorize a publication in this batch.

**Discovery documentation check (historical):** four updated files had no broken local file links; `git diff --check` passed. README copy was revised around actual recurring production, standalone terminal use and current audio/library/slot contracts; no public npm install or marketplace availability was claimed. Those scope changes were documentation only, so no render/E2E/full verify rerun at that checkpoint. Fresh 56/56 focused + build were run before `4b49ebe`; subsequent CLI doctor/create checks used the same implementation. No archive/removal or global skill installation was performed; AGENTS hash remained `c55c4025…`.

#### Packaging/onboarding checkpoint — 2026-10-15

**Candidate:** uncommitted M4.5.2–4 on `m4-batch-3`, HEAD `4b49ebe`; main/origin-main still `aab831c`. The local npm-compatible artifact is `work/m4-packaging/candidate-3/naraframe-engine-0.1.0.tgz`, SHA-256 `2ee5cae004094abca63b827d0e731f4607bf0c78e9df0d1012176d36445e202a`. Its `engine-manifest.json` inventories 259 captured runtime package placements. Package metadata is private/UNLICENSED, macOS arm64, not an npm/marketplace release. Normal offline install used an empty npm cache and completed without skipping install scripts.

**Engine/library:** public `version --json` reports version/API/schema/resource root plus `engineIdentity`; the latter hashes NaraFrame's built modules, maintained resources, installer and dependency pins. It detects installation drift, not arbitrary third-party binary tampering. Source schema, compiler motion clock, render keys and `naraframe-draft/12` are unchanged. The CLI's entry guard handles npm executable symlinks; doctor tests the consumer cwd; recipe aliases resolve installed React/Remotion instead of assuming pnpm's layout. Core stays independent of Remotion. Neutral resources are allowlisted, with no private episode/media/approval/trust or test fixture dependency.

**Skill:** complete canonical folder copied to isolated `.agents/skills/naraframe` and `.claude/skills/naraframe`; public version/profile commands ran through both generated launchers from the consumer cwd. Dry-run and explicit update succeeded on the actual installed engine. Receipts bind engine path, version/API/resource root and fingerprint; unrelated/edited/symlink installs are refused. Review found and closed backup-loss, same-version drift and parent-replacement cases. The 17 installer regressions pass. Parent inode checks protect cooperative concurrent changes, not a hostile filesystem sandbox. No actual personal installation, host security change or paid agent invocation.

**Public path:** `work/m4-packaging/consumer-check.mjs` installed the artifact under `/private/tmp/naraframe packaging consumer-fLeh95`, outside the checkout. Logs/command receipts: `work/gate-logs/m4-packaging/consumer-check.json`. Doctor, both host installers/launchers and plan/production validation succeeded. First sandbox preview failed with generic SYSTEM_ERROR; the separate uncensored probe found `No available ports found`. Re-running only that public preview with localhost/Chrome permission succeeded: `bc0565e50f56-c9332f4c-d0d`, H.264 540×960, 30 fps, 120 frames/4.000 seconds, no audio, full decode exit 0, MP4 SHA-256 `499568de1b106c81f0e4ea551e404b3c5b5c185370107adeeddd9fc829f95e56`. Contact sheet inspected: headline and path diagram render; it is a technical starter, not a visual benchmark. Receipts are `consumer-preview-local.json`, `consumer-media-check.json` and stderr alongside the failed attempt evidence.

**README:** English product/benefit copy, both source/archive installation routes, safe host installation/update/removal, neutral terminal quickstart, prepared audio/library/captions, revisions, approval/export and troubleshooting. Humanizer/copywriting pass kept claims tied to current behavior. Seven current documents/skill/starter guides have no broken local file links. Packaged README points only to included guides/resources. Documentation does not claim a registry release, public media rights or tested Windows/Linux/Intel artifacts.

**Review/check provenance:** read-only consolidated reviewer audited the capture graph (259 placements/235 names, no source/version resolution mismatches in the current graph) and source changes, then re-reviewed corrections; it ran no render/Git changes. Parent ran the actual consumer/install/media checks and regression gates. Early distribution harness failures (macOS realpath/bin assumptions) and a prematurely started test before tarball completion are retained. A diagnostic probe's initial result-access typo is not classified as an engine defect.

**Gate history:** first `pnpm verify` stopped on unchanged harness.test.ts's 5-second import timeout (311/312 unit; Biome/typecheck succeeded). The file passed alone. The subsequent integration run returned 419/421 with two timeouts; `pmset` proves Low Power Sleep from 04:46:12 to 05:51:34 (3922 seconds), then a second 87-second sleep. That run also invoked npm under ambient Node 22 because PATH assignment did not carry across a shell command; it is not accepted as a valid complete gate. No assertion/timeout was changed. With pinned PATH, 37/37 focused recovery (packaging/installer/preview publication) and 312/312 unit passed. A full pinned verify with command-scoped sleep prevention is recorded separately below; failures are not overwritten.

**Accepted current gate:** `verify-2.log`, exit 0, Biome 219 files, TypeScript/build, unit 312/312 and integration 421/421. Node 24.20.0 and pnpm 12.3.4; inherited PATH also pinned npm's Node. Command-scoped `caffeinate -i -s` used on AC after the observed sleep, without changing assertions. Log SHA-256 `5e72e3a6552239dcbc6c5803d679b7f338bc18ed044fd4a781fc6f45872ddd41`. Focused recovery log SHA-256 `cdb2ab34a65d564b9cada6b862512b1c8779ed137a61e76fc07c3c2ef6bdcc0f`; manifest SHA-256 `028db7a779d248c7f618ac34a20900e4f25f98a6ad8d42282b26bdaf23861a44`. All files in CLI/core/renderer built trees compare byte-identical with the installed candidate after the gate. This is a runtime-file check, not a pixel-equivalence claim. E2E remains deferred, not passed. Final `git diff --check` clean; seven document/skill/starter guides have no broken local file links.

**Limits/next:** actual Claude/Codex activation and fresh-session onboarding are not observed; installed recipe bundling and source-vs-installed pixel equivalence remain separate final proof targets. No final export, E2E, provider calls, publication/license selection, personal installation, archive/removal, commit/push/merge or main sync. M4.5.5/6 remain pending. Preserve this candidate/evidence for the final freeze; include these docs with the next authorized implementation commit, not an administrative PR. Worktree Miss Ayu, old stash/branches and owner AGENTS (`c55c4025…`) remain intact. Active owner time and token cost unknown; command timings are in receipts.

#### M4.5.5 trial attempt 1 and renderer frame-corruption fix — 2026-10-15

**Attempt 1 (retained, superseded):** packaging committed as `eac6eea` with Fatih's approval; freeze `work/m4-batch-3/m4-5-trial/freeze.json` (frozen 2026-10-14T23:28:16Z, tgz `2ee5cae0…`, engineIdentity `2380b073…`). Fresh-context authoring of `NaraFrame-projects/mvp2/production/episode-01` (voice, general-explainer, three prepared clips with Fatih's listening attestation) reached a validated 21.47 s draft. Frame review then found silent single-frame corruption in three of its preview builds (duplicated top band, missing headline/label/caption) although the commands reported success and full decode passed. A scan of 99 archived MP4s found the same defect in 7, including one TutorLog FINAL (`f26a3f0c7d18-8f540218-c81`, frame 69). Per the trial rule, the attempt is retained and a new freeze follows the runtime change.

**Diagnosis:** neighbour-outlier detector (`work/m4-batch-3/m4-5-trial/corruption/scan2.py`). Unloaded or two-parallel renders: 0 of 58 MP4s affected. Under CPU load (8 `yes` processes, 8-core/8 GB arm64) with Remotion's default concurrency 4: 9 of 9 renders corrupt (source CLI and installed engine alike, 3–22 bad frames of 644); concurrency 2: 4 of 4; `gl=swangle`: 6 of 6 at twice the time; concurrency 1: 0 of 12 at about 56 s versus 52 s. Results: `work/m4-batch-3/m4-5-trial/repro/results/`.

**Fix (uncommitted):** `renderMedia` captures serially (`RENDER_CONCURRENCY = 1`); temporary diagnosis environment knobs removed; render identity `naraframe-draft/13` so racy builds are not reused. New post-render guard (`packages/cli/src/frame-integrity.ts`, method `neighbour-outlier/1`) scans every newly rendered preview/final MP4 (about 0.1–0.3 s) and fails with `RENDER_FRAME_INTEGRITY` before publication; the passing record is stored as `frameIntegrity` in report/manifest without a schema bump. A deliberate one-frame flash would be refused, which the message states. Regressions: unit detector cases, render-concurrency call assertion, synthetic-MP4 integration and preview/final/CLI failure publication paths. Acceptance with the rebuilt CLI: 3 loaded + 2 unloaded renders, all clean by guard and independent rescan, about 50 s each. Logs: `work/gate-logs/m4-batch-3/fix-corruption/`.

**Freeze 2:** `work/m4-batch-3/m4-5-trial/freeze-2.json` (copy `NaraFrame-projects/mvp2/production/reports/freeze-2.json`). Candidate-4 `work/m4-packaging/candidate-4/naraframe-engine-0.1.0.tgz` SHA-256 `ba4937d2…11cb`, 259 captured packages, offline install into `production/engine` (attempt-1 install kept as `engine-attempt1`). Installed CLI/core/renderer byte-identical to the build (41/277/53 files). engineIdentity `64b5676e…0eb3f`, `naraframe-draft/13`, doctor 8/8 ready. Project skill updated through the shipped installer (receipt `c6babc77…`). All input/profile/library/starter/repo-skill hashes match attempt 1. The fix is uncommitted, so the freeze records the source-only diff hash (`3023d45c…`) and per-file hashes of the four new files. Gate: `pnpm verify` exit 0 (Biome 223, unit 327/327, integration 428/428; log `work/gate-logs/m4-batch-3/fix-corruption/verify.log`, SHA-256 `9e5637af…`).

**Trial attempt 2 (fresh-context Sonnet authors, installed skill/launcher only, no repo or engine reads; supervisor-written neutral inputs `inputs/revisions-01.md` and `inputs/brief-02.md`):**

- *episode-01 revisions* (`reports/trial-2-episode-01.md`, about 7.5 + 3 minutes): pre-revision full draft `7b68f6b5aa33-54c2c8d0-a60` preserved in `episode-01-before-revisions/`. Headline, colour-tempo and object-removal notes applied through `edit`; `undo` reverted the object removal and a re-applied identical staged file reproduced the same source revision; an unchanged full preview was reused in 0.43 s with identical MP4 bytes. The partial-phrase caption ("bisa kembali") was declined honestly: cues are phrase-level and word timing must not be guessed. Supervisor frame review found the `cause`→`recovery` match-cut zoom pushing the headline off frame and the thermometer vanishing between adjacent frames. Correction pass 1 (fade both out before the zoom) fixed it, verified on every seam frame. Candidate for owner review: 1080 `1e6d367364da-c665da06-260` (21.47 s, voice), frameIntegrity 644/0.
- *episode-02 profile switch* (`reports/trial-2-episode-02.md`, about 13 minutes): copied from episode-01, made silent, `profile apply contrast` dry run then apply, plate/coral/tint redrawn for the light profile, three on-screen beats. First draft preserved (`episode-02-first-draft`, `b2a284f0717f-a9cabb1a-9e1`). Correction 1 enlarged the type; correction 2 regressed (entry text crossed the left safe line) and was reverted with `undo`, so the final previews were reuses (0.4–0.5 s). Candidate for owner review: 1080 `1a0b9845f692-e37c055f-087` (15.4 s, silent), frameIntegrity 462/0.
- Every full build passed the new guard; independent rescans agree. Paid providers 0. Final export awaits owner visual acceptance.

**Engine findings from attempt 2 (not fixed inside the frozen trial):**
1. Visual preflight samples scene-final/entry frames only, so text pushed outside the frame by a `match-cut` zoom, or entry motion that starts outside the safe area, passes validate and preview silently.
2. Removing narration cannot be expressed through `edit`; the author had to delete `narration.json` by hand after `SCENE_NARRATION_MISSING`.
3. `profile apply` lists `regenerate-narration` for a project without narration and does not name layers bound to palette slots, image plates or literal colours that clash with the new direction.
4. The contrast profile sets `requireSourcing: true`, yet production validation passes while the project declares no factual-claim sourcing. This is an owner policy question.
5. Shape `stroke.color` accepts only hex while path strokes accept palette tokens. Reveal direction semantics are undocumented, `strong` emphasis is not distinguishable under contrast, and the skill has no command for listing revisions or explaining why a reused preview gets a new build id.

**Open side finding:** after concurrent renders, `node` and Chrome crashpad processes sometimes stayed alive 7–9 minutes after the JSON result. Not yet diagnosed; it did not affect output.

**Final gates on the fixed tree:** `pnpm verify` exit 0 (above). Serial final E2E `pnpm test:e2e` exit 0: 14 files, 24/24 tests, 1047 s, 2026-10-15 ending 02:30:02Z, command-scoped `caffeinate -i -s`, no other render running. Log `work/gate-logs/m4-batch-3/fix-corruption/e2e.log`, SHA-256 `6b788311a28dc19c0a1ca2caa88f259d905debf244db700c94150cce4cdbe9c8`.

**Delivery package (drafts for owner review):** `NaraFrame-projects/mvp2/production/delivery/`, containing `REVIEW.md` (what to watch and listen for, with a decision line per episode), plus per episode `cover.png`, `cover-candidates.png` and `delivery-notes.md` (identity and hashes, claims, rights inventory, Indonesian post copy and alt text, limitations, and the export commands for the owner). The 1080 candidate MP4 SHA-256 values are `7665cab5…802da` (episode-01) and `d20d0e6d…f8ed` (episode-02). Covers come from DRAFT-labelled previews and must be retaken from the approved exports. Rights are not cleared for public use: synthetic plate, locally synthesised Damayanti voice from the repository fixture, agent-drawn artwork, system Arial/Helvetica.

**Recoverable cleanup proposal (approved and executed 2026-10-16; see closure execution below):** archive with a checksum index under `NaraFrame-archive/<date>/`, then move to Trash. Candidates are the `work/m4-batch-3/m4-5-trial/repro/` episode copies and builds (209 MB; keep the extracted frames, summaries and two representative corrupt MP4s in place), `production/engine-attempt1/` (462 MB, after the attempt-2 export is accepted) and `work/m4-packaging/candidate-3/` (archive only, attempt-1 evidence). Episode projects, first drafts, reports, freezes, gate logs and maintained repository files stay where they are.

**Waiting for Fatih (decisions received 2026-10-16, execution below):**
1. DONE — both 1080 candidates approved as is.
2. DONE — renderer fix committed as `8b22c94` on `m4-batch-3` (17 paths: 15 source/test + `docs/spec.md` + `docs/plan.md`; AGENTS excluded). Integrated later through PR #34.
3. DONE — episode-02 sourcing resolved as (b) illustrative restatement: the three on-screen statements restate `inputs/brief-02.md`/episode-01 narration with no new numbers/places/dates; episode stays "claims unsourced"; `contrast` profile unchanged and strict for future factual work; post copy must not add claims beyond the on-screen text.
4. DONE — recoverable cleanup executed (evidence below).
5. DONE — attempt-2 engine findings + lingering-process finding scheduled as backlog F1–F5; the review added F6 (section 4).

Integration: Fatih authorized push/PR/squash-merge; PR #34 merged as `a701c39` on 2026-10-17.

#### Closure execution — 2026-10-16 (fix commit `8b22c94`; this evidence follows in the same PR)

**Exports (owner-approved, `naraframe-draft/13`, engineIdentity `64b5676e…`):**
- episode-01 final build `e470d85201ba-4cbfbbf3-368` (21.467 s, 644 frames, h264 1080x1920 30fps + AAC 48kHz stereo). `final.mp4` SHA-256 `de38e1b0…d3a7e558` (1,851,730 bytes), matches manifest; `manifestSha256 1e84e545…` matches pointer; approval preview `1e6d367364da-c665da06-260`, sourceRevision `3ff723d6…`; full decode clean; `frameIntegrity` 644/0; visualPreflight issues empty (one info `CONTRAST_UNVERIFIED`, already disclosed). Cover retaken from final frame 30: `delivery/episode-01/cover-final.png` (`c6977511…`), DRAFT label gone.
- episode-02 final build `944926cda123-7c5f110b-bdc` (15.4 s, 462 frames, single h264 stream, no audio). `final.mp4` SHA-256 `28161c0c…471a88`, matches manifest; `manifestSha256 391a89c3…` matches pointer; approval preview `1a0b9845f692-e37c055f-087`, sourceRevision `d41ecb8d…`; full decode clean; `frameIntegrity` 462/0; visualPreflight issues empty (`SINGLE_TRANSITION_TYPE`/`VIEWPOINT_STATIC` warnings deliberate, disclosed). Cover retaken from final frame 33: `delivery/episode-02/cover-final.png` (`bfe4d02b…`), DRAFT label gone.
- Stated "exported", never "published". Rights (synthetic plate, Damayanti synthesis, agent artwork, system font) remain open per delivery notes.

**Cleanup (executed, recoverable):** 15,340 entries / 727,074,976 bytes archived to `NaraFrame-archive/2026-10-16/` with `index.json` (per-file SHA-256, 0 copy mismatches on re-hash, restore instructions). Originals moved to `~/.Trash/naraframe-cleanup-2026-10-16/` (no active render during the move; Trash not emptied). Kept in place: `repro/results/` frames+summaries, repro scripts/logs, two corrupt-MP4 build dirs (`episode-installed/.../385ff2e7fbcf-e08b6a07-386`, 22 bad frames; `episode/.../385ff2e7fbcf-5968da6f-036`, 28 bad frames). `repro/` is now 9.8 MB; `engine-attempt1/` and `candidate-3/` removed from the working tree.

**Follow-up backlog (scheduled, each needs its own feature model + authorization):**
- F1 preflight mid-transition/entry-motion gap (text pushed off frame by `match-cut` zoom passes silently).
- F2 narration removal not expressible through `edit` (manual `narration.json` deletion).
- F3 `profile apply` report gaps (`regenerate-narration` on narration-less projects; unnamed palette/plate clashes).
- F4 `shape.stroke.color` hex-only, undocumented `reveal`/`strong` semantics, skill missing revision-list/reuse explanation.
- F5 node/Chrome crashpad processes lingering 7–9 min after parallel renders (undiagnosed, output unaffected).
- F6 claim labelling is trust-based (added 2026-10-17 from the closure review): see section 4.

#### Independent closure review — 2026-10-17

Read-only review of `a701c39`; verdict **ACCEPT_WITH_NOTES**. Verified independently: refs and PR metadata (author Fatih, no AGENTS/work paths, no agent identity); the fix diff (no approval/trust/schema change; diagnosis knobs only in a negative test); a fresh build of main byte-identical to the installed candidate-4 (41/277/53 files); frame-integrity, publication and contract tests 57/57; both final MP4 hashes, manifests, pointers, approvals, `frameIntegrity`, empty `visualPreflight.issues`, ffprobe streams, full decode and an independent rescan; covers identical to final frames 30/33; 31 random archive entries across all roots; keepers present and still corrupt; removed paths gone; Trash folder present.

Corrections recorded here rather than rewriting earlier evidence:
- Spec and plan status rows had lagged behind the closure. They were updated in this revision.
- The source-diff hash `3023d45c…` recorded with freeze 2 cannot be reproduced from the commits (`git diff eac6eea 8b22c94 --diff-filter=M -- packages scripts skills` gives `f7c824c1…`). Runtime identity is established by the byte-identical build. The five modified test files cannot be matched to the reviewed tree by that hash.
- The archive `index.json` notes describe three `node_modules/.bin` entries of `engine-attempt1` as links left dangling. In the archive they are regular files with their targets' bytes, so a restore produces copies rather than symlinks. Run `npm rebuild` in a restored engine before use. The archive itself is not edited.
- `~/.Trash/naraframe-cleanup-2026-10-16/` exists, but its contents are not readable from an agent session (macOS privacy), so the originals there were not re-hashed.

### Handoff template for an authorized M4 batch

- Task/batch, branch/base, status and exact candidate/freeze hashes.
- Model/scope decisions; what changed in skill, library and engine; what did not change.
- Public commands, first-draft/output paths, failed attempts and correction count.
- Fresh-context reading/help provenance; measured effort/reuse/provider use and unknowns.
- Owner visual decisions separated from technical/export/publication status.
- Focused tests, regression bite evidence where useful, integration gates with raw logs and runtime versions.
- Known limits/blockers and bounded recommendations, collected in one review packet.
- Git/trust/provider authority received and still required; no silent expansion into later tasks.

## 6. M5 — Next MVP candidates

MVP 2/M4 keeps its recorded closure. M5 reserves numbering for the next MVP; this proposal does not settle that MVP's entire scope. M5.1 implementation was authorized on 2026-11-05. Preserve accepted tasks and distinguish public schema support from feature closure.

| Task | Status | Dependencies | Acceptance | Review batch |
|---|---|---|---|---|
| M5.1 Profile composition quality | CLOSED | Integrated M4, profile/variety policy, shared motion/preflight geometry and skill routing | NF-AC-28: configurable rules, truthful coverage and fresh-context authoring/revision | One consolidated skill/library/engine batch after authorization |

### M5.1 — Profile composition quality

**Reason:** production can pass technical checks while opening empty, pausing unintentionally, using ineffective reframing or making its main object too small. An explicit profile contract can keep different authors within a series' requirements. Skill guidance remains responsible for the explanatory purpose and visual decisions.

**Evidence baseline:** source inspection at `23ca490` on 2026-10-26, not a new playback or gate run. Findings and adopted/rejected approaches are in [refine-spec section 9](refine-spec.md#9-profile-composition-quality--production-feedback-2026-10-26). The source inspection preceded the implementation and its acceptance runs.

#### Policy, authority and compatibility

- The optional `render.compositionQuality` exposes `opening`, `inactivity`, `camera`, `cuts` and `hero`. Each has `enabled` and a `stages` mapping of `plan`, `preview`, `production` to `off|warning|error`. The thresholds are `maxMs`, `minDisplacementPx` in design pixels, `maxConsecutive` and `minRatio` in the corresponding rules. The inactivity and camera rules can permit reading holds and static reasons. An omitted new rule is disabled. Legacy warnings and their configured severity retain their behavior when this policy is absent.
- `plan` means plan validation; `preview` applies to all previews, including `--draft`, full/scoped and 540/1080; `production` applies to production validation and final export. Quality severity follows the calling stage, so an internal production-readiness pass must not accidentally impose export quality severity on a warning-only preview. Existing media, trust and safety blockers remain authoritative.
- Reuse profile pins, explicit profile application, dry-run and existing allow/lock semantics. Agent edits may not disable a locked rule or invent an exemption to make a failing project pass. Profile changes and exceptions are ordinary source revisions with approval-staleness/undo behavior.
- Node can check references, annotations, timing and supported analytic findings. Browser-dependent results stay pending until preflight; Node readiness must not be presented as measured visual conformance. At browser enforcement, unsupported/unmeasurable coverage is reported as unverified at the rule's severity. An error blocks the invoking command at its selected stage, including preview; production-stage errors block final export.
- Reuse the existing `Issue` fields, corresponding issue codes and readiness/exit behavior; add a code only for a genuinely new finding that has no equivalent. Report `sceneId`, applicable `beatId` or boundary, local/global milliseconds, frame, layer IDs, observed measurement/threshold and correction in messages and `details`. Use explicit scene/interval scope when there is no beat/layer; do not invent IDs.
- Use one effective classification/result for corresponding `VIEWPOINT_STATIC` and all-cut `SINGLE_TRANSITION_TYPE` findings only when their camera/cut replacement rule is active at the calling stage. Suppress redundant legacy advice only for that same finding; an unrelated enabled rule or an `off` replacement cannot silence legacy enforcement. The existing deduper cannot merge differently worded diagnostics by itself. Repetition, duration, panel dead space and text safety remain distinct measurements; this task does not make every old advisory mandatory.

#### Adaptation and guide ownership — 2026-11-05

The owner authorized the adaptation within M5.1. See the [reference study](refine-spec.md#adaptation-from-motion-film-and-nouride--2026-11-05). The router selects the route. Authoring owns the episode workflow and its shot note, art direction owns visual choices and patterns, export owns inspection and approval, and revisions owns source repair and undo. Keep shared details at their owner and link from the other routes. The profile alone supplies opt-in thresholds, stages and exception permissions.

Include a seam strip from the native preview in NF-AC-28. Tie any finding to the build ID, source frame, scene and change, and use the existing edit and undo path. The same review method can be used when D-VIS and NF-AC-19 are evaluated under their own gates.

#### Skill, library and semantic targets

- Extend the existing routed art-direction/authoring/revision guides; keep the router short. Teach opening composition, explanatory changes, framing endpoints, settled reading time, hero selection, error repair and profile-specific exceptions. Do not add a new workflow outside the public CLI.
- Add optional semantic composition roles or scene references for title/hero parts, independently of text typography `role`, asset brand role and `narrativeRole`. Prefer explicit targets. Title fallback can use eligible `display`/`heading` text when no explicit title is supplied; ignore captions, watermarks and empty/hidden text. Missing or ambiguous hero identity yields a directed issue when required, rather than guessing from names or frame size.
- Define a deterministic activity-target set from designated title/hero and explicitly named supporting content. Only effective visible changes to that set or its scene framing/boundaries count as story activity. Decorations/captions are excluded unless deliberately classified as story content under the profile's permitted contract. The engine validates declarations and movement; it does not infer explanatory relevance or prevent dishonest semantic labels. Skill and owner review assess that purpose.
- Holds use a structured, scene-local beat/timing annotation with bounded start/end or duration and a reason; resolve phrase anchors through the existing timeline. Static exceptions identify the scene and purpose. Notes explain them for review but do not create machine exceptions. Profile policy determines whether each exception is allowed; exemptions apply only to the named rule/window and stay visible in reports.
- Supply editable patterns for an immediate cover, an active explanation, a quiet reading/comparison shot and a padded-asset hero. Preserve existing general examples/profiles unless explicitly versioned to opt in. Do not create jitter, tiny camera moves or decorative loops to satisfy numeric checks.

#### Four checks

| Rule | Required measurement and boundary cases |
|---|---|
| First-frame cover | Inspect **global video frame 0** after resolved layer/group/plane/camera/transition state. Require designated title text and at least one designated main object with meaningful visible paint. Reveal at 0 is not a pass if its first frame is hidden. Off-screen, zero-opacity, clipped-away or fully covered targets do not qualify. A separate cover PNG and the first frame of a non-opening scoped scene are not the video's opening. Specify/document the visibility threshold and unsupported occlusion cases before implementation. |
| Maximum visual inactivity | On the resolved **full video** timeline, union effective visible-change intervals from reveal/exit, transform/focus/emphasize, camera, draw/follow, actual text/count changes and actual scene-boundary changes. Continuous visible movement is an interval, not just its start/end. Include initial and trailing gaps and gaps crossing boundaries. Hidden/no-op targets, unchanged rounded count values, narration alone, caption churn, watermarks and irrelevant decorative motion do not reset the clock. Report raw gaps, declared reading-hold exemptions and the longest remaining contiguous gap; do not concatenate time across exempt holds. Fail only when that gap is **greater than** the profile limit (example 3000 ms). Use rendered-frame rounding and effective states, not sparse preflight sample spacing. |
| Camera and optional cut run | Each scene has a non-zero projected camera/reframe effect on relevant visible content, or a permitted reasoned static exception. Share the renderer's world/overlay/parallax semantics: a camera moving over overlay-only or depth-zero content, unchanged endpoints and zero-intensity focus fail. Specify which scene-wide focus treatments count as reframing; moving one object does not automatically become a camera move. Report projected displacement/scale and the profile tolerance. The optional cut limit counts actual consecutive outgoing cut boundaries, excluding the unused final transition; exceptions to camera motion do not automatically exempt the cut limit. Purposeful movement still needs manual review. |
| Hero footprint | At each beat's reproducible settled checkpoint, use the union of designated hero parts' **painted bounding rectangles intersected with the safe rectangle**, divided by safe-rectangle area. Overlap counts once; empty gaps between separate rectangles are not filled by one enclosing box. Exclude transparent padding, container frames, background panels and shadow inflation; apply supported crop, fit, focal, layer and group transforms, masks/clipping, camera/parallax and visibility. This is bounding-footprint area, not painted-pixel density or automatic photo-subject detection. Example minimum: **25%**, per profile only. |

Settled checkpoints use the first eligible rendered frame at/after the beat's completion, respecting other active motion, camera and transitions. Sample only inside the scene; never accidentally check the next scene when an endpoint equals scene end. Scenes with no beats use an explicit settled checkpoint. If no stable eligible state exists, report that coverage; do not silently pass or call the quarter-scene sample settled. Include actual sample frames and reasons in the report. Hero changes/removal must identify the intended hero state per beat instead of measuring an exited hero or declaring arbitrary frames exempt.

For painted bounds, implement measured support for the agreed declarative cases, including a transparent padded PNG and supported SVG/path paint. An image frame, SVG viewBox or authored ROI is not enough. Fix/document alpha thresholds and design-space normalization so 540/1080 checks use the same intended metric. A photo's measured footprint includes its opaque background; subject-specific coverage requires prepared mask/crop geometry isolating the subject, otherwise remains unverified. Known complete occlusion must not count as visibility. Any remaining transparency/mask/occlusion limitation is explicit unverified coverage. Recipe scenes with empty declarative layers receive no automatic pass: until an evidenced recipe measurement contract exists, report unsupported checks and enforce the configured severity. Introducing generic recipe introspection is outside this batch.

#### Evaluator model

The compiled timeline supplies both preflight and storyboard checkpoints. A beat's frame is the first one at or after its end that is outside active beat, camera and transition windows. The last displayed frame can still be active. A checkpoint outside the scene is unverified. Legacy sample positions remain available for safety checks and carry separate labels in opted-in builds.

The renderer measures fitted text bounds, shape geometry, and image/path alpha bounds with a 50% cutoff at design resolution. It applies layer and group transforms, plane and transition state, a 50% effective opacity floor and the canvas/safe-area intersection. Footprint unions rectangles. Rectangle transition clips are measurable; partial circular clips and uncertain full occlusion can report unverified. Camera displacement measures explicit camera moves over consecutive frames of visible world content. Layer-local focus stays in story activity. The inactivity check compares frame-derived story state, using rounded count text, draw progress, opacity, projected geometry and content. Cover and painted measurements remain pending in Node. Preview keys include active policy, resolved annotations, stage and evaluator version.

#### Acceptance — NF-AC-28 (MET for the recorded scope)

The acceptance project will live outside the repository at `../NaraFrame-projects/mvp-next/composition-quality`. It uses one opted-in profile with example thresholds and a second neutral profile with the new policy omitted. Use ordinary source revisions for negative/control variants; preserve the first draft and failures.

```bash
pnpm naraframe validate ../NaraFrame-projects/mvp-next/composition-quality --stage plan --json
pnpm naraframe preview ../NaraFrame-projects/mvp-next/composition-quality --draft --scene opening --json
pnpm naraframe preview ../NaraFrame-projects/mvp-next/composition-quality --resolution 1080 --json
pnpm naraframe validate ../NaraFrame-projects/mvp-next/composition-quality --stage production --json
pnpm naraframe status ../NaraFrame-projects/mvp-next/composition-quality --json
```

Use these existing commands with the optional profile policy. Expected: actionable quality issues before frame rendering where measurable, one finding per cause, and a report distinguishing checked/exempt/pending/unverified coverage. A scoped preview reports only what its source/timeline proves; cross-scene cut runs and full-video inactivity require whole-project context or an explicit not-checked result. It must not reinterpret the selected scene as global time 0.

- [x] **M5.1.1 — Model:** finalize profile fields/stages/locks, semantic targets/fallback, visibility/tolerance/painted-bounds definition, hold/static permissions, settled-frame selection and diagnostic ownership before behavior changes.
- [x] **M5.1.2 — Real path:** integrate core validation and browser preflight with shared frame/transform logic; report coverage and relevant timing/layers; leave disabled legacy projects unchanged.
- [x] **M5.1.3 — Skill/library proof:** a fresh author uses skill/public schema/patterns only to make the opening, active sequence, justified reading/static hold and deliberate hero framing. Save the first source and native preview; inspect frame 0, motion and settled samples. Repair one issue through a normal revision, then undo. Record help, corrections, time and provider use factually.
- [x] **M5.1.4 — Negative/control matrix:** delayed title/hero and reveal-at-zero; raw inactivity below/equal/above N, long continuous motion, head/tail/cross-scene gaps and bounded hold; no-op/hidden camera, valid world move and allowed static shot; cut runs excluding the final declaration; padded PNG, thin SVG/path, schema refusal for nested groups and supported transformed/clipped hero, overlapping/disjoint hero parts, hero change/exit and absent settled frame. Include unsupported recipe/paint coverage without a false pass.
- [x] **M5.1.5 — Compatibility and stage controls:** missing policy, each disabled rule, warning/error/off per stage, preview production-check interactions, allowed/locked overrides, profile switch/dry-run, phrase retiming, scoped/full consistency at 540/1080 and normal quiet-shot examples. Confirm existing safety errors cannot be waived by the new policy.
- [x] **M5.1.6 — Reuse and approval:** changing a rule/threshold/exemption or evaluator version cannot reuse a report checked under weaker rules without revalidation; choose report identity/key treatment deliberately. Prove stale approval, edit/undo and matching build reuse; unchanged masters/voice keys remain intact. Policy-free legacy keys stay stable unless a documented runtime change requires otherwise.
- [x] **M5.1.7 — Gate and handoff:** after the public path/output review, add focused regressions, run `pnpm verify`, then one confirmed serial full E2E at this batch's closure because preflight/stage enforcement changes. Preserve raw failures and versions; consolidate technical, skill-authoring and owner visual dispositions in one review packet.

**Execution:** one batch with internal steps. The owner authorized implementation, trial and a serial E2E on 2026-11-05. Visual acceptance and integration follow the existing gates.

**Out of scope:** automatic art direction/quality scoring, auto-layout/shrink/rewrite, photo-subject segmentation, generic arbitrary-recipe inspection, new motion primitives, provider calls, publishing or retrospective visual-parity claims. Runtime checks enforce the selected profile's measurable policy; Fatih still accepts the output.

#### Planning handoff — 2026-10-26

**Status: PLANNED / documentation prepared.** Evaluated the four owner suggestions against source and routed skill guidance; recorded the `render.variety.severity` correction, actual camera/focus distinction, painted-bounds limitations, default-off compatibility and one combined skill/library/engine task. Read-only parallel audits supplied code/skill cross-checks, not runtime or visual evidence. Current documentation branch is `profile-composition-quality-plan`, based on `23ca490`. Implementation, capability registration, tests, renders and Git integration are not part of this request.

Documentation checks: the three modified documents' 19 relative file/heading links resolve, and `git diff --check` passes. Existing owner changes in `AGENTS.md` are preserved and excluded from this package. No test suite, build or render was run for this documentation-only change.

**Documentation integration authorization — 2026-10-26:** Fatih requested “COMMIT PUSH SYNC”. Commit these three documents, push the documentation branch, integrate through a squash-merged PR and sync main while preserving unrelated work. M5.1 implementation remains PLANNED.

#### Implementation evidence — 2026-11-05

- Worktree branch `codex/m5-1-composition-quality` from `9c36eee`. Node 24.20.0, pnpm 12.3.4, Remotion 4.0.521, Chrome 156.0.8078.80 and FFmpeg 7.1.1. Production attempts stayed in `/private/tmp/naraframe-nfac28.L67JdT` under the writable workspace boundary.
- Plan and production source validation passed. The scoped opening rendered 72 frames and the full native preview `d58530e756fe-d1d17f0f-7dc` rendered 288 at 1080×1920. The report and storyboard share the opening settled checkpoint at frame 42. The padded pin measured 24.6% of the safe area. For the scoped trace, the settled checkpoint maps preview frame 40 to source frame 112 and the global opening remains pending.
- The initial scope returned `TEXT_OUTSIDE_CANVAS` at frame 71 during the match cut. An ordinary edit moved the title into view. The native seam strip (69–75) showed a title-only beat at the cut. A second edit kept the landmarks visible while the line began. The revised strip was inspected and the run reported an unverified occlusion case for inactivity. Undo restored revision `6c35483cd5f7`, and the next native preview reused `d58530e756fe-d1d17f0f-7dc`. A neutral-profile copy of the same source emitted no composition quality findings during plan validation.
- Fresh author evidence is in `/private/tmp/naraframe-m51-fresh.orkPEh`. The author used public skill, schema and CLI with two source corrections. The scoped detail rendered at 540×960 for 120 frames and measured the same pin footprint (24.6%). A title edit reused three of four scenes and the image, then undo restored the first revision and current draft. The edited title was plan-validated. Full visual acceptance belongs to the owner. Provider calls were zero.
- The first integration pass exposed an absent gitignored fixture (`samples/krakatau-narrated`). After copying the existing local fixture into the isolated worktree, the local verify sequence passed Biome, typecheck, 390 unit tests, 551 integration tests and build. The pinned pnpm wrapper attempted a registry reinstall, so these same script stages ran directly against the installed dependency tree. The final rerun after the distinct opening hero regression passed with 391 unit tests and 551 integration tests. See `verify-final.log` beside the local evidence.
- The final skill pattern rendered as `56d57ee477b0-02ec5bbe-5f9` at native size with all active quality findings measured or exempt. The seam strip keeps the landmarks through frames 69–75. A scoped preview of the policy-free control emitted no composition findings. The attempt to disable locked opening enforcement through a project override was refused with `OVERRIDE_LOCKED`.
- One serial full E2E run passed all 24 tests across 14 files in 959 s. The run started before the final opt-in opening guard adjustment. The final guard is covered by its focused regression, the final local verify sequence, and the final pattern preview. The full negative/control matrix and the owner's visual disposition remain open.

#### Closure verification (2026-11-06)

Fatih authorized resuming M5.1 after M4 closure. The 24 implementation, test and skill paths from the preserved checkpoint `23b5777` apply cleanly on `c4f07fe`. That worktree and its local edits are retained. The closure branch adds focused coverage and leaves the default policy disabled.

- M5.1.4 uses the prior native pattern and a focused matrix for frame-zero title/hero, inactivity head/tail and seam gaps, threshold boundaries, a reading hold, camera no-op and visible world movement, actual cut boundaries, clipped/transformed measured paint, hero replacement and unavailable settled frames. Recipes with unmeasurable paint report unverified. The existing source schema refuses nested groups. The checkpoint's rendered thin path and padded PNG have measured coverage. The padded image ratio is 0.245723 at both 540 and 1080.
- M5.1.5 uses the policy-free and disabled controls, phrase retiming, the existing locked-override refusal and profile dry run. On a 72-frame opening, plan validation reports browser coverage pending. A title reveal starting at frame zero warns at both preview resolutions. Export preflight blocks it at production error severity and writes no final pointer. Applying a stricter preview policy also blocks draft preview. Existing text safety remains separately enforced.
- M5.1.6 checks that policy changes require a new preflight, preview approval becomes stale, and two undos restore the original source and byte-identical native preview reuse. The restored preview can export through the approved route. Key tests cover inactive legacy output and stable scene and prepared-voice keys.
- The focused suite passed 60 tests. On Node 24.20.0 and pnpm 12.3.4, `pnpm --config.verify-deps-before-run=false verify` passed Biome (261 files), typecheck, build, 399 unit tests and 559 integration tests. A policy-only profile switch in a prepared-narration fixture kept the audio bytes, unchanged voice reuse and ready status.

**Final serial E2E passed.** The candidate on `c4f07fe` passed 24/24 tests across 14 files in 1245.55s. The candidate diff SHA-256 is `2f664e4a1a702622a9ce347c9ff180b2727eab7e69e0f991ec3ce4792160eb3b`. The checksummed archive `/Users/fatih/Code/Playground/NaraFrame-projects/acceptance/2026-11-06-m5-1-composition-quality/index.json` records 39 files, including the manual CLI receipts, `verify`, the initial focused fixture failure and corrected result, and the E2E log (SHA-256 `f7ca973b987ec7f580c6a1c715b5df29b2ce4e9937d89842c3e54c64a223ee67`).

**Visual approval (2026-11-06).** Fatih approved the archived native pattern preview `visual/preview.mp4` (build `56d57ee477b0-02ec5bbe-5f9`) as the M5.1 example. The storyboard, frames and seam strip support that review. M5.1.7 records this approval alongside the technical and skill authoring evidence. Future visual authoring and character tasks remain planned.

#### M2.R1 model and reproduction — 2026-11-05

Implementation starts from origin/main at 9c36eee. The separate M5 checkpoint stays paused. The real starter project in /private/tmp/naraframe-m2r1.HTMlpb is plan-valid. A missing browser already reports BROWSER_NOT_PROVISIONED. Setting NARAFRAME_BROWSER_EXECUTABLE=/usr/bin/false instead passes file access, fails during browser startup, and currently produces only SYSTEM_ERROR with errorName Error.

Expected acceptance is the same exit code 2 and structured command result, with safe renderer-stage and bounded cause classification plus an actionable suggestion. Arbitrary exception messages, paths and secrets remain private. Preserve existing visual-preflight, font, integrity and interruption diagnostics. Wrap only the actual bundling/browser/preflight/render boundaries and keep their cleanup behavior. The before.json result is retained next to the temporary project.

#### M2.R1 closure — 2026-11-05

M2.R1 is INTEGRATED through [#58](https://github.com/fatlhr/NaraFrame/pull/58), squash `e49fd23`. The before/after/recovery evidence lives in /private/tmp/naraframe-m2r1.HTMlpb. The /usr/bin/false browser repro previously returned only SYSTEM_ERROR; it now reports browser-launch with a safe specific next action and retains exit 2. A normal browser then produced the 180-frame scoped draft 9214a50cc13f-6aa5fe1e-742 without issues.

Renderer stage context covers bundle, browser launch, composition preflight and frame rendering. Unexpected raw messages and cause chains remain redacted in the CLI. Legacy browser/FFmpeg/output codes, visual-preflight/font errors and interruption behavior remain authoritative. A read-only review exposed an AbortError-wrapping regression; it and wrapped FFmpeg misclassification were reproduced red, fixed and protected by focused tests.

Final verification passed Biome, typecheck/build, 387 unit tests and 554 integration tests. The focused browser-release file passed 10 tests and CLI contract file passed 22. The pinned pnpm wrapper attempts an unrelated dependency reinstall in this isolated copy, so the unchanged verify script stages ran through their installed executables with Node 24.20.0. Logs include verify-final.log. The previous full E2E is not claimed as fresh; this error-context change adds no pixel/timing behavior, and one real successful control preview plus focused cleanup/interruption/contract regressions exercise the affected boundaries.

The read-only final review found no remaining actionable issue. New release publication remains after the four requested product tasks.

#### M3.R1 acceptance model — 2026-11-05

Use `/private/tmp/naraframe-m3r1.mcoqr39m/episode`, a 6.851-second, single-block internal fixture with the retained macOS-say voice `6aadd6f0e65d02ba53f8f986854c05f07323f255b92c8eb9d5b69688dd3ebc4a`. Its cue sheet and generation binding are inherited from `test-fixtures/project-general-explainer`; no new listening attestation, provider call, public rights claim or owner visual approval is created. A local pinned profile adds the test brand Studio Uji and a declaratively bound signature.

Run the built CLI (`node packages/cli/dist/index.js`) with `validate ... --stage plan --json`, `preview ... --draft --json`, guarded `edit ... --from .../visual-stage --expect <before.sourceRevision> --json`, another full draft and `undo ... --json`. Expected: headline changes, voice bytes/generation key/cue timing remain identical, edit reports one unchanged voice, undo restores the source and its earlier preview is reusable. Then `profile apply .../changed-profile ... --dry-run --json` and apply: the deliberate voice-style change must name regeneration and block production with VOICE_STYLE_MISMATCH, while draft remains available. Inspect MP4 frames and decoded audio; preserve all command results alongside source.

#### M3.R1 closure — 2026-11-05

Manual receipt: `/private/tmp/naraframe-m3r1.mcoqr39m/identity-summary.json`, source, command results and `before.png` / `after.png`. First source `b8e8182ecf85`, edited source `c6fe1381e96d`; initial preview `192e9fb13e69-74f62fb0-82a`, edited preview `9a95af48ad88-783c3382-afe`. The headline change is visible with the brand signature retained. Voice SHA remains `6aadd6f0e65d02ba53f8f986854c05f07323f255b92c8eb9d5b69688dd3ebc4a`, generation key remains `010e0b6bbdf50b3819b80d803a6672aee1028b30962a7369b82355dc9355d719`, source/compiled cue timing is identical and the decoded MP4 PCM SHA is identical (`13a16f32df27deae25a4ce030b963c3f1cc894f1d6d1b71a903d716d23e923cc`). CLI reuse reports 1/1 retained voice and one changed scene. No audio regeneration occurs.

Undo restores the exact original source and MP4 bytes. Repeated acceptance runs correctly reuse the latest compatible earlier build, rather than promising the first build ID. The deliberate local profile version/style change reports regenerate-narration, keeps draft plan validation available and fails production with VOICE_STYLE_MISMATCH. Unknown spend stays untracked; no cost saving is inferred. Two initial fixture-authoring mistakes (missing layer presentation fields and using lock-only fields in a profile source) were corrected before acceptance. A repeat-run assertion was corrected to follow compatible-build reuse. These were fixture corrections, not runtime fixes.

Focused protection in `revision-commands.test.ts` passed 12/12 after the real output path. It verifies ordinary CLI edit/undo, bytes, voice keys, compiled cue timing and intentional profile invalidation using bound local fixture audio. Existing prepared-import receipt behavior is unchanged. This is internal technical acceptance of retained audio and visible revision, not new listening, aesthetic or publication approval.

M3.R1 integration gate: the unchanged `verify` script stages ran with pinned Node 24.20.0 and the installed Biome/TypeScript/Vitest executables: lint (256 files), typecheck/build, 387 unit and 555 integration tests passed; final build and diff whitespace checks passed. Log: `/private/tmp/naraframe-m3r1.mcoqr39m/verify.log`. The pnpm wrapper's copied-worktree dependency reinstall is avoided by invoking the same script stages directly. Read-only review found no actionable issue. No runtime change or new independent E2E requirement is introduced; the release batch's serial E2E remains due after installed workflow acceptance.

#### M3.R2 acceptance model — 2026-11-05

Use the isolated internal voiced episode in `/private/tmp/naraframe-m3r2.hzrbzel4/episode` on main after #59. Commands use the built CLI: `preview ... --resolution 1080 --json`; `edit ... --from .../note-stage --expect <sourceRevision> --json`; `render ... --approve-preview <oldBuildId> --json` must refuse stale approval without an output/current pointer or approval receipt. A new native preview may reuse unchanged pixels but must identify the new source/build. Approving that exact current build exercises the controlled fixture export path, not production publication authority. Verify pointer/manifest/report hashes, source/approval/build identity and decode/frame integrity.

Then guarded `edit` of a permitted accent override must invalidate visual assembly reuse while voice bytes, generation key and cue timing remain unchanged. A subsequent native preview must render the changed dependency and leave the prior final marked stale. Preview and final assembly keys are compared to their respective compiled modes: final has a different output label and therefore need not equal the draft assembly key. Historical tutorlog evidence stays unchanged in the archive.

#### M3.R2 manual receipt — 2026-11-05

`/private/tmp/naraframe-m3r2.hzrbzel4/identity-summary.json` records source, keys, command results, manifests, reports and probe data. Native first preview `9df95ce50a78-f67d1e80-1b9` names source `b8e8182ecf85`; the ordinary editorial edit produces source `00d3088a5328` while keeping native assembly `9df95ce50a78…`. Approving the old build fails with APPROVAL_PREVIEW_STALE before creating an approval or output pointer. The new preview `9df95ce50a78-9c9ab145-587` names the new source and reuses byte-identical prior MP4.

The controlled current-preview export `acdf94db0e2f-58791f13-92a` selects that same source and preview approval. Output pointer/manifest/artifact hashes agree; final report and final manifest match the compiled final assembly `acdf94db0e2f…`. FFprobe finds 206 native 1080 frames plus AAC, full decode passes and neighbour-outlier/1 scans all 206 frames with no outlier. Preview (1080), canonical approval key (540 draft) and final carry format-specific keys by design, rather than one identical key across modes. Source revision and previewBuildId identify the reviewed build. This is a controlled fixture approval, not Fatih's approval of a production episode.

A permitted accent override produces source `3c1361d65d23` and native assembly `eb1a44c95357…`, renders with `reusedFromBuildId: null`, and leaves the previous final `stale` in status. Inspected MP4 frames show the accent changing from yellow to turquoise. Voice SHA, generation key and compiled timing remain unchanged. Original historical tutorlog mismatch evidence is preserved in [the archived plan](history/2026-10-13/plan.md): its final predates the Batch B correction, and a clean baseline reproduced the discrepancy before Batch E. This current-route acceptance does not rewrite that history or claim historical pixel repeatability. No runtime defect was reproduced.

M3.R2 gates: the existing native-preview E2E now additionally proves guarded editorial edit → stale-approval refusal without approval/output side effects → current byte-identical reuse → matching final report/manifest. Focused E2E 1/1 passed (43.91 s). `pnpm --config.verify-deps-before-run=false verify` passed on Node 24.20.0 / pnpm 12.3.4: Biome 256, typecheck/build, 387 unit and 555 integration tests; final build and diff whitespace check passed. The command-local setting prevents reinstalling copied worktree dependencies and changes no test. Logs: `focused-e2e.log` and `verify.log` beside the manual receipt. Read-only review found no actionable issue. M3.R2 is INTEGRATED through [#60](https://github.com/fatlhr/NaraFrame/pull/60), squash `7a4ea45`; the deferred serial gate is recorded with the M4.R1 result below.

#### M4.R1 acceptance model — 2026-11-05

Work outside the source checkout in `/private/tmp/naraframe-m4r1.9w5rpj4k/consumer`, with `NARAFRAME_HOME=/private/tmp/naraframe-m4r1.9w5rpj4k/home` and a task-local npm cache. Use the actual Node 22 executable for consumer commands; retain pinned Node 24.20.0 / pnpm 12.3.4 for development builds. First inspect the current skills CLI help, then test `npx -y skills add https://github.com/fatlhr/NaraFrame --skill naraframe --agent codex --yes --copy` as a project-local install. Check every canonical reference/example is present with identical bytes. No personal skill folder or host security setting is changed.

Pack the current source as the documented registry-style local candidate (`node scripts/pack-engine.mjs --registry --out /private/tmp/naraframe-m4r1.9w5rpj4k/artifacts`), then run the installed skill's `scripts/setup-engine.mjs --source <tgz> --json`. This is local candidate installation, not publishing a new 0.1.2 release. Invoke the installed launcher for `doctor --json`, `create <episode> --profile general-explainer --template starter --json`, `validate <episode> --stage plan --json` and full `preview <episode> --draft --json`. Expected: all tools ready, complete local resources, a valid runnable starter and a reviewable MP4. Explicit fresh-context Codex invocation must read the installed skill and inspect its actual reported artifact, without repository/runtime source access. Record exact versions, commands, resource hashes, intervention boundaries and limits. Fix only a reproduced install/guide failure, then add focused protection and run verify plus the final serial E2E.

M4.R1 installed baseline: `npx skills` 1.7.6 copied 15/15 canonical files byte-identically. Registry-style local candidate SHA `1465bcc657847575e65eba295ad99285b29a89578dd171cc97615826a077109b` installs through the downloaded official Node 22.23.4 runtime; all eight doctor checks pass. The separate registry-proxy installation check passes on that same runtime. A misleading local `node@22` symlink actually points to Node 23.10.0 and was not used as evidence; official archives are checked against nodejs.org SHASUMS. The exact `>=22` floor, Node 22.0.0, passes startup, doctor, create, plan and its own full 765-frame preview.

No engine installation defect has been reproduced. The demonstrated documentation gap is that the guides mentioned `npx skills add` without a runnable Codex route. The exact exercised command now lives in `skills/naraframe/installation.md`; README links to it, rather than maintaining a second setup procedure. Existing engine consent, profile and output authority are unchanged. This guide-only addition follows the downloaded-skill trial and changes package resource identity, not rendering behavior.

#### M4.R1 manual acceptance and focused protection — 2026-11-05

Fresh explicit Codex invocation is recorded in `/private/tmp/naraframe-m4r1.9w5rpj4k/fresh-trial-receipt.json`, `fresh-commands.json` and the preserved source/artifact hashes. It read only the installed skill/router and authoring/export/revision references plus public CLI and consumer source/output; no repository or engine implementation access. Engine 0.1.2 / Node 22.23.4 reports all tools ready. The official three-scene starter is unchanged apart from the requested explicit silent intent applied through guarded edit. Preview `f1e23f479ed2-f7d3986a-508`, source `fda8814ce0e9…`, is 765 frames / 25.5 s / 540x960 / 30 fps with one video stream and no audio. Storyboard, native settled/final frames and six seam frames were inspected. Preflight issues and frame outliers are empty. First sandbox browser launch failed with the M2.R1 safe stage diagnostic; one escalated render succeeded in 84.590 s. Failed output is retained. No source correction, paid call, final export, owner visual approval or listening attestation is claimed. Desktop automatic discovery and other hosts were not tested; host UI version is not recorded.

Exact-floor acceptance uses the checksummed official Node 22.0.0 binary, separate consumer `floor-starter`, the same public installed launcher, create/template, guarded silent-intent edit, plan and full preview. Build `f1e23f479ed2-f2a9d1df-81a` records runtime `v22.0.0`; full decode passes, FFprobe confirms 765 native draft frames and no audio, and neighbour-outlier/1 finds zero outliers over all 765 frames (`floor-proof.json`). One MP4 frame was inspected independently. A later artifact-check request briefly hit automatic-approval review's usage limit; after reset it completed. No test was relaxed.

Focused distribution coverage passed 7/7 using `NARAFRAME_TEST_NODE22=<absolute-node22-binary> node_modules/.bin/vitest run --project integration packages/cli/test/integration/engine-distribution.test.ts`, with the test runner/build on pinned Node 24.20.0. The optional variable now requires an actual v22 binary and exercises installed CLI commands, bundled profiles/library, editable starter and plan validation on that binary. Without it the existing pinned-runtime suite is unchanged. Log: `focused-node22.log`. The updated guide adds only the previously missing exact npx install command; no authoring rule, profile threshold, approval authority or engine behavior changes. Full `pnpm --config.verify-deps-before-run=false verify` passed: Biome 256 files, typecheck/build, 387 unit and 555 integration tests (79.58 s integration), Node 24.20.0 / pnpm 12.3.4. The command-local dependency-check setting avoids reinstalling copied worktree dependencies and changes no tests. Read-only review found no actionable issue; the README target and new installation anchor resolve. The serial full E2E was stopped by the scope decision below; it is not a pass and remains a pre-release gate if this candidate is resumed.

Durable local acceptance evidence is preserved at `/Users/fatih/Code/Playground/NaraFrame-projects/acceptance/2026-11-05-product-closure/index.json`: 295 files / 10,527,905 bytes copied with matching SHA-256 for every file. Original temporary receipts stay unchanged. Runtime downloads, npm caches and installed dependency trees are omitted; official Node checksums, candidate tarball, source, MP4s, images, command results and completed gate logs are retained. The active E2E log is deliberately excluded until it completes; append and reindex it before closure.

#### Stop decision — 2026-11-05

Fatih reports the production release works and asks to stop work that is no longer worth continuing. The retained high-value product outcomes M2.R1 (actionable errors), M3.R1 (voice preservation) and M3.R2 (source/approval consistency) are already integrated through #58–60. M4.R1's installed-route acceptance and focused/full integration checks passed; its remaining broad serial E2E and M4.R2's historical status reconciliation are low urgency for current production use and are stopped here. This does not waive required release gates or mark either task fully closed.

E2E was interrupted intentionally with SIGINT (exit 130); owned-process cleanup is recorded in `e2e-owned-processes.json` and `e2e-stop.json`. Keep the partial log, successful manual/Node22/verify receipts, and four local changed paths. Do not merge M4.R1, publish a new package, begin M4.R2 or resume M5 on the strength of this interrupted run. A future release can resume from this bounded checkpoint; no further runtime expansion is needed for these acceptance tasks.

#### M4.R1 verification resumed — 2026-11-06

The four checkpoint edits were applied in an isolated worktree based on `83abaee`. The original checkpoint was kept intact. The first fresh verify run failed 14 integration cases with ENOENT because the ignored `samples/krakatau-narrated` fixture was absent. The fixture was copied byte for byte from the earlier checkpoint. The same verify command then passed Biome (256 files), typecheck/build, 387 unit and 555 integration tests on Node 24.20.0 / pnpm 12.3.4. The installed distribution test passed 7/7 with the official Node 22.0.0 binary selected for consumer commands. The original failure, successful rerun and focused result are in `/private/tmp/naraframe-m4r1-gates.0CNmJd/`.

The preserved acceptance archive now indexes 299 files and 10,549,103 bytes, including the interrupted E2E logs. All indexed hashes and sizes match. Fatih authorized one resumed serial E2E on 2026-11-06, with integration and the next task conditional on a pass.

**Resumed serial E2E timed out — 2026-11-06.** `pnpm --config.verify-deps-before-run=false test:e2e` exited 1: 19/24 tests and 10/14 files passed in 5413.78 s. The five failures were timeouts in recipe brand switch, draft render, audio boundaries and both bundled-font cases. The candidate diff SHA-256 `f73fb549d1b3373fbf9afe478b6bf5e6ead2e7999fa236108fc661da6a4eba3e` still matches its pre-run fingerprint; the candidate changes no E2E tests, renderer or CLI runtime. macOS power events record repeated clamshell sleep and brief DarkWakes during the run, from the first sleep at 06:55:09 WIB through its end at 08:06:27. That run cannot establish renderer regressions or provide a clean pass. The log and power-event excerpt are preserved under `m4-r1/2026-11-06-resumed/` in the durable archive (serial log SHA-256 `5df32c2098acfee47a411c4703d2cf204aec188bd363f2f7dbc065064dbdb98e`; 307 indexed files / 10,591,006 bytes). The prior interruption is preserved separately. Leave the gate open; an approved full rerun needs an awake host throughout. No timeout changes, integration or M4.R2 work from this result.


**Final serial gate passed (2026-11-06).** Fatih authorized finishing M4 after the sleep-interrupted attempt. `pnpm --config.verify-deps-before-run=false test:e2e --reporter=verbose` exited 0 with 14/14 files and 24/24 tests in 1091.08s on Node 24.20.0 and pnpm 12.3.4. All five cases that timed out previously passed. The Mac was on AC power with command-scoped `caffeinate -i -s`. The bounded power log recorded no sleep during the run. Candidate diff SHA-256 `051d9e3b72d1be7fd2a55de17ec7bba315375842a554af4d3ec9fe89623e949b` identifies the four verified paths against `83abaee`. Intervening trunk PR #62 changed only the planning documents. The archived log is `m4-r1/2026-11-06-awake/e2e.log` (SHA-256 `b987ea57de5057e02457d5060a6f4bf40ed91ca349cb7f371c80c9c927a45306`). The durable index maps 315 files / 10,618,220 bytes, preserving both earlier failed attempts. The exact Node 22.0.0 floor route and explicit installed Codex skill invocation complete the M4.R1 acceptance. Integration precedes M4.R2. No new release was published.
#### M4.R2 closure reconciliation (2026-11-06)

The October receipts live under `/Users/fatih/Code/Playground/NaraFrame-projects/mvp2/production/` (`production/` below), the source checkout's `work/`, and `/Users/fatih/Code/Playground/NaraFrame-archive/2026-10-16/`. The November receipts are indexed under `/Users/fatih/Code/Playground/NaraFrame-projects/acceptance/2026-11-05-product-closure/`. The pre-export review sheets are dated snapshots. The closure execution and independent review entries record the later owner decisions, export and archive checks.

| Checklist item | Disposition and evidence |
|---|---|
| 01. Freeze | `production/reports/freeze-2.json` records the source and runtime, skill, resources, input and trust inventory. Candidate-4 tarball SHA-256 `ba4937d2f3e5dce16a879366301b7b5c86ec12e33c0146483d911869b1f111cb` matches the retained artifact. The independent review reproduced the installed runtime byte for byte. Its source-diff mismatch and unmatched test-file hashes remain documented. |
| 02. Consumer and skill install | The M4.5 preparation handoff records the offline install, installed resource lookup, standalone launcher and failure/update/collision checks. [#63](https://github.com/fatlhr/NaraFrame/pull/63) adds the exact Node 22.0.0 floor and explicit Codex route. Automatic discovery and a cross-host activation matrix are CLOSED_ACCEPTED_LIMIT under the 2026-11-05 decision. |
| 03. Package, rights and docs | Candidate-4's `engine-manifest.json`, the M4.5 preparation handoff and the two `delivery-notes.md` files record package contents and rights. [#61](https://github.com/fatlhr/NaraFrame/pull/61) and #63 record the current public guide and source/consumer routes. The October package proof covers the local archive. Trial media remain restricted. |
| 04. Authoring and effort | `production/reports/fresh-author-episode-01.md` and the two `trial-2-episode-*.md` reports record reading and command boundaries, preserved drafts, elapsed time, corrections, reuse and zero provider calls. Separate active time and comparable cost were unmeasured. Historical effort backfilling is CLOSED_ACCEPTED_LIMIT under the 2026-11-05 decision. |
| 05. Shot and motion review | `fresh-author-episode-01.md` records the scoped cause-shot iterations before the first full draft. Trial 2 retains contact sheets, extracted frame sequences and seam strips. The owner approved the two 1080 candidates. The episode-02 author reviewed extracted frames and recorded no separate real-time playback. |
| 06. Revision and reuse | The Trial 2 reports show headline, tempo, object and profile revisions, undo and identical preview reuse. M4.2's owner-accepted caption fixtures and serial caption E2E cover supported edits. The trial retained the whole phrase when the partial-phrase request lacked word timing. |
| 07. Identity, claims and listening | Delivery notes record identity, sources, rights and the prepared-voice listening check. M3.E/F record the declared recipe coverage and limits. The frozen trial used no trusted recipe. Episode-02 remains an unsourced illustrative restatement by the 2026-10-16 owner decision. The listening evidence applies to the prepared clips. |
| 08. Handoff artifacts | `production/delivery/` retains both final covers and delivery notes with captions, post copy, rights and export references. Contact sheets remain with both approved preview builds. |
| 09. Owner review and final output | The 2026-10-16 decision approved both candidates. Final builds `e470d85201ba-4cbfbbf3-368` and `944926cda123-7c5f110b-bdc` match their pointers, approval and source, artifact hashes, streams and duration. Full decode passed again. Both covers match the decoded final frames (30 and 33). |
| 10. Separate delivery statuses | Technical acceptance is recorded. Owner visual acceptance covers the two trial builds. Both were exported for the recorded trial and remain unpublished. The rights inventory and claim limits still apply. Platform overlays are review aids. |
| 11. Regression and new freeze | Attempt 1 and its corrupt samples are retained. The frame integrity fix and focused regressions are recorded in `8b22c94` and reviewed in [#34](https://github.com/fatlhr/NaraFrame/pull/34). The approved second freeze and independent review identify the runtime used for the exports. |
| 12. Verify and serial E2E | The original October logs match their recorded hashes. M4.R1 passed verify, focused Node 22 distribution tests and 24/24 serial E2E. The interrupted and sleep-timeout runs remain indexed separately. |
| 13. Recoverable archive | All 15,337 October payloads (727,074,976 bytes) and 315 November payloads match their indexes. The three extra October rows describe historical symlinks whose archived payloads are regular files, as noted in the independent review. The prior Trash access limit still applies. The closure PR touches only the three project documents. |
| 14. Batch 3 handoff and integration | [NF-AC-21–27](spec.md#8-acceptance-status-and-boundaries) and the dated Batch 3 handoff record the owner review and integration in #34. #63 completes the installed-route check. This reconciliation closes the remaining documentation task for the approved scope. |

The four feature receipts were checked against the November index and their merges are on main. [#58](https://github.com/fatlhr/NaraFrame/pull/58) (`e49fd23`, `m2-r1/before.json`, `after.json`) covers the safe CLI failure and recovery. [#59](https://github.com/fatlhr/NaraFrame/pull/59) (`b5d5d8b`, `m3-r1/identity-summary.json`) covers voice preservation and undo. [#60](https://github.com/fatlhr/NaraFrame/pull/60) (`7a4ea45`, `m3-r2/identity-summary.json`, `stale-approval.json`, `final.json`) covers source, preview, approval and reuse. #63 (`a55b071`, `m4-r1/floor-proof.json`, `fresh-trial-receipt.json`, `2026-11-06-awake/e2e.log` under that receipt folder) covers the installed first run and final gates.

M4.R2 verification on the #63 baseline passed `pnpm --config.verify-deps-before-run=false verify` on Node 24.20.0 and pnpm 12.3.4. Biome checked 256 files, typecheck and build completed, and 387 unit plus 555 integration tests passed. The November index now also records `m4-r2/verify.log` (SHA-256 `94e2026f878b1644ebe45b1e97c964525992be12bd833f2257201969e3f36e5e`).

The owner dispositions and the archive's usage restrictions still apply. The M5.1 checkpoint stays paused until Fatih authorizes resumption.

## 7. Visual authoring and character profiles — future candidates

Fatih agreed to record the visual audit proposals and the default hook workflow on 2026-11-06. The strong-opening study through the recipe revision check, the per-character entry points, the cross-episode check, the visual-iteration cost study, the Paper Cutout pilot and its entry point passed their recorded acceptance. Fatih closed the bottleneck fix as `CLOSED_NOT_PLANNED` on 2026-11-07. The queue in this section is closed for its recorded scope. The [findings and design decisions](refine-spec.md#10-default-authoring-and-character-profiles--2026-11-06) explain what each task addressed.

| Task | Priority | Scope | Inspectable acceptance |
|---|---|---|---|
| **Strong opening from a plain prompt** | P1 | Use the canonical `naraframe` skill with `general-explainer` for a new brief without a selected profile. Keep a named series or an existing episode on its pinned profile and honor an explicit choice of an available profile. Compare two or three distinct visual openings internally, select one that the story can pay off, then map each shot to a new piece of understanding. | Start a fresh session with each of three plain briefs covering different story shapes, such as a process, a comparison and a misconception. Record the selected profile and chosen hook, and save the first source and preview. At phone size and muted, a reviewer can say what is happening and what they want answered after the first three seconds. The full preview answers that question. Openings vary with the subject. Include a control for an existing episode whose pinned profile stays selected. |
| **Design Stickman Ink and Meja Mekanik** | P1 | Define each profile's direction, assets and versioned shot patterns. Give it distinctive shapes, acting or object behavior, camera rules, timing and sound cues. Include examples of when to hold and what makes a shot feel out of character. | One direction sheet, board and action strip per profile. On the same story, the owner can distinguish the two in grayscale and muted, and point to the different action or staging that makes each recognizable. |
| **Produce two comparable pilot shots** | P1 | Use the same brief and prepared voice take in two 8–12 second pilots. Build Meja Mekanik with the existing declarative shapes, groups, path motion and camera. Build Stickman Ink with SVG/PNG poses and use one small trusted React/Remotion recipe if articulation or prop contact needs it. Use the resolved timeline for visual and sound cues. | Save editable source and the first scoped and full previews for each pilot. Inspect silhouette, contact, settle, seams and audible sync. Verify that both preserve the same master bytes and cue timing. Recipe parameters let the author adjust poses and copy through ordinary source edits. |
| **Verify recipe authoring and revisions** | P1 | Reproduce the possible 540/1080 double scaling with a recipe that uses profile dimensions and text slots. Exercise `undo` after an invalid local recipe edit. Correct reproduced failures. Reconcile public recipe guidance with the trusted recipe route, including the capability entry and the limits of `outline`. Evaluate duplicate recipe ID handling only if the catalog needs a second import. | Compare normalized position and typography from the two draft resolutions. After recovery, the prior working project is usable and the invalid edit's exact bytes are available. Record targeted regression results and verify recipe trust, cache identity and approval linkage. |
| **Offer one entry point per character** | P1 | Add thin, explicitly invoked skills for Stickman Ink and Meja Mekanik. Each selects the matching profile and catalog version, resolves packaged resources, and uses the existing launcher. Keep generic prompts on the canonical route. Extend installation receipts for the extra skills where needed. | In a clean consumer directory, invoke each skill and reach a preview through the installed engine. Record the actual host, invocation and profile/catalog selection. Exercise the plain prompt, a missing resource and an update without clobbering user-owned files. |
| **Show that a character survives a new story** | P2 | Produce a second episode in each pilot profile with a different subject and shot sequence. Review frame 0, contact, settle and risky seams at phone size. Change one visual choice through guarded `edit`, then `undo`. | First and revised preview plus relevant frame strips. The owner recognizes each profile across episodes and can identify what changed to fit the new subject. The source revision and compatible build reuse are traceable, and the accepted voice is preserved during the visual edit. |
| **Measure the cost of visual iteration** | P2 | Measure a light pilot and a dense scene on the same host. Compare scoped and full previews, cold runs and compatible reuse. Separate load/compile, bundle, browser preflight, capture/encode and post-render verification. | A table with wall time per stage, peak memory, resolution, frame count and cache outcome. Include a one-shot edit and identify the phase that accounts for the observed delay. |
| **Fix one measured bottleneck** | P3 | Choose the smallest change justified by the visual-iteration cost study. Candidates include indexing layers and beats, reusing evaluated geometry within one sample frame, sharing frame extraction for review sheets, removing equivalent compile work, and reusing a bundle keyed to its inputs. Preserve frame-integrity protection and capture behavior. | Before/after measurements on the same source, equivalent timing and output, unchanged revision/approval semantics and continued rejection of the known corrupt-frame fixture. Run focused regressions and the applicable integration gate. |
| **Pilot Paper Cutout and evaluate remaining engine gaps** | P3 | Try locked framing, hinge pivots, deliberate stepped movement and held poses with the existing timeline and a small recipe where useful. Consider a shared cue field, a recipe component inside a declarative scene, or render-segment reuse only for a demonstrated production constraint. | One editable preview and action strip that show the profile's rhythm. Any engine candidate comes with a reproducer, a narrow scope decision and an acceptance case. Segment reuse needs evidence that a one-shot edit is slow and must account for boundary transitions, captions, profile, media and recipe dependencies. |
| **Offer the Paper Cutout entry point** | P3 | Package the Paper Cutout pilot profile and its bridge pattern with an explicit skill using the canonical launcher. | Render from an extracted engine archive in a clean consumer. Check the profile and pattern versions, plain-brief selection and protection for local skill edits. |

Character names, command names and the two pilot directions are working proposals. The authoring skill chooses the hook, story and shots. The engine uses the same versioned project inputs and resolved timeline for every profile. Prefer built-in primitives and small project-local recipes with the existing dependencies. A color palette alone is insufficient evidence of a distinct profile. Hook review measures comprehension, curiosity and payoff. Once an episode is published, observed audience data can inform which opening to try next.

### Strong opening from a plain prompt — acceptance model (2026-11-06)

Use the canonical skill and current CLI on three short plain briefs covering a process, a comparison and a misconception. Give each fresh author the brief and installed skill only. Save their first scene source, the profile decision and their reason for choosing the opening. Validate each project with `validate --stage plan --json`, then run one full `preview --draft --json` for each valid first source. Review frames from the first three seconds and the full payoff at phone size with audio muted. Expected: all three new projects select `general-explainer`, the openings are materially different, and the action in each first shot raises a question the video answers. Check an ordinary revision request against a project on another pinned profile. Its profile stays selected. Keep each trial short and retain the first attempt before fixing a concrete issue.

**Strong opening acceptance passed (2026-11-06).** Three fresh authors used the installed skill and launcher on the `af61de0` runtime. The installed router and authoring guide match the updated source. Each author chose `general-explainer@1.0.0`, compared alternative openings and saved an editable draft. The authoring guide adapts [motion-film's beat sheet and early visual hook](https://github.com/arhen/motion-film/blob/67b570001231dfcdfe3a5be7cb8c2b1e4f3349fb/skills/motion-film-brief/SKILL.md) to NaraFrame's existing scene notes and public workflow.

| Trial | Build and duration | Opening and payoff |
|---|---|---|
| Process | `6dd256da540c-71993303-f9e`, 10.5 s | Two arrivals and one service show the queue building. Two rounds prove the remainder grows by one each round. The first preview caught two payoff text-box collisions. One guarded edit fixed them and kept the opening. |
| Comparison | `ce46aba0a849-e3204714-9c6`, 10.3 s | The same six boxes appear in one tall stack and two short ones. The height marker clarifies the initially broad question. The payoff shows the tradeoff between narrow and low spaces. |
| Misconception | `5108393ade34-de5ef303-e94`, 10.0 s | The same row of coins spreads out. Counting each coin answers the question: the count stays six. |

The independent reviewer described each opening before seeing its payoff. Four opening frames within three seconds and three payoff frames per draft were inspected at phone size. The full silent 540×960 MP4s decoded successfully. This evidence covers visible comprehension and payoff in sampled frames. An ordinary title edit in the fourth trial left the `current-issues@0.3.0` profile lock byte-identical.

`pnpm verify` passed on Node 24.20.0 and pnpm 12.3.4 with 399 unit and 559 integration tests. The initial run caught an installer assertion that required the old one-off-or-series question. The updated test verifies the installed guide's bytes and the focused installer suite passed 31/31. The checksummed archive `/Users/fatih/Code/Playground/NaraFrame-projects/acceptance/2026-11-06-a0-default-hook/index.json` records 74 files including the source, previews, review strips, initial failure and final gate logs.

#### Default motion study

Fatih approved a paired test of a more playful default. Use the same two-arrive, one-served queue brief, `general-explainer@1.0.0` pin and 315-frame duration as the strong-opening baseline. Give the study an episode-local palette and animate the people like tokens responding to the blocked slot. Keep the visible `0 → 1 → 2` payoff. Validate and render through the existing CLI. Compare the retained strong-opening preview with the new preview in color and grayscale, with matching frame timing. Expected: the new look reads at phone size, and the queue compresses, advances and makes room visibly even in grayscale. Review this result before extending the default skill.

The paired study is ready for review. Baseline `6dd256da540c-71993303-f9e` and playful draft `627108de9a1a-c070c322-69b` both decoded successfully at 315 frames, 540×960, 30 fps, with no audio. The new draft uses cream, plum and warmer object accents on the same profile pin. Two tokens are visible at frame zero, compress on arrival, and advance after the first is served. A short push brings the second round closer, then the tokens stamp into a separate scorecard. The opening and payoff are readable in the grayscale samples. The first plan caught two motion windows that overlapped after frame rounding and headline boxes beyond the safe area. Timing and bounds were corrected before the first render. The archive `/Users/fatih/Code/Playground/NaraFrame-projects/acceptance/2026-11-06-a0-playful-study/index.json` records 19 files including both paired videos, frame strips, editable source and proof.

Fatih approved the playful draft as the direction for new plain briefs. The authoring guide offers three episode-local palettes and asks the author to choose one from the subject and media. Motion comes from an object responding to the event. To verify the installed guide, use a new route brief and a new reveal brief. Both projects should pin `general-explainer`, choose a subject-appropriate look and show different motion. Save the first source, run plan validation and a full draft on each, and inspect the actual result.

**Default skill follow-up passed.** Two fresh authors used byte-identical installed copies of the updated guides. The bus comparison chose Mint workbench and contrasted two stop-and-go segments with an uninterrupted trip (`b4428481b041-8edd77e9-8b3`, 300 frames). The jar reveal chose Berry spotlight and dropped matched bead pairs before revealing the equal counts (`3e8e09888a20-d3ce88fa-780`, 276 frames). Both kept `general-explainer@1.0.0`, used explicit episode-local overrides, decoded cleanly and reported zero frame outliers. Opening and payoff frames were inspected. The three palette starting points each exceed 4.5:1 for text and accent over their background and surface. The actual shots passed preflight. `pnpm verify` passed with 399 unit and 559 integration tests. The archive `/Users/fatih/Code/Playground/NaraFrame-projects/acceptance/2026-11-06-a0-playful-default/index.json` retains both editable projects, previews and receipts.

### Design Stickman Ink and Meja Mekanik — acceptance model (2026-11-06)

Use one three-beat story for both direction boards. A ball stops at a gate, the gate lifts, and the ball passes. Present two silent grayscale strips of 9:16 panels with editable originals. The Stickman Ink strip uses a visible body lean, hand contact and recoil to explain the change. The Meja Mekanik strip reveals a linkage and shows how the connected parts move. Keep the cause and result comparable. Expected: Fatih can distinguish the profiles without their names or colors and point to the acting or staging that makes each recognizable. Record profile rules, assets and versioned shot patterns for the paired pilots after the design review.

**Direction sheets accepted (2026-11-06).** Fatih reviewed the same-story grayscale board and confirmed that both directions look distinct and the difference is clear. [The direction sheets](refine-spec.md#direction-sheets-2026-11-06) pin the pose/contact staging, guided linkage, asset inventory, and six pilot patterns at `0.1.0`. The two editable SVG strips, review board and checksums are retained in `/Users/fatih/Code/Playground/NaraFrame-projects/acceptance/2026-11-06-a1-character-directions/`. This is approval of the visual direction for the pilot. `pnpm verify` passed with 399 unit and 559 integration tests.

### Produce two comparable pilot shots — acceptance model (2026-11-06)

Create two local editable projects from the approved blocked-ball board. Use three scenes and one prepared 8–12 second take with the same phrase timing in both projects. Use local illustrative narration for the pilot and leave listening verification pending until review. Validate through the public CLI. Save the first contact-scene draft (`preview --draft --scene lift --json`) and the first full draft (`preview --draft --json`). Compare frame zero, grip or linkage contact, the stop and release, and the two seams. Expect both full drafts to contain the same captured take and phrase timing and to show the ball crossing only after the gate clears. Keep the two projects editable through source and profile files and use the existing declarative path where possible.

**Paired pilot drafts ready for listening review (2026-11-06).** Both local profile projects passed plan validation and rendered a 102-frame contact preview plus a 300-frame full draft at 540×960 and 30 fps. Stickman Ink uses three original passive SVG poses and native motion for the grip, plate and ball. Meja Mekanik uses declarative paths, shapes and transforms around a fixed pivot. Both full drafts decoded cleanly with zero reported frame outliers.

| Pilot | Contact preview | Full preview | Frame review |
|---|---|---|---|
| Stickman Ink | `6a9122039f79-9a4ffbc9-6d8` | `5e72b0cc6f9b-a1218aff-850` | The arm meets the handle before the lift, the ball waits, and the reaction follows the release. One correction starts the ball on the tabletop. The contact preview reused its prior build after that opening edit. |
| Meja Mekanik | `f1925d128d04-cd16537e-891` | `efffc5686bf4-f0c4ff50-92a` | The lever and plate move in a fixed projection. The ball stays in the same rail at both cuts and crosses after the plate is up. |

The initial preflight caught a caption collision in both contact drafts. A guarded edit removed the redundant lower label and moved the title inside the safe zone. The original source, failed receipts and first successful Stickman full build are preserved. Both projects imported the same local Damayanti pilot master through `audio stage` and guarded `edit`. Their captured master and timing hashes match, and both full previews decode to identical audio samples. The measured speech windows start at 0, 2600 and 6000 ms. The archive `/Users/fatih/Code/Playground/NaraFrame-projects/acceptance/2026-11-06-a2-character-pilots/index.json` indexes 78 files including editable projects, builds, action strips, seam frames and audio receipts.

**Paired pilot listening accepted (2026-11-07).** Fatih watched the two full drafts side by side and confirmed, “Sudah saya dengar, teks dan timing cocok.” The review used the original shared audio stream. The decoded samples match both archived builds, and all 78 archive files match their indexed hashes. This closes the paired pilots for the two draft builds in the table. The original source and pending import receipts remain the historical snapshot of the rendered revisions.

The following existing CLI paths are the basis for pilot acceptance. Set `PROJECT` and `SCENE` from the authored project and use the recorded build IDs and source revisions in later review and revision steps.

```bash
pnpm naraframe validate "$PROJECT" --stage plan --json
pnpm naraframe preview "$PROJECT" --draft --scene "$SCENE" --json
pnpm naraframe preview "$PROJECT" --draft --resolution 540 --json
pnpm naraframe preview "$PROJECT" --draft --resolution 1080 --json
pnpm naraframe status "$PROJECT" --json
```

The scoped draft is for shot review. Use a full preview for soundtrack and cross-scene continuity. Compare both draft resolutions in the recipe revision check with the same source revision. Follow the existing feature delivery order once a task is authorized. Record the model and expected output, exercise the real workflow and review the artifacts, then add focused coverage and run the applicable gates.

### Verify recipe authoring and revisions — acceptance model (2026-11-07)

Use one short silent scene and a local test recipe based on the existing text-card fixture. Position a marker using the profile safe zone and draw the title using a declared text slot. After recording fixture-only trust, run `pnpm naraframe preview "$PROJECT" --draft --resolution 540 --json` and repeat at 1080 for the same source revision. The marker and title should occupy the same normalized positions and sizes. Compare decoded frame bounds with a small tolerance for video encoding and font rasterization.

Apply a params edit with `edit --from "$STAGING" --expect "$REVISION" --json`, then write an invalid local recipe file. Run `validate "$PROJECT" --stage plan --json` and `undo "$PROJECT" --json`. Expect an explicit recipe validation failure, a byte-exact copy of the overwritten invalid source under `preservedInvalidCopy`, and restoration of the prior accepted project and recipe hash. Verify that the restored recipe can reuse its preview, a different recipe hash requires trust, and the prior approval is stale while the params edit is active.

**Recipe revision check accepted (2026-11-07).** On the same 18-frame source revision, the marker was initially half the intended height at 540. The recipe received profile sizes that had already been scaled, then the renderer scaled the scene again. With design-space tokens passed to the recipe, the marker's bounds are `[88, 160, 268, 224]` in design pixels at both resolutions. The decoded title edges agree within one design pixel. The corrected 540 render receives a new key, its old approval is refused, and the compatible 1080 preview is reused.

The manual undo test reproduced loss of a recipe file with a forbidden import. After the fix, `preservedInvalidCopy` contains those exact bytes, the prior trusted code and revision are restored, and the corrected preview is reusable. An otherwise valid code hash change requires new trust, and changing scene params invalidates approval for the old revision. The recovery regression covers a malformed manifest and its listed entry and helper. The guide now points recipe authors to `visual.params` for details beyond the recipe ID in `outline`, and the CLI registry identifies untrusted project code as unsupported.

`pnpm verify` passed with 399 unit and 560 integration tests. The serial recipe production and text-fit E2E suites passed all three cases. The 29-file checksum index at `/Users/fatih/Code/Playground/NaraFrame-projects/acceptance/2026-11-07-a3-recipe-workflow/index.json` links the previews, measurements, CLI receipts and gate logs.

### Offer one entry point per character — acceptance model (2026-11-07)

Pack the engine and install the canonical skill and both named character skills into a clean consumer directory. Use `node "$ENGINE/scripts/install-skill.mjs" --host codex --scope project --project "$CONSUMER" --skill naraframe-stickman --json` and the matching Meja Mekanik command. Invoke each installed skill explicitly and use the shared launcher to inspect its packaged profile and catalog at `0.1.0`, create a project, stage one paired-pilot pattern with editable title and note, apply it with guarded `edit`, and render a short scoped draft. The profile lock, library import and preview must match the selected character. A plain new-video prompt should select the canonical skill and `general-explainer`.

Exercise an incomplete character bundle and confirm that it stops with an actionable diagnostic. Exercise a receipt-owned update and a refused update after editing a wrapper locally. The conflict must leave the edited file and the canonical skill intact. Record the host and invocation that actually run.

**Per-character entry points accepted for the explicit installed-file route (2026-11-07).** In a clean consumer workspace outside the checkout, the project installer copied the canonical skill and both character skills from the local engine archive. The Codex Desktop session explicitly read each installed `SKILL.md`, followed its shared character guide and rendered through the installed launcher. Stickman Ink used `stickman-ink@0.1.0` with `ink-grip-pull@0.1.0` (build `5e8c215fdf74-82fd72c2-495`). Meja Mekanik used `meja-mekanik@0.1.0` with `mechanik-linkage@0.1.0` (build `19b5a6be18d7-a6406d71-90b`). Both 102-frame previews decoded cleanly and their contact frames were inspected. All six packaged patterns imported and passed plan validation. The plain-brief control followed the canonical instructions and pinned `general-explainer`.

Claude Code project placement and receipt-owned update passed. A locally edited wrapper refused update with `SKILL_INSTALL_EDITED` and the canonical receipt matched its original bytes. A catalog with an omitted pose refused inspection with `ASSET_FILE_MISSING`. Host evidence covers explicit file use and installed CLI execution. Native slash activation in a logged-in Claude Code session and a fresh Codex model invocation remain unverified.

`pnpm verify` passed with 399 unit and 562 integration tests. The archive `/Users/fatih/Code/Playground/NaraFrame-projects/acceptance/2026-11-07-b1-character-skills/index.json` records 73 checksummed files including editable source, previews, installer receipts and gate logs.

### Show that a character survives a new story — acceptance model (2026-11-07)

Use the packaged Stickman Ink and Meja Mekanik profiles on one new brief about a stamp leaving an ink mark. Open on the result and cut to a continuous press, lift and reveal. Show the hand at the grip in Stickman Ink and the guided shaft and plate in Meja Mekanik. Capture one shared local illustrative narration take and use it in both projects.

Save each first full `preview --draft --json` and review frame zero, the cut, contact and the settled mark. Apply one visual change per project using `edit --from "$STAGING" --expect "$REVISION" --json`, render the revised draft, then run `undo` and preview again. Expect changed visual output, byte-identical audio and cue timing, restored source and compatible preview reuse. Owner review covers recognizable character behavior across episodes and listening to this take.

**Cross-episode check technical review (2026-11-07).** Both episodes use the packaged `0.1.0` profiles with newly authored declarative shots. The first full drafts run 240 frames at 540×960 and share one 8-second local Damayanti take. The comparison strip checks frames 0, 65–66, 115 and 195. Stickman Ink uses a planted pose and a hand following the grip. Meja Mekanik isolates the guided shaft and moving plate in a fixed view.

| Profile | First draft | Revised draft | Guarded visual edit |
|---|---|---|---|
| Stickman Ink | `daec82b0a8a3-4f07acae-94a` | `e159f87b6a6f-6c5c3d4f-8b9` | Add an ink accent where the hand presses. |
| Meja Mekanik | `89f5c915fe99-d3ae96f7-0bc` | `727fdf4e1577-438130f9-99e` | Extend the shaft to meet the grip while preserving its lower contact point. |

Both edits reported one retained voice asset and one changed scene. The captured master, phrase timing and decoded audio matched across first, revised and restored previews. Both undos restored the first source and reused its compatible build with matching decoded frames. `pnpm verify` passed with 399 unit and 562 integration tests. The [local archive](/Users/fatih/Code/Playground/NaraFrame-projects/acceptance/2026-11-07-b2-stamp-character-repeatability/index.json) contains 58 checksummed files, including both source projects, previews, frame strips and CLI receipts.

**Cross-episode check accepted (2026-11-07).** Fatih watched the paired first drafts and confirmed that both characters were still easy to recognize and that the narration text and timing matched. The take was restaged with the owner listening receipt. Both visual edits and undos passed again on the verified revisions. Each retained the same audio master, timing, verified text binding and decoded audio. All six previews from this second pass reused compatible builds. The [owner review record](/Users/fatih/Code/Playground/NaraFrame-projects/acceptance/2026-11-07-b2-stamp-character-repeatability/owner-review/index.json) binds the confirmation to the reviewed clip and 21 additional checksummed evidence files.

### Measure the cost of visual iteration — measurement model (2026-11-07)

Use the light cross-episode Stickman Ink episode and a controlled dense derivative of the Meja Mekanik episode with more visible moving parts. Keep their duration and resolution matched. From a clean project copy, time `preview --draft --resolution 540 --scene stamp --json` and the full equivalent. Give each first render a cold Webpack cache, then repeat the same command to measure compatible build reuse. Change one visual property in the dense stamp scene through guarded `edit`, and measure both preview scopes with warm Webpack.

Use timestamp probes in a scratch copy of the built runtime and sample the CLI process tree's resident memory. Record load/compile/source sync, cache lookup, bundle, browser preflight, capture/encode and verification/publication. Keep frame integrity active. Compare where time goes in a one-shot iteration, then identify one bounded candidate for the bottleneck fix.

**Visual-iteration cost study measurements (2026-11-07).** The light stamp shot has 12 layers and 9 beats. The dense derivative has 74 layers and 70 beats. Runs were serial on the same arm64 macOS 15.7.5 host with Node 24.20.0, Remotion 4.0.521, Chrome 156.0.8078.81 and FFmpeg 7.1.1. Every run used 540×960 at 30 fps. Scoped previews contain 174 frames and omit the soundtrack by design. Full previews contain 240 frames with the shared take. Each matrix cell is a single observation. Peak RSS is the sum of sampled process-tree RSS at roughly 200 ms intervals, which can count shared pages more than once. Wall time includes startup and teardown.

| Fixture and scope | Cache outcome | Load, compile, sync (s) | Lookup (s) | Bundle (s) | Browser preflight (s) | Capture and encode (s) | Verify and publish (s) | Wall (s) | Peak RSS (MiB) |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Light shot | Cold miss | 0.06 | 0.51 | 5.57 | 1.77 | 11.46 | 0.99 | 21.45 | 953 |
| Light shot | Hit | 0.05 | 0.08 | 0 | 0 | 0 | 0.33 | 0.85 | 129 |
| Light full | Cold miss | 0.04 | 0.08 | 5.33 | 1.29 | 15.13 | 1.02 | 23.23 | 1126 |
| Light full | Hit | 0.05 | 0.08 | 0 | 0 | 0 | 0.34 | 0.85 | 138 |
| Dense shot | Cold miss | 0.05 | 0.07 | 5.33 | 0.94 | 11.08 | 1.10 | 18.86 | 1302 |
| Dense shot | Hit | 0.05 | 0.08 | 0 | 0 | 0 | 0.35 | 0.80 | 165 |
| Dense full | Cold miss | 0.05 | 0.07 | 5.76 | 0.71 | 15.28 | 1.13 | 23.24 | 1334 |
| Dense full | Hit | 0.05 | 0.08 | 0 | 0 | 0 | 0.38 | 0.85 | 169 |
| Dense shot, edited | Warm Webpack, build miss | 0.05 | 0.08 | 0.87 | 0.91 | 11.04 | 1.08 | 14.32 | 1214 |
| Dense full, edited | Warm Webpack, build miss | 0.05 | 0.08 | 0.87 | 0.80 | 15.03 | 1.16 | 18.27 | 1202 |

The guarded grip-color edit took 0.36 s and retained one of two scene keys and the voice asset. Capture and encode account for 77% of the edited shot and 82% of the edited full preview. A repeat of the edited scoped render spent 10.16 s between the first and last captured frames, 0.39 s opening the capture browser and 0.34 s from the last captured frame until the render call returned. Both cold full previews took about 23.24 s, while dense full peak RSS was about 207 MiB higher. The matrix measures latency and memory for these two fixtures.

For the bottleneck fix, start inside the serial frame capture loop. Profile repeated motion evaluation by layer target on the same warm dense shot. A per-scene beat index is a bounded candidate if that work contributes enough time to support a repeatable improvement. Use matched runs and keep frame integrity and serial capture in the acceptance check. The current matrix attributes little edit latency to compile, warm bundling or review sheets.

**Visual-iteration cost study complete.** Every measured preview retained the existing frame-integrity check and reported zero outliers. `pnpm verify` passed with 399 unit and 562 integration tests. The [local evidence index](/Users/fatih/Code/Playground/NaraFrame-projects/acceptance/2026-11-07-c1-preview-profile/index.json) lists 57 checksummed files, including both source fixtures, raw timings and reports, the scratch instrumentation patch and the gate log.

### Fix one measured bottleneck — measurement model (2026-11-07)

Use the edited cost-study dense shot with the same 174 frames at 540×960. Compare the current renderer with a scratch prototype that indexes beats by target for `motionStateFor` and retains existing beat order. Warm each Webpack cache once, then alternate three `preview --draft --resolution 540 --scene stamp --rerender --json` runs per variant. Instrument browser motion evaluation and end-to-end capture. Require at least 5% faster median wall time and a faster result in at least two pairs before promoting the prototype. Verify the source revision, assembly key, decoded video frames and frame-integrity report against the baseline.

**Bottleneck fix probe (2026-11-07).** Three matched warm runs per variant used the same 174-frame draft with local narration. The baseline had an extra unscored warmup while the log parser was corrected. Browser totals cover 12,800 instrumented motion evaluations in each run.

| Median | Baseline | Beat index prototype |
|---|---:|---:|
| Beat lookup and position sorting | 37.8 ms | 8.6 ms |
| Motion state evaluation | 61.8 ms | 32.6 ms |
| Capture and encode | 11.223 s | 11.139 s |
| Preview wall time | 14.206 s | 14.196 s |

The index was faster in two of three pairs. The median wall-time gain was 10 ms (0.07%), below the 5% promotion threshold. Source revision, assembly key and media format matched. Two decoded-frame hashes occurred across the unscored and scored runs. The alternate hash appeared in a baseline warmup and an indexed run. The two outputs differed in frames 67–173 and had a mean SSIM of 0.999999. Every measured preview passed frame integrity. The historical TutorLog fixture still raised `RENDER_FRAME_INTEGRITY` at frame 69. The focused suites passed 37 unit and 43 integration tests.

The prototype stays in the scratch benchmark. The [evidence index](/Users/fatih/Code/Playground/NaraFrame-projects/acceptance/2026-11-07-c2-beat-index-probe/index.json) lists 49 checksummed files, including the timings, decoded-frame comparison, test logs and corruption receipt.

**Bottleneck fix scope closure (2026-11-07) · `CLOSED_NOT_PLANNED`.** Fatih chose to close the bottleneck fix and continue to the Paper Cutout pilot after reviewing the 10 ms (0.07%) median wall-time gain. The prototype remains research evidence, below the 5% threshold for runtime adoption. Serial capture and the existing frame-integrity requirement remain the runtime contract.

### Pilot Paper Cutout and evaluate engine gaps — acceptance model (2026-11-07)

Build one silent six-second Paper Cutout pilot about a folded bridge joining two banks. Use a fixed overhead view, layered cut-paper edges and a bridge with a pivot at its left end. Author short, multi-frame turns separated by held poses. Start the paper token's crossing only after the bridge reaches the opposite bank.

Use `validate "$PROJECT" --stage plan --json` and `preview "$PROJECT" --draft --resolution 540 --json` with the local profile. Keep the source, first preview and six decoded checkpoints spanning the hinge poses and crossing. Check the held silhouettes, contact at the far bank, fixed camera and frame integrity. Open a new engine candidate only for a limitation demonstrated by this shot.

**Paper Cutout technical pilot complete (2026-11-07).** The local `paper-cutout@0.1.0` profile produced the six-second silent draft `d4740859d069-0c6f7bed-f2a` through the installed launcher. The 180-frame preview is 540×960 at 30 fps. Original declarative paths provide the cut-paper edges and offset shadows. Symmetric group bounds put the existing centre pivot on the visible hinge. Six short linear transforms and their holds use the scene timeline. Frame inspection and colour-mask samples show the bridge settling at four orientations. The token holds its starting position until after docking, then advances in three steps while the bridge holds.

Plan validation, full decode and frame integrity passed, with zero outliers. `pnpm verify` passed with 399 unit and 562 integration tests. The [local evidence index](/Users/fatih/Code/Playground/NaraFrame-projects/acceptance/2026-11-07-d1-paper-cutout/index.json) links 20 checksummed files, including the editable project, local profile, first preview, six-frame strip and measured pose checks.

This shot fits the existing declarative timeline. The evidence covers one silent, locked-view pilot and supports local authoring. Shared cue fields, mixed recipe scenes and render-segment reuse remain candidates for a separate demonstrated production constraint. Adding a packaged character entry point is separate from this pilot.

### Offer the Paper Cutout entry point — acceptance model (2026-11-07)

Package the Paper Cutout profile and bridge shot as `paper-cutout@0.1.0` and `paper-bridge@0.1.0`. Add the explicit `naraframe-paper` skill using the shared character workflow. In a clean consumer, install the canonical skill and run `node "$ENGINE/scripts/install-skill.mjs" --host codex --scope project --project "$CONSUMER" --skill naraframe-paper --json`. Follow the installed skill file through profile and catalog inspection, guarded pattern import with an editable title and note, and `preview "$PROJECT" --draft --scene unfold --json`. Expect the profile and catalog pins, the Paper Cutout hinge poses and the token crossing in the rendered draft. Check the existing plain-brief default and the installer's response to edits in the installed wrapper.

**Paper Cutout entry point accepted for the explicit installed-file route (2026-11-07).** In a clean consumer, the Codex Desktop session explicitly read the installed wrapper and used the canonical launcher from the extracted archive. Guarded import of `paper-bridge@0.1.0` applied a supplied title and note to an episode pinned to `paper-cutout@0.1.0`. Build `87e614656c8a-fb60f3e2-124` passed plan validation, full decode and frame integrity with 180 silent frames and zero outliers. The action strip shows the bridge docking before the token crosses. The plain-brief control pinned `general-explainer`.

Claude Code project placement and receipt-owned update passed. The installer refused to overwrite a locally edited wrapper with `SKILL_INSTALL_EDITED` and preserved the canonical receipt. Host evidence covers the installed files and launcher. Slash activation in a logged-in Claude Code session remains unverified. `pnpm verify` passed with 399 unit and 563 integration tests. The [local evidence index](/Users/fatih/Code/Playground/NaraFrame-projects/acceptance/2026-11-07-d2-paper-cutout-skill/index.json) lists 30 checksummed files.

**Codex follow-up (2026-11-07).** A clean workspace with the local archive's project installs exposed `naraframe`, `naraframe-stickman`, `naraframe-mekanik` and `naraframe-paper` as enabled repository skills in Codex CLI 0.167.0's `skills/list` response. This verifies discovery. Authoring used the installed Paper Cutout file and public launcher in the existing session.

The second Paper Cutout example, *Amplop terkunci tanpa lem?*, uses original layered paper shapes in a fixed overhead view. The tab recoils, slips through a slot in two steps, then catches on a small tug. The silent 5.4-second first preview `f0fa488da842-f3bd8221-0bc` and the payoff-copy revision `647ebdc48c99-424d497d-a4f` each decoded 162 frames with zero integrity outliers. The duration is intentionally shorter than the profile recommendation. Text over path layers was inspected in the decoded frames after the report marked contrast unverified. Guarded edit changed one text layer. Undo restored the original source revision, and the next preview reused byte-identical video from the first build. The [local evidence index](/Users/fatih/.codex/visualizations/2026/11/05/01a1ac90-1f4e-7611-8999-fc5db593b215/paper-cutout-amplop/index.json) lists 32 checksummed files including both previews, the first validation failure, editable source and the discovery receipt.

## 8. Visual Library, Knowledge, and optional Studio

Fatih authorized the Visual Library register and the OpenFilm follow-up as one documentation package. The [style map and product contract](spec.md#visual-library-and-optional-studio) define routing and availability. The [gap analysis and reference decisions](refine-spec.md#11-visual-library-and-studio-research) record evidence, licensing boundaries, and adaptations. The tasks below retain their own approval and acceptance. M5.1 and the visual authoring queue keep their recorded closures, including the bottleneck-fix owner disposition.

### Visual Library and Studio documentation checklist

- [x] **Visual Library spec.** Record the style map, default and explicit routing, pinned revisions, Bedah 2.5D scope, and the optional Studio contract. Correct the documented group depth.
- [x] **Visual Library knowledge.** Record the audit baseline, source references, adaptation decisions, measured cost and bottleneck results, hypotheses, and separate SVG-as-music validation finding.
- [x] **OpenFilm Studio research.** Map the Bang Story-inspired workflow to existing engine commands. Separate authored scene order from playback time in the rendered MP4.
- [x] **Visual Library task register.** Record the Visual Library styles and the Studio tasks with dependencies, approval boundaries, and inspectable acceptance. Keep the original closure receipts in their sections.
- [x] **Visual Library README draft.** Record the style chooser format and release gate below. Check style names, commands, availability, and acceptance across the three documents. Verify added links and review the scoped diff.

**Documentation acceptance (2026-11-07).** The style and task maps match across the three documents. The scoped diff check passed and 22 local links and 15 external references resolved. The prior closure record is preserved. The README chooser is a draft in this plan. the Visual Library styles and Studio tasks retain the status and approval boundaries below.

- [x] **OpenFilm follow-up.** Review the pinned source and update the Studio storyboard and the frame inspection proposal. The scoped diff check passed, with eight local links and anchors and five pinned OpenFilm files verified. [Research and adaptation decisions](refine-spec.md#openfilm-follow-up)

### Visual Library roadmap

| Task | Priority / status | Dependencies and work | Acceptance |
|---|---|---|---|
| Bedah 2.5D | P0 · Verified (local) | After the Visual Library register and separate approval. Author a fixed-projection `assembled → exploded → function → reassembled` pattern with layered SVG/PNG, leader lines, and settled reading holds. Package `naraframe-3d` through the distribution gate. | Tape dispenser and flashlight passed the local [Bedah 2.5D acceptance checks](#bedah-25d-acceptance). |
| Motion Comic | P1 · Verified (local) | After the Bedah 2.5D style and separate approval. Author three panels with an explicit reading order, manual crops, focus on the active panel, reaction poses, and dialogue holds. Package `naraframe-comics` through the distribution gate. | Two silent stories and a panel revision passed [Motion Comic acceptance](#motion-comic-acceptance). |
| Story | P1 · Verified (local) | Author a goal, obstacle, action, and consequence, with consistent poses and props across shots. Package `naraframe-story` through the distribution gate. | Both story pairs and the installed route passed [Story acceptance](#story-acceptance). |
| Motion Explainer patterns | P1 · Verified (local) | Add a cause-and-effect diagram and an Editorial Collage assembly pattern to `general-explainer`. Choose the pattern by shot intent. | Both default-profile briefs and the installed route passed [Motion Explainer patterns acceptance](#motion-explainer-patterns-acceptance). |
| Distribution and README | P1 · Gate | Apply to each approved style before listing it publicly. Extend the existing installer and engine package with the relevant profile, versioned catalog, and thin explicit wrapper where specified. Motion Explainer uses the canonical skill. | From a clean workspace and the documented artifact, use the Codex slash picker and explicit skill entry, then reach a preview. Confirm the plain-brief default, preserved profile pin on revision, and ordinary installer conflict handling. Include the demonstrated command, example, and install route in README. |
| Benchmarks on the new styles | P2 · Complete | After the Bedah and Comic fixtures exist and the benchmark is approved. Record cold, warm after one guarded edit, and compatible reuse for a dense project of each style. Time load, bundle, preflight, capture/encode, and verification separately. | Compare three matched pairs for at most one measured candidate. Promote only when the median wall time improves at least 5%, two pairs improve, and frame integrity, seams, audio, and approval all pass. Record the measured outcome if the candidate misses the threshold. |
| Engine changes backed by evidence | P1–P3 · Conditional | Open each subtask separately. [Frame inspection](#frame-inspection-experiment) needs a measured QA speedup. Shared cues require repeatable retiming drift. Segment reuse requires a measured one-shot edit cost in a long project. | Reproducer, separate scope approval, and compatible behavior for existing projects. Segment identity covers effective boundaries, captions, audio, dependencies, and approval before reuse is attempted. |

The Bedah 2.5D, Motion Comic, Story and Motion Explainer styles target zero new runtime packages. For each accepted feature, retain the first source and run `validate PROJECT --stage plan --json`, `preview PROJECT --draft --scene ID --json`, and `preview PROJECT --resolution 1080 --json`. Review the opening, contact, settled state, payoff, and seam. Run one guarded edit and undo. Where prepared voice is present, verify the master hash and listen at the contact and payoff. Add focused coverage after the manual path, then run `pnpm verify`. Apply the distribution gate in the style's delivery package. Complete the earlier approved package before starting the next one.

### Bedah 2.5D acceptance

- [x] Author `tape-dispenser` and `flashlight` at `0.1.0` in the `bedah-25d` catalog. The dispenser separates the roll and blade from the base, then a loose strip snaps free. The flashlight separates its lens, reflector, and battery before the beam returns. Both use original SVG layers and declarative beats at a fixed projection.
- [x] Run plan validation, scoped drafts for both subjects, and a full silent two-scene preview. The installed full build `831acc7cf63b-250a69c5-f6c` decoded 456 frames at 1080×1920 and 30 fps with zero frame-integrity outliers. Opening, separation, dock, payoff, and seam were checked at phone size. Six grayscale frames retained readable silhouettes and labels. A guarded title edit and undo restored source revision `717cc766d58181c67cd37178ac0469ded98a473a35829aafce68f303a66d749b`.
- [x] Pack and install the canonical and `naraframe-3d` skills in a clean Codex workspace. Codex CLI `0.167.0` returned both enabled through `skills/list`. Following the installed wrapper and launcher reached scoped build `c246afd17b8e-81d36be5-97d` and the full build. The plain-brief control pinned `general-explainer`.
- [x] Pass `pnpm verify` on Node 24.20.0 and pnpm 12.3.4 with 399 unit and 565 integration tests. The public gallery entry follows the gallery rebuild and a matching public release.

### Motion Comic acceptance

- [x] Author `cookie-decoy` and `squeaky-sneaker` at `0.1.0` in the `motion-comic` catalog. Both English stories use original PNG pages with three manual crops, an active panel marker, reaction poses, and editable dialogue. Checked the opening, distraction or interruption, payoff, and seam with audio muted at phone size.
- [x] Both source-build scoped previews passed. The installed full review `863903c6b370-a52dabc7-523` decoded 456 frames at 1080×1920 and 30 fps with zero frame-integrity outliers. A guarded edit moved panel 2, adjusted its crop and reveal time, and changed its dialogue. Scoped build `8556381be2a3-f16e20a6-b2b` showed the revision. Undo restored `c729b8939e51a4646924f2a8f60ba898e3141e3a832b738433f7d8ccf580cabb`.
- [x] Install the canonical and `naraframe-comics` skills in a clean workspace. Codex CLI `0.167.0` returned both enabled through `skills/list`. The installed wrapper and launcher led to both patterns, and the plain-brief control pinned `general-explainer`. The final archive installation repeated profile and catalog inspection with identical visual resources and a rebuilt engine identity that includes `naraframe-comics`.
- [x] Pass `pnpm verify` on Node 24.20.0 and pnpm 12.3.4 with 399 unit and 567 integration tests. The public gallery entry follows the gallery rebuild and a matching public release.

### Story acceptance

- [x] Author two English stories using original reusable poses and props. `note-gust` hands the drifting note and reaching pose to `note-catch`. `puddle-stop` hands the waiting courier, parcel, and placed plank to `puddle-cross`. The second shot pays off the first shot's action in each pair.
- [x] Run plan validation, scoped previews, and a full silent preview. Installed build `ffa5e8e081f1-b02b913c-164` decoded 456 frames at 1080×1920 and 30 fps with zero frame-integrity outliers. At phone size, frames 107–108 and 335–336 preserved pose, prop and staging. Checked the catch, crossing, and final holds. The variety report flagged the reel's straight cuts and fixed viewpoints used for matching the handoffs.
- [x] Install the canonical and `naraframe-story` skills in a clean workspace. Codex CLI `0.167.0` returned both enabled through `skills/list`. The installed launcher produced scoped build `05108f9a274c-8d7af2fe-f58` and the full preview. A guarded reaction edit and undo restored revision `19c2363850154573d457e7a889c85f0855c8259095c43169f88fd84b19322af7`. The plain-brief control pinned `general-explainer`.
- [x] Pass `pnpm verify` on Node 24.20.0 and pnpm 12.3.4 with 399 unit and 569 integration tests. The public gallery entry follows the gallery rebuild and a matching public release.

### Motion Explainer patterns acceptance

- [x] Author `sealed-straw` and `hidden-key` at `0.1.0`. Open on water held in a sealed straw or a key about to disappear. Within the first three seconds, the seal lifts or paper cutouts cover the key. The payoff shows the water collecting in the cup or the key uncovered again. The palettes follow the two subjects.
- [x] Use two plain briefs with the canonical skill and verify both locks select `general-explainer`. The installed build `787ed91a2ea9-43770cea-f93` decoded 456 frames at 1080×1920 and 30 fps with zero frame-integrity outliers. Checked the first three seconds, settled payoffs, and seam at phone size. Scoped build `34ad522bcd44-45e9c9f9-8e2` covers the final collage. The two standalone scoped proofs are shorter than the profile's duration recommendation.
- [x] Stage a guarded copy edit and undo. The profile lock stayed byte-identical and undo restored source revision `3e8955c5eae172d6fd4e3461cd05e0bbd5ac408318a0b25b4e5680aa9ab3979d`. Pass `pnpm verify` on Node 24.20.0 and pnpm 12.3.4 with 399 unit and 570 integration tests.

### Distribution follow-ups for the public style chooser

- [x] **Give Meja Mekanik English names.** Use **Mechanic’s Bench**, `mechanics-bench`, and `naraframe-mechanics` in the picker, CLI, README, and guide. The original ID and catalog remain available for compatibility. A clean local archive install exposed the new skill through Codex CLI `0.167.0` `skills/list` and produced scoped build `7a76c12db16e-b80873a9-26c`. Updated a canonical and `naraframe-mekanik` skill installed from the checksum-verified npm `0.2.0` tarball. A guarded edit restaged the project's pinned library instance and produced `1c1931b4d2a1-5b2c1933-a2b`, with its `meja-mekanik` profile lock byte-identical. Both previews decoded 102 frames with zero outliers. `pnpm verify` passed 399 unit and 572 integration tests.
- [x] **Rebuild the README visual gallery around released profiles.** The [What you can make](../README.md#style-gallery) gallery pairs eight released profiles with eight approved English previews. The mechanical example uses Mechanic’s Bench. Add newly released profiles through the same distribution gate.
  - Give each clip a playful opening action and a payoff that fits the profile. Use expressive poses and prop reactions where they belong, or make the subject itself move in an unexpected but readable way. Vary staging and rhythm so a reviewer can distinguish the styles with labels hidden and audio muted.
  - Write each case brief, title, on-screen copy, and README description in English. Use English for captions and narration where present. Verify that each gallery preview or render link works and that the style chooser points to the matching example.

**Gallery rebuild review checkpoint (2026-11-08).** The local gallery candidate pairs eight profiles with eight distinct English previews. The 46.9-second review reel and `gallery-index.json` retain each source revision, build ID, clip range and animation checksum. Inspected the visible copy, verified 16 gallery links and the install-guide anchor, and checked all eight preview reports for frame-integrity outliers. The animated assets total 216,270 bytes. `pnpm verify` passed 399 unit and 572 integration tests. The gallery remains open for owner review and the matching public release.

**Gallery rebuild visual revision (2026-11-08).** Owner review requested stronger character animation and illustration for Story and Stickman Ink. Story now uses *The Last Match*, with a rooftop establishing shot and a close-up of hands shielding the flame. Stickman Ink uses four hand-drawn poses and a kite line that carries the pull across the cut. Local preview builds `619c4a219a79-7093c8c8-8e6` and `985d6c295e3b-dceed178-528` passed frame integrity. Fatih approved the 13.9-second revision reel and the resulting gallery draft at `415cc5d` on 2026-11-08. The matching public release remains the gallery rebuild closure gate.

**Gallery rebuild release acceptance (2026-11-09).** npm serves [`naraframe@0.3.0`](https://www.npmjs.com/package/naraframe/v/0.3.0) as `latest`. The public tarball matches the reviewed candidate SHA-256 `f819e0e18637a0057d863a2c163f9a96d6e11900cfff78d0fe8960ab34449c55`. A fresh registry install on Node 22.0.0 reported the eight profiles and passed the installed launcher's `doctor` check. The identical candidate passed `pnpm verify` with 399 unit and 572 integration tests. Its clean install exposed all seven installed Codex skills through `skills/list`, reached a scoped preview for each of the four new entries, and kept the plain-brief control on `general-explainer`. The upgrade from `0.2.0` revised and rendered a pinned `meja-mekanik` project with its profile lock byte-identical. [PR #87](https://github.com/fatlhr/NaraFrame/pull/87) delivers the release configuration, install guide, and approved gallery.

### Render benchmarks acceptance

- [x] Benchmark the Bedah 2.5D tape dispenser and flashlight and the Motion Comic cookie and sneaker stories using the installed npm `0.3.0` runtime. Each benchmark derivative adds 24 animated registration marks per scene. Bedah has 40–41 layers and 45–46 beats per scene. Comic has 48–49 layers and 43–44 beats per scene.
- [x] Run `validate PROJECT --stage plan --json` and `preview PROJECT --draft --resolution 540 --json` from a clean project copy with a cold Webpack cache. Run the same full preview after `edit PROJECT --from STAGING --expect REVISION` changes one fill in scene two. One of two scene keys stays unchanged. Run the same preview again and verify it references the edited build and returns the same MP4 bytes.

**Render benchmarks measurements (2026-11-09).** Each row is one serial observation on the same arm64 macOS 15.7.5 host with Node 24.20.0, Remotion 4.0.521, Chrome 156.0.8078.81 and FFmpeg 7.1.1. All six full draft previews are silent and decode 456 frames at 540×960 and 30 fps. Frame integrity reports zero outliers. Build hits reuse verified artifacts. The lookup and publish columns retain reuse validation and artifact publication time. Browser preflight includes composition selection and that browser's lifecycle. Wall time includes process startup and teardown.

| Fixture and cache outcome | Load + compile (s) | Lookup (s) | Bundle (s) | Browser preflight (s) | Capture + encode (s) | Verification (s) | Publish (s) | Wall (s) |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Bedah 2.5D · cold miss | 0.08 | 0.39 | 5.55 | 1.43 | 29.41 | 1.02 | 0.57 | 38.70 |
| Bedah 2.5D · warm edit miss | 0.06 | 0.13 | 1.20 | 1.14 | 28.01 | 1.00 | 0.56 | 32.36 |
| Bedah 2.5D · compatible hit | 0.07 | 0.08 | 0.00 | 0.00 | 0.00 | 0.00 | 0.46 | 0.95 |
| Motion Comic · cold miss | 0.06 | 0.08 | 5.17 | 0.80 | 28.09 | 0.96 | 0.56 | 35.96 |
| Motion Comic · warm edit miss | 0.05 | 0.07 | 0.87 | 1.05 | 28.43 | 0.95 | 0.55 | 32.23 |
| Motion Comic · compatible hit | 0.06 | 0.08 | 0.00 | 0.00 | 0.00 | 0.00 | 0.44 | 0.93 |

**Decision.** Capture and encode account for 87–88% of the two warm misses. Within that stage, first-to-last frame capture takes 26.70–27.04 s. Warm bundling, preflight, source loading, and verification each take less than 5% of their run's wall time. The cold bundle takes about five seconds and the warm cache already reduces it. M4.5 documented frame corruption with concurrent capture under load, so serial capture stays in force. The profiles did not isolate a bounded change inside the capture loop with enough evidence to enter the three-pair promotion test. Close the render benchmarks with zero runtime changes. The clips measure full two-scene draft iteration. They leave long-project segment reuse, audio parity, and export approval to their separate gates.

The [local timing matrix](/Users/fatih/.codex/visualizations/2026/11/05/01a1ac90-1f4e-7611-8999-fc5db593b215/v6-render-benchmark/measurements.json) records stage timestamps as durations, source revisions, assembly keys, and build IDs. The [evidence checks](/Users/fatih/.codex/visualizations/2026/11/05/01a1ac90-1f4e-7611-8999-fc5db593b215/v6-render-benchmark/evidence-checks.json) record MP4 and report digests and the diagnostic codes.

`pnpm verify` passed Biome, typecheck, build, 399 unit tests, and 572 integration tests.

### README style chooser draft

This Visual Library draft records the original chooser format. The gallery rebuild replaces the public gallery and pairs it with the chooser. Source rows from the [style map](spec.md#visual-library-and-optional-studio). The public section lists routes evidenced for the named source build, local archive, or release. Internal pilots need an approved public example before they are linked from README.

| Style | Best for | How to choose | Example |
|---|---|---|---|
| Motion Explainer | Explain a process or compare two things | Start with a plain brief or choose `$naraframe` | Why ice floats |
| Editorial / Current Issues | Explain an event with sources | Choose `$naraframe` and the `current-issues` profile | The existing current-affairs gallery example |
| Stickman Ink | Show a character reacting and making contact with a prop | Choose `$naraframe-stickman` from a matching source build or local archive | Candidate for rights and publication review · the character frees a jammed object |
| Mechanic’s Bench | Show how connected parts move together | Choose `$naraframe-mechanics` from a matching source build or local archive | Candidate for rights and publication review · a linkage lifts a gate |
| Paper Cutout | Show folds, layered paper, and stepped poses | Choose `$naraframe-paper` from a matching source build or local archive | Candidate for rights and publication review · a folded paper bridge opens |

When a planned style passes the distribution gate, add one row with its exact name and command. Show Bedah 2.5D as a fixed-projection exploded view. List Studio once its own delivery evidence supports a documented install path.

### Optional Studio roadmap

The [OpenFilm follow-up](refine-spec.md#openfilm-follow-up) extends that research. Frame inspection, the local browser Studio and the Studio review and export each require separate scope approval. The Studio review path uses current CLI artifacts and can ship independently of the frame inspection experiment.

**Owner priority decision (2026-11-20).** Fatih prioritized improving rendered output toward the HyperFrames reference. Both Studio packages move to P3 and follow the first accepted motion release. The visual task register below governs the next work.

| Task | Priority / status | Dependencies and work | Acceptance |
|---|---|---|---|
| Local browser Studio | P3 · Proposed | After the first accepted motion release, the OpenFilm follow-up and separate approval. Package a separate HTML/CSS/JS and Node add-on. Proposed invocation is `naraframe-studio --engine <engine-root> --workspace <folder>`. Check `version` and `doctor`, show installed profiles, open/create projects, and import versioned patterns. Build storyboard cards from `outline --json` in authored order. Show thumbnails when the build covers the scene, plus shot notes and selected layer text. Copy shot reference copies the scene ID and source revision. Save text through staging and `edit --expect`; support `undo`. | Edit one layer's text from Studio, read the same revision and profile from CLI, then undo. An intervening CLI edit makes Studio report the revision conflict and request a reload. Verify the copied shot reference. Reject requests outside the workspace, symlinks that escape it, and cross-origin mutations. |
| Preview, cancel, and export | P3 · Proposed | After the first accepted motion release, the local browser Studio and separate approval. Play the official engine MP4. Show the build's revision and scope. Make `frames.json` checkpoints seek to `frame / fps` using the build FPS and use `sourceFrame` for the project position. Report one active render job per session and forward cancel with `SIGINT`. Submit the user-selected full preview ID through `render --approve-preview`. | Seek to the boot contact and both sides of each cut in a full *The Spare Boot* preview. Check the playback offset on a scoped preview of `boot-stops-door`. Cancellation keeps the last valid build. A stale MP4 can be identified and requires a new review before export. A matching full preview exports. |

The add-on binds to `127.0.0.1`, uses a local session, and permits a fixed set of CLI operations with structured arguments. File access is limited to the selected workspace and engine-reported project artifacts. The engine owns trust, revision, and approval checks. Timeline drag-and-drop, provider generation, and desktop installation remain separate proposals. [CLI mapping from the OpenFilm follow-up](refine-spec.md#studio-research-and-cli-mapping) · [Approval workflow](guide.md#export-after-the-owner-approves-the-full-preview)

### Frame inspection experiment

**P1 · Accepted (source build).** Use the existing Remotion `renderStill` and compiled timeline with zero new runtime dependencies. Capture serially at draft 540p. Accept 1–12 distinct zero-based project frame indices and return each temporary PNG path, frame and scene ID, together with FPS and source revision in JSON. Keep the outputs as QA artifacts outside preview selection, approval, and export.

```sh
naraframe inspect PROJECT --frames 101,102,114,117,121,188,189 --json
```

- [x] Reviewed both cuts at 101/102 and 188/189 and the door and boot at 114/117/121 on the 30 fps *The Spare Boot* source revision `e2b3214ea28d6afa0fc5de507a37be20aab61ac2f80d94b36700e1f67b6c25e5`.
- [x] Compared three warm serial pairs on the same source and host against `naraframe preview PROJECT --draft --resolution 540 --rerender --json`. Inspection/full preview wall times were 4.719/25.097 s, 3.918/28.299 s, and 6.300/26.591 s. The median fell from 26.591 s to 4.719 s, an 82.25% reduction against the 30% target. The first third-pair preview stalled before progress and was interrupted. The timings include the successful retry. All three completed 330-frame MP4s passed frame integrity.
- [x] Frame 330 was rejected with `CLI_USAGE`. SIGINT after the first PNG returned 130 and removed the partial PNGs and inspection bundle. Current preview, revision selection, and a seeded approval receipt stayed byte-identical. Six of seven reordered PNGs matched exactly. Frame 102 differed by one RGB level at three pixels, with no visible change at review size. Full MP4 comparisons also varied between runs with an identical source revision and assembly key, including on the frame inspection build. Use full previews for timing, audio, and approvals.

The [frame strip](/Users/fatih/.codex/visualizations/2026/11/05/01a1ac90-1f4e-7611-8999-fc5db593b215/v7-inspection/review.png) and [timings](/Users/fatih/.codex/visualizations/2026/11/05/01a1ac90-1f4e-7611-8999-fc5db593b215/v7-inspection/timings.json) retain the manual review. CLI coverage exercises order, frame bounds, cancellation, preview and approval isolation, and recipe trust. `pnpm verify` passed with 415 unit and 625 integration tests using a prebuilt local archive after the initial package hook timed out. The native-resolution E2E passed preview at 540p and 1080p and export from the reviewed build. A clean offline install of the same archive captured three PNGs. These checks cover the source build and local archive. npm publication is a separate release step.

### The Spare Boot pilot acceptance

Fatih approved the revised two-arm Story pilot on 2026-11-14. After review exposed a missing arm in both wide shots, the revision added a second shoulder and elbow behind the jacket. The added arm counterbalances the reach, follows the recoil, and carries its pose across the door close-up before relaxing as the kitten arrives. The pilot is a local authoring reference.

Source revision `715a4a8b747b70647f60595e099329a723b0fc9f00f28423ba8450f4b0898ae0` produced draft build `e272a975e6f4-96af80a3-56f`. The 11-second silent video is 540×960 at 30 fps and passed frame integrity over all 330 frames. The editable project and review frames are retained with the local pilot. The frame inspection timing above remains tied to the earlier source revision.

## 9. NaraFrame 0.4.0 — character story motion

Fatih asked on 2026-11-09 to turn the coverable findings from the Bang Nalar raster-dot story test into a plan for the next version. The [findings and source check](refine-spec.md#12-character-story-motion-findings--2026-11-09) explain each decision. Every engine task below is an evidence-backed engine subtask: it opens only with its reproducer, a separate scope approval and the milestone gate in `AGENTS.md`. The idle repeat also needs an explicit decision to reopen part of the CLOSED_NOT_PLANNED repeater item.

**Goal.** A story author can build a nearly still, faceless character from SVG parts, turn limbs about their joints, inherit motion from body to hand, swap poses on one layer, show a prop again after it exits and add idle breathing. No trusted recipe code or external pre-rendering is required for these effects.

| Task | Priority / status | Scope | Inspectable acceptance |
|---|---|---|---|
| **Document what works today** | P0 · Passed | Skill guidance only, no engine change. In `authoring.md` and the story wrapper, document: `emphasize` with scale 1.01–1.03 as a breath over a transform; anticipation and overshoot as two or three consecutive transforms; gradient overlays for light; pre-rendered PNG shading as a normal asset; pose changes at a cut; the trusted recipe route for one-off articulated acting. Correct any guidance that implies SVG gradients are refused. | A fresh author with the installed skill builds a 6–8 s story shot on `story@0.1.0` with a breath, an overshoot and a light change. `validate --stage plan --json` passes and `preview --draft --scene ID --json` shows each effect in the frame strip. |
| **Show a layer again after it exits** | P0 · Passed | Reproduce reveal → exit → reveal on one layer. Then make visibility an ordered sequence: hidden before the first reveal, each reveal fades in from the current opacity, each exit fades out. Overlapping visibility beats on one layer report `VISIBILITY_OVERLAP`. A layer with one reveal and at most one later exit keeps its current frames. | Fixture card: reveal 0–300 ms, exit 1000–1300 ms, reveal 2000–2300 ms at 30 fps. Before the fix, the reproducer shows the card hidden at every frame. After the fix, frames 9–30 and 69 onward show it and frames 39–60 do not. Existing gallery projects render identical frames. Unit coverage for the sequence and the overlap error. |
| **Pivot per layer** | P0 · Passed | Add optional `pivot: {x, y}` (0–1 within the frame, default centre) to image, shape, text and group layers. Rotation, scale and `emphasize` use it. A `focus` anchor still overrides it during that beat. Preflight bounds use the same origin. | Fixture arm at its natural size with the pivot at the shoulder rotates 0 → −40°. A geometry unit test keeps the shoulder point within 1 design pixel at every sampled frame. The draft frame strip shows a fixed shoulder. Existing projects without `pivot` render identical frames. |
| **Nested groups for a simple skeleton** | P1 · Passed | Allow a group to contain groups, up to depth 4, with absolute layout only for nested parents. Reject cycles (`GROUP_CYCLE`), a layer in two groups (`GROUP_MEMBER_SHARED`) and excess depth (`GROUP_DEPTH_EXCEEDED`). Space, parallax and billboard stay on the root group. Child transforms compose with their parents, including pivots, in the renderer and preflight. Attachments keep their current authoring-time behavior. | Fixture body → upper arm (shoulder pivot) → forearm (elbow pivot) → hand. Turning the body carries the arm. Turning the upper arm carries forearm and hand. Bending the elbow leaves the shoulder still. A unit test keeps each child's joint on its parent's joint within 1 design pixel at sampled frames. The phone-size frame strip shows no gap at either joint. `spec.md` drops "single-level groups" only after acceptance. |
| **Swap poses on one layer** | P1 · Passed | Add a `swap` beat on an image layer with `params.assetId`. It changes the asset at its start frame, accepts phrase anchors and keeps the layer's frame, fit, crop and pivot. All assets the layer can show are ready PNG or SVG of the same kind. Preflight checks bounds and paint for every shown asset. Optional `stepFps` (12 or 15) on a layer holds its transforms on twos. | One Raka pose layer swaps three SVG poses at 1.0 s and 2.2 s, replacing the test's three layers. Frames on either side of each swap show the expected pose. A guarded edit moves one swap and `undo` restores the source revision. `stepFps: 15` advances transforms every second frame at 30 fps. Cache keys change when a swapped asset changes. |
| **Repeat an idle beat** | P2 · Passed | Add `repeat: {intervalMs, untilMs}` to a beat. Compile expands it into ordinary beats with derived ids, so the renderer and timing checks stay unchanged. Overlap rules apply to the expanded beats. Intended for breath, blinking lights, steam and rain. | One `emphasize` with `repeat` every 1400 ms covers a 9 s scene. The compiled draft lists the expanded beats and their frames. An interval shorter than the beat reports `MOTION_PROPERTY_OVERLAP` with the expanded ids. The preview shows evenly spaced breaths. |
| **Story profile 0.2.0 with a faceless rig** | P2 · Passed | Add an original faceless character as layered SVG parts with joint pivots and 8–10 standard poses: sit, stand, walk, hold phone, head down, point, hand on head and hug. Clothing and hair colours are pattern parameters. Add two patterns that change pose at a cut and carry light or a screen as the storyteller. Keep `story@0.1.0` resolvable for pinned projects. | Two new silent briefs in the nearly still style pass plan validation, scoped previews and a full preview. At phone size and muted, the owner can follow both stories and sees no joint gaps. A colour parameter changes the character without new artwork. A pinned `0.1.0` project revises with its lock byte-identical. |
| **Stickman Ink 0.2.0 with a jointed ink rig** | P2 · Passed | Give Stickman Ink the faceless-rig technique: a stroke-only ink figure in nested groups with joint pivots, standard poses, and a head image whose expression changes with `swap`. Two 0.2.0 patterns show joint motion with prop contact. Keep `stickman-ink@0.1.0` resolvable for pinned projects. | A silent brief passes plan validation and previews; 2× joint crops show no gaps; hands stay on a held prop through a lean; a pinned 0.1.0 project revises with its lock byte-identical. |
| **Release 0.4.0** | P2 · Released | Package the accepted tasks through the distribution gate. Bump the renderer identity once for all rendering changes. | `pnpm verify` and `pnpm test:e2e` pass. A clean install reaches a story preview through `naraframe-story`. An upgraded `0.3.0` project without new fields renders identical frames. npm publication needs separate authorization. |

**Shared rules.** New schema fields are optional and existing projects keep their frames. Each task follows the feature sequence in `AGENTS.md`: reproducer or fixture, real path, manual preview at phone size, focused tests, then `pnpm verify`. Update the skill guidance in the same task as the engine change. Retain the first attempt and any failure receipts.

**Outside 0.4.0.** Mesh bending, contour morphing, additional easings or spring, video, Lottie and Rive layers, SVG patterns, filters and blend modes, and camera drift. Each needs a production case and a scope decision. A shot that needs a bending, fully acted character uses a trusted recipe in the meantime.

**Next development (recorded 2026-11-09, after 0.4.0).** Fatih chose to publish 0.4.0 first and keep these as candidates for the next development round. Each needs its own scope decision and acceptance under the milestone gate; Fatih sets their order.

| Task | Reason | Starting point | Acceptance |
|---|---|---|---|
| **Deterministic frames in scaled camera windows** | Two renders of one project on one engine are not byte-identical inside focus pushes, zooms and emphasize pulses, on both 0.3.0 and 0.4.0 (see *Release 0.4.0 — acceptance*). The difference is invisible at phone size, but it makes "upgraded projects render identical frames" checks unreliable and needs its cause confirmed, because parallel capture under load once corrupted frames silently (`/13`). | `test-fixtures/project-general-explainer` (focus push over a media image) and `samples/krakatau-draft` (focus and emphasize window). Compare decoded rasters, not only frame hashes: H.264 carries one changed frame until the next keyframe. Candidates: Chrome rasterization flags, image decode timing, sub-pixel camera transform rounding. | Three to five renders of each project decode identical rasters in those windows, or the release check gains a documented per-pixel tolerance with evidence that it still catches real changes. Frame-integrity checks keep rejecting the known corrupt-frame fixture. Any renderer change bumps the identity once. |
| **English-first, premium README visuals** | Fatih asked on 2026-11-09 to record this as the next task, not to start it: replace README examples, text and visuals that still carry Indonesian context with English ones, and replace the visuals in Quick start, Editorial, How it works and One look per series with premium ones that make people want to try NaraFrame. The public README is the first thing a new user sees. | Inventory at `4349626`: the hero (`docs/assets/readme/hero.png`, "Kenapa es mengapung di air?") opens Quick start; How it works uses `flow.png` (English, plain diagram) and `storyboard.png` ("Kenapa kucing suka tidur di kotak?"); One look per series uses `two-looks.png` (Indonesian frames); the Editorial / Current Issues tile `profiles/current-issues.webp` is English but plain; *What you can ask for* and the example session use the series *Sains Santai … in Indonesian* (README lines 102, 117–129). The style name **Bedah 2.5D** is Indonesian; renaming a profile follows the Mechanic’s Bench rename pattern (new display name, old ID kept) and needs its own decision. Write the copy with the marketing skills (`marketing:draft-content`, `marketing:campaign-plan` where it helps), from the user's point of view, with images, and with no personal references. Render the visuals with NaraFrame itself from English sources. | Each listed section has a new image or animated preview committed under `docs/assets/readme/`, with its source revision and build ID recorded, and no Indonesian text left in the README or its images unless an example is deliberately multilingual. Links, alt text and anchors resolve. A side-by-side review sheet of old and new visuals goes to Fatih, and the change merges only after his visual approval. The npm README updates with the next release, not by republishing 0.4.0. |

**Owner decisions needed before work starts.**

1. Approve the 0.4.0 story-motion tasks as evidence-backed engine subtasks, in order.
2. Reopen repeater narrowly for the idle repeat's compile-time expansion, or drop the idle repeat.
3. Confirm the target style. The plan assumes a nearly still character, as in the reference account. A fully acted character would change the faceless rig and bring a recipe pilot forward.
4. Confirm the re-show behavior for a layer revealed twice without an exit.

**Owner decisions (2026-11-09).** Fatih approved all four in chat. The 0.4.0 story-motion tasks are approved evidence-backed engine subtasks, to run in order. Repeater is reopened only for the idle repeat's compile-time expansion into ordinary beats; spring, stagger and runtime repeaters stay CLOSED_NOT_PLANNED. The target is a nearly still character. The re-show fix uses the ordered visibility sequence above: a second reveal without an exit between them fades from the current opacity, and overlapping visibility beats are an error. Fatih declined to save a cloud environment for these sessions, so each session configures the pinned Node and the local browser, FFmpeg and font paths itself.

### Document what works today — acceptance (2026-11-09)

- [x] `skills/naraframe/authoring.md` adds *Nearly still characters* under Visual forms: pose change at a cut, breath with `emphasize`, anticipation and overshoot as chained transforms, gradient light, in-world screens and numbers, the current joint and re-show limits, and the trusted recipe route. The Vector artwork paragraph now names the accepted gradient, clip and mask elements and the refused `pattern`, `filter`, `<style>` and embedded images. The `naraframe-story` wrapper points to the new section.
- [x] Following the guide, a 7-second `story@0.1.0` shot in a dim room passed `validate --stage plan --json` (only a profile duration warning and a contrast info note) and `preview --draft --scene lamp --json`. Build `30808c3d547c-16f20526-f4e` showed the phone dip, lift past the mark and settle, breaths during the lean, and the lamp glow fading in. That build also showed the glow's top edge as a hard line, because the gradient was still visible at the artwork's edge. After the gradient was changed to fade out inside the artwork, build `5fd35da6ce26-eea3f9af-4a4` showed a soft edge. The guide records that rule. Both builds rendered 210 frames at 540×960 and 30 fps in a Linux cloud container with Node 24.20.0, Chromium 153 and FFmpeg from the image.
- [x] Fresh-author trial (2026-11-09, authorized by Fatih for a separate agent). A subagent with no prior context got only the brief and the skills installed by `install-skill.mjs` (`naraframe` and `naraframe-story`, `--host claude --scope project`) into an empty workspace, bound to an engine packed from `main` at `41b0ded` with `pack-engine.mjs`. It was told not to read the repository. **Deviation:** the acceptance named `story@0.1.0`; the installed wrapper now selects `story@0.2.0`, which the release ships, so the trial used it. The author staged `phone-glow@0.2.0`, then extended it through guarded edits to a 7.6-second shot. `validate --stage plan --json` reported no issues and `preview --draft --scene wait --json` produced build `15d18011bb21-a59363b1-a86` (228 frames at 540×960). Its frame strip shows the repeated breath (peaks at frames 18 and 60), a head turn with anticipation and overshoot (dip at 84, past the mark at 96, settled at 106), and two light changes (screen swap at frame 42, wall lamp and warm glow from 147).
- [x] What the trial exposed, and what changed:
  - A regression from the idle repeat: compile hashed the expanded source, so `status` showed `working-copy-differs` after every edit and `--expect <sourceRevision>` failed for a project with `repeat`. Fixed separately (see the idle repeat).
  - The guide told authors to supply `title` and `note`, which only the 0.1.0 Story pairs take. `characters.md` and the story wrapper now say to supply every parameter `library inspect` lists, and name the rig patterns' parameters.
  - Colour descriptions read "(default …)" although every parameter is required (`LIBRARY_PARAMETER_INVALID`). They now say "required; the rig uses …", and `library.md` states that all parameters are required.
  - Nothing said where staging goes or that staging copies every catalog asset. `library.md` and *Story rig* now say both and list the rig props.
  - Nothing said whether one rig pattern can be used alone or extended. *Story rig* now says it can, and that extending it makes the scene a local edit.
  - The patterns' breath at scale 1.015 moved about 3 draft pixels and barely read. Both rig patterns now breathe at 1.03, the top of the documented range.
  - The "off" lamp was pale cream and already looked lit. It is now a dim grey; scoped build `ad61675b2d5e-db201f43-72d` of *Late Pickup*'s porch shot shows the lamp dark before the swap and lit after it.
  - "Start each beat on a frame after the previous one ends" read as requiring a gap. `authoring.md` now says the next beat may start on the previous beat's end frame.
  - Not changed: preview `data.brand.assets` lists the assets shown on the first frame, not swap targets. Swap targets are already part of the render key and readiness checks.

`pnpm verify` results for the current-techniques guide change are recorded in its pull request.

### Show a layer again after it exits — acceptance (2026-11-09)

- [x] Reproducer: a unit test with reveal 0–9, exit 30–39 and reveal 60–69 at 30 fps. Before the change the card read opacity 0 at frame 9 and in every later frame, because each reveal and exit multiplied opacity and the second reveal hid the card until its own window.
- [x] The renderer now reads a layer's reveals and exits as one ordered sequence (`visibilityFor` in `motion.ts`). A layer is hidden before its first reveal and each beat eases from the opacity the previous beat left. A reveal of a layer that is already shown changes nothing. Travel comes only from the latest beat that has started, so an exit's drift holds while the layer is hidden and the next reveal arrives from its own offset. Preflight uses the same state.
- [x] Compile reports `VISIBILITY_OVERLAP` for two overlapping reveals of one layer, naming the frames and the earliest valid start. An exit that overlaps a reveal already reports `MOTION_PROPERTY_OVERLAP`, so the plan's single code is split across these two. **Deviation from the approved decision:** `VISIBILITY_OVERLAP` is a warning, not an error. An existing regression test protects overlapping reveals because existing projects rely on them, and an error would stop those pinned projects from compiling. The sequence gives overlapping reveals a defined result: the later reveal continues from the opacity the earlier one has reached. On 2026-11-09 Fatih reviewed this deviation and chose to keep the warning for 0.4.0.
- [x] The contrast check models one visible window per layer. A backdrop or text that shows more than once now reports `CONTRAST_UNVERIFIED` instead of a guessed ratio. A panel that follows exactly the same reveal and exit beats as its text, such as a card and price in one revealed group, is still measured. Before this change, that grouped card produced a false `CONTRAST_INSUFFICIENT` against the scene background.
- [x] The renderer identity is now `naraframe-draft/14`. The re-show fix changes the frames of an existing project that reveals a layer after an exit, so a `/13` build must not be reused for it. The 0.4.0 release does not need a second bump for this change.
- [x] Manual check: a price card in a revealed group, with reveal 0–300 ms, exit 1000–1300 ms and reveal 2000–2300 ms. Validation passes. On the `main` CLI, build `6f0b9448e079-097a223c-f34` never shows the card. On the re-show CLI, build `66b1eedc5b17-e07d7426-e28` shows it at frames 9 and 20, fading and drifting down at frame 35, hidden at frame 45, arriving at frame 64 and shown from frame 69.
- [x] Compatibility: unit coverage keeps the frames of a single reveal followed by a single exit. `samples/krakatau-draft`, which uses six reveal and exit beats, decoded 540 identical frames from the `main` and re-show CLIs. `test-fixtures/project-general-explainer` and `project-current-issues` failed with the same `SYSTEM_ERROR` after capture on both CLIs in this container, so they give no comparison. That failure is recorded as a separate finding.
- [x] Guidance in `authoring.md` describes the sequence, both overlap codes and re-showing a card. `spec.md` names `/14`.

### Pivot per layer — acceptance (2026-11-09)

- [x] Schema: optional `pivot: {x, y}` (0–1) on every layer type. For a group it is a fraction of the members' combined bounds. Values outside 0–1 are refused. Compiled layers keep it, and drafts need no scaling because it is a fraction.
- [x] Renderer: the pivot is the transform origin for rotation (static and animated), scale and `emphasize`, for layers and groups. A `focus` beat with an `anchor` still replaces it for the scene, as that anchor always has. Preflight uses the same origin. A layer without `pivot` renders as before.
- [x] Contrast: a layer that turns or scales about an off-centre pivot, or a backdrop whose group scales about one, reports `CONTRAST_UNVERIFIED` instead of a box that assumes the centre stays put. A layer that only travels is still measured.
- [x] Geometry unit test: an arm with its pivot at the shoulder turns to −40° while scaling to 1.1. With the renderer's own transform math, the shoulder stays within 1 design pixel at frames 0–40 while the hand rises more than 150 pixels. Without a pivot the same point moves more than 10 pixels.
- [x] Manual check: an SVG arm drawn at its natural size, 440×120 with its pivot at the shoulder dot, swings to −60° and back to −20° over a body (build `1eb9c2e40080-eb07a115-8e7`, 72 frames at 540×960). Over all 72 frames, the red shoulder dot's centroid stays within 0.43 draft pixels (0.86 design pixels) horizontally and 0.07 vertically.
- [x] `authoring.md` explains `pivot` under Poses and replaces the joint-centred canvas advice with it. No renderer identity bump: only projects that add `pivot` change, and the new field already changes their keys.

### Nested groups for a simple skeleton — acceptance (2026-11-09)

- [x] Validation: a group may hold groups up to four levels deep (`MAX_GROUP_DEPTH`). A group that contains itself through another group, a fifth level, a nested group with its own `space`, `parallax` or `billboard`, and a `stack` or `grid` group that holds groups are refused. A layer in two groups is still refused. These checks first surfaced as `SCHEMA_INVALID`. On 2026-11-09 Fatih chose the planned codes: the refinements now name `GROUP_CYCLE`, `GROUP_DEPTH_EXCEEDED` and `GROUP_MEMBER_SHARED` with their own repair, and validation reports them under those codes. The plane and stack/grid rules stay `SCHEMA_INVALID`. The same change corrected the cycle message, which named the starting group twice ("Group one contains itself through group one"); it now names the group that closes the loop.
- [x] A browser-safe module, `@naraframe/core/groups`, gives the compiler, contrast check, renderer and preflight the same tree: parent, ancestors, root group, plain members at any depth and their bounds.
- [x] Renderer: only root groups sit in a plane. `GroupView` renders nested groups inside their parent, each with its own transform about its pivot within its members' combined bounds. One-level groups render as before, so the renderer identity is unchanged.
- [x] Preflight carries a layer's points through every group around it, innermost first, and multiplies their opacities. Plane, world membership and composition ordering use the root group. The compiler's canvas check puts every descendant of a world root group in the world.
- [x] Contrast: a layer carried by a moving, displaced or emphasized nested group reports `CONTRAST_UNVERIFIED`. A still skeleton is measured. Paint order follows each nested stacking context.
- [x] Joint unit test with the renderer's own math: body → upper arm (shoulder pivot) → forearm (elbow pivot) → hand. The body leans and shifts, then the arm lifts, then the elbow bends. Over frames 0–40, shoulder, elbow and wrist each stay within 1 design pixel of the same joint as seen from the parent part. Turning the body moves the hand more than 30 pixels. Lifting the arm leaves the shoulder still and raises the hand more than 200 pixels. Bending the elbow leaves the shoulder and the upper arm's elbow still and moves the hand more than 50 pixels.
- [x] Manual check: a faceless SVG character with four nested parts, built from separate upper arm, forearm and hand artwork, leans, lifts its arm and bends its elbow (build `5c76d357e282-2d53a500-204`, 90 frames at 540×960). At phone size and in a 2.5× crop of the final bent pose, the shoulder and elbow show no gap. Rounded, overlapping joint ends cover the seam at every angle. The story profile's default image corner radius exceeded half the thin forearm's height (`IMAGE_MASK_INVALID`), so the parts set `cornerRadius: 0`. The guide now says so.
- [x] `authoring.md` adds *Skeletons* and states that the root group sets the plane. `spec.md` drops "single-level groups".

### Swap poses on one layer — acceptance (2026-11-09)

- [x] `swap` beat: an image layer shows `params.assetId` from the beat's start frame and keeps its frame, fit, crop and pivot. It targets image layers only. Two swaps of one layer within a frame report `MOTION_PROPERTY_OVERLAP`. The check gives a swap a one-frame window whatever its `durationMs`, so swaps a frame apart are accepted. An audio asset reports `SWAP_ASSET_INVALID`, and so does a pose of a cropped layer with a different pixel size. An undeclared pose reports `ASSET_UNDECLARED`.
- [x] Swapped assets enter the scene render key, the production asset check and scoped-preview readiness, so replacing a pose file re-renders its scene. Composition paint bounds a swapping layer by the union of its poses, and the composition quality check reads the pose shown at each frame. The capability registry lists `swap`.
- [x] `stepFps: 12 | 15` on any layer or group reads its motion at the start of each drawing. At 30 fps, 15 holds each pose for two frames and 12 gives 12 changes a second, and the held pose stays on the clock. Without it, motion is unchanged.
- [x] Manual check: one Raka image layer with three SVG poses (sitting, holding a phone, head down), swapping at 1.0 s and 2.2 s while it drifts with `stepFps: 15` (build `853f1993b2a5-c043df8b-411`). Frames 29/30 and 65/66 show each change on the swap frame, replacing the three layers the raster test needed. The figure's horizontal centroid over frames 0–11 reads 269.97, 269.97, 270.43, 270.43, 270.79, 270.79, …, so it moves on twos. A guarded edit moved the second swap to 1.8 s (build `5c69ede61ad0-f3466ba9-5ec`, change at frame 54), and `undo` restored source revision `7d44cd02ea6cca53d08e9b9d7296e1b96bc70aa121efec4430a04b8cc9faea35`.
- [x] `authoring.md` describes `swap` and `stepFps` under *Nearly still characters*. No renderer identity bump: only projects that use the new beat or field change.

### Repeat an idle beat — acceptance (2026-11-09)

- [x] Schema: optional `repeat: {intervalMs, untilMs}` on every beat, both positive whole milliseconds. A repeat with a zero interval is refused.
- [x] Compile expands each repeat before any other check reads the scene (`expandBeatRepeats` in `compile-draft.ts`). Copy k starts k × `intervalMs` after the beat's resolved start and is kept while it ends by `untilMs` on the scene clock. Copies take the ids `<id>-2`, `<id>-3`, … and keep the beat's action, target, duration and parameters. A phrase-anchored beat's copies keep the anchor with the offset shifted, so they move with the measured phrase. The renderer, preflight and render keys see only ordinary beats, so the renderer is unchanged and has no identity bump.
- [x] Overlap rules apply to the expanded beats. Copies of one repeat are always checked against each other, whatever the action, so an `emphasize` whose interval is shorter than the beat reports `MOTION_PROPERTY_OVERLAP`. That case is reported once per repeat, names the overlapping copy ids and suggests the shortest interval that clears every copy after frame rounding. A copy that overlaps another beat is reported as before. Every diagnostic on a copy points at the source beat's path. A derived id that is already taken and more than 200 copies (`MAX_BEAT_REPEATS`) report `BEAT_REPEAT_INVALID`; a repeat with no room for a copy warns `BEAT_REPEAT_EMPTY` and plays once. These codes are additions, not substitutions for a code the plan named.
- [x] Manual check on macOS (Node 24.20.0, Google Chrome 156, FFmpeg 7.1.1): a faceless SVG figure on `story@0.1.0` with one `emphasize` (scale 1.03, 1200 ms) repeating every 1400 ms until 9000 ms in a 9-second scene, pivot at the feet. `validate --stage plan --json` passed with no issues. Build `6395c0759e07-308bcd41-e1d` (270 frames at 540×960, 30 fps) lists `breath` … `breath-6` in its frame strip at frames 24, 66, 108, 150, 192 and 234. Measured over all 270 frames, the head rises about 10 draft pixels and peaks at exactly those frames, 42 frames (1400 ms) apart, while the feet stay on draft row 645. With `intervalMs` 1000 the plan fails with one `MOTION_PROPERTY_OVERLAP` naming `breath-2` and `breath` and suggesting 1198 ms; 1197 ms still fails on `breath-7` and 1198 ms passes. After the diagnostics were reduced to one report per repeat, the branch's final build `6395c0759e07-ce52a5ea-d6d` decoded the same 270 frames as the first build.
- [x] `outline` shows a beat's `repeat`. `authoring.md` rewrites *Breath* around `repeat` and a feet pivot and adds *Idle loops* (blinking reveal and exit, swaying transforms, falling `follow`). `spec.md` records that the repeater is reopened only as this compile-time expansion.
- [x] Focused coverage in `compile-draft-repeat.test.ts`: expansion ids and frames, the single overlap report and its boundary, a copy against another beat, a blinking reveal and exit, anchored copies, id clash, copy limit, empty repeat, schema and render key, and a scene without repeats.
- [x] Regression found by the current-techniques guide fresh-author trial (2026-11-09): compile hashed the expanded source, so a project that uses `repeat` reported a `sourceRevision` that differed from its revision id and from `outline`'s `currentRevision`. `status` then always showed `working-copy-differs`, and the documented `--expect <sourceRevision>` failed with `REVISION_CONFLICT`. Compile now hashes the source as authored. On a copy of the trial project, `status` reports the same id for both and `in-sync`. A regression test pins the hash to the authored source. Projects without `repeat` were never affected.

### Story profile 0.2.0 with a faceless rig — acceptance (2026-11-09)

- [x] Rig: an original faceless figure in side view, drawn as path layers (rounded capsules with an ink outline) in nested groups: figure (pivot at the feet) → upper body (hips) → arm (shoulder) → forearm (elbow) → hand, and figure → leg (hip) → lower leg (knee). Every part shares one 400 × 800 rig frame, so each joint pivot is its rig coordinate. `library/characters/story/rig.mjs` builds the layers, mirrors the figure to face left, and holds eight standard poses as group rotations: stand, walk, sit, hold-phone, head-down, point, hand-on-head and hug. `skills/naraframe/characters.md` (*Story rig*) gives the same table for authors.
- [x] Catalog `story` 0.2.0 adds `phone-glow` (a seated figure lit by a phone; the screen `swap`s and a message card tells the story) and `porch-light` (the figure stands in a doorway, phone in the far hand; a lamp `swap`s on and its light reveals). Both use pivots, nested groups, `swap` and a repeated breath. `skin`, `hair`, `shirt` and `pants` are pattern parameters that point at the part fills. Nine original SVG props (phone, two screens, cool and warm light that fade out inside the artwork, lamp off and on, door, window) join the catalog. The four 0.1.0 patterns are unchanged, and `author-patterns.mjs` regenerates the 0.2.0 patterns without touching them.
- [x] Profile `story` is 0.2.0; its direction adds one paragraph on the nearly still rig. The `naraframe-story` wrapper selects 0.2.0 and names the new pair.
- [x] Fix found on the way: `library stage` rebound catalog asset ids only in a scene's visual, so a pattern's `swap` beat kept the catalog id and failed with `ASSET_UNDECLARED`. Staging now rebinds `assetId` in beats too. `story-rig.test.ts` fails without the fix.
- [x] Two silent briefs in the nearly still style, built with the CLI (`library stage` → guarded `edit`, then hand-authored rig shots), each passing `validate --stage plan` with only variety suggestions (`SINGLE_TRANSITION_TYPE`, `MOTION_REPETITION`, `VIEWPOINT_STATIC`, left as deliberate cuts on a fixed viewpoint):
  - *Late Pickup* (screen, then light; 10.6 s): `phone-glow` with "Dad / I'm outside." → cut to standing in the doorway (`porch-light`), lamp on, pointing → a taller figure in green (same rig, different colours, facing left) hugs the child under the same lamp. Scoped builds `24450c4ce7a6-1dde8802-974`, `5c94ff3f5b39-894b2c1c-687`, `6ef4b45b00f5-cb6dad78-cd7`; full build `609c7cebfa60-528323f4-6be`.
  - *Not This Year* (screen, dark, dawn; 13.4 s): `phone-glow` with "Admissions / Sorry. Not this year." in yellow → cut to the same framing, head down, the screen swaps dark and its light exits → standing at the window, hand on head → morning light rises on the wall and the figure walks to the door (`stepFps: 12`, legs as repeated transforms). Scoped builds `6eb80f4cfa62-d67600fc-278`, `2714eff07fab-8f20db56-fa6`, `dc05c2116a03-04b88bde-420`, `4df1156b0ddc-0acd1f42-7c8`; full build `2aa537a62e2b-81d08458-b87`.
- [x] Phone-size check: 2× crops of the elbow, shoulder and knee in hold-phone, point, hug and walk frames show no joint gaps; the overlapping round ends cover every seam. Two problems found and fixed during review: navy hair vanished against the night room (default hair is now dark brown), and the dawn shot first showed the night window's moon. Both previews draw only `DRAFT • NO AUDIO` and on-screen text.
- [x] A colour parameter recolours the figure without new artwork: a unit test stages `porch-light` twice with different `shirt` values; torso and sleeves change and the project's asset hashes are identical.
- [x] Pinned 0.1.0: the idle-repeat `story@0.1.0` project was revised with the faceless-rig CLI (staging `note-gust@0.1.0` through a guarded edit). `profile.lock.json` stayed byte-identical (SHA-256 `bea99c38…`), and build `4faf0782c77d-b088955a-344` rendered. A unit test repeats this with a 0.1.0 profile copy.
- [x] Engine finding: a layer whose id equals its scene's id makes beats on that layer target the whole scene. The first `phone-glow` draft had a text layer `message` in a scene the author named `message`, so the scene stayed hidden until the card's reveal. The pattern now uses `card-sender` and `card-message`. The check itself is recorded below.
- [x] Owner review: the two full previews and their key-frame strips were sent to Fatih, who approved merging the faceless rig in chat on 2026-11-09.

### Stickman Ink 0.2.0 with a jointed ink rig — acceptance (2026-11-09)

Fatih added the jointed ink rig to 0.4.0 on 2026-11-09 while the 0.4.0 release candidate waited for npm publication, because it applies the same joint technique to another character. The release candidate is rebuilt after it.

- [x] Rig: `library/characters/stickman-ink/rig.mjs` builds an original ink stick figure in side view from stroke-only path layers (7-unit round-capped lines in a 200 × 400 rig frame) in the same nested groups as the Story rig. The head is an image layer, `kid-face`, inside the neck group; four original faces (`head-calm`, `head-alarm`, `head-effort`, `head-glad`) swap on it. Eight poses (stand, walk, notice, reach, grip, pull, cheer, crouch) are group rotations, and `dropFor` puts the lower foot on the floor line for bent legs. `armsFor` solves two-bone inverse kinematics so a hand stays on a fixed point for any lean.
- [x] Catalog `stickman-ink` 0.2.0 adds `ink-heave` (a braced pull: anticipation forward, a lean back past the mark and a settle, with both hands held on the rope by `armsFor`, the rope shortened by a `draw` beat while a `crate` slides in, and the face swapped to effort) and `ink-cheer` (the face swaps to relief, arms go up past their mark and settle, a hop, and a repeated breath). Both take `title` and `note`. The three 0.1.0 patterns and their assets are unchanged. Profile `stickman-ink` is 0.2.0 with one direction paragraph; the wrapper and `characters.md` (*Stickman rig*, with its pose table) describe the rig.
- [x] Defect found on the way, also in the faceless rig: a `transform` beat's rotation is added to a group's static `transform.rotationDeg`, as the renderer has always done, but the faceless-rig generator and guide treated beat values as absolute angles. In `phone-glow` the head only rose to 16° instead of −4°, and in *Not This Year* the walk's strides were lopsided; the Stickman pull lost its hands from the rope. Both rig scripts now export `turnTo`, both generators write beats as the difference from the static angle, and `authoring.md` and *Story rig* state the rule with an example. Re-rendered *Late Pickup* (`8527d099cbf5-d00fd9ef-4b5`) shows the head lift, and *Not This Year* (`39df866d9eb1-300f2ee1-21b`) shows alternating strides.
- [x] Silent brief *The Stuck Crate* (10.2 s): a hand-authored shot from the rig (the figure walks in with repeated leg beats, stops, its face swaps to alarm and it leans toward a crate stuck at the end of a slack rope) → `ink-heave` → `ink-cheer`, staged with `library stage` and guarded `edit`. Plan validation reports only the profile's 15-second duration recommendation and variety suggestions. Full build `8cca9348aa0a-79550966-64d` (306 frames at 540×960): the hands stay on the rope through the pull, the crate arrives as the rope shortens, and the cheer reads at phone size, muted. 2× crops of the shoulder, elbow and hip in the pull and the cheer show the lines meeting without gaps.
- [x] The new id check caught the faceless-rig brief's scene `window`, which held a layer `window` (no beat targeted it); the scene is now `at-window`.
- [x] Coverage: `stickman-rig.test.ts` checks that `armsFor` keeps the hand within 0.5 rig units of the rope at four leans, that `ink-heave` stages with its face swap rebound and its nested groups, and that a pinned `stickman-ink@0.1.0` project imports `ink-grip-pull` with its lock byte-identical.
- [x] Owner review: *The Stuck Crate*, its key-frame strip and the two re-rendered Story briefs were sent to Fatih, who approved merging the jointed ink rig in chat on 2026-11-09.

### Layer and scene id collision (2026-11-09)

Fatih asked on 2026-11-09 to handle the faceless-rig finding in the same session and chose the rule in chat: a compile warning, and an error only for new library imports.

- [x] Reproducer and reach: a beat's `targetId` resolves to the scene before any layer. No repository project, fixture or catalog has a colliding layer. Fatih's archived TutorLog promo (`NaraFrame-archive/2026-10-13/work/tutorlog-promo`) and eight production-pilot copies do: scene `cta` holds text layer `cta`, and `reveal-cta` was meant for the text but hid the whole CTA scene until 400 ms. An error would stop those projects compiling, so the check is a warning and their frames do not change.
- [x] Compile reports `LAYER_ID_IS_SCENE_ID` (warning) on the layer's `id`, naming the beats that act on the whole scene, or saying the layer can never be targeted when none do. A copy of the TutorLog project validates with that warning.
- [x] `library stage` refuses a new import whose scene id equals a layer id in the parameterized pattern (`LIBRARY_SCENE_ID_CONFLICT`, suggesting `<scene>-shot`). Pinned regenerations and explicit updates of an existing instance are not refused. The check caught the faceless-rig pinned-project test, which had staged `note-gust` (layer `gust`) into scene `gust`; that test now uses `gust-shot`. The faceless-rig manual check of the pinned 0.1.0 project used the same scene id, so its `gust` scene was revealed and exited as a whole; its lock result is unaffected.
- [x] Guidance: `authoring.md` (next to scene-targeted beats) and `characters.md` (*Story rig*) name both codes.
- [x] Coverage: `compile-draft-layer-ids.test.ts` (warning with beats, without beats, none for distinct ids) and a refused rig import in `story-rig.test.ts`.

### Release 0.4.0 acceptance (2026-11-09)

Fatih asked on 2026-11-09 to finish the remaining 0.4.0 work and bring it to release, with Studio and the loose findings outside 0.4.0, and then added the jointed ink rig before publication. The candidate below is rebuilt on top of it.

- [x] Version: engine, skill `engine.json`, plugin metadata and packer move to `0.4.0`; README, guide and the spec's style table name `naraframe@0.4.0`. No second renderer identity bump: the re-show fix moved it to `naraframe-draft/14`, and the pivot-through-jointed-ink tasks change only projects that use their new fields or new catalog versions.
- [x] Gates on Node 24.20.0 and pnpm 12.3.4, with the jointed ink rig included: `pnpm verify` passed Biome, typecheck, build, 415 unit and 617 integration tests. The first pre-jointed-ink run failed two launcher tests whose fake "changed engine" version was `0.4.0`, now the real one; they use `0.5.0`. The serial `pnpm test:e2e` passed 24/24 before the jointed ink rig (1,055 s). With the jointed ink rig it passed 23/24 (1,070 s): `owner-flow` stopped when one render subprocess exceeded the test's 120 s limit at a load average near 6.5, with no assertion failing. Run alone it passed in 108.8 s. The failure log is kept with the 0.4.0 release evidence; no Chrome process remained after either run.
- [x] Upgrade from 0.3.0, rendered with the 0.3.0 release build (`c2aec80`, `naraframe-draft/13`) and this candidate (`/14`):
  - A `story@0.1.0` project and a `stickman-ink@0.1.0` project made by the 0.3.0 CLI (`note-gust` + `note-catch`, 228 frames; `ink-grip-pull` + `ink-release`, 222 frames) decoded identical frames.
  - `samples/krakatau-draft` (540 frames) was identical in the first comparison. In the second, one candidate run differed inside its focus and emphasize window, up to 20 grey levels at about 120 pixels, while a second candidate run matched the 0.3.0 render there and differed from it at frame 280 instead. `project-general-explainer` showed the same kind of variation inside a focus push over a media image, and two renders on the same engine differed there on either version. These are run-to-run rasterization differences in scaled camera windows, not a version difference; frame-identity checks on such windows need tolerance or repeated runs. H.264 carries each difference until the next keyframe, so whole frame ranges hash differently.
  - Guarded edits of the 0.3.0 story and stickman projects with the candidate kept both `profile.lock.json` files byte-identical (`bea99c38…`, `df4a88ef…`), rendered, and `status` reported `in-sync`.
- [x] Candidate: `node scripts/pack-engine.mjs --registry` produced `naraframe-0.4.0.tgz` (`engines.node >=22`) with SHA-256 `24ece053e28556208a563fbb05bd3491e64bf26ca1a3d6dc39580dec62211df6`; packing twice gave identical bytes, and the evidence-only plan edit after it does not enter the package.
- [x] Clean install: the tarball installed into an empty workspace with `npm install`; the installed binary reported `0.4.0` and `naraframe-draft/14`, and `doctor` passed all eight checks. `install-skill.mjs` installed `naraframe`, `naraframe-story` and `naraframe-stickman` for Claude at project scope. Through the installed launcher, `story@0.2.0` with `phone-glow@0.2.0` reached scoped build `b0fb91e72da3-9a42ca79-cf9`, and `stickman-ink@0.2.0` with `ink-heave@0.2.0` reached `e5eb38e7fd65-68dceb17-2b1`; both validated with only the profile duration warning and reported `in-sync`.
- [x] Publication (2026-11-09): Fatih authorized publishing in chat and approved npm's web login and the publish two-factor prompt with his security key in Chrome. `npm publish` of the candidate made [`naraframe@0.4.0`](https://www.npmjs.com/package/naraframe/v/0.4.0) the `latest` tag. The registry tarball's SHA-256 is `24ece053e28556208a563fbb05bd3491e64bf26ca1a3d6dc39580dec62211df6`, byte-identical to the candidate, and matches its `sha512` integrity. A fresh registry install on Node 23.10.0 reported `0.4.0` and `naraframe-draft/14`, passed all eight `doctor` checks, installed the three skills, and reached scoped story and stickman previews (`b0fb91e72da3-1a95d490-4d5`, `e5eb38e7fd65-aca79f35-1bf`).

### English-first README review candidate

Fatih authorized the English README visuals followed by frame repeatability. The candidate replaces the Quick start hero, Editorial tile, workflow diagram, storyboard excerpt, and series comparison. The English example session follows the same popcorn episode. The gallery and chooser use the existing profile names.

| README asset path under `docs/assets/readme/` | Source revision | NaraFrame preview build |
|---|---|---|
| `hero.png`, `storyboard.png`, and the warm half of `two-looks.png` | `8df7d66fc27aec67b460183626177108885fa77c6b3826a74790553847c07f2b` | `bfc450e9abff-a584eed9-5b7` |
| `flow.png` | `3cc11a12aae2b178983fb87714d3c33e40aa5480a8b5b09f307717c2f894747d` | `7e66f87684ef-a66ffcb1-4ed` |
| `profiles/current-issues.webp` | `9ff3263f3f6ea97d2a0a9380ae4d03136c31bfb749fb722b20201abfb92b0ba2` | `2502a44f6c56-9ab607fc-609` |
| Night Lab half of `two-looks.png` | `c4b54348d88c8a0850df88b88ebe5b7a0ba7a87b189bb51dff645453c0734c49` | `fe95af209107-d866c51f-415` |

All four source revisions passed plan validation and their full silent drafts decoded with zero frame-integrity outliers. The first and second popcorn looks share byte-identical scene and media sources. The CLI dry run and apply used the same local Night Lab profile after a guarded edit removed the episode palette override. The storyboard is a six-cell excerpt from the engine output. The gallery animation and stills crop the draft footer for the README. Verified 41 local image, link, and anchor references. The side-by-side review and render receipts are in the local `n2-readme-review` evidence folder.

With the ignored local narrated sample present, `pnpm verify` passed Biome, typecheck, build, 415 unit tests, and 617 integration tests. The first worktree run reported 14 missing-fixture failures.

Fatih approved the before-and-after visual review in chat on 2026-11-10 and authorized merging [PR #104](https://github.com/fatlhr/NaraFrame/pull/104) before starting frame repeatability. The npm README follows the next authorized release.

### Frame repeatability

Run the built CLI with `preview PROJECT --draft --resolution 540 --rerender --json` three times per fixture. Compare corresponding decoded video samples at 540×960 and 30 fps. Keep audio, the source revision and the assembly key fixed. Use distinct build IDs and require a passing frame-integrity report from each build.

| Fixture | Frames per build | Build IDs | Differing frames by pair (1–2 / 1–3 / 2–3) | Zero-based range that differed |
|---|---:|---|---|---|
| `test-fixtures/project-general-explainer` | 560 | `1df25034762a-77c990c2-fd7`, `1df25034762a-413fc058-09e`, `1df25034762a-c15bf9db-68e` | 84 / 84 / 0 | 101–184 |
| `samples/krakatau-draft` | 540 | `dc3175e7e2b1-9775bc42-fa7`, `dc3175e7e2b1-8e5ee152-421`, `dc3175e7e2b1-513e4d28-0b2` | 0 / 45 / 45 | 264–308 |

The 2026-11-10 runs used Node 24.20.0, Remotion 4.0.521, Chrome 156.0.8078.81 and FFmpeg 7.1.1 on arm64 macOS. All six had zero frame-integrity outliers. Comparing the two highest luma-delta frames at 320 pixels wide showed the same readable copy and scene geometry. In the full renders, differences begin within the focus beats and also appear in the following H.264 frames. In the Explainer they stop at the next keyframe, frame 185. A separate three-run Remotion capture of Explainer frames 91–126 reproduced different JPEG buffers at frames 103–104 before H.264 encoding. Three PNG runs for that range matched. This isolates a source of the variation to capture. The probe leaves the exact Chrome rasterization mechanism unresolved.

**Release comparison.** Use `node scripts/check-release-frames.mjs BASE.mp4 CANDIDATE.mp4` on two previews with passing frame-integrity reports. The checker requires matching video format and decoded timestamps, then compares the 8-bit YUV420 samples. It compares exactly by default. For a reviewed focus window, specify `--tolerate=START:END`, using zero-based inclusive start and exclusive end. Include a documented codec tail where the baseline showed one.

For this 540p evidence, the windows are `--tolerate=91:185` for Explainer and `--tolerate=162:309` for Krakatau. Per frame, the luma peak and mean absolute deltas must be at most 48 and 0.25. Each chroma plane must stay at or below 16 and 0.15. Observed maxima across the six pairs were 42 and 0.202 for luma and 13 and 0.115 for chroma. Every frame outside the declared windows must match exactly. Use the exact check first for new fixtures and review any proposed tolerance at their actual resolution. Audio and approvals use their existing checks.

All six pairs pass with the recorded windows. Exact mode rejects the 84 differing Explainer frames. The focused test rejects the one-frame bar corruption and a broad four-level tint even inside a tolerated window. A separate manual control rejects a persistent changed cut. The existing publication guard still rejects the corrupt fixture. The local `n1-frame-repeatability` evidence folder retains the render receipts, decoded frame hashes, raster matrix, capture probe and comparison outputs.

Frame repeatability passed the tolerance route of its acceptance. `pnpm verify` passed Biome, typecheck, build, 415 unit tests and 619 integration tests. The renderer remains `naraframe-draft/14`.

### Motion Explainer visual proof trial

The [reference study](refine-spec.md#13-visual-proof-in-motion-explainer) adds an authoring route under the canonical skill. The editable examples use groups and transforms to regroup numbered tiles, then a shared baseline and equal units to explain a gap.

- [x] Create an empty `general-explainer` project, copy `skills/naraframe/examples/art-direction/visual-proof.json` into its initial `scenes.json`, and run plan validation and a full draft preview. Build `4f857d8df6fe-d634e300-b95` decoded 315 frames at 540×960 with zero frame-integrity outliers. Reviewed the opening, movement, and result in color and grayscale. An early preflight exposed crossing tile labels. Separate travel lanes resolved the collisions.
- [x] Run a guarded copy edit and undo. One scene changed, the profile lock stayed byte-identical, and undo restored revision `743749cbe2c144894c78708fdda668664557c12b1ba5b28aafd6d90accb47a15`.
- [x] Give a fresh author the public skill and CLI and a different brief. Eight illustrated battery cells moved from two rows into four pairs on `general-explainer`. Build `58b07f72ffb6-f93afaee-a92` decoded 192 frames with zero outliers. Four pair-panel spacing warnings remain in that independent draft. The opening, cells, and pair labels stayed readable in the grayscale review.
- [x] Verify the packed engine ships both editable examples and validates them outside the checkout. `pnpm verify` passed Biome, typecheck, build, 415 unit and 620 integration tests.

Fatih approved the visual trial in chat on 2026-11-13 for integration through [PR #106](https://github.com/fatlhr/NaraFrame/pull/106). Local review evidence is in the `explainer-visual-proof` folder.

### Next development candidates — 2026-11-19 (proposed, pending scope decision)

Recorded from the 2026-11-19 code audit. Each is an evidence-backed engine subtask candidate: it opens only with its reproducer, a separate scope approval, and the milestone gate in `AGENTS.md`. The audio-kind candidate was authorized and closed on 2026-11-19; the rest are not started or authorized by this entry.

| Task | Reason | Priority | Complexity | Acceptance |
|---|---|---|---|---|
| **Reject non-audio media in audio roles** | A ready non-PNG asset is treated as usable audio by the soundtrack compiler (`soundtrack.ts`) and by the narration/soundtrack audio preflights, so an SVG (or font) can pass plan and production validation as music or narration and only fail at the export media-stream check. Adopts the refine-spec §11 "Separate validation finding". | P1 · Passed | Low | A ready SVG named as `soundtrack.music.assetId`, as a narration block's audio, or in a `prepared` receipt is refused by `validate --stage plan` and `--stage production` with `SOUNDTRACK_ASSET_NOT_AUDIO` for music/effects or `AUDIO_KIND_INVALID` for narration, never reaching export. The existing export media-stream check is unchanged. |
| **Explicit `--staging-dir` for `library stage` and `audio stage`** | Both commands stage into the system temp folder today; an agent or sandbox that forbids `/tmp` cannot use them. The G1 finding recorded this as a small option. | P3 | Low | `--staging-dir <dir>` writes staging there; `edit --from` still reads the returned path; the default stays the system temp folder; regression. |
| **Disk-headroom signal in `doctor`** | Disk pressure was an observed constraint in several recorded runs; `doctor` checks writability but not free space. | P3 | Low | `doctor --json` reports free space and warns below a small threshold (non-blocking); no hard gate changes. |
| **Schema subset for agents** | Agents still load the full `schema --json` dump (B7 noted the starter does not reliably replace the read); the capability registry already exists and only needs a separate output path. | P3 | Low | A subset flag (e.g. `schema --json --subset capabilities`) returns the registry without the full schema; default output unchanged; contract test. |

**Reject non-audio media closure (2026-11-19).** `isAudioKind` now gates the soundtrack compiler and the narration and soundtrack checks in `validatePlanSource`. Source validation rejects a ready SVG or PNG named as music or an effect with the existing `SOUNDTRACK_ASSET_NOT_AUDIO` code. Narration uses `AUDIO_KIND_INVALID`, including blocks with a prepared receipt. Both CLI validation stages load this validated source first. Valid `mp3`, `wav`, and `m4a` references keep their existing behavior. The final-build preflights skip missing assets, placeholders, and non-audio kinds before probing. Enforcement of the role's kind happens in source validation. Focused integration tests cover all three roles and soundtrack diagnostic paths. The export media-stream check is unchanged.

**Review verification (2026-11-20).** Retained the published soundtrack diagnostic code and added exact artifact/path assertions for SVG and PNG in music and SFX. Prepared narration is covered with a schema-valid receipt. Fourteen public CLI checks rejected the invalid references at both plan and production stages with the expected role-specific code and path. Receipts are retained at `/private/tmp/naraframe-audio-review-cli-3cjvNg/`. On Node 24.20.0 and pnpm 12.3.4, `pnpm verify` passed typecheck, build, 415 unit tests and 631 integration tests. Biome reported the existing non-null assertion warning in `export-schema.ts`.

**Out of scope / not proposed.** Frame repeatability's root-cause investigation is already a recorded candidate in this section. Renderer micro-optimizations stay closed under the bottleneck-fix and render-benchmark owner disposition. Asset re-reads on load are integrity checks, not removable overhead. A generation-key model/seed dimension waits for an authorized external TTS provider. Cross-platform (Windows/Linux) support is a separate owner decision with real platform runs.

## 10. Motion expressiveness and compositing candidates

Recorded on 2026-11-20 after reviewing Fatih's attached 0.5.0 proposal against `45d3898`. This is a documentation and task package. The [proposal review](refine-spec.md#14-motion-and-compositing-proposal-review--2026-11-20) records supported behavior, actual gaps and changes to the proposal. The aim is more readable character acting and richer motion within lightweight custom code. A visual-parity claim needs its own matched-shot evidence. Fatih's 2026-11-20 priority decision puts rendered output first. The first accepted visual release precedes both Studio packages and the P3 convenience tooling backlog.

### Scope and earlier closures

- [x] Audio-kind validation is delivered through [#112](https://github.com/fatlhr/NaraFrame/pull/112). Reuse the recorded plan/production and prepared-narration checks.
- [x] The [English-first README refresh](#english-first-readme-review-candidate) and the [frame-repeatability tolerance route](#frame-repeatability) have recorded closures. Extra motion tasks retain the existing source/build integrity and corruption checks.
- [ ] Each proposed implementation package receives its own scope approval after the earlier-milestone audit. Previously closed spring/stagger capabilities need an explicit bounded reopening within that approval. The proposal's draft owner-decision paragraph does not change the recorded dispositions.

### Ordered task register

| Task | Priority / status | Work and dependency | Inspectable acceptance |
|---|---|---|---|
| Establish the acting and motion baseline | P0 · Closed (`CLOSED_ACCEPTED_LIMIT` on raster comparison; Chart Story observed locally) | First package. Use the approved two-arm *The Spare Boot* project and its existing 2.9 s `boot-stops-door` close-up as the prop-settle case. Define the visual problem, then author anticipation, counterbalance, follow-through and holds through existing groups, pivots, transforms and repeats. Verify concurrent x/y, scale and rotation with the current engine. | Keep the first source and an English before/after review of 6–11 s. Match the brief, aspect ratio and duration between the NaraFrame before/after. Use the official [Chart Story preview](https://hyperframes.heygen.com/catalog/components/chart-story) for reveal rhythm, callout arrival and settle. Its chart subject limits comparison to those motion qualities. Record observed differences and any aspects the reference cannot establish. At phone size, both arms, shoulder/head connections, hand/prop contact and shot-to-shot pose carry are clear. Verify one guarded edit and undo. Owner review records which movement still needs engine support. |
| Add expressive easing and deterministic spring | P1 · Implemented in source | After the baseline and scope approval. Add `expo-out`, `back-out`, `anticipate` and a bounded spring preset using pure TypeScript evaluated from frame time. Share new math through a browser-safe core entry with renderer and preflight. Define exact terminal behavior and valid scale/opacity domains. Preserve existing preset behavior. | The prop lands with readable overshoot and settles. A rig reach demonstrates the curve on a second subject. Numeric state is identical under forward, reverse and shuffled seek. Preflight samples overshoot extrema. Existing curves and same-property conflict regressions pass. |
| Package character follow-through | P1 · Accepted (source build) | After the baseline and any demonstrated easing dependency. Extend the existing story and stickman authoring/catalog route with parameterized breath, head/torso lead-lag and two-arm counterbalance. Prefer expansion into ordinary beats. Use a new pinned catalog/profile version when assets or motion language change. | Two briefs show intentional follow-through at 30 fps with no detached head or limbs. Held hands stay on props and feet stay planted during an in-place lean. One breath can be adjusted or disabled through ordinary revision. Existing pinned 0.2.0 projects resolve their original resources. |
| Add an explicit additive camera contribution | P1 · Proposed | After the easing package and a reproducer where the current sequential camera cannot express the shot. Evaluate the existing base camera first, then a bounded time-derived x/y/zoom contribution. Specify world versus screen units, zoom composition and final bounds for preflight, parallax and billboards. | A slow push continues through a short accent move and returns to its base trajectory. Overlay labels remain readable. Validate shuffled numeric samples, full/scoped previews and final export. Include a slow-pan review if matrix rounding is proposed. |
| Add depth blur and light compositing | P1 · Proposed | After scope approval using a concrete layered scene. Start with bounded blur/brightness on illustration layers and multiply/screen blends with an explicit compositing boundary. Reuse existing image/path assets. Define design-pixel blur scaling for 540p/1080p and include effect inputs in render keys. | A foreground/background focus change and a light crossing a dressed character visibly couple the layers. Full composite review checks occlusion, halos, text contrast and safe zones at both resolutions. Unsupported text/effect checks report their coverage. Compare capture cost with the same scene before effects. Temporal motion blur remains a separate capture proposal. |
| Composite an opt-in scene overlap | P1 · Proposed | After the baseline and separate boundary scope. Begin with one dissolve that draws both neighbouring scenes using bounded handles around the seam. Define handle sampling and drawing order while retaining the compiled episode duration, narration, captions and SFX times. Keep the existing transition route compatible. | Review before/middle/after seam frames in full and scoped previews, including first/last and short-scene limits. Both scenes are visible at the midpoint, with no blank frame, duplicate caption or audio shift. Keys include both boundary dependencies. An edited seam invalidates its dependent preview. |
| Prototype foot-locked locomotion | P2 · Conditional | After accepted character follow-through and a separate walking brief. Define planted versus swing foot, stride from travelled distance, bend direction and prop constraints. Try a small authoring helper or trusted recipe before choosing a reusable engine primitive. | A dressed two-arm character walks, stops and turns on two travel distances. Frame strips measure the planted foot in world coordinates and show no skating, flipped joint or hand/prop separation. A readable silent short receives owner review before catalog promotion. |
| Prepare a motion release and new examples | P2 · Proposed | After the accepted visual package. Choose the release version from the features delivered. Update wrappers, capability docs and new English examples per style. Use the existing clean-install and pinned-project upgrade gates. Runtime identity follows actual pixel-semantic changes. | `pnpm verify`, scheduled `pnpm test:e2e`, clean install, guarded edit/undo and old-project compatibility pass. README lists accepted features with owner-approved examples. Publication receives its own authorization. |

### Baseline handoff

The editable baseline is `/Users/fatih/.codex/visualizations/2026/11/05/01a1ac90-1f4e-7611-8999-fc5db593b215/story-boot-pilot/two-arm-project/`. Preserve it and author the revision in a sibling project. The before video is `the-spare-boot-two-arms.mp4` in the parent folder. Use `boot-stops-door` for contact, compression, rebound and settle, together with the wide shots for acting and continuity. The close-up occupies 3.4–6.3 s of the episode.

No HyperFrames character MP4 was supplied for this task. The [Chart Story source](https://github.com/heygen-com/hyperframes/blob/9701f4bbf3d1ef41753dcf5613fead937e1edf2c/registry/components/chart-story/README.md) and official preview provide the initial external motion reference. Record the source and the observed timing in the baseline report. Set up a separate HyperFrames render only for an approved matched-subject comparison.

Planning lives in the existing worktree `/Users/fatih/.codex/worktrees/composition-quality-closure/NaraFrame` on `docs/motion-compositing-proposal`. Integrate the reviewed documentation through its own PR before starting implementation on a task branch from current main. Reuse this worktree for the baseline branch and preserve the unrelated working changes in the main checkout.

### Establish the acting and motion baseline — execution plan

Proposed execution scope (2026-11-20): author the prop-settle shot on the approved two-arm *The Spare Boot* project using existing engine features, compare NaraFrame before/after on the same brief, aspect ratio and duration, and use the official HyperFrames Chart Story preview for reveal rhythm, callout arrival and settle. The close-up `boot-stops-door` (2.9 s, episode 3.4–6.3 s) is the measured case. Its acting context comes from the neighbouring wide shots. Chart Story supplies a reference for rhythm and settle. This section prepares the baseline package for approval.

Baseline scene structure (revision `715a4a8b…`): `boot-stops-door` already carries `door-hits-the-boot` (0–500 ms), `boot-compresses` (430–605 ms, `x` −6, `rotationDeg` −6, `scale` 0.96), `boot-grips` (605–840 ms), `door-bounces` (500–645 ms, `x` −26), `door-settles` (645–825 ms, `x` −32), then the kitten peek from 1030 ms. Review the existing rebound and independently timed door/shoe motion before choosing a revision. Transforms keep their settled pose, so a held pose is an interval without another write to its motion properties. Record a specific visible weakness from the rendered shot.

- [x] Copy `two-arm-project` to a sibling revision project and preserve the original. Record its source revision, profile lock and baseline artifact paths.
- [x] Run `validate PROJECT --stage plan --json` on the copy.
- [ ] Render the baseline with `preview PROJECT --draft --resolution 540 --json` and `preview PROJECT --draft --scene boot-stops-door --resolution 540 --json`. Review source timing, geometry and motion against `the-spare-boot-two-arms.mp4`. A scoped draft starts at zero and has its own label. Use the recorded release comparison procedure for raster differences between comparable full renders, retaining exact-first results and any reviewed tolerance.
- [x] Write the visual problem statement: door contact, shoe compression, rebound and settle, and what reads weakly at phone size.
- [x] Author the revision with existing groups, pivots, transforms and repeats. Try anticipation, far-arm counterbalance and a two-stage overshoot/return where they clarify the action. Reserve a held settle interval and synchronize door/shoe contact. Carry any revised wide-shot pose across the cuts. Keep the same brief, 540×960, 30 fps, 330 frames and silent audio.
- [x] In an editable diagnostic copy, put translation, scale and rotation on separate overlapping transform beats on the same target, each writing only its own properties. Check values during the overlap and after settle. Keep the existing rejection for overlapping writes to the same property. The combined `boot-compresses` beat alone does not exercise independent concurrent beats. Record any component reset or conflict.
- [x] Render the after full and scoped draft; `inspect --frames` on contact, compression, rebound and settle.
- [x] Compare before/after at phone size and record differences in acting, motion rhythm, depth and seams.
- [x] Record the Chart Story reference's observed reveal rhythm, callout arrival and settle timing, and note that its chart subject cannot establish character-acting parity.

**Baseline closure — 2026-11-28 (owner decision).** Fatih approved closing the baseline and starting `Package character follow-through`:
- **Raster comparison (`CLOSED_ACCEPTED_LIMIT`, 2026-11-28):** Controlled tests on `two-arm-baseline` (Chrome `158.0.8127.37`, FFmpeg `7.1.1`) confirmed `libx264` is 100% deterministic given identical inputs (`0/330` differing frames for both default multi-thread and `-threads 1`), whereas Chrome GPU capture varied on `36/36` raw PNGs (`0..35`) and `262/330` frames across full H.264 renders (`e272a975e6f4-155282a7-a04` vs `e272a975e6f4-68f36c5c-971`, both `0` frame-integrity outliers). Software ANGLE (`gl: "swangle"`) eliminated raw PNG drift on `0..35` (`0/36`) and kept frames `0..166` identical, but still diverged on `115/330` frames in full JPEG renders (~62–65 s, 2.3× slower) and `249/330` in `swangle` + PNG. No renderer flag change is adopted; visual 540p output and `neighbour-outlier/1` integrity checks remain authoritative, while exact byte-level full-MP4 repeatability across animated SVG/transform scenes remains a retained limit.
- **Chart Story reference (observed locally, 2026-11-28):** The live web player at `https://hyperframes.heygen.com/catalog/components/chart-story` stayed solid black across all four modes (`0:05`). Rendering the pinned `chart-story.html` template (`9701f4bbf3d1ef41753dcf5613fead937e1edf2c`) locally with GSAP `3.14.2` across 12 timestamps (`0.00–4.70 s`) visually verified: stage entry `0.00–0.50 s`, baseline draw `0.15–0.65 s`, staggered bar build `0.55–2.15 s` (`power3.out`), `0.20 s` breath before callout, callout chip pop `2.35–3.05 s` (`back.out(1.7)` + per-frame number roll landing on exact `64%` at `3.05 s`), and `HOLD` (`3.30–5.00 s`) with a `1.40 s` gentle drift followed by `0.30 s` stillness. Its data-chart subject does not establish character-acting parity.
- [x] One guarded edit and `undo`; confirm the profile lock stays byte-identical and `status` returns `in-sync`.
- [x] Owner review; record accepted improvements and any remaining engine need with a reproducer. Piecewise transforms can already author anticipation and overshoot. Evaluate whether a new curve improves authoring or the result from the actual evidence.

### Baseline review and corrections — 2026-11-21

Fatih accepted `baseline-review/reviewer-comparison.mp4` on 2026-11-21: “Ya, terima revisi visual”. The original project remains at `715a4a8b…`; submitted revision `1e8f855e…` was corrected to `9f079f50…`. Only the contact shot's beats changed. The claimed 850–1030 ms hold originally still contained movement until 970 ms. Boot settle now runs 750–850 ms, compiling to local frames 23–26; both props hold over frames 26–30 before reveal at 31. The original slow camera push continues. Keep the piecewise compression/overshoot/return; one `back-out` is not an equivalent replacement.

Full build `f5353ace2b24-08e9cb91-3c4` and the 87-frame scoped build pass frame integrity. Independent channels and shuffled numeric samples pass; a same-channel collision is rejected. Guarded edit and undo restore the source, with profile lock SHA-256 `fc894ef1faf74369513c62368017d62cd7b5003c29222222e2a939fc9579d34f`. Matching full-preview selection restores both source `in-sync` and preview `current`. The raw receipts remain in `/Users/fatih/.codex/visualizations/2026/11/05/01a1ac90-1f4e-7611-8999-fc5db593b215/story-boot-pilot/baseline-review/`.

**Retained unresolved QA.** Historical exact comparison fails on 257/330 frames; a same-Chrome `.79` control fails on 253/330, so the older `.51` browser alone is not an explanation. Two corrected full renders match exactly, four PNG/JPEG still samples repeat exactly, but two full PNG-capture probes also differ. No capture-format change is justified. See `reviewer-release-exact.json`, `same-runtime-exact.json`, `baseline-current-runtime-exact.json`, `control-png-comparison.json`, `control-jpeg-comparison.json` and `control-png-full-comparison.json`. Full-render variability remains unresolved. The official Chart Story preview stayed black; pinned HTML/README timings are source evidence only. Neither outstanding checklist item is marked passed or owner-closed. Following Fatih's product direction below, investigation stopped at the baseline handoff.

### Deliver reusable prop contact through the library

Fatih required work to improve NaraFrame itself, rather than end in research documents. This delivery packages the accepted baseline within its existing authoring scope. It does not add a new renderer contract or claim closure of the retained QA findings.

- [x] Add `library/characters/story-prop-contact/catalog.json`: `place-prop`, `prop-braces`, `let-them-in` at `0.1.0`, with the approved dressed two-arm stickman, original local SVG assets and editable `prop` / `note` parameters. Use the same `boot` or `crate` across all three shots.
- [x] Add dependency-free `library/motion/impact-settle.mjs` and the catalog author script. Expand configurable target IDs, FPS, contact frame and hold length into ordinary frame-aligned beats. Existing profile/catalog versions remain unchanged.
- [x] Route the available source-build patterns from `/naraframe-story`. Runnable entry: `pnpm naraframe library stage PROJECT --from library/characters/story-prop-contact/catalog.json --pattern prop-braces --version 0.1.0 --instance contact --scene prop-braces --params PARAMS.json --json`, with `{"prop":"boot","note":"The prop holds the door open."}`. Apply its returned staging through `edit --expect`; follow the same route for the opening and payoff patterns.
- [x] Import all three shots into clean `boot-final` and `crate-final` projects, retaining three pinned imports each. Validate, render and review the sequence; revise a pinned prop and undo. Profile bytes stay unchanged and final status is revision `in-sync`, preview `current`.
- [x] Add focused integration coverage for both props, pinned parameter revision/undo and retiming without fractional milliseconds or channel overlap. Approved boot/door motion survives import at 174/174 numeric samples. `pnpm verify` passes 415 unit and 635 integration tests with the existing non-null assertion warning. No new runtime dependencies.

Evidence: `story-boot-pilot/library-acceptance/` contains command receipts, the editable projects and renders. Final crate build `1b1c69112aed-c4dfc150-aa8`, revision `8d0cf46b90beaa20432ad61bba53e5e46c7f2fb2d0be8d54004687bfd6c421f3`, is 11 s, 330 frames, 540×960 with zero frame-integrity outliers. `approved-motion-equivalence.json` records the numeric comparison. Fatih approved the reusable Story package and the crate variation on 2026-11-21 after viewing `library-acceptance/reusable-prop-story.mp4` (“approve”). This is visual/product acceptance; no new export or publication is authorized. These additions are source-build capabilities; no npm publication or README gallery change is claimed. The existing distribution script copies the library and skill resources; a newly packed public release has not been tested here. The optional Python skill validator was unavailable because PyYAML is absent; existing frontmatter is unchanged.

### Expressive easing on The Spare Boot

The source-build package adds four opt-in presets with no runtime dependencies. Fatih directed work to continue through the easing commit after the two baseline findings were reported. Both findings remain open in their original checklist.

The editable pilot is the sibling `story-boot-pilot/expressive-easing/`, revision `c3aaad87…`. It uses the three pinned Story patterns from the baseline. The first shot uses anticipation on the torso, back-out on the reaching shoulder, expo-out on the elbow and spring on the shoe and its shadow. The close-up adds back-out to the door rebound and preserves the authored compression and hold.

With `PROJECT` set to the pilot directory, run `pnpm naraframe validate "$PROJECT" --stage plan --json`, `pnpm naraframe inspect "$PROJECT" --frames 0,11,21,33,101,102,116,120,128,188,189,329 --json`, then `pnpm naraframe preview "$PROJECT" --draft --scene place-prop --resolution 540 --json`. Omit `--scene place-prop` for the full 11-second review. Plan validation retains three variation warnings. At 540p the shoe travels past its 99 px destination to 124 px, rebounds to 93.6 px, and holds at 99 px. The shoulder reaches −27.45° and settles at −25°. Forward, reverse and shuffled seeks agree across 5,139 layer/frame poses in this project. Preflight reports the first shoe peak on frames 10 and 11. Full build `bc058eeec306-5a22a18f-98c` contains 330 frames with zero integrity outliers. `pnpm verify` passed 425 unit and 636 integration tests, including existing motion conflict coverage. Source-build verification and the reviewed preview cover this feature; a public release and owner approval of a gallery example are separate.

### Package character follow-through — 2026-11-28

Adds dependency-free `library/motion/follow-through.mjs` (`breathCycle`, `headTorsoLeadLag`, `twoArmCounterbalance`) expanding into frame-aligned ordinary beats, and packages `0.3.0` catalogs for Story (`porch-glance@0.3.0`) and Stickman Ink (`ink-heave-follow@0.3.0`, `ink-reach-balance@0.3.0`) while retaining all `0.1.0` and `0.2.0` patterns and `0.2.0` profiles byte-for-byte.

- **Brief 1 (Story, `porch-glance@0.3.0`):** Build `9268a3dbd4f3-e0c75684-523` (108 frames, 540×960, 30 fps, `0` frame-integrity outliers, rev `bf661d7d7ade`). Visual storyboard review confirmed planted feet, lit phone locked to far hand during counterbalance, torso-led lean (`expo-out`), and head follow-through (`back-out`) with no detached joints. Pinned revision disabled breathing (`breath: 1`, rev `9ebb8f488296`), validated, and `undo` restored `bf661d7d7ade` with byte-identical `profile.lock.json`.
- **Brief 2 (Stickman Ink, `ink-heave-follow@0.3.0` + `ink-reach-balance@0.3.0`):** Build `6da5124d40b9-26131c15-55e` (204 frames, 540×960, 30 fps, `0` frame-integrity outliers, rev `ba7eb5c31716`). Visual storyboard review confirmed planted feet, IK-locked hands on rope through the heave with head lag, face swaps, and standing two-arm counterbalance with no detached limbs.
- **Verification:** `biome check .` passed 351 files (1 pre-existing warning in `export-schema.ts`), `tsc -b` passed, unit tests passed, and focused integration suite including `follow-through.test.ts` (4/4), `story-rig.test.ts` (4/4), `stickman-rig.test.ts` (3/3), `engine-distribution.test.ts` (13/13), and previously timed-out files passed 9/9 files (82/82 tests). Skills `naraframe-story` and `naraframe-stickman` route the `0.3.0` patterns.
- **Owner visual approval (2026-11-29):** Fatih reviewed both 540p preview MP4s (`9268a3dbd4f3-e0c75684-523` and `6da5124d40b9-26131c15-55e`) and storyboards and approved them ("appprove"). Source-build capability; npm publication and public gallery updates remain separate release steps.

### Verification and delivery constraints

Target zero new runtime packages. Each approved feature supplies an exact CLI invocation and first editable source before engine work. Use `validate --stage plan`, `inspect --frames` for opening/contact/settle/seams, a scoped draft, and a full preview for review. Preserve prepared audio hashes and inspect/listen at contact points when audio exists. Add focused regressions after the manual path, then run `pnpm verify`. Run release E2E in the release package.

Keep state deterministic from time, including spring and camera contributions. Compare decoded captures separately from numeric state, using exact release comparisons first and documented per-fixture tolerances only after visual review. Continue rejecting corrupt frames. PNG/JPEG policy, camera quantization and render concurrency changes require their own measured evidence.

Keep core independent of Remotion and expose browser-safe math without server imports. New fields are opt-in. Preserve old preset curves, source timing, profile/catalog pins, guarded revisions, preview approval and audio identity. Independent property channels already work, so retain their validator and renderer until a reproduced defect needs a change.

The proposal names `naraframe-draft/15` as the next rendering identity. Apply identity changes when accepted rendering semantics require cache invalidation. Any intermediate releases follow the same rule. The existing English README refresh remains accepted. A new release adds its own demonstrated examples.

**Documentation verification (2026-11-20).** Reviewed the scoped diff across spec, findings and this register, including the eleven-check baseline execution plan. Sixteen local references resolve. Existing motion-transition and frame-sampling tests passed 26 cases, and the compiler motion suite passed 18 cases, including concurrent independent properties. The pre-integration `pnpm verify` passed typecheck, build, 415 unit and 631 integration tests, with the existing non-null assertion warning. These checks support the source assessment. New visual examples, performance measurements and feature acceptance belong to the proposed packages.
