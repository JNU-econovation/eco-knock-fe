# AI.md

## Skills
A skill is a set of local instructions to follow that is stored in a `SKILL.md` file.
Below is the list of repository-local skills that can be used in this project.

### Available skills
- `frontend-feature-architecture`: Implement or refactor React + Vite feature code using this repository's responsibility boundaries for pages, features, shared code, components, hooks, utilities, constants, styles, and assets. Use for new pages and features, component refactors, interaction state, drag or press behavior, data transformations, SVG controls, API integration, and backend-provided media fields. (file: `./skills/frontend-feature-architecture/SKILL.md`)
- `frontend-style-verifier`: Independently review `src/` diffs for placement, responsibility boundaries, React primitive choice, mobile browser behavior, shared API client usage, naming, and consistency with nearby code. Use after any `src/` change and before declaring the work complete. (file: `./skills/frontend-style-verifier/SKILL.md`)
- `git-commit-convention`: Inspect this repository's git history and current diff, then draft or create small commits and branch names that match the local convention (`<gitmoji> <Type>: <Korean subject>` — commit messages must be in Korean, `<sequence>/<type>/<name>`). Use when the user asks to write a commit message, make a commit, split changes into commits, or create a working branch. (file: `./skills/git-commit-convention/SKILL.md`)
- `readme-maintainer`: Create or update this React + Vite frontend repository's README so it matches the current implemented scope. Use when the user asks to create, rewrite, refresh, or validate README content, document setup or run commands, summarize the current frontend structure, or keep README content aligned with the actual code and configuration. (file: `./skills/readme-maintainer/SKILL.md`)

## How to use skills
- Discovery: The list above is the repository-local skill registry for this project.
- Trigger rules: If the user names a skill directly, or the task clearly matches a listed skill, read that `SKILL.md` and follow it for the current turn.
- Scope: Do not carry a skill across turns unless the user mentions it again or the next task still clearly matches it.
- Missing or blocked: If a listed skill file cannot be opened, say so briefly and continue with the best fallback.

## Local guidance
- Prefer repository-local skills in `./skills` before inventing ad-hoc workflow rules.
- When adding a new local skill under `./skills`, also add it to the `Available skills` list in this file so it can be auto-discovered in future sessions.
- Keep this file short. Put detailed task instructions in the skill's `SKILL.md`, not here.

## Code guidance
- Inspect neighboring code before choosing a structure; preserve existing user changes and stay within the requested scope.
- Separate rendering, stateful workflows, pure transformations, and static data only when those responsibilities actually exist.
- Do not create speculative abstractions, API contracts, UI, assets, or empty feature folders.
- Before implementing, consider whether the change will make the current file own too many responsibilities; prefer small, maintainable modules over piling new behavior into an already-large hook or component.
- Fast fixes are allowed, but they should still leave the code easier to read and extend; if a quick patch adds noticeable complexity, note the follow-up refactor or make the small extraction immediately.

## Mandatory production-code agent workflow

Apply this workflow to every task that changes `src/`. Do not apply it to documentation-only, configuration-only, asset-only, or build-only work.

The orchestrator (the main agent talking to the user) implements the change itself. Do not create a separate developer agent.

1. The orchestrator records pre-existing dirty paths, then uses `$frontend-feature-architecture` to implement the requirement and runs `npm run lint` and `npm run build`.
2. The orchestrator does not declare completion yet. It prepares a handoff containing the requirement, orchestrator-owned `src/` file list, exact diff, design decisions, and lint/build commands and results.
3. The orchestrator automatically creates a fresh, read-only verifier sub-agent. The verifier uses `$frontend-style-verifier` and receives only the handoff and current worktree; do not pass the orchestrator's conclusion or prior reasoning.
4. The verifier reports checklist results and findings. If it reports a blocking finding, the orchestrator applies only the minimal refactoring those findings require and reruns lint and build.
   - To prevent over-engineering, the orchestrator may reject a finding that is excessive: it asks for changes beyond the requirement, adds abstraction or defensive code the requirement does not need, or is not backed by a concrete `$frontend-feature-architecture` rule or nearby code precedent.
   - A rejected finding no longer counts as blocking. The orchestrator must list each rejected finding with a one-line reason in its final report to the user.
5. The orchestrator automatically creates a new fresh verifier sub-agent after each refactor. Do not reuse the prior verifier's context.
6. Complete only when the final verifier reports zero blocking findings (excluding findings rejected under step 4) and lint and build pass. After two refactor cycles, stop and report the remaining risks instead of declaring completion.

The verifier never edits files. It reviews only orchestrator-owned `src/` changes and must not request cleanup of paths that were dirty before the task began.
