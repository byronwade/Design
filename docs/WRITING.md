# Interface Writing

Interface copy reduces uncertainty and moves the user toward the next useful action.

## Rules

- Prefer active voice and concrete verbs.
- Use the fewest words that preserve meaning.
- Keep nouns stable; do not invent synonyms for the same product concept.
- Labels name the action or object. `Save API key` is better than `Continue`.
- Error messages explain what happened, what the user can do, and where to do it.
- Empty states explain why the area is empty and the next available action.
- Inline help comes before tooltips.
- Avoid celebratory, apologetic, or promotional filler in routine product workflows.
- Use numerals for counts and locale-aware formatting for money, dates, times, and units.
- Accessible names remain explicit even when visible labels are omitted.
- Keep technical identifiers verbatim and visually distinguish them when useful.

## Tone

Calm, precise, concise, competent, and human. Operational UI does not sound like advertising. Marketing can be more expressive but remains specific and evidence-led.

## Errors

A useful error contains:

1. what could not happen;
2. the likely cause when known;
3. the user's next action;
4. a recovery or support path when the user cannot fix it.

Avoid blame. Avoid dead-end `Something went wrong` messages when a more specific recovery path exists.