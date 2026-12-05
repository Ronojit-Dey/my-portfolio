import * as THREE from "three";

const SIZE = 1024;
const MONO = '"Courier New", Courier, monospace';
const DISPLAY = '"Arial Black", "Helvetica Neue", Arial, sans-serif';

// Site palette
const ORANGE = "#ff5c00";
const CYAN = "#24fde8"; // hover only
const CHARCOAL = "#141414";
const WHITE = "#ffffff";

export interface FaceTexture {
  texture: THREE.CanvasTexture;
  /** Repaint the face as active (orange accents) or inactive (stark monochrome). */
  redraw: (active: boolean) => void;
}

export function createFaceTexture(num: string, label: string, dark: boolean): FaceTexture {
  const c = document.createElement("canvas");
  c.width = SIZE;
  c.height = SIZE;
  const ctx = c.getContext("2d")!;

  const draw = (active: boolean) => {
    const ink = dark ? WHITE : "#000000";
    const inkInverse = dark ? "#000000" : WHITE;

    ctx.clearRect(0, 0, SIZE, SIZE);
    ctx.fillStyle = dark ? CHARCOAL : WHITE;
    ctx.fillRect(0, 0, SIZE, SIZE);

    // subtle face grid
    ctx.strokeStyle = dark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.05)";
    ctx.lineWidth = 2;
    for (let i = 128; i < SIZE; i += 128) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, SIZE); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(SIZE, i); ctx.stroke();
    }

    // offset accent frame: orange when active, neutral grey otherwise
    ctx.strokeStyle = active ? ORANGE : dark ? "#3f3f46" : "#d4d4d8";
    ctx.lineWidth = 10;
    ctx.strokeRect(46, 46, SIZE - 128, SIZE - 128);

    // thick main frame
    ctx.strokeStyle = active ? ORANGE : dark ? "#2a2a2e" : "#000000";
    ctx.lineWidth = active ? 38 : 30;
    ctx.strokeRect(76, 76, SIZE - 152, SIZE - 152);

    // header strip
    ctx.fillStyle = ink;
    ctx.font = `700 34px ${MONO}`;
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.fillText("RESUME // DOSSIER", 130, 168);
    ctx.textAlign = "right";
    ctx.fillText(`FILE_${num}`, SIZE - 130, 168);

    // big number
    ctx.textAlign = "left";
    ctx.fillStyle = active ? ORANGE : ink;
    ctx.font = `900 400px ${DISPLAY}`;
    ctx.fillText(num, 118, 620);

    // label block
    const labelSize = 76;
    ctx.font = `900 ${labelSize}px ${DISPLAY}`;
    const lw = ctx.measureText(label).width;
    ctx.fillStyle = active ? ORANGE : ink;
    ctx.fillRect(124, 712, lw + 56, labelSize + 44);
    ctx.fillStyle = active ? "#000000" : inkInverse;
    ctx.fillText(label, 152, 712 + labelSize + 8);

    // footer line
    ctx.fillStyle = active ? ORANGE : dark ? "#a1a1aa" : "#52525b";
    ctx.font = `700 40px ${MONO}`;
    ctx.fillText(active ? "// ACTIVE_MODULE" : "// CLICK TO OPEN", 130, 900);
  };

  draw(false);
  const texture = new THREE.CanvasTexture(c);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;

  return {
    texture,
    redraw: (active: boolean) => {
      draw(active);
      texture.needsUpdate = true;
    },
  };
}

/** Hover highlight (cyan) drawn over a face. */
export function drawOverlayTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = SIZE;
  c.height = SIZE;
  const ctx = c.getContext("2d")!;
  ctx.clearRect(0, 0, SIZE, SIZE);
  ctx.strokeStyle = CYAN;
  ctx.lineWidth = 34;
  ctx.strokeRect(30, 30, SIZE - 60, SIZE - 60);

  const t = 140;
  ctx.lineWidth = 48;
  const corners: Array<[number, number, number, number]> = [
    [30, 30, 1, 1],
    [SIZE - 30, 30, -1, 1],
    [30, SIZE - 30, 1, -1],
    [SIZE - 30, SIZE - 30, -1, -1],
  ];
  corners.forEach(([x, y, sx, sy]) => {
    ctx.beginPath();
    ctx.moveTo(x + sx * t, y);
    ctx.lineTo(x, y);
    ctx.lineTo(x, y + sy * t);
    ctx.stroke();
  });

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}