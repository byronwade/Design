"use client";

import { Alert } from "../components/ui/alert";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Skeleton } from "../components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import { Metric } from "../components/metric";
import { EvidencePage, EvidenceSection } from "../patterns/evidence-page";
import { formatCents, formatCompactCents, revenueBySegment } from "./fixtures";
import type { SpecimenState } from "./types";

const currentTotal = revenueBySegment.reduce((sum, row) => sum + row.currentCents, 0);
const priorTotal = revenueBySegment.reduce((sum, row) => sum + row.priorCents, 0);
const totalJobs = revenueBySegment.reduce((sum, row) => sum + row.jobs, 0);

function changePercent(current: number, prior: number): number {
  return ((current - prior) / prior) * 100;
}

function formatChange(value: number): string {
  return `${value >= 0 ? "+" : "−"}${Math.abs(value).toFixed(1)}%`;
}

/**
 * Canonical evidence page.
 *
 * The reader's question is the title, the answer is the first paragraph, and
 * everything below it is the proof in descending order of decisiveness. An
 * executive can stop after the answer; an auditor can reach the exact table
 * and the assumptions without asking anyone.
 *
 * The comparison uses a shared bar scale rather than a chart library: length
 * on a common baseline is the fastest quantitative comparison there is, and
 * the exact numbers sit in the table directly beneath it.
 */
export function RevenueEvidenceSpecimen({ state = "default" }: { state?: SpecimenState }) {
  if (state === "loading") {
    return <RevenueEvidenceLoading />;
  }

  const maxCents = Math.max(...revenueBySegment.map((row) => row.currentCents));

  return (
    <EvidencePage
      question="Did the emergency service push pay for itself?"
      timeframe="Seattle branch · Jul 1 – Aug 6, 2026 compared with the same 37 days a year ago · Source: billed invoices, excluding tax"
      controls={
        <>
          <Select defaultValue="ytd-window">
            <SelectTrigger className="w-56" aria-label="Comparison period">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ytd-window">vs. same period last year</SelectItem>
              <SelectItem value="prior">vs. previous 37 days</SelectItem>
              <SelectItem value="plan">vs. plan</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="secondary">Export CSV</Button>
        </>
      }
      answer={
        <>
          Yes, but narrowly and not everywhere. Emergency service revenue rose{" "}
          <strong className="font-semibold tabular-nums">
            {formatChange(changePercent(41285000, 33190000))}
          </strong>{" "}
          and carried the branch to{" "}
          <strong className="font-semibold tabular-nums">{formatCents(currentTotal)}</strong>, up{" "}
          <span className="tabular-nums">
            {formatChange(changePercent(currentTotal, priorTotal))}
          </span>
          . Installation revenue fell{" "}
          <span className="tabular-nums">{formatChange(changePercent(19875000, 24460000))}</span>{" "}
          over the same period, and installation carries the thinnest margin of the four
          segments, so the branch traded volume for mix.
        </>
      }
      methodology={
        <>
          <p>
            Revenue is recognized on the invoice date, not the job date. Jobs completed but not
            yet invoiced ({formatCents(2841500)} as of Aug 6) are excluded, which understates the
            most recent week.
          </p>
          <p>
            Margin is gross: labor at loaded cost, parts at landed cost, no allocation of branch
            overhead or vehicle depreciation.
          </p>
          <p>
            The comparison period is aligned by day count, not by calendar month, because the
            branch opened mid-July last year.
          </p>
          <p>
            Two cancelled installation contracts sit outside this view. Reporting owns this
            dataset; figures refresh nightly at 02:00 Pacific.
          </p>
        </>
      }
    >
      {state === "error" && (
        <Alert tone="danger" title="Comparison period could not be loaded">
          Current-period figures are shown without a comparison. Do not read the change column
          until the prior period returns.
        </Alert>
      )}

      <EvidenceSection title="Headline" note="Billed, excluding tax">
        <Card>
          <CardContent className="grid gap-[var(--ds-space-6)] pt-[var(--ds-space-4)] sm:grid-cols-2 xl:grid-cols-4">
            <Metric
              label="Total revenue"
              value={formatCompactCents(currentTotal)}
              period="Jul 1 – Aug 6, 2026"
              change={{
                direction: "up",
                label: formatChange(changePercent(currentTotal, priorTotal)),
              }}
              intent="positive"
            />
            <Metric
              label="Emergency service"
              value={formatCompactCents(41285000)}
              period="Jul 1 – Aug 6, 2026"
              change={{
                direction: "up",
                label: formatChange(changePercent(41285000, 33190000)),
              }}
              intent="positive"
            />
            <Metric
              label="Installation"
              value={formatCompactCents(19875000)}
              period="Jul 1 – Aug 6, 2026"
              change={{
                direction: "down",
                label: formatChange(changePercent(19875000, 24460000)),
              }}
              intent="negative"
              footnote="Thinnest margin of the four segments."
            />
            <Metric
              label="Jobs billed"
              value={totalJobs.toLocaleString("en-US")}
              period="Jul 1 – Aug 6, 2026"
              change={{ direction: "up", label: "+8.9%" }}
              intent="neutral"
              footnote="More jobs, smaller average job."
            />
          </CardContent>
        </Card>
      </EvidenceSection>

      <EvidenceSection
        title="Where the revenue came from"
        note="Bars share one scale; exact figures are in the table below"
      >
        <Card>
          <CardContent className="space-y-[var(--ds-space-4)] pt-[var(--ds-space-4)]">
            {revenueBySegment.map((row) => {
              const change = changePercent(row.currentCents, row.priorCents);
              return (
                <div key={row.segment} className="min-w-0">
                  <div className="flex items-baseline justify-between gap-[var(--ds-space-3)] text-sm">
                    <span className="min-w-0 truncate">{row.segment}</span>
                    <span className="shrink-0 tabular-nums">
                      {formatCents(row.currentCents)}
                      <span
                        className={
                          change >= 0
                            ? "ml-[var(--ds-space-2)] text-[var(--ds-success)]"
                            : "ml-[var(--ds-space-2)] text-[var(--ds-danger)]"
                        }
                      >
                        {formatChange(change)}
                      </span>
                    </span>
                  </div>
                  <div
                    aria-hidden
                    className="mt-[var(--ds-space-2)] h-2 w-full rounded-[var(--ds-radius-pill)] bg-[var(--ds-surface-subtle)]"
                  >
                    <div
                      className="h-2 rounded-[var(--ds-radius-pill)] bg-[var(--ds-accent)]"
                      style={{ width: `${(row.currentCents / maxCents) * 100}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </EvidenceSection>

      <EvidenceSection
        title="Exact figures"
        note="The audit path. Every number above resolves here."
      >
        <Card className="overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Segment</TableHead>
                <TableHead numeric>This period</TableHead>
                <TableHead numeric>Prior period</TableHead>
                <TableHead numeric>Change</TableHead>
                <TableHead numeric>Jobs</TableHead>
                <TableHead numeric>Gross margin</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {revenueBySegment.map((row) => (
                <TableRow key={row.segment}>
                  <TableCell>{row.segment}</TableCell>
                  <TableCell numeric>{formatCents(row.currentCents)}</TableCell>
                  <TableCell numeric>{formatCents(row.priorCents)}</TableCell>
                  <TableCell numeric>
                    {formatChange(changePercent(row.currentCents, row.priorCents))}
                  </TableCell>
                  <TableCell numeric>{row.jobs.toLocaleString("en-US")}</TableCell>
                  <TableCell numeric>{row.marginPercent.toFixed(1)}%</TableCell>
                </TableRow>
              ))}
            </TableBody>
            <TableFooter>
              <TableRow>
                <TableCell>All segments</TableCell>
                <TableCell numeric>{formatCents(currentTotal)}</TableCell>
                <TableCell numeric>{formatCents(priorTotal)}</TableCell>
                <TableCell numeric>
                  {formatChange(changePercent(currentTotal, priorTotal))}
                </TableCell>
                <TableCell numeric>{totalJobs.toLocaleString("en-US")}</TableCell>
                <TableCell numeric>38.4%</TableCell>
              </TableRow>
            </TableFooter>
          </Table>
        </Card>
      </EvidenceSection>
    </EvidencePage>
  );
}

function RevenueEvidenceLoading() {
  return (
    <EvidencePage
      question="Did the emergency service push pay for itself?"
      timeframe="Seattle branch · Jul 1 – Aug 6, 2026"
      answer={<Skeleton className="h-12 w-full max-w-[var(--ds-measure-prose)]" />}
    >
      <div aria-busy="true" aria-live="polite" className="space-y-[var(--ds-space-6)]">
        <span className="sr-only">Loading revenue evidence</span>
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-56 w-full" />
      </div>
    </EvidencePage>
  );
}
