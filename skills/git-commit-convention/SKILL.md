---
name: git-commit-convention
description: Inspect the repository state, recent git history, and both staged and unstaged diffs, then draft or create small commits, working branches, and pull requests that match this repository's convention. Use when the user asks to write a commit message, make a git commit, split a mixed diff into logical commits, create a working branch, or open a pull request.
---

# Git Commit Convention

Follow this workflow when preparing commits, branches, or pull requests for `eco-knock-fe`.

## Bootstrap Context

- Read [references/commit-types.md](references/commit-types.md) before choosing final messages.
- Do not assume the current staged state is already correct.

## Inspect Full Repo State

Run these before writing a message unless the user already gave the exact scope:

- `git status --short`
- `git diff --staged`
- `git diff`
- `git log --oneline -n 10`

If the user asked to redo or re-split a recent commit, also run `git show --stat --summary HEAD`.

## Branches

- Never commit directly to `main`. If on `main`, create a working branch first.
- Branch name: `<sequence>/<type>/<kebab-case-name>` — e.g. `13/feat/groups`, `10/feat/connect-AI-chat-api`.
- `<sequence>` is a simple running number, **not** an issue number. Use the largest leading number among `git branch -a` remote branches plus one. Do not create an issue to get a number.
- `<type>` is lowercase: `feat` for new behavior or API integration, `fix` for bug fixes, `chore`, `refactor`, `docs`, `style`, `deploy` when the branch is only that kind of work.

## Decide Boundaries Before Staging

Build commit boundaries first, then stage to match them.

- Split README updates into their own `📝 Docs: README 갱신` commit. Feature commits do not touch `README.md`.
- Split visual-only CSS changes (`💄 Style:`) from behavior changes (`✨ Feat:` / `🐛 Fix:`).
- Split behavior-preserving restructuring (`♻️ Refactor:`) from behavior changes.
- Split deploy configuration (`vercel.json`, `🚀 Deploy:`) and tooling/config (`🔧 Chore:`) from app code.
- Agent harness changes (`AI.md`, `AGENTS.md`, `CLAUDE.md`, `skills/`) go in their own commit, unless a skill rule is updated to match the code change in the same commit.
- If one subject would naturally contain `and`, split it. If one file holds unrelated edits, stage partial hunks.
- Never pull unrelated pre-existing user changes into a commit.

Keep commits feature-sized rather than line-sized: one page, one API integration, one bug, one style adjustment.

## Commit Style

- **Commit messages must be written in Korean.** This is mandatory. Older history has English subjects; do not follow them.
- Subject format: `<gitmoji> <Type>: <한국어 제목>` — e.g. `🐛 Fix: 세션 만료 시 오류 모달 없이 로그인으로 이동`.
- Use the literal emoji character, not `:shortcode:`.
- `<Type>` stays English and capitalized (`Feat`, `Fix`, `Style`, ...). See the reference table.
- `<한국어 제목>` is a short Korean noun-phrase summary without a trailing period, e.g. `그룹 API 연동`, `그룹 목록 로딩 상태 추가`. Code identifiers, file names, and proper nouns (`README`, `Vercel`, `SSO`) stay as-is.
- Be concrete about the visible unit of change; avoid vague subjects like `수정` or `코드 변경`.
- A body is optional. When the change needs explanation, add a short Korean body after a blank line.

## Pull Requests

- Base branch is `main`, repository `JNU-econovation/eco-knock-fe`.
- Title: `[Main <- <branch>] <Type>: <Korean summary>` — e.g. `[Main <- 13/feat/groups] Feat: 그룹 API 연동`.
- Body: Korean. Start with `## 주요 변경` and a bullet list of user-visible changes. For larger PRs, group under `### feat`, `### fix`, `### docs` with numbered items and nested detail bullets.
- Create or push only when the user asks.

## Commit Execution

When the user asked to actually commit:

1. Inspect the full repo state.
2. Decide commit boundaries before staging.
3. If files are staged but mixed, unstage and rebuild the staging set.
4. Stage only the intended files or hunks for the current unit.
5. Commit with the final message, then re-run `git status --short`.
6. Repeat until no intended changes remain.
7. Report each commit's short hash, subject, and scope.

Guardrails:

- Do not amend, rebase, squash, or rewrite history unless the user explicitly asked.
- Do not make a catch-all commit just to clean the worktree.

## Output Expectations

If the user asked only for a draft, return 1–3 candidate messages per logical commit and mark the recommended one.
