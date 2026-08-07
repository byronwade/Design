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
import { renderToStaticMarkup } from "react-dom/server";
import { specimens } from "../src/specimens/index";

const MIN_BYTES = 500;

let failures = 0;
let checks = 0;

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
