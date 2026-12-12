# Git Workflow Rules (MANDATORY)

These rules apply to every change in this repository, with no exceptions. The key words **MUST**, **MUST NOT**, **ALWAYS** and **NEVER** are literal requirements. If a rule cannot be followed for any reason, **STOP and ask Rivu** before continuing. Do not work around a rule.

Project: Rivu Ghosh's portfolio website (React + Vite, deployed to GitHub Pages from `main`).

---

## 1. The `main` branch

1. `main` MUST always be in a working, deployable state.
2. You MUST NEVER commit or push directly to `main`.
3. You MUST NEVER force-push (`--force` or `-f`) to any shared branch, and especially not to `main`.
4. `main` changes ONLY through a pull request that Rivu reviews and merges himself. You MUST NOT merge your own pull requests.
5. Pushing to `main` triggers the live deployment, so only verified work may reach it.

## 2. Branches

1. Every task MUST be done on its own branch, created from the **latest** `main` (run `git checkout main && git pull` first).
2. One branch = one purpose. You MUST NOT mix unrelated changes in one branch.
3. Branch names MUST use the format `type/short-description` in lowercase with hyphens.
4. Allowed types:

| Type | Use for |
|---|---|
| `feat/` | New feature or component |
| `fix/` | Bug fix |
| `style/` | Visual or CSS polish |
| `docs/` | README or documentation |
| `chore/` | Setup, config, dependencies, deployment |
| `content/` | Text-only edits in `src/content.js` |

5. Branches MUST be short-lived. After the PR is merged, the branch is deleted.
6. You MUST NOT create a `develop` branch or any long-lived branch other than `main`.

## 3. Required branch order for the initial build

Build in this order, one branch at a time. Do not start the next branch until the previous PR has been merged by Rivu.

| # | Branch | Contents |
|---|---|---|
| 1 | `chore/scaffold-vite` | Vite + React setup, folder layout, `.gitignore`, dependencies, test setup (Vitest) and pre-push hook |
| 2 | `feat/content-file` | `src/content.js` containing all text and links |
| 3 | `feat/hero-orbit` | Hero, portrait, five orbit bubbles, hover/tap preview cards |
| 4 | `feat/page-sections` | About, Education, Skills, Projects, Contact, Footer |
| 5 | `style/theme-and-polish` | Colours, Space Grotesk font, the 17 polish rules, scroll animations |
| 6 | `fix/accessibility-responsive` | Keyboard use, focus rings, reduced motion, 360px layout, no sideways scroll |
| 7 | `chore/github-pages-deploy` | Vite `base` setting, deploy workflow, preview image, meta tags |
| 8 | `docs/readme-how-to-edit` | README titled "How to edit this site" |

After branch 8 is merged and the live site is verified, the release MUST be tagged `v1.0.0`.

## 4. Commits

1. Commit messages MUST use the format `type: short description in present tense`, for example:
   - `feat: add orbit bubbles to hero`
   - `fix: stop hero overflowing on phones`
   - `style: tint shadows with purple hue`
2. Commits MUST be small, and each one covers one logical change. You MUST NOT make one giant commit for a whole branch.
3. The repository MUST NEVER contain:
   - `node_modules/`
   - `dist/` (build output)
   - `.env` files, API keys, tokens or any secret
   - large unoptimised images (the portrait must be optimised, roughly 200 KB or less)
4. Make sure `.gitignore` covers all of the above from the first commit.

## 5. Before opening a pull request

You MUST do all of these first, and report the results in the PR:

1. `npm run build` completes with no errors.
2. The site runs locally (`npm run dev`) and the changed feature has been checked.
3. No leftover debug code, `console.log` calls or commented-out blocks.
4. No hard-coded text outside `src/content.js` (all copy lives in the content file).
5. The change follows the polish rules in `portfolio-plan.md` section 3A.

## 5A. Testing before EVERY push (MANDATORY)

Code that has not been run and tested MUST NOT be pushed. This applies to every `git push`, not only to the final PR.

1. **Test tooling MUST be set up in the first branch** (`chore/scaffold-vite`): a `npm test` script using Vitest and React Testing Library, plus `npm run build`.
2. **Before every push you MUST run, in this order:**
   1. `npm run build` (must finish with no errors)
   2. `npm test` (all tests must pass)
   3. `npm run dev` and open the site: the page must load, the feature you changed must work, and the browser console must show no errors
3. **Tests MUST grow with the code.** Each feature branch adds tests for what it built. At minimum, the project needs tests that check:
   - the app renders without crashing
   - all text from `src/content.js` appears on the page
   - the five orbit bubbles open their preview card on click/tap and close with Esc
   - the three project cards link to the correct GitHub URLs
   - the Contact buttons link to the correct GitHub and LinkedIn URLs, and the email address does NOT appear as plain text in the rendered HTML
4. **If anything fails, you MUST NOT push.** Instead:
   1. Read the error and find the real cause.
   2. Fix the code.
   3. Re-run the **entire** test sequence from step 2.1, not only the failing part.
   4. Repeat until everything passes.
5. **If you cannot fix a failure after 3 serious attempts, STOP.** Do not push. Report to Rivu: the exact error message, what you tried, and what you think the cause is.
6. **Never cheat the checks.** You MUST NOT:
   - delete, skip, comment out or weaken a test to make it pass
   - use `git push --no-verify` or otherwise bypass hooks
   - disable lint, build or CI checks
   - claim a check passed without actually running it
7. **Automatic safety net:** set up a `pre-push` git hook (for example with Husky) that runs `npm run build` and `npm test` and blocks the push if either fails.
8. **If CI fails on a pull request or after a merge, fixing it is the top priority.** Create a `fix/` branch, repair it, run the full test sequence, and open a PR. Do not start new work until the failure is fixed.
9. **Report real results.** Every PR MUST state which commands were run and whether they passed, using the actual outcome (for example "build: passed, tests: 14 passed, 0 failed").

---

## 6. Pull requests

1. Every branch MUST be merged through a pull request into `main`.
2. Each PR MUST include:
   - **What changed:** a short plain-language summary.
   - **Why:** which part of `portfolio-plan.md` it implements.
   - **Checklist:** the relevant Definition of Done items, ticked only if actually verified.
   - **Not verified / needs Rivu:** anything that could not be checked, and anything Rivu must do himself (add photo, enable Pages, etc.).
3. PRs MUST be merged using **squash merge**, so `main` has one clean commit per step.
4. A CI workflow MUST run `npm run build` and `npm test` on every PR. A PR with a failing build or failing tests MUST NOT be merged.

## 7. After launch (Rivu's own edits)

1. Text, project or photo changes use a `content/` branch and a PR.
2. Visual tweaks use `style/` and bugs use `fix/`, always through a PR.
3. Never edit directly on `main`, even for a one-word change.

## 8. Honesty and safety rules

1. Never invent content, achievements, links or facts. Use a clearly marked placeholder and list it in the PR.
2. Never delete branches, tags or files that Rivu did not ask you to remove.
3. Never rewrite history (`rebase -i`, `reset --hard` on shared work, `filter-branch`) unless Rivu explicitly asks.
4. If a merge conflict appears, explain it in plain language and ask before resolving anything that changes Rivu's content.

---

## Quick checklist for every task

- [ ] Started from the latest `main`
- [ ] Created a correctly named branch
- [ ] Made small commits with `type:` messages
- [ ] `npm run build` passes
- [ ] `npm test` passes (new tests added for this change)
- [ ] Site opened with `npm run dev`: works, no console errors
- [ ] Any failure was fixed and the full test sequence re-run before pushing
- [ ] Opened a PR with summary, plan reference and checklist
- [ ] Waiting for Rivu to review and squash-merge
