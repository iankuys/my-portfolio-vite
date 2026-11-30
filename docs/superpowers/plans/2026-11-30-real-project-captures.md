# Real project captures implementation plan

Goal: replace PySeg/Manual Segmentation, Tissue Cohort Discovery, and Converge's generic overview figures with genuine project imagery that works in Quiet.

Scope directly requested by Ian on November 30, 2026. Keep the current branch, all catalogue behavior, project routes, and galleries. Use native colors; preserve complete technical geometry. Demonstration data must be identified and lab platform context attributed.

Architecture: assets and project metadata change; no framework, application dependency, or navigation changes. Capture the original source interfaces. Only external data/service adapters may use local synthetic fixtures.

- [x] Prepare original PySeg documentation media and start source-based Tissue/Converge capture setups independently.
- [x] Capture Tissue cohort-selection and distribution views; capture Converge's message workspace. The dashboard was rejected because its platform counters are hardcoded zeroes.
- [x] Replace the three figure sets and update only copy made obsolete by the new imagery. Keep native video controls and full-size figures.
- [x] Run unit, lint, build, static-output, HTTP and asset/media checks.
- [x] Check all three covers in Cabinet/Field, available mats, light/dark themes, phone thumbnails, project figures, viewer and PySeg recording. Compare presentation with Quiet and functional continuity with the existing Timo reference.
- [x] Have a fresh reviewer inspect the final change and resolve material findings.

Checks focus on missing assets, mismatch between poster and recording, misleading sample-data captions, cropping of important content in Fill, and gallery/video regressions. This asset/content change uses existing tests and browser verification; no implementation-mirroring tests are added.

Completed November 30, 2026. A fresh review caught the standalone geometry video's loss of a playback link when moved to the third figure. Added a secondary-recording anchor and a regression test, observed it fail before the fix and pass afterward. Final checks: 20 unit/presentation tests, lint, production build (26 routes), 27 static-output tests, 63 HTTP/asset/range checks, and 24 targeted browser checks. No browser console errors. All three mats preserve the MRI contour; interface captures are native 5:4. At 390px the inline thumbnails replace the hidden desktop preview rail, without horizontal overflow. Both videos play; viewer navigation, focus trap, Escape and return-state preservation work.

Quiet's current reference was visually inspected for its serif hierarchy, whitespace and matted imagery. Timo's current Work page was checked for Cabinet/Field, mat controls and filtering; those features remain available locally. Provenance and limitations are recorded in docs/real-project-captures.md. Raw captures, fixture scripts and QA screenshots are in the workspace outputs and work directories.

Working locations:

- Product: /home/ianku/my-portfolio-vite
- Capture setup: work/three-project-captures
- Reviewable originals and screenshots: outputs/three-project-captures
- Tissue: http://localhost:4330
- Converge: http://localhost:4320 (local fixture only)

No publication, repository visibility change, or remote push is part of this request.
