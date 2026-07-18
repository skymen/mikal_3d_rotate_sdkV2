// Quaternion helpers (glMatrix-compatible formulas).

// quat.fromEuler default "zyx" order, degrees — matches the original addon
// and the engine's own SetRotationEuler.
export function quatFromEulerZYX(out, x, y, z) {
  const halfToRad = (0.5 * Math.PI) / 180.0;
  x *= halfToRad;
  y *= halfToRad;
  z *= halfToRad;
  const sx = Math.sin(x);
  const cx = Math.cos(x);
  const sy = Math.sin(y);
  const cy = Math.cos(y);
  const sz = Math.sin(z);
  const cz = Math.cos(z);
  out[0] = sx * cy * cz - cx * sy * sz;
  out[1] = cx * sy * cz + sx * cy * sz;
  out[2] = cx * cy * sz - sx * sy * cz;
  out[3] = cx * cy * cz + sx * sy * sz;
  return out;
}

export function quatFromZAngle(out, rad) {
  const h = rad * 0.5;
  out[0] = 0;
  out[1] = 0;
  out[2] = Math.sin(h);
  out[3] = Math.cos(h);
  return out;
}

export function quatMultiply(out, a, b) {
  const ax = a[0],
    ay = a[1],
    az = a[2],
    aw = a[3];
  const bx = b[0],
    by = b[1],
    bz = b[2],
    bw = b[3];
  out[0] = ax * bw + aw * bx + ay * bz - az * by;
  out[1] = ay * bw + aw * by + az * bx - ax * bz;
  out[2] = az * bw + aw * bz + ax * by - ay * bx;
  out[3] = aw * bw - ax * bx - ay * by - az * bz;
  return out;
}

export function quatNormalize(out, a) {
  const len = Math.hypot(a[0], a[1], a[2], a[3]) || 1;
  out[0] = a[0] / len;
  out[1] = a[1] / len;
  out[2] = a[2] / len;
  out[3] = a[3] / len;
  return out;
}

// glMatrix quat.rotateX/Y/Z: right-multiply a local axis rotation
export function quatRotateX(out, a, rad) {
  const h = rad * 0.5;
  return quatMultiply(out, a, [Math.sin(h), 0, 0, Math.cos(h)]);
}

export function quatRotateY(out, a, rad) {
  const h = rad * 0.5;
  return quatMultiply(out, a, [0, Math.sin(h), 0, Math.cos(h)]);
}

export function quatRotateZ(out, a, rad) {
  const h = rad * 0.5;
  return quatMultiply(out, a, [0, 0, Math.sin(h), Math.cos(h)]);
}

// Quaternion of glMatrix's mat4.targetTo(pos, target, up) rotation part —
// an orientation whose -Z looks from pos toward target with the given up.
export function quatTargetTo(out, pos, target, up) {
  // z axis = pos - target, normalized
  let zx = pos[0] - target[0];
  let zy = pos[1] - target[1];
  let zz = pos[2] - target[2];
  let len = Math.hypot(zx, zy, zz) || 1;
  zx /= len;
  zy /= len;
  zz /= len;
  // x axis = up × z
  let xx = up[1] * zz - up[2] * zy;
  let xy = up[2] * zx - up[0] * zz;
  let xz = up[0] * zy - up[1] * zx;
  len = Math.hypot(xx, xy, xz) || 1;
  xx /= len;
  xy /= len;
  xz /= len;
  // y axis = z × x
  const yx = zy * xz - zz * xy;
  const yy = zz * xx - zx * xz;
  const yz = zx * xy - zy * xx;
  // rotation matrix columns [x y z] -> quaternion
  const m00 = xx,
    m01 = xy,
    m02 = xz;
  const m10 = yx,
    m11 = yy,
    m12 = yz;
  const m20 = zx,
    m21 = zy,
    m22 = zz;
  const trace = m00 + m11 + m22;
  if (trace > 0) {
    const s = Math.sqrt(trace + 1) * 2;
    out[0] = (m12 - m21) / s;
    out[1] = (m20 - m02) / s;
    out[2] = (m01 - m10) / s;
    out[3] = s / 4;
  } else if (m00 > m11 && m00 > m22) {
    const s = Math.sqrt(1 + m00 - m11 - m22) * 2;
    out[0] = s / 4;
    out[1] = (m01 + m10) / s;
    out[2] = (m20 + m02) / s;
    out[3] = (m12 - m21) / s;
  } else if (m11 > m22) {
    const s = Math.sqrt(1 + m11 - m00 - m22) * 2;
    out[0] = (m01 + m10) / s;
    out[1] = s / 4;
    out[2] = (m12 + m21) / s;
    out[3] = (m20 - m02) / s;
  } else {
    const s = Math.sqrt(1 + m22 - m00 - m11) * 2;
    out[0] = (m20 + m02) / s;
    out[1] = (m12 + m21) / s;
    out[2] = s / 4;
    out[3] = (m01 - m10) / s;
  }
  return quatNormalize(out, out);
}
