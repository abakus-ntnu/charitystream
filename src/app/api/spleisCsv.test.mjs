import assert from "node:assert/strict";
import test from "node:test";

import { parseSpleisCsv } from "./spleisCsv.ts";

const samples = [
  // The offsets change at 01:00 UTC, not at 01:00 Oslo time.
  ["29. mar. 2026 00:59", "2026-03-28T23:59:00.000Z"],
  ["29. mar. 2026 01:00", "2026-03-29T00:00:00.000Z"],
  ["29. mar. 2026 01:59", "2026-03-29T00:59:00.000Z"],
  ["29. mar. 2026 03:00", "2026-03-29T01:00:00.000Z"],
  ["25. okt. 2026 00:59", "2026-10-24T22:59:00.000Z"],
  ["25. okt. 2026 01:00", "2026-10-24T23:00:00.000Z"],
  ["25. okt. 2026 01:30", "2026-10-24T23:30:00.000Z"],
  ["25. okt. 2026 01:59", "2026-10-24T23:59:00.000Z"],
  ["25. okt. 2026 03:00", "2026-10-25T02:00:00.000Z"],
  // A CSV without an offset can't distinguish the two autumn 02:30s;
  // keep using the second occurrence, as before.
  ["25. okt. 2026 02:30", "2026-10-25T01:30:00.000Z"],
  // A nonexistent spring clock time retains the previous fallback.
  ["29. mar. 2026 02:30", "2026-03-29T00:30:00.000Z"],
];

for (const [date, expected] of samples) {
  test(`parses Oslo donation time ${date}`, () => {
    const [donation] = parseSpleisCsv(
      `giver;hilsen;beløp;dato\nTest;Hi;100;${date}`
    );
    assert.equal(donation.donatedAt.toISOString(), expected);
  });
}
