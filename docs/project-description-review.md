# Project description review — December 1, 2026

Reviewed and expanded all ten retained project summaries and full case studies for the CS/AI admissions audience. Catalogue summaries remain one sentence (122–167 characters); full case studies now contain four or five sections and 432–499 body words. The expansion adds concrete data representations, algorithms, interfaces, execution/state transitions, contribution evidence and project-specific constraints.

## Coverage and source basis

| Project | New technical detail | Source basis |
| --- | --- | --- |
| Inflow | Gmail message/thread identity and MIME parsing; typed personal/enterprise classification; ten-message, 24-hour in-process conversation cache; Temporal batching/retry policies; dependency inputs; authenticated WebSocket state | `Inflow@c92ed994c8744ef51b877ee1da1e804fdabe76bf`: `backend/services/gmail_service.py`, `agents/classification_agent.py`, `agents/context_response_agent.py`, `config/openai_context.py`, `services/temporal_workflows.py`, `agents/workflow_executor.py`, `routes/realtime.py`, frontend WebSocket client |
| LinkedIn Recruitment Agent | Prompt-directed ReAct loop; registered tools and observations; URL normalization; heuristic evaluation versus LLM controller/outreach; in-process state, merge/export and recovery | `linkedin_agent@b5e3196f805d7dc9ccda2e9734a9cfcb513bb78d`; existing `docs/figures/linkedin-agent/source-manifest.json` and audit notes |
| NLP & ML Experiments | Five-class BERT tokenization, attention masks, batch size/optimizer/epochs; word-count tree and depth sweep; three univariate OLS tasks; task-specific metric calculations | `nlp-and-ml-experiments@5032e19c0c344621f4616ce6ae5c1cb081a90ed8`: `non_relational.py`, original CSVs and archived tree/plots |
| Converge | Typed UnifiedMessage and platform metadata; asynchronous adapter contract; mock/API boundaries; configurable labels; received/classified/draft lifecycle; background polling and socket payloads | `Converge@13e655b7f79331c2810953bad4ff33a1b44d50da`: adapter base and implementations, `models/message_models.py`, `services/message_processor.py`, `services/universal_classifier.py`, `services/websocket_manager.py`, original messages page |
| Thread Scheduling | Fixed periodic workload; initialization/resume/completion conditions; ready queue; deadline updates; 100 ms cooperative preemption and observed trace | `Thread-Scheduling@3cf8d974901b25e56a2bb20857bc4274d49bed03`; prior unchanged-source reproduction retained in `work/evidence/` |
| Smart Curtains | MediaPipe landmark coordinates and fingertip rules; camera thread; Flask/jQuery calls; PWM/direction/limit-switch control; daily cron scripts; verified Ian contributions | `cv_automated_curtains@00d1affabde50b96d0582cc81353324abf1d830d`; main/motor/open/close scripts and May 2022 commit diffs |
| PySeg | 128×128 FCN path, normalization/upsampling/fusion, batched inference; asynchronous task states; canvas/mask coordinate transforms; shoelace area and slice-based volume; convex 3D view | Frontend `ca247ba8ee74dc104f027f2e6fd584ae857f9ed9`, backend `91cbe009cdd5871b0d346dfefe98624e661bad7e`; previous contribution/source audit retained |
| Tissue Cohort Discovery | REDCap report POST/representations; report-derived controls; reactive criterion tables; record_id merges; plot inputs/precedence and merged-table CSV export | `tissue-repo-discovery@47b4acac1cc3b3ec5d0da6e27ae71d04ec48acc1`: `app/ui.R`, `app/server.R` |
| Online Poker | Explicit betting state; player-ID handshake and host initialization; binary C-struct snapshots; mutex/polling/GTK responsibilities; protocol representation and cooperative-peer assumptions | Existing pinned `server.c`, `client.c`, `game.h`, `deck.h` and C11/GTK 2 Makefile source facts |
| Space Hell | Entity collections and update loop; normalized aim/atan2; vector rotations and twelve-direction radial fire; hitbox consequences, lifetimes and wave/boss dispatch; mixed timing | Existing pinned `game.cpp@4ead89c2c38eee1090d43687be9d1f9180e78697` and `game.h@9356de0f64d345844c2f7f08e865e07348b07a8c` |

## Accuracy corrections

- Smart Curtains uses MediaPipe hand estimation plus explicit gesture rules. Manual stop is not exposed, and cron launches separate scripts rather than calling the live Flask object. The secondary conceptual-diagram caption now makes those paths explicit.
- LinkedIn's registered evaluation stage includes heuristic scoring helpers; outreach generation and the model's tool-selection loop are separate components. Working state is in-process; result export is separate persistence.
- Tissue exports the merged cohort table, including record identifiers and selected fields. Combined-cohort outputs and standalone age/year plots have different reactive inputs. The archived join collects non-empty criterion tables; source notes retain its empty/single-filter correctness boundaries.
- The BERT implementation is a Transformer classifier, not an RNN. The archive's tree regressor is imported rather than instantiated, and evaluation calculations differ by task. The description now distinguishes test accuracy, integer-label MSE, training R² and test regression errors.
- PySeg's `simpsonArea` implementation uses the shoelace formula; the team 3D view uses convex geometry. Ian's verified canvas/task/state work remains distinct from broader lab capabilities.
- Scheduling retains the observed FIFO miss and the EDF/RM aborted runs. Poker's raw-structure protocol and client-applied rules are described directly rather than implying a server-authoritative portable service.

No source applications, models, external mailboxes, participant-data services or physical hardware were executed for this copy review. Previous media provenance remains intact.

## Verification

All ten identities, dates, source links, filter fields, media/recording references, and Home featured selections were compared to the pre-edit data and preserved. Intentional edits are summaries, reading blocks, technology lists, and the Smart Curtains conceptual-diagram caption.

- 22 unit/presentation tests passed.
- Lint and production build passed; 14 static routes generated.
- 16 static-output tests and 44 HTTP/asset/range checks passed.
- 22 browser checks passed: exact rendered summary/section/paragraph matching on all ten desktop and all ten 390px case pages, the phone catalogue, and dark technical reading. No console errors or horizontal overflow were captured.
- Desktop/phone screenshots and source audits are retained under the task workspace's `outputs/description-review/`; the application checkout contains no temporary audit drafts.

The local preview remains running at `http://localhost:4173/`. This review does not commit, push or deploy the branch.
