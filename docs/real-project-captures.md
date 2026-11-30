# Real project captures

Captured and integrated November 30, 2026 on `feat/quiet-portfolio-style`. Replaces the generic overview figures for Manual Segmentation / PySeg, Tissue Cohort Discovery and Converge. Existing catalogue controls, routes, themes, video controls and still-image viewer remain in use. Other project imagery is unchanged.

## Sources and capture conditions

| Project | Original source | Shipped material |
| --- | --- | --- |
| PySeg / Manual Segmentation | `KLAB-UCI/pyseg-frontend` at `ca247ba8ee74dc104f027f2e6fd584ae857f9ed9`, `public/ManualSegmentationCropped.gif` and `public/AppDemo.png` | MRI contour-editing poster and MP4; full lab workspace as a second figure; existing standalone geometry demo retained third. |
| Tissue Cohort Discovery | `iankuys/tissue-repo-discovery` at `47b4acac1cc3b3ec5d0da6e27ae71d04ec48acc1` | Original R Shiny UI and reactive server, running locally with 280 synthetic records. Female selection produces 145 common records. Cover shows the filters and case-year plot; second figure includes the age distribution. No REDCap service or participant records were used. |
| Converge | `iankuys/Converge` at `13e655b7f79331c2810953bad4ff33a1b44d50da` | Unchanged Next.js `/messages` interface, with 12 fictional messages and local platform/classification/reply fixtures. The selected message exposes the detail panel. No live messaging platforms or model service were connected. |

These are source-app imagery, not redrawn or AI-generated diagrams. PySeg is existing project documentation; Tissue and Converge are new local browser screenshots. Captions identify the synthetic records/messages and distinguish Ian's manual-editing contribution from the wider KLAB workspace. Demonstrations do not establish clinical accuracy or model performance.

The Converge dashboard was considered but not shipped: its original platform cards hardcode zeroes. The message workspace communicates the implemented interface more clearly without those misleading counters. Suggested replies are fixture text, not evidence of a live model run.

## Asset preparation and framing

The MRI GIF has 202 frames over 21.180 seconds. Poster frame 101 retains the original 516 × 516 geometry. The MP4 is a 20 fps H.264 encoding of the original frames and passes a full decode; the slight encoded duration rounding is 21.2 seconds. `AppDemo.png` was converted to WebP without composition changes. No synthetic shapes or labels were added.

Tissue was captured at nominal 1280 × 1024 and Converge at 1440 × 1152. The screenshot surface excludes the browser scrollbar, producing 1265 × 1012 and 1425 × 1140 JPEGs respectively. Both retain a 5:4 aspect ratio. Original app colors are preserved in Quiet's existing neutral mat; Small and Middle contain the image. Fill leaves the MRI contour visible and retains the complete 5:4 interface captures. Phone thumbnails provide visual recognition; project pages and the image viewer provide the readable full-size interface.

Six new assets in `public/projects/evidence/` total about 717 KB. Old generic SVGs remain on disk but are no longer referenced by these three figure sets.

## Validation

- 20 unit/presentation tests, lint, production build (26 routes), 27 static-output tests and 63 HTTP/asset/video-range checks passed.
- 24 browser checks passed: three covers across all three mats, filter fallback, Field focus/count, both recordings playing, galleries, keyboard trap/Escape/focus restoration, Work return state, dark previews, and 390px phone thumbnails/detail/viewer. No browser console errors were captured.
- A fresh review found a recording-link regression when the old standalone video moved into the gallery. The new test failed before the fix and passed afterward; secondary video captions now expose a Play recording link alongside still-image enlargement.
- Quiet's current reference was visually inspected for restrained serif hierarchy, ruled lists, spacing and matted imagery. Timo's current Work page was checked for Cabinet/Field, three mats and section/field/medium controls; these remain available locally.

The workspace retains raw captures, source facts, fixture scripts, the PySeg hash/provenance JSON, verification logs and desktop/phone QA screenshots under `outputs/three-project-captures/` and `work/three-project-captures/`. No remote push or publication is part of this change.
