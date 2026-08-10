import { useState } from "react";
import { Badge } from "../src/components/ui/badge";
import { Button } from "../src/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../src/components/ui/card";
import { Separator } from "../src/components/ui/separator";
import { specimens } from "../src/specimens/index";
import type { SpecimenDefinition, SpecimenViewport, SurfaceProfile } from "../src/specimens/types";
import { VIEWPORTS } from "../src/specimens/viewports";
import { routeHref, type HarnessRoute } from "./main";

/**
 * The `/design-system` route.
 *
 * It is built from the system's own primitives, because a design-system
 * browser that invents its own buttons is evidence against the system it
 * documents. Every control here is a `Button asChild` wrapping a link, so the
 * whole surface is navigable, deep-linkable, and free of client state.
 *
 * The specimen renders in an iframe so its breakpoints see a real viewport
 * rather than a column of the harness layout.
 */
const PROFILE_ORDER: SurfaceProfile[] = ["workbench", "guided", "evidence", "showcase"];

const PROFILE_LABELS: Record<SurfaceProfile, string> = {
  workbench: "Workbench",
  guided: "Guided",
  evidence: "Evidence",
  showcase: "Showcase",
};

export function HarnessShell({
  route,
  specimen,
}: {
  route: HarnessRoute;
  specimen: SpecimenDefinition;
}) {
  const [viewport, setViewport] = useState<SpecimenViewport>(specimen.viewports[0]);
  const preview = VIEWPORTS[viewport];
  const previewHref = routeHref({ ...route, chrome: false });

  return (
    <div className="grid min-h-dvh grid-cols-1 bg-[var(--ds-bg)] text-[var(--ds-fg)] lg:grid-cols-[15rem_minmax(0,1fr)]">
      <nav
        aria-label="Specimens"
        className="border-b border-[var(--ds-border)] p-[var(--ds-space-4)] lg:border-b-0 lg:border-r"
      >
        <p className="text-sm font-semibold tracking-tight">Design system</p>
        <p className="mt-1 text-xs text-[var(--ds-muted)]">
          {specimens.length} canonical specimens
        </p>

        {PROFILE_ORDER.filter((profile) =>
          specimens.some((entry) => entry.profile === profile),
        ).map((profile) => (
          <div key={profile} className="mt-[var(--ds-space-6)]">
            <p className="mb-[var(--ds-space-2)] text-xs font-medium text-[var(--ds-muted)]">
              {PROFILE_LABELS[profile]}
            </p>
            <ul className="space-y-[var(--ds-space-1)]">
              {specimens
                .filter((entry) => entry.profile === profile)
                .map((entry) => (
                  <li key={entry.id}>
                    <Button
                      asChild
                      variant={entry.id === specimen.id ? "secondary" : "ghost"}
                      size="sm"
                      className="w-full justify-start text-left"
                    >
                      <a
                        href={routeHref({ ...route, specimenId: entry.id, state: undefined })}
                        aria-current={entry.id === specimen.id ? "page" : undefined}
                      >
                        <span className="truncate">{entry.title}</span>
                      </a>
                    </Button>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </nav>

      <div className="min-w-0 p-[var(--ds-space-6)]">
        <header className="min-w-0">
          <h1 className="text-xl font-semibold tracking-tight">{specimen.title}</h1>
          <p className="mt-1 max-w-[var(--ds-measure-prose)] text-sm text-[var(--ds-muted)]">
            {specimen.job}
          </p>
          <div className="mt-[var(--ds-space-3)] flex flex-wrap items-center gap-[var(--ds-space-2)]">
            <Badge tone="accent">{PROFILE_LABELS[specimen.profile]}</Badge>
            <Badge>{specimen.pattern}</Badge>
            <Badge>{specimen.id}</Badge>
          </div>
        </header>

        <div className="mt-[var(--ds-space-6)] flex flex-wrap items-end gap-[var(--ds-space-6)]">
          <ControlGroup label="State">
            {specimen.states.map((state) => (
              <Button
                key={state}
                asChild
                size="sm"
                variant={state === route.state ? "secondary" : "ghost"}
              >
                <a
                  href={routeHref({ ...route, specimenId: specimen.id, state })}
                  aria-current={state === route.state ? "true" : undefined}
                >
                  {state}
                </a>
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="Theme">
            {(["light", "dark"] as const).map((theme) => (
              <Button
                key={theme}
                asChild
                size="sm"
                variant={theme === route.theme ? "secondary" : "ghost"}
              >
                <a
                  href={routeHref({ ...route, specimenId: specimen.id, theme })}
                  aria-current={theme === route.theme ? "true" : undefined}
                >
                  {theme}
                </a>
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="Contrast">
            {(["standard", "high"] as const).map((contrast) => (
              <Button
                key={contrast}
                asChild
                size="sm"
                variant={contrast === route.contrast ? "secondary" : "ghost"}
              >
                <a
                  href={routeHref({ ...route, specimenId: specimen.id, contrast })}
                  aria-current={contrast === route.contrast ? "true" : undefined}
                >
                  {contrast}
                </a>
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="Density">
            {(["default", "compact"] as const).map((density) => (
              <Button
                key={density}
                asChild
                size="sm"
                variant={density === route.density ? "secondary" : "ghost"}
              >
                <a
                  href={routeHref({ ...route, specimenId: specimen.id, density })}
                  aria-current={density === route.density ? "true" : undefined}
                >
                  {density}
                </a>
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="Viewport">
            {specimen.viewports.map((name) => (
              <Button
                key={name}
                size="sm"
                variant={name === viewport ? "secondary" : "ghost"}
                aria-pressed={name === viewport}
                onClick={() => setViewport(name)}
              >
                {VIEWPORTS[name].label}
              </Button>
            ))}
          </ControlGroup>

          <Button asChild size="sm" variant="ghost" className="ml-auto">
            <a href={previewHref} target="_blank" rel="noreferrer">
              Open bare
            </a>
          </Button>
        </div>

        <div className="mt-[var(--ds-space-4)] min-w-0 overflow-x-auto rounded-[var(--ds-radius-surface)] border border-[var(--ds-border)] bg-[var(--ds-surface-subtle)] p-[var(--ds-space-4)]">
          <iframe
            key={previewHref + viewport}
            title={`${specimen.title} — ${route.state}`}
            src={previewHref}
            style={{ width: preview.width, height: preview.height } /* ds-allow(UI001-inline-style): preview dimensions come from the declared viewport matrix */}
            className="mx-auto block rounded-[var(--ds-radius-control)] border border-[var(--ds-border)] bg-[var(--ds-bg)]"
          />
        </div>

        <div className="mt-[var(--ds-space-6)] grid gap-[var(--ds-space-4)] xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <Card className="xl:col-span-2">
            <CardHeader>
              <CardTitle>Why this composition exists</CardTitle>
            </CardHeader>
            <CardContent className="max-w-[var(--ds-measure-prose)] text-sm leading-relaxed">
              {specimen.rationale}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>May vary</CardTitle>
            </CardHeader>
            <CardContent>
              <ReasonList items={specimen.mayVary} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Must not vary</CardTitle>
            </CardHeader>
            <CardContent>
              <ReasonList items={specimen.mustNotVary} />
            </CardContent>
          </Card>
        </div>

        <Separator className="my-[var(--ds-space-6)]" />

        <p className="text-xs text-[var(--ds-muted)]">
          Baselines cover {specimen.states.length} states at{" "}
          {specimen.viewports.map((name) => VIEWPORTS[name].label).join(" and ")}. Changing what
          this screen looks like changes those baselines, and that is a review decision.
        </p>
      </div>
    </div>
  );
}

function ControlGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="min-w-0">
      <p className="mb-[var(--ds-space-2)] text-xs font-medium text-[var(--ds-muted)]">{label}</p>
      <div className="flex flex-wrap items-center gap-[var(--ds-space-1)]">{children}</div>
    </div>
  );
}

function ReasonList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-[var(--ds-space-2)] text-sm">
      {items.map((item) => (
        <li key={item} className="flex gap-[var(--ds-space-2)]">
          <span aria-hidden className="text-[var(--ds-muted)]">
            ·
          </span>
          <span className="min-w-0">{item}</span>
        </li>
      ))}
    </ul>
  );
}
