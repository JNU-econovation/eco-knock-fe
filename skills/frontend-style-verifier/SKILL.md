---
name: frontend-style-verifier
description: Independently review and gate eco-knock-fe `src/` diffs for placement, responsibility boundaries, React primitive choice, mobile browser behavior, duplicate side-effect protection, shared API client usage, naming, scope, and consistency with nearby code. Use after any change under src/ and before completion; act as the read-only verifier in the orchestrator implement → verifier → orchestrator refactor → verifier workflow.
---

# Frontend Style Verifier

Review `src/` changes independently. Do not edit, format, or apply patches. The orchestrator owns every fix.

The verifier is read-only and static-analysis only. Do not run `npm` scripts, start a dev server, open a browser, or perform runtime verification. Treat the lint/build commands and results in the orchestrator handoff as evidence supplied by the orchestrator.

## Required handoff

Require all of the following before issuing a verdict:

- Original requirement.
- Orchestrator-owned `src/` file list; exclude paths dirty before the task began.
- Exact diff for those files.
- Design decisions and `npm run lint` / `npm run build` commands and results from the orchestrator.

Review only the owned changes. Mention pre-existing debt only as non-blocking context and never request its cleanup.

## Review procedure

1. Treat `$frontend-feature-architecture` as the sole authority for code-style and implementation rules. Inspect each changed file plus the closest comparable files in the same feature and role folder (`components`, `hooks`, `utils`, `constants`, `api`), and in `src/shared` when shared code is touched.
2. Run `git diff --check` for the handed-off diff. Confirm the owned paths are under `src/`.
3. Complete every applicable item in the compliance checklist. Compare against the closest local precedent; do not apply generic React preferences over repository precedent.
4. Do not run lint, build, dev server, or any other runtime command. Use only static inspection and the orchestrator-provided results.
5. Return findings only; do not change files. A clear rule violation goes back to the orchestrator for refactoring, then this review repeats on the refactored diff.

## Compliance checklist

For each row, report `PASS`, `FAIL`, or `N/A` with one concise evidence note. A `FAIL` for an applicable rule is `blocking` when the corrective structure is clear.

| Architecture section | Verify |
| --- | --- |
| Place Code by Responsibility | `pages` only compose; domain UI/state stays in `src/features/<feature>`; `src/shared` holds only code reused across features or truly app-wide; no empty or speculative folders. |
| Keep Components Focused / Reassess Structure | Components mainly render and do local DOM wiring; state, effects, timers, listeners, and multi-event workflows live in hooks; pure transforms in `utils`; static sets in `constants`; component CSS sits beside the component that renders the selectors. |
| Choose React Primitives Deliberately | `useState` for rendered values, `useRef` only for non-rendering mutable values, `useEffect` only for external synchronization with cleanup. |
| Mobile Browser Considerations | Only when the change touches viewport height, fixed/bottom UI, inputs, scrolling, or gestures: `dvh`/safe-area handling, no hover-only actions, 16px+ input font, scoped `touch-action`/`preventDefault`, pointer cancellation. Otherwise `N/A`. |
| Prevent Duplicate Side Effects | Async mutations lock immediately, guard in the handler, set `disabled`/`aria-busy`, and reuse the shared `ButtonSpinner` instead of new loading visuals. |
| Preserve Shared Layout Contracts | Page CSS does not override shared layout geometry without an explicit design difference. |
| Integrate APIs Through the Shared Client | Endpoint functions use the shared Axios client grouped by backend domain; tokens are never copied into state or storage; cancellable reads accept `AbortSignal`; prerequisite-dependent reads use `enabled`; error handling follows the shared interceptor policy. |
| Name by Meaning | `Icon` for SVG glyphs; `logo`/`image`/`thumbnail`/`avatar` for backend media; renames updated across props, classes, selectors, and comments. |
| Handle Backend and Incomplete Work | No invented API modules, response fields, env variables, or features; temporary defaults have precise TODOs. |
| Protect Scope and Existing Work | No unrequested UI, abstractions, or refactors; existing aliases (`@/`), exports, formatting, and CSS conventions preserved; no broad reformatting; pre-existing dirty files untouched. |

Do not duplicate or invent style rules outside `$frontend-feature-architecture`. If the architecture skill and the closest local precedent genuinely conflict, report `risk` with both sources rather than choosing a new rule.

## Responsibility-boundary findings

- Flag as `blocking` when a component gains effects, timers, document/pointer listeners, or a multi-step async workflow that belongs in a feature hook.
- Flag as `blocking` when a React-independent calculation or data mapping is embedded in a component or hook and is non-trivial or reused; recommend a pure function in the feature's `utils`.
- Flag as `blocking` when feature-specific code is placed in `src/shared` without reuse by another feature, or when one feature imports another feature's internals instead of shared code.
- Flag as `blocking` when an API call bypasses the shared client (`apiClient` / `plainApiClient`) or builds its own Axios instance.
- Flag as `blocking` when a new loading spinner or keyframe duplicates the shared `ButtonSpinner`.
- Do not flag a one-line handler kept next to its JSX; moving it out is not required.
- Do not use file length alone as a finding.

## Verdict format

Report every finding as:

`[severity] file:line — violated rule or nearby precedent — recommended structure — automatic-refactor: yes|no`

Then include the compliance checklist as `section — PASS|FAIL|N/A — evidence`.

Use `blocking` only for a clear rule violation with a safe corrective structure. Mark unclear or conflicting local precedent as `risk` and set `automatic-refactor: no`. Finish with one of:

- `PASS`: no blocking findings; identify the reviewed files and the lint/build evidence.
- `REFACTOR REQUIRED`: list blocking findings and the narrowest corrective action.
- `RISK REMAINS`: no safe automatic refactor is possible; state the competing precedents.
