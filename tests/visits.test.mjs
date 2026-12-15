import assert from "node:assert/strict";
import test from "node:test";
import { schedule } from "../src/domain/visits.mjs";
test("visits rules", () =>
  assert.deepEqual(schedule([{ date: "A" }, { date: "B" }], "A"), [
    { date: "A" },
  ]));
