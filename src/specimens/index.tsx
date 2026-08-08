import { DispatchSettingsSpecimen } from "./dispatch-settings";
import { PrecisionWorkbenchSpecimen } from "./precision-workbench";
import { RevenueEvidenceSpecimen } from "./revenue-evidence";
import { TechnicianCheckinSpecimen } from "./technician-checkin";
import { WorkOrderDetailSpecimen } from "./work-order-detail";
import { WorkOrdersIndexSpecimen } from "./work-orders-index";
import type { SpecimenDefinition } from "./types";

export type { SpecimenDefinition, SpecimenState, SpecimenViewport } from "./types";

/**
 * The canonical specimen library.
 *
 * These are the screens an agent reads before building a comparable one. Each
 * carries the reasoning that makes it reusable — what the screen is for, what
 * a product is expected to change, and what must survive reuse — plus the
 * state matrix and viewports its screenshot baselines cover (D-011).
 *
 * Mount them in a development-only `/design-system` route by iterating this
 * array; see `docs/SPECIMENS.md`.
 */
export const specimens: SpecimenDefinition[] = [
  {
    id: "precision-workbench",
    title: "Precision workbench — issues",
    job: "An operations lead navigating, filtering, selecting, and inspecting active work without losing context.",
    profile: "workbench",
    pattern: "AppShell",
    rationale:
      "The persistent inverted-L frame separates workspace navigation from the selected view. Content carries the strongest contrast; chrome recedes. The resource list stays planar and row-first, selection and navigation are separate native controls, and the inspector supports the work without displacing it.",
    mayVary: [
      "Workspace and team navigation vocabulary.",
      "Metadata shown at the trailing edge of each resource row.",
      "Which view controls remain visible before moving into display options.",
      "Inspector properties and activity content.",
    ],
    mustNotVary: [
      "AppShell owns the only main landmark and all persistent shell geometry.",
      "The location bar, view bar, and content remain distinct hierarchy layers.",
      "A resource row contains a real identity link and a separately named selection control.",
      "Hover, focus, active record, and bulk selection do not become one ambiguous state.",
      "On constrained screens navigation becomes a Sheet and the inspector leaves the split layout.",
      "First-run empty, no-results, loading, failure, and dense states remain complete compositions.",
    ],
    states: ["default", "loading", "empty", "no-results", "error", "dense"],
    viewports: ["desktop", "narrow"],
    render: (state) => <PrecisionWorkbenchSpecimen state={state} />,
  },
  {
    id: "work-orders-index",
    title: "Work orders — resource index",
    job: "A dispatcher finding the jobs that need attention and acting on several at once.",
    profile: "workbench",
    pattern: "ListPage",
    rationale:
      "The table is the page. Search, filters, and the create action share one command region; the summary strip is one line of context, not a dashboard. Selecting rows reveals a visible bulk action bar, so bulk work never depends on a hover menu.",
    mayVary: [
      "Columns, their order, and which ones truncate first.",
      "Which filters sit in the command region and which move behind More filters.",
      "The summary strip contents, or dropping it entirely.",
      "Domain status vocabulary and its mapping onto Badge tones.",
    ],
    mustNotVary: [
      "The work surface stays dominant; summary metrics stay subordinate.",
      "Bulk actions appear as buttons in a visible bar while rows are selected.",
      "Every action in the row menu also exists somewhere visible (UI012).",
      "Amounts are right-aligned and tabular; text columns are left-aligned.",
      "First-run empty and no-results empty are different screens with different copy.",
    ],
    states: ["default", "loading", "empty", "no-results", "error", "dense"],
    viewports: ["desktop", "narrow"],
    render: (state) => <WorkOrdersIndexSpecimen state={state} />,
  },
  {
    id: "work-order-detail",
    title: "Work order — record workspace",
    job: "A dispatcher or supervisor understanding one job and driving it to invoice.",
    profile: "workbench",
    pattern: "DetailPage",
    rationale:
      "Identity, status, and the primary action stay in the header while tabs switch peer views of the same object. The inspector holds supporting context — customer, agreement, activity — and never becomes the work. The destructive path is separated, confirmed with the consequence stated, and reversible for a named window.",
    mayVary: [
      "Tab set and their order.",
      "Inspector cards and what counts as supporting context.",
      "Which secondary actions sit in the header versus the overflow menu.",
    ],
    mustNotVary: [
      "The header keeps its position as the record changes.",
      "The primary action is a concrete verb, and the destructive action is not adjacent to it.",
      "Destructive confirmation names the object and states what is lost and what is recoverable.",
      "The inspector stacks after the main column below its breakpoint rather than shrinking into a gutter.",
    ],
    states: ["default", "loading", "error", "no-results"],
    viewports: ["desktop", "narrow"],
    render: (state) => <WorkOrderDetailSpecimen state={state} />,
  },
  {
    id: "dispatch-settings",
    title: "Dispatch settings — settings workbench",
    job: "A branch manager changing how jobs are scheduled, assigned, and escalated.",
    profile: "workbench",
    pattern: "SettingsPage",
    rationale:
      "Each section is a complete job with its own explanation and its own save, so nothing waits on a single distant submit. Immediate settings use switches and say they take effect immediately; staged settings use a save footer. The destructive section is separated, quantifies the blast radius, and requires typed confirmation.",
    mayVary: [
      "Section set, order, and navigation labels.",
      "Which settings are immediate and which are staged behind a save.",
    ],
    mustNotVary: [
      "Labels are persistent; placeholder text never replaces a label.",
      "Help is inline before it is ever a tooltip.",
      "Validation names the fix, not only the failure.",
      "Immediate and staged settings are visibly different and say which they are.",
      "The destructive section states consequence and scope before offering the action.",
    ],
    states: ["default", "loading", "error"],
    viewports: ["desktop", "narrow"],
    render: (state) => <DispatchSettingsSpecimen state={state} />,
  },
  {
    id: "revenue-evidence",
    title: "Revenue evidence — decision page",
    job: "A branch owner deciding whether the emergency service push was worth it.",
    profile: "evidence",
    pattern: "EvidencePage",
    rationale:
      "The question is the title and the answer is the first paragraph, including the part of the answer that is unflattering. Proof descends in decisiveness: headline metrics, a shared-scale comparison, then the exact table. Assumptions and sources stay one disclosure away so an auditor never has to ask. The shared baseline is structural rather than a convention to remember: ComparisonScale takes the amounts and derives the scale, so a caller cannot normalize each bar against itself.",
    mayVary: [
      "Which metrics lead, and the comparison basis offered in the controls.",
      "Whether the comparison band uses bars, a chart, or a table.",
    ],
    mustNotVary: [
      "Every metric states its period and basis.",
      "Alternatives are compared on one shared scale.",
      "An exact table exists for any material figure shown graphically.",
      "Assumptions, exclusions, and refresh cadence are reachable from the page.",
      "Direction is carried by arrow and sign as well as color, and intent says whether the direction is good.",
    ],
    states: ["default", "loading", "error"],
    viewports: ["desktop", "narrow"],
    render: (state) => <RevenueEvidenceSpecimen state={state} />,
  },
  {
    id: "technician-checkin",
    title: "Technician check-in — guided flow",
    job: "A technician recording what they did, on a phone, in a plant room, mid-job.",
    profile: "guided",
    pattern: "GuidedFlow",
    rationale:
      "One job owns the screen and progress says how much is left. Controls use the touch size rather than the workbench size, the primary action names what it does, and Back is always present so a wrong tap costs one tap. Validation sits with the field it blocks. It records the same work the workbench specimens bill for.",
    mayVary: [
      "Step count, step labels, and which fields each step collects.",
      "Whether a step confirms progress inline or advances immediately.",
    ],
    mustNotVary: [
      "One clear job per step, with explicit progress and an explicit finish.",
      "Touch targets use the touch control size; workbench density is not carried over.",
      "The primary action is a concrete verb, never Continue alone.",
      "A choice is a real radio group, not buttons that look selected.",
      "Recovery is always available: Back is never hidden behind a gesture.",
    ],
    states: ["default", "error"],
    viewports: ["touch", "narrow"],
    render: (state) => <TechnicianCheckinSpecimen state={state} />,
  },
];

export function getSpecimen(id: string): SpecimenDefinition | undefined {
  return specimens.find((specimen) => specimen.id === id);
}

export {
  DispatchSettingsSpecimen,
  PrecisionWorkbenchSpecimen,
  RevenueEvidenceSpecimen,
  TechnicianCheckinSpecimen,
  WorkOrderDetailSpecimen,
  WorkOrdersIndexSpecimen,
};
