"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import {
  LAB_MODELS,
  type BuiltModel,
  type ModelQuality,
  buildModel,
  disposeModel,
} from "../../scientific-models";

export interface CanvasActions {
  zoom: (factor: number) => void;
  reset: () => void;
  turn: (direction: number) => void;
}

export type ModelTransitionPhase =
  | "ACTIVE"
  | "EXITING"
  | "SWAPPING"
  | "ENTERING";

interface ScientificCanvasProps {
  targetIndex: number;
  selectedPart: number;
  mode: string;
  modeNonce: number;
  playing: boolean;
  isVisible: boolean;
  reducedMotion: boolean;
  attempt: number;
  actionsRef: React.MutableRefObject<CanvasActions | null>;
  onSelectPart: (partIndex: number) => void;
  onModelInstalled: (installedIndex: number) => void;
  onPhaseChange: (phase: ModelTransitionPhase) => void;
  onUserOrbit?: () => void;
  onStatusChange: (status: "loading" | "ready" | "fallback") => void;
}

export function ScientificCanvas({
  targetIndex,
  selectedPart,
  mode,
  modeNonce,
  playing,
  isVisible,
  reducedMotion,
  attempt,
  actionsRef,
  onSelectPart,
  onModelInstalled,
  onPhaseChange,
  onUserOrbit,
  onStatusChange,
}: ScientificCanvasProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const wakeRef = useRef<(() => void) | null>(null);

  const runtimeRef = useRef({
    targetIndex,
    selectedPart,
    mode,
    modeNonce,
    playing: playing && !reducedMotion,
    visible: isVisible,
    reduced: reducedMotion,
  });

  const callbacksRef = useRef({
    onSelectPart,
    onModelInstalled,
    onPhaseChange,
    onUserOrbit,
    onStatusChange,
  });

  useEffect(() => {
    callbacksRef.current = {
      onSelectPart,
      onModelInstalled,
      onPhaseChange,
      onUserOrbit,
      onStatusChange,
    };
  }, [
    onSelectPart,
    onModelInstalled,
    onPhaseChange,
    onUserOrbit,
    onStatusChange,
  ]);

  useEffect(() => {
    runtimeRef.current = {
      targetIndex,
      selectedPart,
      mode,
      modeNonce,
      playing: playing && !reducedMotion,
      visible: isVisible,
      reduced: reducedMotion,
    };
    wakeRef.current?.();
  }, [
    targetIndex,
    selectedPart,
    mode,
    modeNonce,
    playing,
    isVisible,
    reducedMotion,
  ]);

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: "default",
      });
    } catch {
      const timer = window.setTimeout(
        () => callbacksRef.current.onStatusChange("fallback"),
        0
      );
      return () => window.clearTimeout(timer);
    }

    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const lowCores =
      typeof navigator.hardwareConcurrency === "number" &&
      navigator.hardwareConcurrency <= 4;
    const quality: ModelQuality =
      coarsePointer || lowCores ? "low" : "standard";
    const maxDpr = coarsePointer ? 1.25 : lowCores ? 1.35 : 1.65;

    let disposed = false;
    let lost = false;
    let frame = 0;
    let elapsed = 0;
    let last = 0;
    let activeModelIdx = -1;
    let activePart = -1;
    let activeMode = "";
    let phase: "idle" | "exiting" | "entering" = "entering";
    let phaseProgress = 0;
    let userAdjustedCamera = false;
    let model: BuiltModel | null = null;

    const EXIT_DURATION = 0.34;
    const ENTER_DURATION = 0.46;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0c0e13);

    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 60);
    const controls = new OrbitControls(camera, renderer.domElement);
    const world = new THREE.Group();
    scene.add(world);

    const grid = new THREE.GridHelper(7.5, 24, 0x222938, 0x171b24);
    grid.position.y = -1.85;
    scene.add(grid);

    scene.add(new THREE.HemisphereLight(0xe8eef4, 0x222834, 1.85));
    const key = new THREE.DirectionalLight(0xfff4e2, 2.9);
    key.position.set(3.2, 5.2, 4.2);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0xc4d7e6, 1.2);
    fill.position.set(-4.2, 1.4, 3.0);
    scene.add(fill);
    const rim = new THREE.DirectionalLight(0xdce6ee, 1.9);
    rim.position.set(1.0, 3.2, -5.0);
    scene.add(rim);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.04;
    renderer.domElement.style.cssText =
      "display:block;width:100%;height:100%;outline:none;";
    renderer.domElement.setAttribute(
      "aria-label",
      "Interactive 3D scientific model canvas"
    );
    renderer.domElement.setAttribute("role", "img");
    container.appendChild(renderer.domElement);

    controls.enableDamping = false;
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.minDistance = 2.6;
    controls.maxDistance = 11.5;
    controls.rotateSpeed = 0.65;

    const ray = new THREE.Raycaster();
    ray.params.Line = { threshold: 0.08 };
    ray.params.Points = { threshold: 0.04 };
    const pointer = new THREE.Vector2();
    let dragging = false;
    let downX = 0;
    let downY = 0;

    const desiredCamPos = new THREE.Vector3();
    const desiredCamTarget = new THREE.Vector3();
    const camOffsetVec = new THREE.Vector3();
    const camSpherical = new THREE.Spherical();
    let cameraGoalActive = false;

    const highlighted = new Map<THREE.MeshStandardMaterial, THREE.Color>();
    const highlightedLines = new Map<THREE.LineBasicMaterial, number>();

    function clearHighlight() {
      highlighted.forEach((value, material) => material.emissive.copy(value));
      highlighted.clear();
      highlightedLines.forEach((opacity, material) => {
        material.opacity = opacity;
      });
      highlightedLines.clear();
    }

    function highlight(part: number) {
      clearHighlight();
      model?.root.traverse((object) => {
        const id = object.userData.part;
        const match =
          id === part ||
          (activeModelIdx === 0 && part === 0 && (id === 1 || id === 2));
        if (!match) return;

        if (object instanceof THREE.Mesh) {
          const mats = Array.isArray(object.material)
            ? object.material
            : [object.material];
          for (const material of mats) {
            if (
              !(material instanceof THREE.MeshStandardMaterial) ||
              highlighted.has(material)
            ) {
              continue;
            }
            highlighted.set(material, material.emissive.clone());
            material.emissive.setRGB(0.12, 0.17, 0.28);
          }
        } else if (
          (object instanceof THREE.Line ||
            object instanceof THREE.LineSegments) &&
          object.material instanceof THREE.LineBasicMaterial &&
          !highlightedLines.has(object.material)
        ) {
          highlightedLines.set(object.material, object.material.opacity);
          object.material.opacity = Math.min(1, object.material.opacity + 0.32);
        }
      });
    }

    function getGoal(idx: number, modeId: string) {
      const meta = LAB_MODELS[idx] ?? LAB_MODELS[0];
      const override = model?.getCameraTarget?.(modeId);
      const pos = override?.position ?? meta.camera.position;
      const tgt = override?.target ?? meta.camera.target;
      desiredCamPos.set(pos[0], pos[1], pos[2]);
      desiredCamTarget.set(tgt[0], tgt[1], tgt[2]);
    }

    function snapCamera(idx: number, modeId: string) {
      getGoal(idx, modeId);
      camera.position.copy(desiredCamPos);
      controls.target.copy(desiredCamTarget);
      controls.update();
      cameraGoalActive = false;
    }

    function requestDraw() {
      if (
        !disposed &&
        !lost &&
        !frame &&
        runtimeRef.current.visible &&
        !document.hidden
      ) {
        frame = requestAnimationFrame(draw);
      }
    }

    function installModel(idx: number, immediate: boolean) {
      callbacksRef.current.onPhaseChange("SWAPPING");
      clearHighlight();
      if (model) {
        world.remove(model.root);
        disposeModel(model.root);
      }
      const nextDefaultMode = LAB_MODELS[idx]?.defaultMode ?? "default";
      model = buildModel(idx, quality);
      activeModelIdx = idx;
      activePart = -1;
      activeMode = nextDefaultMode;
      elapsed = 0;
      world.rotation.set(0, 0, 0);
      world.add(model.root);

      // Notify parent ONLY after new geometry is mounted so title/formula/facts match mesh.
      callbacksRef.current.onModelInstalled(idx);

      getGoal(idx, activeMode);
      if (immediate) {
        phase = "idle";
        phaseProgress = 1;
        model.root.scale.setScalar(1);
        model.update(0, 1, activeMode, 0, 0);
        snapCamera(idx, activeMode);
        callbacksRef.current.onPhaseChange("ACTIVE");
      } else {
        phase = "entering";
        phaseProgress = 0;
        callbacksRef.current.onPhaseChange("ENTERING");
        camera.position.set(
          desiredCamPos.x * 1.1 + 0.2,
          desiredCamPos.y * 1.06 + 0.14,
          desiredCamPos.z * 1.1
        );
        controls.target.copy(desiredCamTarget);
        controls.update();
        cameraGoalActive = true;
        model.root.scale.setScalar(0.9);
        model.update(0, 0, activeMode, 0, 0);
      }
    }

    function draw(now: number) {
      frame = 0;
      if (disposed || lost || document.hidden || !runtimeRef.current.visible) {
        last = 0;
        return;
      }

      const r = runtimeRef.current;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;

      if (
        r.targetIndex !== activeModelIdx &&
        phase !== "exiting" &&
        model !== null
      ) {
        if (r.reduced) {
          userAdjustedCamera = false;
          installModel(r.targetIndex, true);
        } else {
          phase = "exiting";
          phaseProgress = 0;
          userAdjustedCamera = false;
          callbacksRef.current.onPhaseChange("EXITING");
        }
      }

      if (!model) {
        installModel(r.targetIndex, r.reduced);
      }

      if (r.targetIndex === activeModelIdx) {
        if (activePart !== r.selectedPart) {
          activePart = r.selectedPart;
          highlight(activePart);
        }

        if (activeMode !== r.mode) {
          activeMode = r.mode;
          if (!userAdjustedCamera) {
            getGoal(activeModelIdx, activeMode);
            cameraGoalActive = true;
          }
        }
      }

      let modelTransition = 1;
      let simScale = 1;

      if (phase === "exiting") {
        phaseProgress = r.reduced
          ? 1
          : Math.min(1, phaseProgress + dt / EXIT_DURATION);
        const exitEase = phaseProgress * phaseProgress * phaseProgress;
        modelTransition = 1 - exitEase;
        simScale = 1 - 0.85 * exitEase;
        model?.root.scale.setScalar(1 - 0.12 * exitEase);
        if (phaseProgress >= 1) {
          installModel(r.targetIndex, r.reduced);
          modelTransition = r.reduced ? 1 : 0;
        }
      } else if (phase === "entering") {
        phaseProgress = r.reduced
          ? 1
          : Math.min(1, phaseProgress + dt / ENTER_DURATION);
        const enterEase = 1 - Math.pow(1 - phaseProgress, 3);
        modelTransition = enterEase;
        model?.root.scale.setScalar(0.9 + 0.1 * enterEase);
        if (phaseProgress >= 1) {
          phase = "idle";
          model?.root.scale.setScalar(1);
          callbacksRef.current.onPhaseChange("ACTIVE");
        }
      }

      if (model) {
        if (r.playing && !dragging) {
          elapsed += dt * simScale;
        }
        const effectiveMode =
          r.targetIndex === activeModelIdx ? r.mode : activeMode;
        const effectiveNonce =
          r.targetIndex === activeModelIdx ? r.modeNonce : 0;
        model.update(
          elapsed,
          modelTransition,
          effectiveMode,
          effectiveNonce,
          dt
        );

        if (r.playing && !dragging && !userAdjustedCamera && phase === "idle") {
          const meta = LAB_MODELS[activeModelIdx] ?? LAB_MODELS[0];
          if (model.rotating) {
            world.rotation.y += dt * 0.17 * simScale;
          } else if (meta.camera.orbitSpeed > 0) {
            camOffsetVec.copy(camera.position).sub(controls.target);
            camSpherical.setFromVector3(camOffsetVec);
            camSpherical.theta += dt * meta.camera.orbitSpeed * simScale;
            camOffsetVec.setFromSpherical(camSpherical);
            camera.position.copy(controls.target).add(camOffsetVec);
            controls.update();
          }
        }
      }

      if (cameraGoalActive && !userAdjustedCamera && !dragging) {
        const lerpAmt = r.reduced ? 1 : Math.min(1, dt * 6.5);
        camera.position.lerp(desiredCamPos, lerpAmt);
        controls.target.lerp(desiredCamTarget, lerpAmt);
        controls.update();
        if (
          camera.position.distanceTo(desiredCamPos) < 0.015 &&
          controls.target.distanceTo(desiredCamTarget) < 0.01
        ) {
          camera.position.copy(desiredCamPos);
          controls.target.copy(desiredCamTarget);
          controls.update();
          cameraGoalActive = false;
        }
      }

      try {
        renderer.render(scene, camera);
      } catch {
        lost = true;
        if (frame) cancelAnimationFrame(frame);
        frame = 0;
        callbacksRef.current.onStatusChange("fallback");
        return;
      }

      if (r.playing || phase !== "idle" || cameraGoalActive || dragging) {
        if (!frame) frame = requestAnimationFrame(draw);
      } else {
        last = 0;
      }
    }

    let lastWidth = 0;
    let lastHeight = 0;

    function resize() {
      if (disposed || lost || !container) return;
      // Read un-transformed layout box so 3D CSS tilt never skews aspect ratio or reallocates WebGL buffers during Inspect switches.
      const width = Math.round(container.clientWidth);
      const height = Math.round(container.clientHeight);
      if (width < 1 || height < 1) return;
      if (width === lastWidth && height === lastHeight) return;
      lastWidth = width;
      lastHeight = height;

      camera.aspect = width / height;
      camera.fov = camera.aspect < 1 ? 45 : 38;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
      renderer.setSize(width, height, false);
      try {
        renderer.render(scene, camera);
      } catch {
        // handled via context loss
      }
      requestDraw();
    }

    const observer = new ResizeObserver(resize);
    observer.observe(container);

    const onChange = () => requestDraw();
    const onStart = () => {
      dragging = true;
      userAdjustedCamera = true;
      cameraGoalActive = false;
      callbacksRef.current.onUserOrbit?.();
      requestDraw();
    };
    const onEnd = () => {
      dragging = false;
      requestDraw();
    };

    controls.addEventListener("change", onChange);
    controls.addEventListener("start", onStart);
    controls.addEventListener("end", onEnd);

    const onDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
    };
    const onUp = (e: PointerEvent) => {
      if (!model || Math.hypot(e.clientX - downX, e.clientY - downY) > 6) {
        return;
      }
      const rect = renderer.domElement.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointer.set(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -((e.clientY - rect.top) / rect.height) * 2 + 1
      );
      ray.setFromCamera(pointer, camera);
      const hits = ray.intersectObject(model.root, true);
      for (const hit of hits) {
        let obj: THREE.Object3D | null = hit.object;
        while (obj && obj !== model.root) {
          const part = obj.userData.part;
          if (
            typeof part === "number" &&
            part >= 0 &&
            part < LAB_MODELS[activeModelIdx].parts.length
          ) {
            callbacksRef.current.onSelectPart(part);
            return;
          }
          obj = obj.parent;
        }
      }
    };

    const onLost = (e: Event) => {
      e.preventDefault();
      lost = true;
      cancelAnimationFrame(frame);
      frame = 0;
      callbacksRef.current.onStatusChange("fallback");
    };

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(frame);
        frame = 0;
        last = 0;
      } else {
        requestDraw();
      }
    };

    renderer.domElement.addEventListener("pointerdown", onDown);
    renderer.domElement.addEventListener("pointerup", onUp);
    renderer.domElement.addEventListener("webglcontextlost", onLost);
    document.addEventListener("visibilitychange", onVisibility);

    actionsRef.current = {
      zoom: (factor) => {
        userAdjustedCamera = true;
        cameraGoalActive = false;
        const v = camera.position.clone().sub(controls.target);
        v.setLength(
          THREE.MathUtils.clamp(
            v.length() * factor,
            controls.minDistance,
            controls.maxDistance
          )
        );
        camera.position.copy(controls.target).add(v);
        controls.update();
        requestDraw();
      },
      reset: () => {
        userAdjustedCamera = false;
        world.rotation.set(0, 0, 0);
        getGoal(activeModelIdx, activeMode);
        cameraGoalActive = true;
        requestDraw();
      },
      turn: (direction) => {
        userAdjustedCamera = true;
        cameraGoalActive = false;
        const v = camera.position.clone().sub(controls.target);
        v.applyAxisAngle(new THREE.Vector3(0, 1, 0), direction * 0.28);
        camera.position.copy(controls.target).add(v);
        controls.update();
        requestDraw();
      },
    };

    wakeRef.current = () => {
      if (!runtimeRef.current.visible) {
        cancelAnimationFrame(frame);
        frame = 0;
        last = 0;
      } else {
        requestDraw();
      }
    };

    installModel(runtimeRef.current.targetIndex, true);
    resize();
    const readyTimer = window.setTimeout(() => {
      if (!disposed && !lost) callbacksRef.current.onStatusChange("ready");
    }, 0);
    requestDraw();

    return () => {
      disposed = true;
      window.clearTimeout(readyTimer);
      cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      renderer.domElement.removeEventListener("pointerdown", onDown);
      renderer.domElement.removeEventListener("pointerup", onUp);
      renderer.domElement.removeEventListener("webglcontextlost", onLost);
      controls.removeEventListener("change", onChange);
      controls.removeEventListener("start", onStart);
      controls.removeEventListener("end", onEnd);
      controls.dispose();
      clearHighlight();
      disposeModel(world);
      disposeModel(grid);
      renderer.dispose();
      renderer.domElement.remove();
      actionsRef.current = null;
      wakeRef.current = null;
    };
  }, [attempt, actionsRef]);

  return <div ref={hostRef} className="absolute inset-0" />;
}
