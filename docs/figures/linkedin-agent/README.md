# LinkedIn agent architecture figures

The public figures are editable SVGs in `public/projects/evidence/`, based on `iankuys/linkedin_agent` at `b5e3196f805d7dc9ccda2e9734a9cfcb513bb78d`.

- `linkedin-agent-control-loop.svg` is Figure 1 and the Home and Work thumbnail. It shows tool selection, browser interaction and in-memory records.
- `linkedin-agent-extraction.svg` is Figure 2 and the lead image on the project page. It follows the nonempty batch path in `tools/targeted_extraction.py` and the state helpers in `core/workflow_state.py`. The two columns show selected fields returned to the agent and retained per profile. The arrows indicate call order. Their spacing carries no timing information.

The gallery follows figure order. The project’s `coverIndex` selects the second figure for the detail view and its lightbox. Edit the SVGs directly. The historical renderer below writes different filenames.

## Earlier Graphviz diagrams

- `architecture.dot`: the task prompt, AdalFlow Agent/Runner action–observation loop, function tools, CDP browser environment, shared in-process state, and result assembly.
- `workflow.dot`: the phase order and recovery branches specified by `RolePromptBuilder`, with exact registered phase-function names. Dotted edges show state access; dashed edges show recovery recommendations. This is a prompt-directed plan, not an enforced deterministic state machine.
- `render.mjs`: invokes the Graphviz `dot` executable and places the native SVG in a 1200 × 960 white frame. The vector content is preserved, with neutral green/gray styling and room around labels for Quiet's mats.
- `source-manifest.json`: archived source hashes, registered tools, verified phase functions, and output/DOT hashes.

Regenerate from the repository root with `node docs/figures/linkedin-agent/render.mjs`. Requires Graphviz; it adds no application runtime dependency. An optional positional argument selects another output directory.

The architecture edges were traced against `agents/linkedin_agent.py`, `runner/workflow_manager.py`, `core/workflow_state.py`, `utils/role_prompts.py`, the phase tools, and `vendor/claude_web/tools/web_tool.py`. A Python AST audit verifies that all five phase functions exist and their tools are in the agent registry. The manager reads full records from state and merges them for JSON/report export; step-history and direct-execution recovery paths are explained in the case study rather than crowding the cover.

These are static source-based figures. No LinkedIn session, model call, candidate evaluation, latency measurement, or execution trace was generated for these images. The previous archived sample report remains on disk but is no longer a public case-study figure.
