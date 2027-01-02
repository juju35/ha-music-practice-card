import assert from "node:assert/strict";
import { test } from "node:test";
import { mod } from "./source.mjs";

const { practiceSummary, weeklyBuckets, normalizeConfig } = mod;

test("computes weekly practice goal and buckets", () => {
  const s = practiceSummary({ weekly_goal_min: 100, sessions: [{ minutes: 40 }, { minutes: 20 }] }, 40);
  assert.equal(s.total, 100);
  assert.equal(s.pct, 100);
  assert.equal(s.tone, "ok");

  const b = weeklyBuckets([{ day: "Mon", minutes: 30 }, { minutes: 15 }]);
  assert.equal(b[0].minutes, 30);
  assert.equal(b[6].minutes, 0, "a session without its day is in no day");
  assert.equal(normalizeConfig({ layout: "bad" }).layout, "sessions");
});

test("bad durations cannot reduce a week or produce infinite chart widths", () => {
  const sessions = [null, ...[30, -40, "Infinity"].map((minutes) => ({ day: "Mon", minutes }))];
  assert.equal(practiceSummary({ sessions }, "Infinity").total, 30);
  assert.equal(weeklyBuckets(sessions)[0].minutes, 30);
});
