import { HERO_SCENES, getNextSceneIndex } from "./demo-data";

export interface DemoTimelineState {
  sceneIndex: number;
  isAutoPlaying: boolean;
  isUserPaused: boolean;
  runNonce: number;
  timerNonce: number;
}

export type DemoTimelineAction =
  | { type: "TICK_NEXT" }
  | { type: "SELECT_SCENE"; sceneIndex: number }
  | { type: "PAUSE" }
  | { type: "RESUME" }
  | { type: "RESTART" }
  | { type: "SYNC_REDUCED_MOTION"; reducedMotion: boolean };

export function createInitialTimelineState(
  reducedMotion: boolean
): DemoTimelineState {
  return {
    sceneIndex: 0,
    isAutoPlaying: !reducedMotion,
    isUserPaused: false,
    runNonce: 0,
    timerNonce: 0,
  };
}

/**
 * Pure state machine governing educational scene cycling.
 * Only explicit Pause/Play/Restart controls change playback state; manual navigation resets the scene timer cleanly.
 */
export function reduceDemoTimeline(
  state: DemoTimelineState,
  action: DemoTimelineAction
): DemoTimelineState {
  switch (action.type) {
    case "TICK_NEXT":
      if (!state.isAutoPlaying || state.isUserPaused) {
        return state;
      }
      return {
        ...state,
        sceneIndex: getNextSceneIndex(state.sceneIndex),
      };

    case "SELECT_SCENE":
      return {
        ...state,
        sceneIndex: Math.max(
          0,
          Math.min(HERO_SCENES.length - 1, action.sceneIndex)
        ),
        timerNonce: state.timerNonce + 1,
      };

    case "PAUSE":
      return {
        ...state,
        isAutoPlaying: false,
        isUserPaused: true,
      };

    case "RESUME":
      return {
        ...state,
        isAutoPlaying: true,
        isUserPaused: false,
      };

    case "RESTART":
      return {
        sceneIndex: 0,
        isAutoPlaying: true,
        isUserPaused: false,
        runNonce: state.runNonce + 1,
        timerNonce: state.timerNonce + 1,
      };

    case "SYNC_REDUCED_MOTION":
      if (action.reducedMotion) {
        return {
          ...state,
          isAutoPlaying: false,
        };
      }
      return state.isUserPaused
        ? state
        : {
            ...state,
            isAutoPlaying: true,
          };

    default:
      return state;
  }
}

export interface TimerScheduler {
  setTimeout: (fn: () => void, ms: number) => number;
  clearTimeout: (id: number) => void;
}

/**
 * Schedules the next automatic scene transition and returns an explicit cleanup handle.
 */
export function scheduleSceneAdvance(
  shouldTick: boolean,
  durationMs: number,
  onAdvance: () => void,
  scheduler: TimerScheduler
): () => void {
  if (!shouldTick) {
    return () => {};
  }
  const id = scheduler.setTimeout(onAdvance, durationMs);
  return () => {
    scheduler.clearTimeout(id);
  };
}
