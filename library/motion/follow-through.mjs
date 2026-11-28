/** Expand parameterized breath, head/torso lead-lag, and two-arm counterbalance into ordinary beats. */

const assertFps = (fps) => {
  if (!Number.isInteger(fps) || fps < 1 || fps > 120) {
    throw new Error("Use an integer fps between 1 and 120.");
  }
};

const msFor = (frame, fps) => Math.round((frame * 1000) / fps);

const transformBeat = (
  id,
  targetId,
  startFrame,
  durationFrames,
  fps,
  rotationDeg,
  easingPreset,
) => ({
  id,
  targetId,
  startMs: msFor(startFrame, fps),
  durationMs: msFor(durationFrames, fps),
  action: "transform",
  params: { to: { rotationDeg }, easingPreset },
});

export const breathCycle = ({
  targetId,
  id = "breath",
  startMs = 0,
  durationMs = 1200,
  intervalMs = 1400,
  untilMs,
  scale = 1.025,
  easingPreset = "smooth",
}) => {
  if (!targetId || !id) {
    throw new Error("Breath requires a targetId and beat id.");
  }
  if (
    !Number.isInteger(startMs) ||
    startMs < 0 ||
    !Number.isInteger(durationMs) ||
    durationMs < 100 ||
    !Number.isInteger(intervalMs) ||
    intervalMs < durationMs ||
    !Number.isInteger(untilMs) ||
    untilMs < startMs + durationMs
  ) {
    throw new Error(
      "Breath timing requires integer milliseconds with intervalMs >= durationMs and untilMs >= startMs + durationMs.",
    );
  }
  if (
    typeof scale !== "number" ||
    !Number.isFinite(scale) ||
    scale < 1 ||
    scale > 2
  ) {
    throw new Error(
      "Breath scale must be a finite number in [1, 2]; use 1 to disable.",
    );
  }
  return {
    id,
    targetId,
    action: "emphasize",
    startMs,
    durationMs,
    repeat: { intervalMs, untilMs },
    params: { scale, easingPreset },
  };
};

export const headTorsoLeadLag = ({
  torsoId,
  headId,
  prefix = "lean",
  fps = 30,
  startFrame,
  durationFrames,
  lagFrames = 3,
  torsoToDeg,
  headToDeg,
  torsoSettleDeg,
  headSettleDeg,
  settleFrames = 6,
  easingPreset = "expo-out",
  headEasingPreset = "back-out",
}) => {
  assertFps(fps);
  if (!torsoId || !headId || torsoId === headId || !prefix) {
    throw new Error(
      "Lead-lag requires distinct torsoId/headId targets and a prefix.",
    );
  }
  if (
    !Number.isInteger(startFrame) ||
    startFrame < 0 ||
    !Number.isInteger(durationFrames) ||
    durationFrames < 2 ||
    !Number.isInteger(lagFrames) ||
    lagFrames < 1 ||
    !Number.isInteger(settleFrames) ||
    settleFrames < 2
  ) {
    throw new Error(
      "Lead-lag requires integer frame counts (durationFrames >= 2, lagFrames >= 1).",
    );
  }
  const beats = [
    transformBeat(
      `${prefix}-torso`,
      torsoId,
      startFrame,
      durationFrames,
      fps,
      torsoToDeg,
      easingPreset,
    ),
    transformBeat(
      `${prefix}-head`,
      headId,
      startFrame + lagFrames,
      durationFrames,
      fps,
      headToDeg,
      headEasingPreset,
    ),
  ];
  let settledFrame = startFrame + lagFrames + durationFrames;
  if (torsoSettleDeg !== undefined) {
    beats.push(
      transformBeat(
        `${prefix}-torso-settle`,
        torsoId,
        startFrame + durationFrames,
        settleFrames,
        fps,
        torsoSettleDeg,
        "smooth",
      ),
    );
    settledFrame = Math.max(
      settledFrame,
      startFrame + durationFrames + settleFrames,
    );
  }
  if (headSettleDeg !== undefined) {
    beats.push(
      transformBeat(
        `${prefix}-head-settle`,
        headId,
        startFrame + lagFrames + durationFrames,
        settleFrames,
        fps,
        headSettleDeg,
        "smooth",
      ),
    );
    settledFrame = Math.max(
      settledFrame,
      startFrame + lagFrames + durationFrames + settleFrames,
    );
  }
  return { settledFrame, beats };
};

export const twoArmCounterbalance = ({
  nearArmId,
  nearForeId,
  farArmId,
  farForeId,
  prefix = "balance",
  fps = 30,
  startFrame,
  durationFrames,
  lagFrames = 2,
  nearArmDeg,
  nearForeDeg,
  farArmDeg,
  farForeDeg,
  easingPreset = "expo-out",
  farEasingPreset = "back-out",
}) => {
  assertFps(fps);
  const targets = [nearArmId, nearForeId, farArmId, farForeId];
  if (!prefix || targets.some((id) => !id) || new Set(targets).size !== 4) {
    throw new Error(
      "Counterbalance requires four distinct arm/forearm targets and a prefix.",
    );
  }
  if (
    !Number.isInteger(startFrame) ||
    startFrame < 0 ||
    !Number.isInteger(durationFrames) ||
    durationFrames < 2 ||
    !Number.isInteger(lagFrames) ||
    lagFrames < 1
  ) {
    throw new Error(
      "Counterbalance requires integer frame counts (durationFrames >= 2, lagFrames >= 1).",
    );
  }
  const beats = [
    transformBeat(
      `${prefix}-near-arm`,
      nearArmId,
      startFrame,
      durationFrames,
      fps,
      nearArmDeg,
      easingPreset,
    ),
    transformBeat(
      `${prefix}-near-fore`,
      nearForeId,
      startFrame + 1,
      durationFrames,
      fps,
      nearForeDeg,
      easingPreset,
    ),
    transformBeat(
      `${prefix}-far-arm`,
      farArmId,
      startFrame + lagFrames,
      durationFrames,
      fps,
      farArmDeg,
      farEasingPreset,
    ),
    transformBeat(
      `${prefix}-far-fore`,
      farForeId,
      startFrame + lagFrames + 1,
      durationFrames,
      fps,
      farForeDeg,
      farEasingPreset,
    ),
  ];
  return {
    settledFrame: startFrame + lagFrames + 1 + durationFrames,
    beats,
  };
};
