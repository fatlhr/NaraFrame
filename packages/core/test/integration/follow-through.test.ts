import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import {
  compileDraft,
  createProject,
  editProject,
  loadPlanProject,
  stageLibrary,
  undoProject,
} from "@naraframe/core";
import { afterEach, describe, expect, it } from "vitest";

const dirs: string[] = [];
afterEach(async () => {
  await Promise.all(
    dirs.splice(0).map((dir) => rm(dir, { recursive: true, force: true })),
  );
});

const temporary = async () => {
  const dir = await mkdtemp(join(tmpdir(), "naraframe-follow-through-"));
  dirs.push(dir);
  return dir;
};

const storyCatalog = resolve("library/characters/story/catalog.json");
const stickmanCatalog = resolve("library/characters/stickman-ink/catalog.json");
const helperUrl = pathToFileURL(
  resolve("library/motion/follow-through.mjs"),
).href;

const storyColors = {
  skin: "#C98B62",
  hair: "#292D41",
  shirt: "#BC6049",
  pants: "#3F5A73",
};

const makeProject = async (profileName: "story" | "stickman-ink") => {
  const root = join(await temporary(), "episode");
  const created = await createProject({
    destination: root,
    projectId: "episode",
    title: "Follow-through Episode",
    profileDirectory: resolve("profiles", profileName),
    profileSource: {
      kind: "repository",
      identity: `profiles/${profileName}`,
    },
  });
  expect(created.ok, JSON.stringify(created.issues)).toBe(true);
  return root;
};

const importPattern = async (
  root: string,
  catalog: string | null,
  pattern: string,
  version: string,
  instance: string,
  params: Record<string, unknown>,
) => {
  const staged = await stageLibrary({
    root,
    ...(catalog ? { from: catalog, pattern, version, scene: instance } : {}),
    instance,
    params,
  });
  expect(staged.ok, JSON.stringify(staged.issues)).toBe(true);
  if (!staged.ok) throw new Error("Failed to stage library pattern");
  dirs.push(staged.value.staging);
  const edited = await editProject({
    root,
    from: staged.value.staging,
    expect: staged.value.sourceRevision,
    summary: `Stage ${pattern}@${version}`,
  });
  expect(edited.ok, JSON.stringify(edited.issues)).toBe(true);
};

const loadAndCompile = async (root: string) => {
  const loaded = await loadPlanProject(root);
  expect(loaded.ok, JSON.stringify(loaded.issues)).toBe(true);
  if (!loaded.ok) throw new Error("Failed to load project");
  const compiled = compileDraft(loaded.value.source);
  expect(compiled.ok, JSON.stringify(compiled.issues)).toBe(true);
  if (!compiled.ok) throw new Error("Failed to compile project");
  return { source: loaded.value.source, draft: compiled.value };
};

describe("Package character follow-through (0.3.0)", () => {
  it("expands breath, head/torso lead-lag and two-arm counterbalance into frame-aligned beats", async () => {
    const helper = (await import(helperUrl)) as {
      breathCycle: (opts: Record<string, unknown>) => {
        action: string;
        params: { scale: number };
      };
      headTorsoLeadLag: (opts: Record<string, unknown>) => {
        settledFrame: number;
        beats: Array<{ id: string; startMs: number; targetId: string }>;
      };
      twoArmCounterbalance: (opts: Record<string, unknown>) => {
        settledFrame: number;
        beats: Array<{ id: string; startMs: number; targetId: string }>;
      };
    };

    const disabledBreath = helper.breathCycle({
      targetId: "kid-upper",
      untilMs: 3000,
      scale: 1,
    });
    expect(disabledBreath.action).toBe("emphasize");
    expect(disabledBreath.params.scale).toBe(1);

    const leadLag = helper.headTorsoLeadLag({
      torsoId: "kid-upper",
      headId: "kid-head",
      startFrame: 12,
      durationFrames: 12,
      lagFrames: 3,
      torsoToDeg: 10,
      headToDeg: -10,
      torsoSettleDeg: 6,
      headSettleDeg: -6,
      settleFrames: 6,
    });
    expect(leadLag.settledFrame).toBe(33);
    const torsoBeat = leadLag.beats.find((b) => b.id === "lean-torso");
    const headBeat = leadLag.beats.find((b) => b.id === "lean-head");
    expect(torsoBeat && headBeat && headBeat.startMs > torsoBeat.startMs).toBe(
      true,
    );

    const balance = helper.twoArmCounterbalance({
      nearArmId: "kid-arm-n",
      nearForeId: "kid-fore-n",
      farArmId: "kid-arm-f",
      farForeId: "kid-fore-f",
      startFrame: 12,
      durationFrames: 12,
      lagFrames: 2,
      nearArmDeg: -78,
      nearForeDeg: -8,
      farArmDeg: 24,
      farForeDeg: -16,
    });
    expect(balance.settledFrame).toBe(27);
    const nearBeat = balance.beats.find((b) => b.id === "balance-near-arm");
    const farBeat = balance.beats.find((b) => b.id === "balance-far-arm");
    expect(nearBeat && farBeat && farBeat.startMs > nearBeat.startMs).toBe(
      true,
    );
  });

  it("imports Story porch-glance@0.3.0, adjusts/disables breath via ordinary revision, and undoes cleanly", async () => {
    const root = await makeProject("story");
    const lock = await readFile(join(root, "profile.lock.json"));
    await importPattern(root, storyCatalog, "porch-glance", "0.3.0", "glance", {
      breath: 1.03,
      note: "Keep feet planted and phone in far hand.",
      ...storyColors,
    });
    const first = await loadAndCompile(root);
    const scene = first.draft.scenes[0];
    expect(scene?.beats.some((b) => b.id === "glance-torso")).toBe(true);
    expect(scene?.beats.some((b) => b.id === "glance-head")).toBe(true);
    expect(scene?.beats.some((b) => b.id === "reach-far-arm")).toBe(true);
    const initialBreath = first.source.scenes.scenes[0]?.beats.find(
      (b) => b.id === "breath",
    );
    expect(
      initialBreath?.action === "emphasize" && initialBreath.params.scale,
    ).toBe(1.03);

    // Disable breathing (scale: 1) through ordinary pinned revision
    await importPattern(root, null, "porch-glance", "0.3.0", "glance", {
      breath: 1,
      note: "Breathing disabled.",
      ...storyColors,
    });
    const disabled = await loadAndCompile(root);
    const disabledBreath = disabled.source.scenes.scenes[0]?.beats.find(
      (b) => b.id === "breath",
    );
    expect(
      disabledBreath?.action === "emphasize" && disabledBreath.params.scale,
    ).toBe(1);

    // Undo restores original breath and keeps profile lock identical
    const undone = await undoProject({ root });
    expect(undone.ok, JSON.stringify(undone.issues)).toBe(true);
    const restored = await loadAndCompile(root);
    const restoredBreath = restored.source.scenes.scenes[0]?.beats.find(
      (b) => b.id === "breath",
    );
    expect(
      restoredBreath?.action === "emphasize" && restoredBreath.params.scale,
    ).toBe(1.03);
    expect(await readFile(join(root, "profile.lock.json"))).toEqual(lock);
  });

  it("imports Stickman 0.3.0 follow-through shots with head lag, counterbalance and breath toggle", async () => {
    const root = await makeProject("stickman-ink");
    await importPattern(
      root,
      stickmanCatalog,
      "ink-heave-follow",
      "0.3.0",
      "heave",
      {
        breath: 1.03,
        title: "Pull and balance",
        note: "Hands stay on rope.",
      },
    );
    await importPattern(
      root,
      stickmanCatalog,
      "ink-reach-balance",
      "0.3.0",
      "reach",
      {
        breath: 1,
        title: "Pull and balance",
        note: "Feet stay planted.",
      },
    );
    const { draft, source } = await loadAndCompile(root);
    expect(draft.scenes).toHaveLength(2);
    const heaveScene = draft.scenes[0];
    const lean1 = heaveScene?.beats.find((b) => b.id === "lean-1");
    const headLag1 = heaveScene?.beats.find((b) => b.id === "head-lag-1");
    expect(lean1 && headLag1 && headLag1.startFrame > lean1.startFrame).toBe(
      true,
    );
    const reachBreath = source.scenes.scenes[1]?.beats.find(
      (b) => b.id === "breath",
    );
    expect(
      reachBreath?.action === "emphasize" && reachBreath.params.scale,
    ).toBe(1);
  });

  it("preserves existing pinned 0.2.0 Story and Stickman patterns", async () => {
    const storyRoot = await makeProject("story");
    await importPattern(storyRoot, storyCatalog, "phone-glow", "0.2.0", "msg", {
      sender: "Dad",
      message: "I'm outside.",
      ...storyColors,
    });
    const storyCompiled = await loadAndCompile(storyRoot);
    expect(storyCompiled.draft.scenes[0]?.id).toBe("msg");

    const stickRoot = await makeProject("stickman-ink");
    await importPattern(stickRoot, stickmanCatalog, "ink-heave", "0.2.0", "h", {
      title: "One more pull",
      note: "Carry the grip.",
    });
    const stickCompiled = await loadAndCompile(stickRoot);
    expect(stickCompiled.draft.scenes[0]?.id).toBe("h");
  });
});
