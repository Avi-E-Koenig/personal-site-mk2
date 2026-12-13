// Commit check: one concern per commit, each with a "why" body (build brief, Guidelines E6).
// Usage: node scripts/commit-audit.mjs [repo=.] [base] [tip=HEAD]
//   base defaults to origin/main, the branch PRs go into (ADR 0011). Until the cutover,
//   origin/rebuild is used instead when it is nearer (fewer commits to the tip).
// Flags (exit 1 on any):
//   NO-BODY   no body besides trailers (Co-Authored-By, Claude-Session, Signed-off-by); chore is exempt
//   LIST      the subject lists several things ("a, b and c", "a and b and c")
//   NO-SCOPE  feat/fix/refactor touching site code without a scope, e.g. feat(home):
//   MIXED     more than one logic module touched. Logic = lib/, content/, i18n/ (x.test.ts counts
//             with x.ts). UI (app/, components/, styles, messages/) is a vertical slice and doesn't
//             count. style/chore commits are exempt: a reformat is cross-cutting by nature.
//   SPLIT     one scope appearing in commits that aren't consecutive
import { execFileSync } from 'node:child_process'

const [dir = '.', baseArg, tip = 'HEAD'] = process.argv.slice(2)
const git = (...args) => execFileSync('git', ['-C', dir, ...args], { encoding: 'utf8' }).trim()
const verify = (ref) => {
  try {
    return git('rev-parse', '--verify', '-q', ref)
  } catch {
    return ''
  }
}

// the candidate the tip is fewest commits ahead of; after the cutover that's always main
const ahead = (ref) => Number(git('rev-list', '--count', `${ref}..${tip}`))
const nearest = ['origin/main', 'origin/rebuild']
  .filter(verify)
  .sort((a, b) => ahead(a) - ahead(b))[0]
const base = baseArg || (nearest ? verify(nearest) : '')
const range = base ? `${base}..${tip}` : tip
const shas = git('rev-list', '--reverse', range).split('\n').filter(Boolean)
if (shas.length === 0) {
  console.log('No commits to check.')
  process.exit(0)
}

const sitePath = /^(app|components|content|lib|i18n|messages)\//
const logicPath = /^(lib|content|i18n)\/.*\.(ts|tsx|js|mjs)$/
const scopeSeen = new Map() // scope -> index of its last commit
let problems = 0

shas.forEach((sha, index) => {
  const subject = git('log', '-1', '--format=%s', sha)
  const body = git('log', '-1', '--format=%b', sha)
    .split('\n')
    .filter((line) => line.trim() && !/^(Co-Authored-By|Claude-Session|Signed-off-by):/i.test(line))
  const files = git('show', '--name-only', '--format=', sha).split('\n').filter(Boolean)
  const [, type, , scope] = subject.match(/^(\w+)(\(([^)]+)\))?!?:/) ?? []
  const flags = []

  if (body.length === 0 && type !== 'chore') flags.push('NO-BODY')
  if (/,.*\band\b|\band\b.*\band\b/.test(subject)) flags.push('LIST')
  if (['feat', 'fix', 'refactor'].includes(type) && !scope && files.some((f) => sitePath.test(f)))
    flags.push('NO-SCOPE')

  if (!['style', 'chore'].includes(type)) {
    const modules = new Set(
      files
        .filter((f) => logicPath.test(f))
        .map((f) => f.replace(/\.test(?=\.\w+$)/, '').replace(/\.\w+$/, '')),
    )
    if (modules.size > 1) flags.push(`MIXED(${[...modules].join('+')})`)
  }

  if (scope) {
    if (scopeSeen.has(scope) && scopeSeen.get(scope) !== index - 1) flags.push(`SPLIT(${scope})`)
    scopeSeen.set(scope, index)
  }

  problems += flags.length
  console.log(
    `${sha.slice(0, 7)} ${subject}${flags.length ? `\n        !! ${flags.join(' ')}` : ''}`,
  )
  console.log(`        ${files.join(', ')}`)
})

console.log(
  problems
    ? `\n${problems} flag(s): fix before pushing (git reset --soft <base>, then re-commit).`
    : '\nNo flags.',
)
process.exitCode = problems ? 1 : 0
