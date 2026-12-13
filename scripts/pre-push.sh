#!/usr/bin/env bash
# Git pre-push gate (installed by simple-git-hooks, see package.json). Blocks the push when:
#   1. commit-audit.mjs flags a commit being pushed (range: remote tip, or the integration branch, .. pushed sha)
#   2. npm run lint / lint:css / typecheck / test fails (CI=1, no watch mode)
#   3. Prettier finds unformatted files among those changed in the push
# Playwright, axe and the sweep are too slow here; they run per PR in GitHub Actions.
# Checks 2-3 run on the working tree: commit or stash first for an exact result.
# Bypass (git push --no-verify) is Avi's call only.
set -uo pipefail

repo="$(git rev-parse --show-toplevel)"
cd "$repo" || exit 1
zero=0000000000000000000000000000000000000000
fail=0
changed=()

# For a new branch: the merge base with origin/main, the branch PRs go into (ADR 0011). Until
# the cutover, origin/rebuild's instead when it is nearer (fewer commits to the pushed tip).
default_base() {
  local best="" best_count="" ref mb count
  for ref in origin/main origin/rebuild; do
    git rev-parse -q --verify "$ref" >/dev/null || continue
    mb="$(git merge-base "$ref" "$1" 2>/dev/null)" || continue
    count="$(git rev-list --count "$mb..$1")"
    if [[ -z "$best_count" || "$count" -lt "$best_count" ]]; then best="$mb" best_count="$count"; fi
  done
  echo "$best"
}

while read -r local_ref local_sha remote_ref remote_sha; do
  [[ "$local_sha" == "$zero" || "$local_ref" == refs/tags/* ]] && continue # branch delete or tag
  base=""
  if [[ "$remote_sha" != "$zero" ]] && git cat-file -e "$remote_sha^{commit}" 2>/dev/null; then
    base="$(git merge-base "$remote_sha" "$local_sha" 2>/dev/null || true)"
  else
    base="$(default_base "$local_sha" || true)"
  fi
  if [[ -n "$base" && "$(git rev-list --count "$base..$local_sha")" == 0 ]]; then continue; fi
  echo "pre-push: auditing ${remote_ref#refs/heads/} (${base:0:7}..${local_sha:0:7})"
  node scripts/commit-audit.mjs . "$base" "$local_sha" || fail=1
  mapfile -t files < <(git diff --name-only --diff-filter=d "${base:-$(git hash-object -t tree /dev/null)}" "$local_sha")
  changed+=("${files[@]}")
done

if [[ ! -d node_modules ]]; then
  echo "pre-push: no node_modules, run npm ci first" >&2
  exit 1
fi

for s in lint lint:css typecheck test; do
  echo "pre-push: npm run $s"
  CI=1 npm run -s "$s" || { echo "pre-push: npm run $s FAILED"; fail=1; }
done

if [[ ${#changed[@]} -gt 0 ]]; then
  mapfile -t present < <(printf '%s\n' "${changed[@]}" | sort -u | while read -r f; do [[ -f "$f" ]] && echo "$f"; done)
  if [[ ${#present[@]} -gt 0 ]]; then
    echo "pre-push: prettier --check (${#present[@]} changed files)"
    npx prettier --check --ignore-unknown "${present[@]}" || fail=1
  fi
fi

if [[ $fail -ne 0 ]]; then
  echo "pre-push: BLOCKED. Fix the problems above." >&2
  exit 1
fi
echo "pre-push: all checks passed"
