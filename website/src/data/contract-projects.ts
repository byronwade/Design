import { reference } from './reference';

export type ContractProject = {
  slug: string;
  title: string;
  shortTitle: string;
  tone: string;
  status: 'Ready' | 'Draft' | 'Example';
  description: string;
  command: string;
  prompt: string;
  files: string[];
  roles: string[];
  skills: { name: string; path: string; when: string; purpose: string }[];
  photos: { label: string; path: string; note: string }[];
  components: { name: string; intent: string; shadcnBase: string; variants?: string[]; states?: string[]; evidence?: string }[];
  routes: string[];
  palette: string[];
  references: string[];
  productIntent: string;
  appType: string;
  platform: string;
  componentSourcePolicy: string;
  referenceManifest: { available: number; selected: number; policy: string; coverage: string[] };
  resolvedContext: string[];
  taskPacket: { request: string; includes: string[] };
  stateMatrix: { component: string; coverage: string[] }[];
  latestReceipt: { status: string; revision: string; command: string; evidence: string[] };
  systemGaps: { classification: string; status: string; summary: string; proposal: string }[];
  entitlements: string[];
};

const warmReferences = [
  'orientation/visual-contract',
  'orientation/agent-workflow',
  'components/actions',
  'components/forms',
  'components/data-display',
  'patterns/pages',
  'sources/coverage',
];

export const contractProjects: ContractProject[] = [
  {
    slug: 'warm-paper-workbench',
    title: 'Warm Paper Workbench',
    shortTitle: 'Warm contract',
    tone: 'Warm, precise, editorial workbench',
    status: 'Ready',
    description:
      'The canonical project contract: one DESIGN.md grammar, generated adapters, optional reference memory, bounded task packets, checks, receipts, and shadcn-derived components rewritten into a warm operating surface.',
    command: 'design init --profile web-app --app-type saas-workbench',
    prompt:
      'Use the Warm Paper Workbench contract. First run the universal design Skill, then run design resolve --request for this task. Read DESIGN.md and only the returned task packet, production code, and applicable approved files under design/references/. Treat shadcn components as optional source primitives, not required dependencies. Redesign every used component so the result feels warm, calm, capable, tactile, and consistent with the approved references. Before reporting done, run design check and design verify --mode release, then provide the receipt path, rendered evidence, and references used.',
    files: [
      'DESIGN.md',
      '.agents/skills/design/SKILL.md',
      '.design/generated/web-app.md',
      '.design/generated/TASK.json',
      '.design/receipts/latest.json',
      'design/references/warm/',
    ],
    roles: ['Design owner', 'Frontend implementer', 'AI agent', 'Reviewer'],
    productIntent: 'Make a production SaaS workbench conform to one warm, compact, evidence-backed design grammar across pages, workflows, and component states.',
    appType: 'saas-workbench',
    platform: 'web-app',
    componentSourcePolicy: 'Component agnostic. shadcn/ui is an optional reference adapter for behavior and naming, never a required dependency or identity source.',
    referenceManifest: {
      available: 7,
      selected: 5,
      policy: 'Resolver selects 3-8 approved references by request, platform, app type, component, state, confidence, and relevance.',
      coverage: ['surface', 'flow', 'component', 'state', 'device', 'preserve', 'do not copy'],
    },
    resolvedContext: ['DESIGN.md grammar', 'web-app profile', 'saas-workbench app type', 'universal design Skill', '5 selected references', 'release evidence gates'],
    taskPacket: {
      request: 'Redesign the contract detail page and component states for the warm workbench.',
      includes: ['intent and risk', 'mapped components', 'selected references with reasons', 'state matrix', 'checks', 'verification command'],
    },
    stateMatrix: [
      { component: 'Button', coverage: ['default', 'hover', 'focus', 'disabled', 'loading'] },
      { component: 'Field', coverage: ['default', 'focus', 'error', 'disabled', 'saving'] },
      { component: 'Table', coverage: ['default', 'empty', 'loading', 'selected', 'stale'] },
      { component: 'Dialog', coverage: ['default', 'focus', 'error', 'destructive', 'recovery'] },
    ],
    latestReceipt: {
      status: 'Release eligible',
      revision: 'active holdout receipt',
      command: 'design verify --mode release --surface approval --evidence artifacts/approval.html',
      evidence: ['rendered html', 'static capture', 'accessibility', 'keyboard/focus', 'responsive', 'states'],
    },
    systemGaps: [
      { classification: 'missing-recipe', status: 'proposed', summary: 'Stale reference recovery needs a reusable dialog recipe before broader release.', proposal: 'Reviewer may promote the recipe into DESIGN.md after evidence review.' },
      { classification: 'mapping-defect', status: 'proposed', summary: 'Unmapped compact table toolbar actions should be tied to production variants.', proposal: 'Add mapping evidence, not page-local CSS.' },
    ],
    entitlements: ['OSS/Core: local init, resolve, check, verify', 'Pro: richer reference organization and private receipts', 'Team: shared baselines, approval workflow, contract registry', 'Enterprise: policy packs, audit export, hosted control plane'],
    skills: [
      { name: 'design', path: '.agents/skills/design/SKILL.md', when: 'Before UI work', purpose: 'Resolve the task, apply the packet, check source, and verify evidence.' },
      { name: 'frontend-design', path: 'skills/frontend-design/SKILL.md', when: 'When shaping a new surface', purpose: 'Turn the contract into a distinctive visual direction instead of generic defaults.' },
      { name: 'better-ui', path: 'skills/better-ui/SKILL.md', when: 'When improving component ergonomics', purpose: 'Tighten control choice, density, hierarchy, and state behavior.' },
      { name: 'design-review', path: '.agents/skills/design-review/SKILL.md', when: 'Compatibility review', purpose: 'Router into the universal design verification receipt.' },
    ],
    photos: [
      { label: 'Desk material', path: 'design/references/warm/desk-material.png', note: 'Paper, clay, ink, and low-glare work surfaces.' },
      { label: 'Product states', path: 'design/references/warm/product-states.png', note: 'Approved forms, tables, cards, and empty states.' },
      { label: 'Mobbin board', path: 'design/references/warm/mobbin-board.md', note: 'Searchable screenshots, flows, and pattern observations.' },
    ],
    components: [
      { name: 'Button', intent: 'A quiet command with enough weight to feel final.', shadcnBase: 'button', variants: ['primary', 'secondary', 'danger'], states: ['default', 'hover', 'focus', 'disabled', 'loading'], evidence: 'benchmarks/component-fidelity/button' },
      { name: 'Input', intent: 'A paper-field control with clear focus and error space.', shadcnBase: 'input', variants: ['text', 'search', 'error'], states: ['default', 'focus', 'error', 'disabled'], evidence: '.design/components/FORMS.md' },
      { name: 'Card', intent: 'A bounded work object, not a decorative panel.', shadcnBase: 'card', variants: ['work object', 'metric', 'reference'], states: ['default', 'hover', 'selected', 'stale'], evidence: 'benchmarks/component-fidelity/metric-card' },
      { name: 'Tabs', intent: 'Mode switching that preserves task context.', shadcnBase: 'tabs', variants: ['view bar', 'segmented'], states: ['default', 'focus', 'selected', 'disabled'], evidence: '.design/components/NAVIGATION.md' },
      { name: 'Table', intent: 'Dense comparison with calm rhythm and readable scan lines.', shadcnBase: 'table', variants: ['compact', 'sortable', 'bulk'], states: ['default', 'loading', 'empty', 'selected', 'error'], evidence: '.design/components/DATA-DISPLAY.md' },
      { name: 'Dialog', intent: 'A deliberate interruption with ownership and consequence.', shadcnBase: 'dialog', variants: ['confirm', 'destructive', 'recovery'], states: ['default', 'focus', 'saving', 'error'], evidence: '.design/components/FEEDBACK-OVERLAYS.md' },
    ],
    routes: ['/', '/contracts/', '/contracts/warm-paper-workbench/', '/docs/'],
    palette: ['#f3eee5', '#fffdf8', '#2b2723', '#9b4f32', '#675f57'],
    references: warmReferences,
  },
  {
    slug: 'graphite-saas-console',
    title: 'Graphite SaaS Console',
    shortTitle: 'Graphite console',
    tone: 'Dense, neutral, operations-first',
    status: 'Example',
    description:
      'A contract pack for dashboards and admin tools where tables, filters, permissions, and repeated actions matter more than brand expression.',
    command: 'design resolve --request "Apply graphite operations console constraints"',
    prompt:
      'Use the Graphite SaaS Console contract. Run the universal design Skill first, then design resolve --request. Keep the interface dense and neutral. Start from shadcn primitives only when they help behavior, then restyle each component for compact operations, strong keyboard use, and clear hierarchy. Use design/references/ only for approved screenshots and state evidence. Finish with design check and design verify --mode release.',
    files: ['DESIGN.md', '.agents/skills/design/SKILL.md', '.design/generated/TASK.json', '.design/receipts/latest.json', 'design/references/graphite/'],
    roles: ['Product engineer', 'AI agent', 'Design reviewer'],
    productIntent: 'Keep an operations-heavy SaaS console dense, keyboard-capable, neutral, and readable while still forcing evidence before acceptance.',
    appType: 'admin-console',
    platform: 'web-app',
    componentSourcePolicy: 'Custom or shadcn-derived primitives may be used, but graphite table, filter, command, and sheet recipes own the final result.',
    referenceManifest: { available: 5, selected: 4, policy: 'Select dense operations references for tables, filters, command search, permissions, and recovery states.', coverage: ['table', 'filter', 'command', 'permission', 'empty', 'error'] },
    resolvedContext: ['DESIGN.md grammar', 'web-app profile', 'admin-console app type', 'graphite recipes', '4 selected references', 'release evidence gates'],
    taskPacket: { request: 'Apply graphite operations console constraints to filters, table, and inspector flows.', includes: ['density rules', 'keyboard behavior', 'bulk action constraints', 'selected reference notes', 'unmapped surface checks'] },
    stateMatrix: [
      { component: 'Command', coverage: ['default', 'empty', 'loading', 'keyboard focus'] },
      { component: 'Data table', coverage: ['default', 'loading', 'empty', 'selected', 'bulk'] },
      { component: 'Sheet', coverage: ['default', 'permission', 'dirty', 'saving', 'error'] },
    ],
    latestReceipt: { status: 'Example receipt', revision: 'local fixture', command: 'design verify --mode release --surface console --evidence artifacts/console.html', evidence: ['rendered html', 'keyboard/focus', 'overflow', 'states'] },
    systemGaps: [
      { classification: 'mapping-defect', status: 'proposed', summary: 'Saved-view filter chips need a production mapping before release.', proposal: 'Promote mapping after reviewer accepts the evidence.' },
    ],
    entitlements: ['OSS/Core: local workflows', 'Team: shared review queues', 'Enterprise: admin policy packs'],
    skills: [
      { name: 'design', path: '.agents/skills/design/SKILL.md', when: 'Before UI work', purpose: 'Resolve target context, app type, mappings, and references.' },
      { name: 'better-ui', path: 'skills/better-ui/SKILL.md', when: 'When tightening workflows', purpose: 'Improve dense operations, filters, controls, and repeated action states.' },
      { name: 'code-review', path: 'skills/code-review/SKILL.md', when: 'Before merge', purpose: 'Find behavioral regressions, missing tests, and implementation risk.' },
    ],
    photos: [
      { label: 'Admin scans', path: 'design/references/graphite/admin-scans.png', note: 'High-density tables and filters.' },
      { label: 'Console states', path: 'design/references/graphite/console-states.png', note: 'Permissions, empty states, and recovery.' },
    ],
    components: [
      { name: 'Command', intent: 'Fast navigation and action dispatch.', shadcnBase: 'command', variants: ['global', 'scoped'], states: ['default', 'empty', 'loading', 'focus'], evidence: '.design/components/COMMANDS-SEARCH.md' },
      { name: 'Data table', intent: 'Persistent comparison and bulk work.', shadcnBase: 'table', variants: ['compact', 'bulk', 'sortable'], states: ['default', 'empty', 'loading', 'selected'], evidence: 'benchmarks/component-fidelity/filter' },
      { name: 'Sheet', intent: 'Inspect without losing the table.', shadcnBase: 'sheet', variants: ['inspector', 'editor'], states: ['default', 'dirty', 'saving', 'error'], evidence: '.design/components/FEEDBACK-OVERLAYS.md' },
      { name: 'Select', intent: 'Low-friction filtering.', shadcnBase: 'select', variants: ['single', 'multi', 'saved view'], states: ['default', 'hover', 'disabled', 'empty'], evidence: '.design/components/FORMS.md' },
    ],
    routes: ['/contracts/graphite-saas-console/'],
    palette: ['#111111', '#1f1f1f', '#f6f6f6', '#858585', '#9eb7ff'],
    references: ['components/data-display', 'components/commands-search', 'patterns/shells', 'platforms/web-app'],
  },
  {
    slug: 'visual-reference-starter',
    title: 'Visual Reference Starter',
    shortTitle: 'Reference starter',
    tone: 'Source-heavy, flexible, component agnostic',
    status: 'Draft',
    description:
      'A starter contract focused on reference images, Mobbin-style observations, source provenance, and repeatable AI instructions before a final brand direction exists.',
    command: 'design init --profile web-app',
    prompt:
      'Create a visual reference starter contract. Do not download bulk photos by default. Keep media under design/references/ or a permissioned external source. Add only approved screenshots or product photos, summarize what to preserve in DESIGN.md, and require the AI to run the universal design Skill before UI changes.',
    files: ['DESIGN.md', '.agents/skills/design/SKILL.md', '.design/generated/TASK.json', 'design/references/starter/'],
    roles: ['Founder', 'Designer', 'AI agent'],
    productIntent: 'Give a team a safe starting place for approved product photos, screenshots, golden states, and Mobbin-style notes before the final system is mature.',
    appType: 'content-studio',
    platform: 'web-app',
    componentSourcePolicy: 'No component package required. The contract first organizes references, annotations, provenance, and AI instructions.',
    referenceManifest: { available: 0, selected: 0, policy: 'Start with zero references or add a small approved set; never download bulk images into the package.', coverage: ['kind', 'source', 'license', 'surface', 'flow', 'component', 'state', 'preserve', 'do not copy'] },
    resolvedContext: ['DESIGN.md grammar', 'web-app profile', 'reference policy', 'universal design Skill', 'optional reference manifest'],
    taskPacket: { request: 'Create a starter reference board and prompt policy for future UI work.', includes: ['reference metadata', 'ownership', 'annotations', 'AI policy', 'check and verify expectations'] },
    stateMatrix: [
      { component: 'Reference card', coverage: ['empty', 'draft', 'approved', 'stale'] },
      { component: 'Annotation', coverage: ['default', 'focus', 'editing', 'error'] },
      { component: 'Prompt panel', coverage: ['default', 'copied', 'missing reference'] },
    ],
    latestReceipt: { status: 'Draft', revision: 'starter fixture', command: 'design verify --mode development --surface references --evidence artifacts/references.html', evidence: ['rendered html', 'states'] },
    systemGaps: [
      { classification: 'missing-skill', status: 'proposed', summary: 'Image annotation extraction should become a project skill once references exist.', proposal: 'Add the skill adapter only after the team approves real reference examples.' },
    ],
    entitlements: ['OSS/Core: local references and packets', 'Pro: richer private reference libraries', 'Team: approvals and shared baselines'],
    skills: [
      { name: 'design', path: '.agents/skills/design/SKILL.md', when: 'Before UI work', purpose: 'Bind visual references to the resolved task packet.' },
      { name: 'frontend-design', path: 'skills/frontend-design/SKILL.md', when: 'When translating references into UI', purpose: 'Create a distinctive direction from approved visual inputs.' },
      { name: 'image-to-code', path: 'skills/image-to-code/SKILL.md', when: 'When a screenshot must become implementation guidance', purpose: 'Extract structure and component clues from approved images.' },
    ],
    photos: [
      { label: 'Approved screenshots', path: 'design/references/starter/screenshots/', note: 'A small folder, added by the project owner.' },
      { label: 'Product photos', path: 'design/references/starter/photos/', note: 'Optional photos for mood, material, and object truth.' },
      { label: 'Pattern notes', path: 'DESIGN.md#references', note: 'Mobbin-style tags without copied data.' },
    ],
    components: [
      { name: 'Card', intent: 'Reusable object framing for reference notes.', shadcnBase: 'card', variants: ['source', 'golden', 'pattern'], states: ['empty', 'approved', 'stale'], evidence: '.design/patterns/PAGES.md' },
      { name: 'Badge', intent: 'Pattern, flow, and confidence tags.', shadcnBase: 'badge', variants: ['kind', 'confidence', 'state'], states: ['default', 'warning', 'approved'], evidence: 'benchmarks/component-fidelity/status-badge' },
      { name: 'Textarea', intent: 'AI-ready design notes and prompts.', shadcnBase: 'textarea', variants: ['annotation', 'prompt'], states: ['default', 'focus', 'error'], evidence: '.design/components/FORMS.md' },
      { name: 'Accordion', intent: 'Progressive disclosure for reference evidence.', shadcnBase: 'accordion', variants: ['source details', 'annotations'], states: ['collapsed', 'expanded', 'focus'], evidence: '.design/components/DATA-DISPLAY.md' },
    ],
    routes: ['/contracts/visual-reference-starter/'],
    palette: ['#f8f8f4', '#ffffff', '#20201d', '#52616b', '#d9b26f'],
    references: ['sources/coverage', 'sources/primary', 'components/component-index', 'patterns/pages'],
  },
];

export const contractProjectBySlug = new Map(contractProjects.map((project) => [project.slug, project]));

export const contractReferences = (project: ContractProject) =>
  project.references.map((slug) => reference.find((item) => item.slug === slug)).filter(Boolean);
