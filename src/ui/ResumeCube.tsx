"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { createFaceTexture, drawOverlayTexture, type FaceTexture } from "@/ui/cubeTextures";

type FaceTarget = { rx: number; ry: number };

// BoxGeometry material slot order: 0:+x 1:-x 2:+y 3:-y 4:+z 5:-z
const SLOT_TO_SECTION = [1, 3, 4, 5, 0, 2];
const SECTION_TO_SLOT = [4, 0, 5, 1, 2, 3];
const SLOT_NORMALS: Array<[number, number, number]> = [
  [1, 0, 0],
  [-1, 0, 0],
  [0, 1, 0],
  [0, -1, 0],
  [0, 0, 1],
  [0, 0, -1],
];

const SNAP: FaceTarget[] = [
  { rx: 0, ry: -Math.PI / 2 }, // slot 0: +x
  { rx: 0, ry: Math.PI / 2 }, // slot 1: -x
  { rx: Math.PI / 2, ry: 0 }, // slot 2: +y
  { rx: -Math.PI / 2, ry: 0 }, // slot 3: -y
  { rx: 0, ry: 0 }, // slot 4: +z
  { rx: 0, ry: Math.PI }, // slot 5: -z
];

const OVERLAY_POSE = [
  { p: [1.012, 0, 0], r: [0, Math.PI / 2, 0] },
  { p: [-1.012, 0, 0], r: [0, -Math.PI / 2, 0] },
  { p: [0, 1.012, 0], r: [-Math.PI / 2, 0, 0] },
  { p: [0, -1.012, 0], r: [Math.PI / 2, 0, 0] },
  { p: [0, 0, 1.012], r: [0, 0, 0] },
  { p: [0, 0, -1.012], r: [0, Math.PI, 0] },
];

// ---- Feel tuning ----
const IDLE_SPIN_MS = 6000; // no interaction for this long -> one hint spin
const IDLE_SPIN_REPEAT = true; // false = spin only once per page visit
const SPIN_SECONDS = 1.6; // duration of the hint spin
const SNAP_RATE = 4.5; // lower = slower, gentler snap to a face
const SETTLE_DELAY_S = 0.25; // pause after a drag's inertia dies, before snapping to the nearest face
const PAINT_WHEN_WITHIN = 0.12; // radians from the target face before the orange repaint happens

interface ResumeCubeProps {
  faces: Array<{ num: string; label: string }>;
  /** Section currently shown in the bento grid. The cube rotates to it and paints it orange. */
  activeSection: number;
  /** Called when the user clicks a face, or drags the cube and it settles on one. */
  onFaceSelect: (sectionIndex: number) => void;
  onWebglFail?: () => void;
}

export default function ResumeCube({ faces, activeSection, onFaceSelect, onWebglFail }: ResumeCubeProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  const stateRef = useRef({
    snapping: false,
    dragging: false,
    pendingSettle: false,
    settleWait: 0,
    spinning: false,
    spinT: 0,
    spinBase: new THREE.Quaternion(),
    hoveredSlot: -1,
    targetQ: new THREE.Quaternion(),
    velX: 0,
    velY: 0,
    lastInteract: 0,
    spunOnce: false,
  });
  const apiRef = useRef<{ snapTo: (i: number) => void; setActive: (i: number) => void }>({
    snapTo: () => {},
    setActive: () => {},
  });
  const selectRef = useRef(onFaceSelect);
  const failRef = useRef(onWebglFail);

  useEffect(() => {
    selectRef.current = onFaceSelect;
    failRef.current = onWebglFail;
  });

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // quiet capability probe, avoids Three.js error logging when WebGL is absent
    const probe = document.createElement("canvas");
    const glOk = !!(probe.getContext("webgl2") || probe.getContext("webgl"));
    if (!glOk) {
      setFailed(true);
      failRef.current?.();
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setFailed(true);
      failRef.current?.();
      return;
    }

    const w0 = Math.max(1, mount.clientWidth);
    const h0 = Math.max(1, mount.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w0, h0);
    mount.appendChild(renderer.domElement);
    const canvasEl = renderer.domElement;
    canvasEl.style.display = "block";
    canvasEl.style.cursor = "grab";
    canvasEl.setAttribute(
      "aria-label",
      "Interactive 3D resume cube. Use the section buttons or the modules on the right to rotate it."
    );
    canvasEl.setAttribute("role", "img");

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, w0 / h0, 0.1, 50);
    camera.position.set(0, 0.4, 4.7);
    camera.lookAt(0, 0, 0);

    const floatGroup = new THREE.Group();
    scene.add(floatGroup);
    const cube = new THREE.Group();
    floatGroup.add(cube);

    // 6 face materials in slot order, filled from the section list
    const faceTex: FaceTexture[] = [];
    const faceMats: THREE.MeshBasicMaterial[] = [];
    for (let slot = 0; slot < 6; slot++) {
      const sec = faces[SLOT_TO_SECTION[slot]];
      const ft = createFaceTexture(sec.num, sec.label, slot % 2 === 1);
      faceTex.push(ft);
      faceMats.push(new THREE.MeshBasicMaterial({ map: ft.texture }));
    }
    const geo = new RoundedBoxGeometry(2, 2, 2, 4, 0.05);
    const mesh = new THREE.Mesh(geo, faceMats);
    cube.add(mesh);

    // hover overlays (cyan)
    const overlayTex = drawOverlayTexture();
    const overlays: THREE.Mesh[] = [];
    for (let slot = 0; slot < 6; slot++) {
      const oGeo = new THREE.PlaneGeometry(1.96, 1.96);
      const oMat = new THREE.MeshBasicMaterial({
        map: overlayTex,
        transparent: true,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -1,
      });
      const o = new THREE.Mesh(oGeo, oMat);
      const pose = OVERLAY_POSE[slot];
      o.position.set(pose.p[0], pose.p[1], pose.p[2]);
      o.rotation.set(pose.r[0], pose.r[1], pose.r[2]);
      o.visible = false;
      cube.add(o);
      overlays.push(o);
    }

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const tmp = new THREE.Vector3();
    const spinQ = new THREE.Quaternion();
    const Y_AXIS = new THREE.Vector3(0, 1, 0);
    const st = stateRef.current;

    const pickSlot = (clientX: number, clientY: number): number => {
      const rect = canvasEl.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObject(mesh);
      if (hits.length > 0 && hits[0].face) {
        return hits[0].face.materialIndex;
      }
      return -1;
    };

    // Which face currently points most directly at the camera
    const frontSlot = (): number => {
      let best = 4;
      let bestScore = -Infinity;
      for (let slot = 0; slot < 6; slot++) {
        const n = SLOT_NORMALS[slot];
        tmp.set(n[0], n[1], n[2]).applyQuaternion(cube.quaternion);
        if (tmp.z > bestScore) {
          bestScore = tmp.z;
          best = slot;
        }
      }
      return best;
    };

    apiRef.current.snapTo = (sectionIndex: number) => {
      const slot = SECTION_TO_SLOT[sectionIndex];
      const t = SNAP[slot];
      st.targetQ.setFromEuler(new THREE.Euler(t.rx, t.ry, 0, "XYZ"));
      st.snapping = true;
      st.spinning = false;
      st.lastInteract = performance.now();
    };

    // The orange repaint is the expensive part (a 1024px canvas redraw + GPU upload per face),
    // so it is never done in the click handler. setActive only records what we want painted;
    // the animation loop repaints ONE face per frame, and only once the cube has nearly arrived.
    const painted: boolean[] = [false, false, false, false, false, false];
    const desired: boolean[] = [false, false, false, false, false, false];

    apiRef.current.setActive = (sectionIndex: number) => {
      for (let slot = 0; slot < 6; slot++) {
        desired[slot] = SLOT_TO_SECTION[slot] === sectionIndex;
      }
    };

    const paintOneFace = (): void => {
      for (let slot = 0; slot < 6; slot++) {
        if (desired[slot] !== painted[slot]) {
          faceTex[slot].redraw(desired[slot]);
          painted[slot] = desired[slot];
          return;
        }
      }
    };

    // initial pose: the first section facing the camera, painted right away
    apiRef.current.snapTo(0);
    st.snapping = false;
    cube.quaternion.copy(st.targetQ);
    apiRef.current.setActive(0);
    paintOneFace();
    st.lastInteract = performance.now();

    let lastX = 0;
    let lastY = 0;
    let moved = 0;

    const onPointerDown = (e: PointerEvent) => {
      canvasEl.setPointerCapture(e.pointerId);
      st.dragging = true;
      st.snapping = false;
      st.spinning = false;
      st.pendingSettle = false;
      st.settleWait = 0;
      moved = 0;
      lastX = e.clientX;
      lastY = e.clientY;
      st.velX = 0;
      st.velY = 0;
      canvasEl.style.cursor = "grabbing";
    };

    const onPointerMove = (e: PointerEvent) => {
      if (st.dragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        moved += Math.abs(dx) + Math.abs(dy);
        cube.rotation.y += dx * 0.0062;
        cube.rotation.x += dy * 0.0062;
        st.velY = dx * 0.0062;
        st.velX = dy * 0.0062;
        st.lastInteract = performance.now();
        return;
      }
      st.lastInteract = performance.now(); // hovering the cube counts as interacting
      const slot = pickSlot(e.clientX, e.clientY);
      if (slot !== st.hoveredSlot) {
        if (st.hoveredSlot >= 0) overlays[st.hoveredSlot].visible = false;
        st.hoveredSlot = slot;
        if (slot >= 0) overlays[slot].visible = true;
      }
      canvasEl.style.cursor = slot >= 0 ? "pointer" : "grab";
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!st.dragging) return;
      st.dragging = false;
      canvasEl.style.cursor = "grab";
      st.lastInteract = performance.now();
      if (moved < 6) {
        // a click: select that face
        const slot = pickSlot(e.clientX, e.clientY);
        if (slot >= 0) {
          const sec = SLOT_TO_SECTION[slot];
          apiRef.current.snapTo(sec);
          selectRef.current(sec);
        }
      } else {
        // a drag: once the inertia dies, settle on the nearest face and select it
        st.pendingSettle = true;
      }
    };

    const onPointerCancel = () => {
      st.dragging = false;
      st.pendingSettle = true;
      canvasEl.style.cursor = "grab";
    };

    const onPointerLeave = () => {
      if (st.hoveredSlot >= 0) {
        overlays[st.hoveredSlot].visible = false;
        st.hoveredSlot = -1;
      }
      canvasEl.style.cursor = "grab";
    };

    canvasEl.addEventListener("pointerdown", onPointerDown);
    canvasEl.addEventListener("pointermove", onPointerMove);
    canvasEl.addEventListener("pointerup", onPointerUp);
    canvasEl.addEventListener("pointercancel", onPointerCancel);
    canvasEl.addEventListener("pointerleave", onPointerLeave);

    const ro = new ResizeObserver(() => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      if (w === 0 || h === 0) return;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    });
    ro.observe(mount);

    let raf = 0;
    const clock = new THREE.Clock();
    let t = 0;

    const animate = () => {
      raf = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      t += dt;

      if (!reduced) {
        floatGroup.position.y = Math.sin(t * 1.15) * 0.07;
        floatGroup.rotation.z = Math.sin(t * 0.6) * 0.02;
      }

      let nearTarget = !st.snapping && !st.dragging && !st.spinning;

      if (st.snapping) {
        cube.quaternion.slerp(st.targetQ, 1 - Math.exp(-dt * SNAP_RATE));
        const remaining = cube.quaternion.angleTo(st.targetQ);
        if (remaining < 0.008) {
          cube.quaternion.copy(st.targetQ);
          st.snapping = false;
        }
        nearTarget = remaining < PAINT_WHEN_WITHIN;
      } else if (st.spinning) {
        // one full turn around the vertical axis; ends exactly where it started
        st.spinT += dt;
        const p = Math.min(st.spinT / SPIN_SECONDS, 1);
        const eased = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; // easeInOutCubic
        spinQ.setFromAxisAngle(Y_AXIS, eased * Math.PI * 2);
        cube.quaternion.copy(st.spinBase).premultiply(spinQ);
        if (p >= 1) {
          cube.quaternion.copy(st.spinBase);
          st.spinning = false;
          st.lastInteract = performance.now(); // next hint only after another quiet period
          st.spunOnce = true;
        }
      } else if (!st.dragging) {
        if (Math.abs(st.velX) > 0.0004 || Math.abs(st.velY) > 0.0004) {
          // inertia
          cube.rotation.x += st.velX;
          cube.rotation.y += st.velY;
          st.velX *= 0.94;
          st.velY *= 0.94;
          st.settleWait = 0;
        } else if (st.pendingSettle) {
          // let the cube rest for a beat, then glide to the nearest face
          st.settleWait += dt;
          if (st.settleWait >= SETTLE_DELAY_S) {
            st.pendingSettle = false;
            st.settleWait = 0;
            const sec = SLOT_TO_SECTION[frontSlot()];
            apiRef.current.snapTo(sec);
            selectRef.current(sec);
          }
        } else if (
          !reduced &&
          (IDLE_SPIN_REPEAT || !st.spunOnce) &&
          performance.now() - st.lastInteract > IDLE_SPIN_MS
        ) {
          // quiet for a while: one hint spin so visitors discover the other sections
          st.spinning = true;
          st.spinT = 0;
          st.spinBase.copy(cube.quaternion);
        }
      }

      // Repaint (at most one face per frame) once the cube has nearly arrived,
      // so the heavy texture work never competes with the rotation or the panel animation.
      if (nearTarget) paintOneFace();

      renderer.render(scene, camera);
    };
    animate();

    // Full cleanup so navigating away leaks no WebGL memory
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvasEl.removeEventListener("pointerdown", onPointerDown);
      canvasEl.removeEventListener("pointermove", onPointerMove);
      canvasEl.removeEventListener("pointerup", onPointerUp);
      canvasEl.removeEventListener("pointercancel", onPointerCancel);
      canvasEl.removeEventListener("pointerleave", onPointerLeave);

      apiRef.current.snapTo = () => {};
      apiRef.current.setActive = () => {};

      geo.dispose();
      overlayTex.dispose();
      faceMats.forEach((m) => {
        m.map?.dispose();
        m.dispose();
      });
      overlays.forEach((o) => {
        o.geometry.dispose();
        (o.material as THREE.Material).dispose();
      });

      renderer.dispose();
      renderer.forceContextLoss();
      if (canvasEl.parentNode === mount) mount.removeChild(canvasEl);
    };
    // faces are static for the lifetime of the page
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep the cube in sync with the bento grid: rotate to the active module and paint it orange
  useEffect(() => {
    apiRef.current.snapTo(activeSection);
    apiRef.current.setActive(activeSection);
  }, [activeSection]);

  if (failed) {
    return (
      <div className="absolute inset-0 flex items-center justify-center p-6">
        <div className="border-4 border-black bg-white p-4 text-center text-black shadow-[6px_6px_0_#ff5c00]">
          <div className="text-lg font-black uppercase">3D UNAVAILABLE</div>
          <p className="mt-2 font-mono text-xs">
            WEBGL IS DISABLED IN THIS BROWSER. USE THE SECTION BUTTONS. EVERYTHING STILL WORKS.
          </p>
        </div>
      </div>
    );
  }

  return <div ref={mountRef} className="absolute inset-0 touch-none select-none overflow-hidden" />;
}