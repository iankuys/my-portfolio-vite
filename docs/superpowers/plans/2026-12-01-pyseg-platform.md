# PySeg platform and Space Hell update

User request: restore Space Hell; present PySeg as KLAB's platform instead of linking Ian's standalone manual-seg repo; retain the MRI image and add genuine ventricular3D views.

Use the existing stable /work/manual-segmentation URL and RS-01 identifier, now titled PySeg, to preserve links. Present the broader platform: DICOM upload, queued segmentation, phase/slice review, manual correction, measurements and3D visualization. Distinguish Ian's reviewed contributions from team capabilities. Link the public KLAB-UCI organization; mark the two actual platform repositories private. No visibility changes.

- [x] Inspect original FeatureDemo and AppDemo media, prepare complete ventricular render crops/recording from existing source pixels, retain current MRI editing image/recording.
- [x] Add tests for Space Hell, PySeg platform title/org sources/ventricular figures and recording reachability; observe failure before changing data.
- [x] Restore Space Hell original screenshot/gameplay entry and section. Rewrite PySeg metadata/body/tools/sources/figure set, preserving existing catalogue behavior and nine-case total. Remove the standalone geometry prototype from the published platform presentation.
- [x] Run unit, lint, build, static and HTTP checks. Browser-check both entries, retained MRI media, 3D figures/video, source link, all mats and phone/dark layouts; update the existing localhost preview.

Sources: KLAB-UCI/pyseg-frontend ca247ba8ee74dc104f027f2e6fd584ae857f9ed9; KLAB-UCI/pyseg 91cbe009cdd5871b0d346dfefe98624e661bad7e. Public organization verified December1,2026; both repository URLs return404 publicly. The source audit supports Ian's MRI overlay/mask work, task queue/progress/state and task API handling. Three.js visualization is a team capability authored by KennyTang; no sole-platform authorship or clinical validation claim.

Completed December 1, 2026. The approved MRI cover is unchanged; other platform figures are inside the project page. Tests: 22 unit/presentation, 15 static-output, lint/build, 41 HTTP/asset/range, 13 omitted-route HTTP 404 and 21 targeted browser checks passed. Both original recordings played, all five figures loaded, desktop/390px/dark layouts fit, and no console errors were captured. The source-attribution review found no actionable issues. Original media hashes and crop provenance are retained in `outputs/pyseg-platform/media/provenance.json`; QA is in `outputs/pyseg-platform/qa/`. Preview remains running at localhost:4173. No commit, push or deployment performed.
