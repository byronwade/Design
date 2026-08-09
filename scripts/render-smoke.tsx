/**
 * Specimen render smoke test.
 *
 * Types prove the props line up; they do not prove a screen mounts. This
 * renders every specimen in every state it declares and fails on the first
 * thrown error or suspiciously empty output — the cheapest sensor that catches
 * a broken context, a misused slot, or a specimen that quietly renders nothing.
 *
 * It is not a substitute for screenshot baselines or interaction tests.
 */
import * as React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { specimens } from "../src/specimens/index";
import { Button } from "../src/components/ui/button";

const MIN_BYTES = 500;

let failures = 0;
let checks = 0;

/**
 * Compositions that no specimen happens to use, but consumers do.
 *
 * `asChild` is the case worth pinning: it routes through Radix Slot, which
 * throws when a component hands it more than one child. A primitive can be
 * type-correct, render fine on its own, and still fail the moment a caller
 * wraps a router link in it — and every specimen can pass while that is
 * broken. These have no byte-count floor; mounting without throwing is the
 * whole assertion.
 */
const compositions: { id: string; render: () => React.ReactElement }[] = [
  {
    id: "button · asChild",
    render: () => (
      <Button asChild>
        <a href="/somewhere">Go somewhere</a>
      </Button>
    ),
  },
  {
    id: "button · asChild + loading",
    render: () => (
      <Button asChild loading>
        <a href="/somewhere">Go somewhere</a>
      </Button>
    ),
  },
  {
    id: "button · asChild + icon and label",
    render: () => (
      <Button asChild>
        <a href="/somewhere">
          <svg aria-hidden />
          Go somewhere
        </a>
      </Button>
    ),
  },
];

for (const composition of compositions) {
  checks++;
  try {
    renderToStaticMarkup(composition.render());
    console.log(`ok    ${composition.id}`);
  } catch (error) {
    failures++;
    console.error(`FAIL  ${composition.id} — ${(error as Error).message}`);
  }
}

for (const specimen of specimens) {
  for (const state of specimen.states) {
    checks++;
    try {
      const html = renderToStaticMarkup(specimen.render(state));
      if (html.length < MIN_BYTES) {
        throw new Error(`rendered only ${html.length} bytes`);
      }
      console.log(`ok    ${specimen.id} · ${state}`);
    } catch (error) {
      failures++;
      console.error(`FAIL  ${specimen.id} · ${state} — ${(error as Error).message}`);
    }
  }
}

console.log(`\n${checks - failures}/${checks} specimen states rendered.`);
process.exit(failures ? 1 : 0);
