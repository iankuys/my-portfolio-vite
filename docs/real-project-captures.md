# Real project captures

Initial captures integrated November 30, 2026 on `feat/quiet-portfolio-style`, replacing the generic overview figures for Manual Segmentation / PySeg, Tissue Cohort Discovery and Converge. The December 1 curation pass adds Inflow and archived agent/ML artifacts, and reduces the published catalogue to nine cases. Existing catalogue controls, themes, video controls and still-image viewer remain in use. Omitted project routes now resolve to the dedicated not-found page.

## Sources and capture conditions

| Project | Original source | Shipped material |
| --- | --- | --- |
| PySeg | `KLAB-UCI/pyseg-frontend` at `ca247ba8ee74dc104f027f2e6fd584ae857f9ed9`, `public/ManualSegmentationCropped.gif`, `public/AppDemo.png` and `public/FeatureDemo.gif` | Approved MRI still cover; original 3D ventricular crop, optional platform feature recording, archived volume plot excerpt and full workspace inside the case study. |
| Tissue Cohort Discovery | `iankuys/tissue-repo-discovery` at `47b4acac1cc3b3ec5d0da6e27ae71d04ec48acc1` | Original R Shiny UI and reactive server, running locally with 280 synthetic records. Female selection produces 145 common records. Cover shows the filters and case-year plot; second figure includes the age distribution. No REDCap service or participant records were used. |
| Converge | `iankuys/Converge` at `13e655b7f79331c2810953bad4ff33a1b44d50da` | Unchanged Next.js `/messages` interface, with 12 fictional messages and local platform/classification/reply fixtures. The selected message exposes the detail panel. No live messaging platforms or model service were connected. |

These are source-app imagery, not redrawn or AI-generated diagrams. PySeg is existing project documentation; Tissue and Converge are new local browser screenshots. Captions identify the synthetic records/messages and distinguish Ian's manual-editing contribution from the wider KLAB workspace. Demonstrations do not establish clinical accuracy or model performance.

The Converge dashboard was considered but not shipped: its original platform cards hardcode zeroes. The message workspace communicates the implemented interface more clearly without those misleading counters. Suggested replies are fixture text, not evidence of a live model run.

## Asset preparation and framing

The MRI GIF has 202 frames over 21.180 seconds. Poster frame 101 retains the original 516 × 516 geometry. The MP4 is a 20 fps H.264 encoding of the original frames and passes a full decode; the slight encoded duration rounding is 21.2 seconds. `AppDemo.png` was converted to WebP without composition changes. No synthetic shapes or labels were added.

Tissue was captured at nominal 1280 × 1024 and Converge at 1440 × 1152, producing raw 1265 × 1012 and 1425 × 1140 JPEGs. The rightmost 15 pixels contained a captured scrollbar. At Ian's request, this strip was removed with `jpegtran -copy all -optimize -perfect -crop`, retaining the original JPEG coefficients without re-encoding the interface. Shipped dimensions are 1250 × 1012 for both Tissue figures and 1410 × 1140 for Converge. Raw captures are preserved. Original app colors remain in Quiet's existing neutral mat; Small and Middle contain the image, and Fill retains the important content. Phone thumbnails provide visual recognition; project pages and the image viewer provide the readable full-size interface.

Six new assets live in `public/projects/evidence/`. Old generic SVGs remain on disk but are no longer referenced by these three figure sets.

## Validation

- 20 unit/presentation tests, lint, production build (26 routes), 27 static-output tests and 63 HTTP/asset/video-range checks passed.
- 24 browser checks passed: three covers across all three mats, filter fallback, Field focus/count, both recordings playing, galleries, keyboard trap/Escape/focus restoration, Work return state, dark previews, and 390px phone thumbnails/detail/viewer. No browser console errors were captured.
- A fresh review found a recording-link regression when the old standalone video moved into the gallery. The new test failed before the fix and passed afterward; secondary video captions now expose a Play recording link alongside still-image enlargement.
- Quiet's current reference was visually inspected for restrained serif hierarchy, ruled lists, spacing and matted imagery. Timo's current Work page was checked for Cabinet/Field, three mats and section/field/medium controls; these remain available locally.
- After trimming the captured scrollbar strips, the production build and all 27 static-output tests passed. Ten targeted browser checks passed across all three mats, Tissue's second figure, phone thumbnails and dark mode. No browser console errors were captured. The capture directories retain the untrimmed originals and before/after QA screenshots.

The workspace retains raw captures, source facts, fixture scripts, the PySeg hash/provenance JSON, verification logs and desktop/phone QA screenshots under `outputs/three-project-captures/` and `work/three-project-captures/`. No remote push or publication is part of this change.

## Curated evidence additions — December 1, 2026

| Project | Source revision | Applied evidence and limits |
| --- | --- | --- |
| Inflow | `iankuys/Inflow@c92ed994c8744ef51b877ee1da1e804fdabe76bf` | Actual unchanged Next.js interface captured earlier with ten fictional emails, classification groups and a prepared reply. Compact inbox is the cover; wide workspace and reply controls are additional figures. No live mailbox, model provider, database or Temporal service was connected. The rightmost 15px scrollbar strip is cropped; native interface colors remain. |
| LinkedIn Recruitment Agent | `iankuys/linkedin_agent@b5e3196f805d7dc9ccda2e9734a9cfcb513bb78d` | The first candidate's score and breakdown are a verbatim excerpt of `examples/sample_scoring_report.md`, rendered as an artifact and captured locally. The original malformed Date paragraph, strengths and prose analysis are outside the chosen excerpt. Sample scores do not establish model accuracy, candidate suitability or a live LinkedIn run. This is rendered example output, not a new product UI. |
| NLP & ML Experiments | `iankuys/nlp-and-ml-experiments@5032e19c0c344621f4616ce6ae5c1cb081a90ed8` | The cover re-renders 15 original Graphviz nodes/edges through depth 4 of the archived `decision_tree`; deeper descendants are omitted for legibility. All retained split labels, counts and colors are unchanged. Full archived `decision_tree.pdf` is rendered as a second figure; the original `carlength_vs_price_regresion_line.png` is the third. No model was retrained, and no new evaluation or scientific novelty is claimed. |

The tree and report have neutral 5:4 white framing so Fill preserves their complete content. The report SVG embeds its actual captured WebP pixels; the tree changes only its viewport/matting around original Graphviz content. The full tree PDF was rendered with Poppler. JPEG crops/WebP conversion preserve the source composition; no AI-generated diagram, screenshot or result was introduced.

Latest validation: 21 unit/presentation tests, lint, production build (13 static routes), 15 static-output tests, 39 normal HTTP/asset/range checks, 13 additional omitted-route HTTP404 checks and 41 targeted browser checks passed. Browser checks cover all nine desktop and phone covers, all mats for the new shapes, home shuffling, research filtering, Field links, new galleries, graph phone viewer and dark mode. No desktop or phone console errors were captured. Quiet's current reference was visually compared again; existing Timo catalogue behavior remains. Raw captures, artifact sources and QA live under `outputs/remaining-captures/` and `work/remaining-captures/`.

See `docs/project-curation.md` for the explicit editorial selection and omitted projects. This pass remains local; no commit, remote push or deployment was requested.

## PySeg platform and restored Space Hell — December 1, 2026

Ian approved the existing scientific MRI image as PySeg's first thumbnail. It and its recording are unchanged. The entry is now titled PySeg, keeps its stable `/work/manual-segmentation` route, and presents KLAB's cardiac MRI platform rather than the standalone personal manual-seg repository. The public organization is `https://github.com/KLAB-UCI`; the actual frontend/backend repositories are identified as currently private. No repository visibility was changed. Space Hell was restored at Ian's request, with its existing screenshot, gameplay recording and original C++/SFML description. Object Detection was omitted, keeping nine published cases.

New media comes directly from the original frontend documentation at the revision above:

| Asset | Native source and preparation |
| --- | --- |
| `pyseg-ventricles.webp` | `AppDemo.png` (3456 × 1938), crop x=1938, y=332, width=600, height=600; original red/green ventricular model in its black viewer. |
| `pyseg-features-poster.webp` | `FeatureDemo.gif` at 3.5 seconds, crop x=0, y=70, width=940, height=448. |
| `pyseg-platform-features.mp4` | Entire original feature GIF, same 940 × 448 body crop below the application header, H.264 at 15 fps, 15.933 seconds. The original 3D rotation, phase controls, MRI panels and plots remain; full decode passed. |
| `pyseg-volume-phases.webp` | `FeatureDemo.gif` at 8.5 seconds, crop x=0, y=250, width=940, height=210. Caption explicitly identifies this as an excerpt and the values as archived demonstration data. |

No geometry, curves, measurements, contours or colors were redrawn. The standalone personal geometry prototype is no longer a figure in the public PySeg case. The full original AppDemo workspace remains the fifth figure. Original hashes, output hashes and preparation details are retained in `outputs/pyseg-platform/media/provenance.json`; source inspections and browser QA remain in the adjacent directories.

The platform description was checked against frontend `ca247ba8ee74dc104f027f2e6fd584ae857f9ed9` and backend `91cbe009cdd5871b0d346dfefe98624e661bad7e`. Ian's contributions include MRI canvas overlays, mask outlining/manual tools, task queue/progress views, Pinia state and backend task-response handling. The model pipeline and Three.js ventricular viewer are collaborative platform capabilities; the 3D implementation is authored by Kenny Tang. The final source-attribution review found no actionable issues.

Latest validation: 22 unit/presentation tests, 15 static-output tests, lint/build (13 static routes), 41 HTTP/asset/range checks and 13 omitted-route HTTP 404 checks passed. An additional 21 targeted browser checks passed for both restored/updated entries, all three mats, original MRI and feature recording playback, all five gallery images, catalogue return state, 390px Work thumbnails and 3D viewer, and dark mode. No browser console errors were captured. The preview remains running at `http://localhost:4173/`; changes are local and uncommitted.

## Still cover and research copy amendment — December 1, 2026

At Ian's request, PySeg's cover now renders the approved MRI image as an enlargeable still, with no embedded video or playback controls. The original MRI MP4 remains on disk but is no longer referenced by the case study. The optional feature recording remains a link beside figure 3 inside the gallery.

The write-up now leads with deep learning for cardiac MRI, trained fully convolutional networks, left/right ventricular masks, contour refinement, quantitative measurements and 3D geometry. These claims follow `worker/segmentation/fcn.py` (TensorFlow/Keras FCN architecture, loaded weights, inference) and `phase_detection.py` (LV/RV inference and phase/volume handling). The copy describes the platform's trained networks without claiming Ian personally trained them, invented the architecture, or obtained an unverified accuracy result. Ian's contribution remains the reviewed research interface and application infrastructure. The MRI caption continues to identify editable contours.

Verification: the two still-cover assertions failed against the old video cover before the data change, then passed. All 22 unit/presentation tests, lint, build, 15 static-output tests, 40 HTTP/asset/range checks and 13 omitted-route HTTP 404 checks pass. Five additional browser checks confirm the still cover, enlargement, research headings, retained 3D gallery and 390px light/dark fit, with no console errors. Screenshots and results are in `outputs/pyseg-still/`. The preview remains running; no commit or push performed.

## PySeg paired cover and editor comparison

The catalogue still uses the original MRI image. The project cover pairs it with the original 3D viewer. The workspace, phase plot and linked recording come from the same KLAB frontend revision documented above. The feature recording remains a secondary gallery link.

| Current asset | Source in the frontend’s public directory |
| --- | --- |
| `pyseg-edit-before.webp`, `pyseg-edit-after.webp` | Frames 21 and 164 (zero-based) of `ManualSegmentationDemo.gif` (Git blob `f2350335fa706faa9dce2f4fcaf205185f53228a`). Both are 960 × 538. The control shows the app’s right ventricular cross-sectional area rounded to whole square millimeters. The image viewer opens the full frame. |
| `pyseg-features-poster.webp` | `FeatureDemo.gif` at 6.6 seconds, x=4, y=74, width=944, height=448. The pointer is clear of the 3D model. |
| `pyseg-volume-phases.webp` | `FeatureDemo.gif` at 8.5 seconds, x=0, y=266, width=960, height=184. The full plot width includes the last data points. |
| `pyseg-workspace.webp` | `AppDemo.png`, x=0, y=0, width=3440, height=1902. This omits the scrollbar and the edge of the next panel. |

These five stills are lossless WebP encodings of the original pixels. The point-ordering bug is documented in frontend commit `0e8e7319e448cc15dc01228ea3e0b9ea6dfb6e22`. The task interval, mask coordinate conversion, mesh construction and volume calculation follow `TaskCard.vue`, `SliceCanvas.vue`, `SegmentationMesh.vue` and `src/utils.ts` at the archived revision.

## Online Poker restoration — December 1, 2026

Ian requested restoring Online Poker with the networking and systems work foregrounded. The lead now identifies C, POSIX TCP sockets, a custom binary state protocol and a multithreaded server. The description follows actual source rather than the README's C++17/GTK 3 label: the Makefile compiles C11 with GCC, pthreads and GTK 2; client rendering uses Cairo.

Reviewed files: `src/server.c` blob `88f2620dbb6c354f62fc2da9027e546ac17a5b11`, `src/client.c` blob `7f5559dc48788b0f60d00187bc58a91f50a57784`, `src/game.h` blob `8815e1708ed0f9c4fc1a0b4205861b665381e1d6` and `Makefile` blob `7f276be3cb13ab03d3569f6b5e548024ac715432`, from `iankuys/poker`. The server performs bind/listen/accept, assigns player IDs and creates per-connection pthreads. `GS_UPDATE` and `GS_REQUEST` distinguish writes and snapshot reads; a mutex protects shared server state. The client advances moves locally and polls snapshots at roughly 100 ms intervals. The write-up does not claim server-authoritative move validation, robust portable serialization, distributed consensus, measured latency or sole authorship.

The cover remains the original `public/projects/poker-game/poker-game.png`. The second original PNG is cropped to x=0, y=0, width=1282, height=505, retaining both complete application windows while removing the terminal and desktop strip. `poker-clients.webp` is a lossless encoding of those pixels. No UI, cards or results were regenerated. Source facts, native crop and QA screenshots are retained under `outputs/poker-restore/`.

The catalogue now has ten cases, retaining Home's six featured/two rotating selection. The curation assertion failed before restoration, then passed. Latest checks: 22 unit/presentation tests, lint/build (14 routes), 16 static-output tests, 43 HTTP/asset/range checks, 12 omitted-route HTTP 404 checks and nine targeted browser checks all pass. Browser checks cover the case, two-client gallery, Networking filter, three mats, dark mode and 390px catalogue/detail/viewer; no console errors were captured. Preview remains running; no commit or push performed.

## Space Hell gameplay thumbnail — December 1, 2026

At Ian's request, replace the credits-screen cover with a frame at 25 seconds from the existing `public/projects/evidence/space-hell.mp4`. The original 960 × 714 frame shows active gameplay, enemy ships, the player and colored projectile patterns. Add 27 pixels of black padding above and below to make a 960 × 768 (5:4) lossless WebP; this retains the entire HUD and frame in all three catalogue mats. No scene content was redrawn or generated. `space-hell-gameplay.webp` is now the catalogue cover, project poster and enlarged still. The existing gameplay recording remains available in the case study.

Source/output SHA-256 hashes, native frame and padding details are retained in `outputs/space-hell-thumbnail/provenance.json`. All 22 unit/presentation tests, lint/build, 16 static-output tests, 43 HTTP/asset/range checks and 12 omitted-route HTTP 404 checks passed. Seven targeted browser checks cover all mats, dark mode, 390px thumbnail/viewer, and the project poster with its retained video reference; no console errors were captured. The user's Work preview was refreshed to show the new gameplay image. Changes remain local and uncommitted.

## Space Hell technical case-study copy — December 1, 2026

Ian requested a more rigorous, research-oriented description. The summary and body now explain the interactive simulation loop, normalized aiming vectors, sine/cosine rotations for spread attacks, radial firing, wave/boss dispatch, rectangular hitbox intersections, collision responses and entity lifetimes. The generic archive/performance disclaimer paragraphs are removed; the source note identifies collaborative development. The gameplay poster and recording are unchanged.

Claims follow `groupGame/groupGame/game.cpp` blob `4ead89c2c38eee1090d43687be9d1f9180e78697` and `game.h` blob `9356de0f64d345844c2f7f08e865e07348b07a8c` in `iankuys/Space-Hell`. Source facts and line references are retained in `outputs/space-hell-copy/source-facts.json`. This is a technical game/simulation case study; it makes no research-publication, scientific-novelty, performance-benchmark, fixed-step determinism or sole-authorship claim.

All 22 unit/presentation tests, lint/build, 16 static-output tests, 43 HTTP/asset/range checks and 12 omitted-route HTTP 404 checks pass. Three targeted browser checks confirm the technical sections and retained gameplay poster, 390px reading layout, and dark mode without overflow or console errors. Screenshots/results are in `outputs/space-hell-copy/qa/`. The user's local page was refreshed; changes remain uncommitted.

## LinkedIn ReAct architecture figures — December 1, 2026

Ian rejected the sample-report thumbnail and requested technical graphs rendered with a scientific tool. The cover now uses a source-based Graphviz architecture figure showing the AdalFlow Agent/Runner action–observation loop, function tools, CDP browser environment, in-process WorkflowState and result assembly. A second figure shows the prompt-directed five-phase plan, exact function names, state access and recovery branches. The write-up explains ReAct-style control, context/data separation, CDP observations, result merging and fallback handling. The report is no longer a public figure.

Source: `iankuys/linkedin_agent@b5e3196f805d7dc9ccda2e9734a9cfcb513bb78d`. Source methods and role prompts establish the depicted relationships; a dependency-free Python AST audit verifies all five phase functions and their presence in the tool registry. These figures describe the archived architecture. No live session, model call, candidate scores, benchmark or execution trace was generated.

Editable DOT, a portable Graphviz rendering script, source hashes and mapping notes are tracked in `docs/figures/linkedin-agent/`. The native SVGs are framed at 5:4 with neutral ink/green accents; the cover uses shorter labels for catalogue readability, while the detailed figure retains function names. Original Graphviz PNG previews, the AST audit, source manifest and QA remain in `outputs/agent-architecture/` and `work/agent-architecture/`.

Checks: 22 unit/presentation tests, lint, production build, 16 static-output tests, 44 HTTP/asset/range checks and 12 omitted-route HTTP 404 checks passed. Fourteen targeted browser checks cover both SVG viewers, the technical copy, three mats, dark mode, phone thumbnail/detail/viewers and the final cover-label refinement. No console errors were captured. The user's local agent page was refreshed; changes remain uncommitted.

## Tissue Cohort Discovery — query comparison

The screenshots and CSVs come from the original Shiny UI and server in
[iankuys/tissue-repo-discovery](https://github.com/iankuys/tissue-repo-discovery/tree/47b4acac1cc3b3ec5d0da6e27ae71d04ec48acc1).
The local harness supplied the same 280 generated rows (R seed 3176) as CSV and
JSON through a replacement get_data function. It skipped REDCap credentials,
network calls and hosting setup. Every identifier and value is synthetic.

- The Work thumbnail (tissue-preview.webp) and project cover (tissue-shiny.webp)
  show the same two-filter query at 1100 × 880 and 1280 × 780 CSS pixels,
  respectively. Both are 2× Chromium captures encoded as lossless WebP.
- The age chart (tissue-age-bands.webp) is the original plot_age_count element
  with the full age range selected. It shows the initial fixture.
- The interactive table is a portfolio comparison of four CSV downloads from
  Shiny. It uses one scale across selections, with 55 records as the maximum.
  The R application itself rescales its ggplot2 chart for each query.

All four runs used the complete 2014–2023 case-year range. With only the year
criterion, the original get_common_records function has fewer than two tables
to join. For the baseline, age was enabled across its full range (23 to 90+),
including every generated ID.

| CSV suffix | Age selected | Sex selected | Unique records |
| --- | --- | --- | ---: |
| all | Full range | Any | 280 |
| age | 81–89 | Any | 113 |
| female | Disabled | Female | 145 |
| both | 81–89 | Female | 54 |

Each tissue-synthetic-*.csv is the unchanged download for that selection.
The capture check compared the ID sets, field values and case-year counts
with direct filters on the generated rows. The catalogue test checks the
yearly totals and the intersection of the single-filter ID sets against
the combined export.

A separate shiny::testServer run changed the first synthetic record from 78
to 80 with the full age range selected. In get_age_count the 70–80 band stayed
at 62 and the 80–90 band rose from 113 to 114. Both endpoints are inclusive.
Summing the bars gave 281 while get_age still returned 280 rows. This test
did not change the underlying app, screenshots or any downloadable data.

An independent R count of the same edited ages with half-open intervals gave
61 records aged 70–79 and 114 aged 80–89, restoring the original total.
The comparison can be checked with the full-range synthetic CSV in R.

```r
rows <- read.csv("public/projects/evidence/tissue-synthetic-all.csv")
stopifnot(rows$age[rows$record_id == "SYNTHETIC-0001"] == 78)
rows$age[rows$record_id == "SYNTHETIC-0001"] <- 80
edges <- c(seq(0, 90, 10), Inf)
inclusive <- mapply(function(lo, hi) sum(rows$age >= lo & rows$age <= hi),
                    head(edges, -1), tail(edges, -1))
exclusive <- table(cut(rows$age, breaks = edges, right = FALSE))
stopifnot(sum(inclusive) == 281, sum(exclusive) == 280,
          exclusive[8] == 61, exclusive[9] == 114)
```

## Online Poker — two clients and a socket timing study

I built the C11 client and server from
[iankuys/poker at eca0773](https://github.com/iankuys/poker/tree/eca0773a19096927edcf94ae7d6d72d3c8b9d3a1).
The four new stills are lossless captures from GTK 2 windows at 640 × 480.
The capture build uses off-white Cairo text for contrast. It uses the original
game’s assets, layout and drawing routines. Each image shows the complete
application window. Both clients and the threaded server ran on isolated
loopback under WSL with simulated chips. The original repository is unchanged.

- poker-river-0.webp and poker-river-1.webp show the final checkpoint of one
  hand. The first is also the Work thumbnail.
- poker-before-call.webp and poker-after-call.webp show seat 1 at checkpoints
  two and three after the deal. Seat 0 calls, moving the pot from $40 to $60
  and revealing the flop.
- poker-timing.svg and poker-timing-mobile.svg are two layouts of the same
  Matplotlib empirical cumulative distributions. They come from a separate
  experiment using the original text colors.
- poker-study.zip contains 36 event logs, the 84-row summary, the analysis
  and plotting scripts, and notes on the measurements.

A test driver triggered the original GTK buttons and compared the two copies
of GAMESTATE at the deal and after each of seven actions. The states matched
at all eight checkpoints in each run. Local build changes common to both
timing variants bounded a deck initialization loop, enlarged a diagnostic
buffer, fixed a pointer return and limited the listener to loopback. The
timing hooks used CLOCK_MONOTONIC on one host. GCC 15.2 on x86-64 gave a
4-byte message type and 1,260-byte state. The state contains a 4-byte stage,
nine 44-byte player slots, two 420-byte deck structures and five integers.

Six pairs of fresh runs alternated which send method ran first. The baseline
issued two write calls. The alternative passed both buffers to writev.
Both variants kept the original receiver and its 100 ms sleep after a poll.
An update was matched by stage, turn, pot, current call and balances.
Each combination occurred once in the seven-move sequence.

| Median elapsed time from send start | Two writes | One writev |
| --- | ---: | ---: |
| Server finished reading the state | 42.451 ms | 0.086 ms |
| Other client first read that state | 72.4645 ms | 72.0215 ms |

The observations describe this scripted workload and polling schedule.
They exclude redraw time and cannot establish Internet latency. The logs
record socket operations and cannot identify TCP segment boundaries.

## Space Hell — measured volley

The Work thumbnail and cover poster still show the 25-second gameplay frame.
The case study keeps the original recording and uses a separate sample from
the same 960 × 714, 15 fps MP4 (SHA-256
6f5244c5d82f4e69a98604c90fcba9801bce0ba842ceda3551ea3cbcc3c93ab8).
The game was a 2021 team project. The frame measurements are a later
portfolio analysis.

- [Radial fire](https://github.com/iankuys/Space-Hell/blob/d29c6448d56b9bd3a093a426415acba2b7c1302a/groupGame/groupGame/game.cpp#L2068-L2080) emits 12 directions separated by 30 degrees at speed 3.
- [Bullet movement](https://github.com/iankuys/Space-Hell/blob/d29c6448d56b9bd3a093a426415acba2b7c1302a/groupGame/groupGame/bullet.cpp#L68-L72) advances once per update. In game.cpp, lines 218–219 set the protection counter, line 307 advances it, lines 759–778 handle a hit and lines 2120–2143 pass elapsed time to upgrades.
- Frames 800–819 (zero-based) show one complete volley. OpenCV finds red components by color and size. A manually estimated center is used to select a narrow ring. The analysis sorts the 12 centroids clockwise without imposing angular spacing. The readout uses mean radius and the distance between the rightmost projectile and its clockwise neighbor.
- The WebP sheet contains the 20 original frames in four columns. The SVG overlay follows measured centers. The Matplotlib chart shows 19 changes in mean radius. These are video pixels per sampled interval. Neither engine frame rate nor collision clearance was measured.
- Download the MP4 and [analysis ZIP](../public/projects/evidence/space-hell-study.zip) from the project page. README.md inside the ZIP documents the dependencies and commands for rebuilding the CSV, viewer data, frame sheet and desktop and mobile charts.
