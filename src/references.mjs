import fs from 'node:fs/promises';
import path from 'node:path';
import { exists, hash, safeId } from './utils.mjs';

const IMAGE_EXTENSIONS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.avif', '.gif']);
const REFERENCE_MANIFEST = 'design/references/manifest.json';
const MIN_SELECTED = 3;
const MAX_SELECTED = 8;

function list(value) {
  if (!value) return [];
  return Array.isArray(value) ? value.map(String).filter(Boolean) : [String(value)];
}

function lowerList(value) {
  return list(value).map((item) => item.toLowerCase());
}

function section(markdown, heading) {
  const lines = markdown.split(/\r?\n/);
  const start = lines.findIndex((line) => line.trim() === `## ${heading}`);
  if (start === -1) return '';
  const end = lines.findIndex((line, index) => index > start && /^##\s+/.test(line));
  return lines.slice(start + 1, end === -1 ? undefined : end).join('\n').trim();
}

function referenceText(reference) {
  return [
    reference.id,
    reference.title,
    reference.summary,
    ...(reference.tags ?? []),
    ...Object.values(reference.appliesTo ?? {}).flatMap((value) => list(value)),
    ...(reference.preserve ?? []),
    ...(reference.doNotCopy ?? []),
  ].filter(Boolean).join(' ').toLowerCase();
}

function normalizeReference(reference, index = 0) {
  const id = safeId(reference.id ?? reference.title ?? `reference-${index + 1}`);
  return {
    id,
    kind: reference.kind ?? 'pattern',
    title: reference.title ?? id,
    summary: reference.summary ?? '',
    source: reference.source ?? { path: REFERENCE_MANIFEST },
    appliesTo: reference.appliesTo ?? {},
    ownership: reference.ownership ?? { owner: 'project', license: 'project-approved', source: reference.source?.url ?? reference.source?.path ?? 'DESIGN.md' },
    preserve: list(reference.preserve),
    doNotCopy: list(reference.doNotCopy),
    confidence: Number.isFinite(reference.confidence) ? reference.confidence : 0.65,
    relevance: Number.isFinite(reference.relevance) ? reference.relevance : 0.5,
    annotations: reference.annotations ?? [],
    tags: list(reference.tags),
  };
}

async function fileReference(target, relative) {
  const absolute = path.join(target, relative);
  const extension = path.extname(relative).toLowerCase();
  const kind = IMAGE_EXTENSIONS.has(extension) ? 'image' : 'pattern';
  const digest = await fs.readFile(absolute).then((content) => hash(content), () => null);
  return normalizeReference({
    id: safeId(relative.replace(/^design\/references\//, '').replace(/\.[^.]+$/, '')),
    kind,
    title: path.basename(relative),
    summary: kind === 'image' ? 'Approved local visual reference file.' : 'Approved local reference note.',
    source: { path: relative, ...(digest ? { sha256: digest } : {}) },
    ownership: { owner: 'project', license: 'project-approved', source: relative },
    preserve: ['Surface-specific mood, hierarchy, and state treatment after applicability is confirmed.'],
    doNotCopy: ['Do not treat this file as universal authority or copy unapproved brand/product details.'],
    confidence: 0.45,
    relevance: 0.35,
    tags: [kind, path.basename(path.dirname(relative))],
  });
}

async function inventoryReferences(target) {
  const root = path.join(target, 'design/references');
  if (!await exists(root)) return [];
  const results = [];
  async function walk(relative = '') {
    const directory = path.join(root, relative);
    const entries = await fs.readdir(directory, { withFileTypes: true });
    for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name))) {
      const child = path.join(relative, entry.name);
      const normalized = child.replaceAll(path.sep, '/');
      if (normalized === 'manifest.json') continue;
      if (entry.isDirectory()) await walk(child);
      else if (IMAGE_EXTENSIONS.has(path.extname(entry.name).toLowerCase()) || entry.name.endsWith('.md')) {
        results.push(await fileReference(target, `design/references/${normalized}`));
      }
    }
  }
  await walk();
  return results;
}

function designReferences(design) {
  const refs = section(design, 'References');
  if (!refs) return [];
  const lines = refs
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('##'))
    .slice(0, 8);
  return lines.map((line, index) => normalizeReference({
    id: `design-md-reference-${index + 1}`,
    kind: 'pattern',
    title: `DESIGN.md reference policy ${index + 1}`,
    summary: line.replace(/^[-*]\s*/, ''),
    source: { path: 'DESIGN.md#references' },
    ownership: { owner: 'project', license: 'project-authored', source: 'DESIGN.md' },
    preserve: ['Project reference policy and applicability rule.'],
    doNotCopy: ['Do not replace token, accessibility, platform, or production mapping authority.'],
    confidence: 0.7,
    relevance: 0.45,
    tags: ['policy', 'references'],
  }));
}

export async function loadReferenceManifest({ target }) {
  const manifestPath = path.join(target, REFERENCE_MANIFEST);
  if (!await exists(manifestPath)) return { schemaVersion: 1, path: REFERENCE_MANIFEST, references: [], loaded: false };
  const manifest = JSON.parse(await fs.readFile(manifestPath, 'utf8'));
  return {
    schemaVersion: manifest.schemaVersion,
    path: REFERENCE_MANIFEST,
    references: (manifest.references ?? []).map(normalizeReference),
    loaded: true,
  };
}

function scoreReference(reference, { requestWords, taskModel, targetPlan }) {
  const text = referenceText(reference);
  const reasons = [];
  let score = (reference.relevance ?? 0.5) + (reference.confidence ?? 0.5) * 0.5;

  const wordHits = requestWords.filter((word) => text.includes(word));
  if (wordHits.length) {
    score += Math.min(wordHits.length, 6) * 0.6;
    reasons.push(`matches request terms: ${wordHits.slice(0, 4).join(', ')}`);
  }

  const applies = reference.appliesTo ?? {};
  if (lowerList(applies.platforms).includes(String(targetPlan.profileId).toLowerCase())) {
    score += 1.1;
    reasons.push(`matches target profile ${targetPlan.profileId}`);
  }
  if (targetPlan.appType && lowerList(applies.appTypes).includes(String(targetPlan.appType).toLowerCase())) {
    score += 0.9;
    reasons.push(`matches app type ${targetPlan.appType}`);
  }
  const componentHits = taskModel.components?.filter((component) => lowerList(applies.components).includes(component)) ?? [];
  if (componentHits.length) {
    score += componentHits.length * 0.8;
    reasons.push(`matches component intent: ${componentHits.join(', ')}`);
  }
  const stateHits = taskModel.states?.filter((state) => lowerList(applies.states).includes(state)) ?? [];
  if (stateHits.length) {
    score += Math.min(stateHits.length, 3) * 0.35;
    reasons.push(`covers state: ${stateHits.slice(0, 3).join(', ')}`);
  }
  if (!reasons.length) reasons.push('available approved reference; no stronger task-specific match found');
  return { score: Number(score.toFixed(3)), reasons };
}

export async function selectTaskReferences({ target, design, requestWords, taskModel, targetPlan, limit = MAX_SELECTED }) {
  const manifest = await loadReferenceManifest({ target });
  const candidates = [
    ...manifest.references,
    ...await inventoryReferences(target),
    ...designReferences(design),
  ];
  const seen = new Set();
  const scored = candidates
    .filter((candidate) => {
      const key = candidate.source?.path ?? candidate.source?.url ?? candidate.id;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .map((candidate) => ({ ...candidate, selection: scoreReference(candidate, { requestWords, taskModel, targetPlan }) }))
    .sort((a, b) => b.selection.score - a.selection.score || a.id.localeCompare(b.id));
  const selectedLimit = Math.max(Math.min(limit, MAX_SELECTED), MIN_SELECTED);
  const selected = scored.slice(0, Math.min(selectedLimit, scored.length));
  return {
    policy: 'Select 3-8 approved references by request, platform, app type, component, state, confidence, and relevance; use fewer only when fewer exist.',
    manifest: { path: manifest.path, loaded: manifest.loaded, count: manifest.references.length },
    availableCount: scored.length,
    selectedCount: selected.length,
    items: selected.map((reference) => ({
      id: reference.id,
      kind: reference.kind,
      title: reference.title,
      source: reference.source,
      appliesTo: reference.appliesTo,
      preserve: reference.preserve,
      doNotCopy: reference.doNotCopy,
      confidence: reference.confidence,
      relevance: reference.relevance,
      annotations: reference.annotations,
      reason: reference.selection.reasons.join('; '),
      score: reference.selection.score,
      fingerprint: hash(JSON.stringify({ source: reference.source, preserve: reference.preserve, doNotCopy: reference.doNotCopy })).slice(0, 16),
    })),
  };
}
