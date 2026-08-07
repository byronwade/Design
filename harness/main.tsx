import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { getSpecimen, specimens } from "../src/specimens/index";
import type { SpecimenState } from "../src/specimens/types";
import { HarnessShell } from "./shell";
import "./harness.css";

/**
 * Harness entry.
 *
 * Every piece of state that affects what a screenshot captures lives in the
 * URL — specimen, state, theme, and whether the harness chrome is drawn.
 *
 * That is a testing decision as much as a convenience one: it means every
 * screenshot in the baseline set has an address a human can open and see the
 * exact thing the machine compared, and it means the screenshot harness needs
 * no hooks into the app.
 */
export interface HarnessRoute {
  specimenId: string;
  state: SpecimenState;
  theme: "light" | "dark";
  /** `chrome=off` renders the specimen alone, which is what gets captured. */
  chrome: boolean;
  /** `capture=1` applies screenshot-only neutralizations. Humans never see it. */
  capture: boolean;
}

export function readRoute(search: string): HarnessRoute {
  const params = new URLSearchParams(search);
  const specimenId = params.get("specimen") ?? specimens[0].id;
  const specimen = getSpecimen(specimenId) ?? specimens[0];
  const requestedState = params.get("state") as SpecimenState | null;
  const state =
    requestedState && specimen.states.includes(requestedState)
      ? requestedState
      : specimen.states[0];

  return {
    specimenId: specimen.id,
    state,
    theme: params.get("theme") === "dark" ? "dark" : "light",
    chrome: params.get("chrome") !== "off",
    capture: params.get("capture") === "1",
  };
}

export function routeHref(route: Partial<HarnessRoute> & { specimenId: string }): string {
  const params = new URLSearchParams();
  params.set("specimen", route.specimenId);
  if (route.state) params.set("state", route.state);
  if (route.theme) params.set("theme", route.theme);
  if (route.chrome === false) params.set("chrome", "off");
  return `?${params.toString()}`;
}

function Harness() {
  const route = readRoute(window.location.search);
  const specimen = getSpecimen(route.specimenId);

  if (!specimen) return null;

  if (!route.chrome) {
    return specimen.render(route.state);
  }

  return <HarnessShell route={route} specimen={specimen} />;
}

const route = readRoute(window.location.search);
document.documentElement.classList.toggle("dark", route.theme === "dark");
document.documentElement.dataset.specimen = route.specimenId;
document.documentElement.dataset.state = route.state;
document.documentElement.dataset.screenshot = String(route.capture);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Harness />
  </StrictMode>,
);
