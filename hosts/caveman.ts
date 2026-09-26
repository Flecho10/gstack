import type { HostConfig } from '../scripts/host-config';

/**
 * Caveman Code (https://github.com/JuliusBrussee/caveman-code) — terminal coding
 * agent with a Claude Code-compatible skill loader.
 *
 * Its loader (packages/coding-agent/src/core/skills.ts) reads a full superset of
 * Claude's SKILL.md frontmatter and tolerates unknown keys, so generated docs
 * need no structural transformation. Two details drive this config:
 *
 *   - Global skills live under the agent dir, not the config dir root:
 *     `~/.cave/agent/skills/<name>/SKILL.md`. Project skills use `.cave/skills/`.
 *   - Skill validation *rejects* a description over 1024 chars (same limit as
 *     Codex), hence descriptionLimit with 'error' behavior — a too-long
 *     description must fail the build, not ship a skill caveman will refuse.
 *
 * Tool names are lowercase (`bash`, `read`, `write`, `edit`, `grep`, `find`) and
 * the question tool is `clarify`, so tool phrasing is rewritten.
 */
const caveman: HostConfig = {
  name: 'caveman',
  displayName: 'Caveman Code',
  cliCommand: 'caveman',
  cliAliases: ['caveman-code'],

  globalRoot: '.cave/agent/skills/gstack',
  localSkillRoot: '.cave/skills/gstack',
  hostSubdir: '.cave',
  usesEnvVars: true,

  frontmatter: {
    mode: 'allowlist',
    keepFields: ['name', 'description'],
    descriptionLimit: 1024,
    descriptionLimitBehavior: 'error',
  },

  generation: {
    generateMetadata: false,
    skipSkills: ['codex'],
  },

  pathRewrites: [
    { from: '~/.claude/skills/gstack', to: '~/.cave/agent/skills/gstack' },
    { from: '.claude/skills/gstack', to: '.cave/skills/gstack' },
    { from: '.claude/skills', to: '.cave/skills' },
  ],
  toolRewrites: {
    'use the Bash tool': 'use the bash tool',
    'use the Read tool': 'use the read tool',
    'use the Write tool': 'use the write tool',
    'use the Edit tool': 'use the edit tool',
    'use the Grep tool': 'use the grep tool',
    'use the Glob tool': 'use the find tool',
    'use the Agent tool': 'use the agent tool',
    'the Bash tool': 'the bash tool',
    'the Read tool': 'the read tool',
    'the Write tool': 'the write tool',
    'the Edit tool': 'the edit tool',
    'the Grep tool': 'the grep tool',
    'the Glob tool': 'the find tool',
    'the Agent tool': 'the agent tool',
    "Claude Code's Grep tool": 'the grep tool',
    'AskUserQuestion': 'clarify',
  },

  suppressedResolvers: ['GBRAIN_CONTEXT_LOAD', 'GBRAIN_SAVE_RESULTS'],

  runtimeRoot: {
    globalSymlinks: ['bin', 'browse/dist', 'browse/bin', 'design/dist', 'gstack-upgrade', 'ETHOS.md', 'review/specialists', 'qa/templates', 'qa/references', 'plan-devex-review/dx-hall-of-fame.md'],
    globalFiles: {
      'review': ['checklist.md', 'design-checklist.md', 'greptile-triage.md', 'TODOS-format.md'],
    },
  },

  install: {
    prefixable: false,
    linkingStrategy: 'symlink-generated',
  },

  learningsMode: 'basic',
};

export default caveman;
