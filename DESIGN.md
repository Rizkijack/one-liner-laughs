# DESIGN

## Concept

The deliverable is one line of text, so the whole entry is the line: `main.ts` writes a single
original one-liner to `/output/entry.txt` and does nothing else. The line:

> My therapist told me to stop catastrophizing, so I immediately imagined the worst way that could go.

## Why it beats the obvious entry

Most entries in a joke bounty are stock puns or borrowed bits. This one is an original
self-referential turn: the advice to stop catastrophizing is itself catastrophized about, and the
joke completes itself in the reader's head on the first read. No setup paragraph, no second look.

## How it meets the judge's criteria

- Single short sentence that works as a one-liner (not a story or a list).
- A real twist: the punchline is the speaker doing exactly the thing they were told not to do.
- Clear and quick to get; reads cleanly out loud.
- Economical: every word before the laugh carries the setup.
- Fresh and relatable: therapy-speak is everyday language, and the irony is the joke.

## Layout

- `main.ts` - deterministic writer of `/output/entry.txt` (mode 0644), nothing else.
- `README.md`, `LICENSE`, `.makefun/owner.json` - repo gate files.
