import assert from "node:assert/strict";
import test from "node:test";

import {
  BINARY_SEARCH_DATASETS,
  HERO_SCENES,
  TOTAL_CYCLE_MS,
  VERIFIED_PYQS,
  buildBinarySearchTrace,
} from "./demo-data";
import {
  INSPECT_ANGLES,
  PERSPECTIVE_PRESETS,
} from "./perspective-presets";
import {
  createInitialTimelineState,
  reduceDemoTimeline,
  scheduleSceneAdvance,
} from "./timeline-reducer";

test("binary search trace matches actual sorted array search logic", () => {
  for (const dataset of BINARY_SEARCH_DATASETS) {
    const trace = buildBinarySearchTrace(dataset.array, dataset.target);
    assert.ok(trace.length >= 2);
    assert.equal(trace[0].status, "init");

    const last = trace[trace.length - 1];
    assert.equal(last.status, "found");
    assert.equal(last.foundIndex, dataset.array.indexOf(dataset.target));
    assert.equal(dataset.array[last.foundIndex!], dataset.target);
  }
});

test("binary search handles missing target deterministically", () => {
  const arr = [4, 11, 18, 25, 31, 42, 56, 68, 74, 89];
  const trace = buildBinarySearchTrace(arr, 50);
  const last = trace[trace.length - 1];
  assert.equal(last.status, "not-found");
  assert.equal(last.foundIndex, null);
  assert.equal(last.activeLine, 9);
});

test("demo scenes match 58-second 5-scene cycle", () => {
  assert.equal(HERO_SCENES.length, 5);
  assert.deepEqual(
    HERO_SCENES.map((s) => s.id),
    ["algorithm", "notes", "ai", "scientific", "pyq"]
  );
  assert.equal(TOTAL_CYCLE_MS, 58_000);
});

test("automatic cycling wraps smoothly through all 5 scenes", () => {
  let state = createInitialTimelineState(false);
  assert.equal(state.sceneIndex, 0);
  assert.equal(state.isAutoPlaying, true);

  for (let i = 1; i <= 5; i++) {
    state = reduceDemoTimeline(state, { type: "TICK_NEXT" });
    assert.equal(state.sceneIndex, i % 5);
  }
});

test("manual scene selection restarts timer and preserves global playback state", () => {
  let state = createInitialTimelineState(false);
  state = reduceDemoTimeline(state, { type: "SELECT_SCENE", sceneIndex: 3 });

  assert.equal(state.sceneIndex, 3);
  assert.equal(state.isAutoPlaying, true);
  assert.equal(state.isUserPaused, false);
  assert.equal(state.timerNonce, 1);

  // Automatic cycling continues from the newly selected scene
  state = reduceDemoTimeline(state, { type: "TICK_NEXT" });
  assert.equal(state.sceneIndex, 4);

  // Explicit Pause stops cycling, and changing scenes preserves that paused state
  state = reduceDemoTimeline(state, { type: "PAUSE" });
  state = reduceDemoTimeline(state, { type: "SELECT_SCENE", sceneIndex: 1 });
  assert.equal(state.sceneIndex, 1);
  assert.equal(state.isAutoPlaying, false);
  assert.equal(state.isUserPaused, true);
  assert.equal(state.timerNonce, 2);

  const afterTickPaused = reduceDemoTimeline(state, { type: "TICK_NEXT" });
  assert.equal(afterTickPaused.sceneIndex, 1);

  // Explicit Resume re-enables automatic advancement
  state = reduceDemoTimeline(state, { type: "RESUME" });
  assert.equal(state.isAutoPlaying, true);
  assert.equal(state.isUserPaused, false);

  // Restart returns to scene 0 and increments both runNonce and timerNonce
  state = reduceDemoTimeline(state, { type: "RESTART" });
  assert.equal(state.sceneIndex, 0);
  assert.equal(state.isAutoPlaying, true);
  assert.equal(state.runNonce, 1);
  assert.equal(state.timerNonce, 3);
});

test("pause and reduced-motion behavior disable automatic cycling cleanly", () => {
  const reducedInitial = createInitialTimelineState(true);
  assert.equal(reducedInitial.isAutoPlaying, false);
  assert.equal(reducedInitial.sceneIndex, 0);

  let state = createInitialTimelineState(false);
  state = reduceDemoTimeline(state, { type: "PAUSE" });
  assert.equal(state.isAutoPlaying, false);
  assert.equal(state.isUserPaused, true);

  // Toggling reduced-motion off does not override an explicit user pause
  state = reduceDemoTimeline(state, {
    type: "SYNC_REDUCED_MOTION",
    reducedMotion: false,
  });
  assert.equal(state.isAutoPlaying, false);
});

test("scheduleSceneAdvance registers and cleans up timers properly", () => {
  let clearedId: number | null = null;
  let scheduledCallback: (() => void) | null = null;

  const cleanup = scheduleSceneAdvance(
    true,
    12_000,
    () => {
      scheduledCallback?.();
    },
    {
      setTimeout: (fn, ms) => {
        assert.equal(ms, 12_000);
        scheduledCallback = fn;
        return 42;
      },
      clearTimeout: (id) => {
        clearedId = id;
      },
    }
  );

  cleanup();
  assert.equal(clearedId, 42);

  let calledSetTimeout = false;
  const noopCleanup = scheduleSceneAdvance(
    false,
    12_000,
    () => {},
    {
      setTimeout: () => {
        calledSetTimeout = true;
        return 99;
      },
      clearTimeout: () => {},
    }
  );
  noopCleanup();
  assert.equal(calledSetTimeout, false);
});

test("verified PYQ demonstration items use official non-predicted papers", () => {
  assert.ok(VERIFIED_PYQS.length >= 4);
  for (const item of VERIFIED_PYQS) {
    assert.ok(!item.exam.includes("2025"));
    assert.ok(item.href.startsWith("/rgpv/aiml/semester-3/al-303/pyqs/"));
  }
});

test("perspective presets follow V8.3 readable desktop and restrained mobile bounds", () => {
  assert.equal(PERSPECTIVE_PRESETS.desktop.perspective, 2200);
  assert.equal(PERSPECTIVE_PRESETS.desktop.rotateX, 10);
  assert.equal(PERSPECTIVE_PRESETS.desktop.rotateY, -6);
  assert.equal(PERSPECTIVE_PRESETS.desktop.rotateZ, -9);
  assert.ok(PERSPECTIVE_PRESETS.desktop.translateXPx > 0);

  assert.ok(PERSPECTIVE_PRESETS.laptop.scale <= 0.92);
  assert.ok(PERSPECTIVE_PRESETS.mobile.rotateX <= 6);
  assert.ok(Math.abs(PERSPECTIVE_PRESETS.mobile.rotateY) <= 3);
  assert.ok(PERSPECTIVE_PRESETS.mobile.rotateZ >= -4 && PERSPECTIVE_PRESETS.mobile.rotateZ <= 0);

  assert.equal(INSPECT_ANGLES.translateXPx, 0);
  assert.equal(INSPECT_ANGLES.rotateX, 0);
  assert.equal(INSPECT_ANGLES.rotateY, 0);
  assert.equal(INSPECT_ANGLES.rotateZ, 0);
  assert.equal(INSPECT_ANGLES.scale, 1);
});
