import path from 'node:path';
import { hash, safeId, writeJson } from './utils.mjs';

const ALLOWED_CLASSIFICATIONS = new Set(['local-exception', 'mapping-defect', 'missing-recipe', 'missing-skill', 'contract-defect']);

function normalizeClassification(value) {
  const classification = String(value ?? '').trim();
  if (!ALLOWED_CLASSIFICATIONS.has(classification)) {
    throw new Error(`Unknown system-gap classification: ${classification || '(missing)'}`);
  }
  return classification;
}

export function normalizeSystemGapProposal(input) {
  const classification = normalizeClassification(input.classification);
  const createdAt = input.createdAt ?? new Date().toISOString();
  const seed = JSON.stringify({
    classification,
    summary: input.summary,
    evidence: input.evidence,
    proposal: input.proposal,
    createdAt,
  });
  const id = input.id ?? `system-gap-${safeId(`${classification}-${hash(seed).slice(0, 12)}`)}`;
  return {
    schemaVersion: 1,
    id,
    classification,
    status: input.status ?? 'proposed',
    summary: String(input.summary ?? '').trim(),
    evidence: {
      source: String(input.evidence?.source ?? input.evidence?.receipt ?? 'manual-review'),
      ...(input.evidence?.revision ? { revision: String(input.evidence.revision) } : {}),
      ...(input.evidence?.receipt ? { receipt: String(input.evidence.receipt) } : {}),
      ...(input.evidence?.surface ? { surface: String(input.evidence.surface) } : {}),
      ...(input.evidence?.findings ? { findings: input.evidence.findings.map(String) } : {}),
    },
    proposal: {
      targetArtifact: String(input.proposal?.targetArtifact ?? '').trim(),
      change: String(input.proposal?.change ?? '').trim(),
      ...(input.proposal?.reason ? { reason: String(input.proposal.reason) } : {}),
      ...(input.proposal?.futurePacketEffect ? { futurePacketEffect: String(input.proposal.futurePacketEffect) } : {}),
    },
    createdAt,
  };
}

export async function recordSystemGapProposal({ target, gap }) {
  const proposal = normalizeSystemGapProposal(gap);
  if (!proposal.summary) throw new Error('System-gap proposal requires a summary.');
  if (!proposal.proposal.targetArtifact) throw new Error('System-gap proposal requires proposal.targetArtifact.');
  if (!proposal.proposal.change) throw new Error('System-gap proposal requires proposal.change.');
  const relative = `.design/receipts/gaps/${proposal.id}.json`;
  await writeJson(path.join(target, relative), proposal);
  return { ...proposal, receipt: relative, promoted: false };
}
