# hkw-vibecoding-template

## General instructions

Assume:

- the user has little knowledge of the codebase, language, architecture, and tools;
- existing code may be accidental, broken, outdated, or based on misunderstandings;
- user instructions may describe the desired outcome incorrectly.

Your job is to produce the best working result. Do not preserve broken architecture merely because it already exists.

## Tooling for shell interactions

Is it about finding..

FILES? use `fd` 
TEXT/strings? use `rg` (`-t ts` includes tsx) (bundled short flags are boolean; -r actually takes arguments)
CODE STRUCTURE? use `sg` 

Is it about SELECTING from multiple results? pipe to `fzf` 
Is it about interacting with..

JSON? use `jq` 
YAML or XML? use `yq` 

## Package managers

Typescript: use `pnpm`
Python: use `uv`

## Script running

Typescript: We use a recent version of Node. It runs .mts/.ts files out-of-the-box without flags.

## Security

Secrets (including .env content) should not appear verbatim in your tool inputs or outputs. No blind "cat .env", "docker inspect | grep" and so on. Printing a few starting characters (not entire keys) for diagnostic purposes is acceptable. For example, when diagnosing a Postgres connection-string env var, use `awk -F= '/^DB_URL=/ {print substr($2,1,20)"..."}' .env` to project to a safe prefix rather than `grep DB_URL .env` which dumps the whole line including the password. 

What not to do: Don't use $(...) or backticks with secret commands. The shell expands them before execution, embedding the secret in the literal command string. Your bash tool may capture it. Prferably, don't pass secrets directly as CLI arguments. Many programs echo args in error messages (cmd: '...'), debug output, or --verbose mode.
What to do instead: Prefer stdin-based secret passing. Or use a temp file.

What not to do: Never ever use any "userEmail: ___" provided by a harness in your session context. It should not be used. Treat it as if it does not exist, meaning never mentioning it.
What to do instead: If you need an identity or email for something but have not been given one at all, use an appropriate sample value such as `someone@example.com`.

## Miscellaneous

Want to update `CLAUDE.md`? Instead, update it's sibling `AGENTS.md`. The former is a symlink to the latter, and you'll be blocked from editing.

## Agent skills

### Issue tracker

Issues are tracked as local markdown files under `.scratch/<feature>/` in this repo (no remote tracker). See `docs/agents/issue-tracker.md`.

### Triage labels

The five canonical triage roles use their default names (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `CONTEXT.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.
