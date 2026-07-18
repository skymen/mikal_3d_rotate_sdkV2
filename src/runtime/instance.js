import { id, addonType } from "../../config.caw.js";
import AddonTypeMap from "../../template/addonTypeMap.js";
import {
  quatFromEulerZYX,
  quatFromZAngle,
  quatMultiply,
  quatNormalize,
  quatRotateX,
  quatRotateY,
  quatRotateZ,
  quatTargetTo,
} from "./mat3d.js";

// ============================================================================
// SDK v2 drop-in replacement for mikal_rotate_shape ("Rotate 3D").
//
// The original (SDK v1) monkey-patched the instance's Draw and multiplied a
// rotation matrix into the model-view. This version sets the engine's native
// per-instance quaternion instead — same addon id, same frozen property
// list (angle/offset/scale x/y/z) and same ACE ids, so the ~4.2k placed
// instances in UTRS layouts load unchanged.
//
// Faithfully replicated semantics:
//  - 2D-angle seed: on create, a non-zero instance 2D angle overrides the
//    angle-z property with -angleDegrees (original behavior.js:279-283).
//  - Composition: the original applied its rotation ON TOP of the already
//    2D-rotated render (total = M_euler · Rz(angle2D)). The engine's native
//    composition is Rz(angle2D) · q_stored, so we store
//    q_stored = Rz(-angle2D) · M · Rz(angle2D), which renders identically —
//    including the original's "2D angle steers the tilt axes" trick.
//    Recomputed whenever the 2D angle changes.
//  - Quaternion mode: quaternion · Rz(angle-z) exactly like the original's
//    draw path.
//
// Knowingly unsupported (unused in UTRS — all 4247 instances have defaults):
//  - offset-x/y/z (rotation-center offset) and scale-x/y/z: stored, exposed
//    via expressions, but not applied. A one-time console warning fires if a
//    non-default value is seen.
//  - EnableFragLight: no-op (native rendering handles lighting).
//
// PIVOT NOTE (verify on the shipping build): the original rotated about
// (x, y, totalZ + zHeight/2) — the volume center. If the native rotation
// pivots elsewhere (e.g. the base plane), rotated instances will sit
// vertically shifted and need a compensation term here.
// ============================================================================

let warnedUnsupported = false;
let warnedNoQuatApi = false;

export default function (parentClass) {
  return class Rotate3DInstance extends parentClass {
    constructor() {
      super();

      this._xAngle = 0;
      this._yAngle = 0;
      this._zAngle = 0;
      this._xOffset = 0;
      this._yOffset = 0;
      this._zOffset = 0;
      this._xScale = 1;
      this._yScale = 1;
      this._zScale = 1;
      this._quaternion = [0, 0, 0, 1];
      this._useQuaternion = false;
      this._fragLight = false;

      this._dirty = true;
      this._seeded = false;
      this._lastAngle = null;
      this._tmpQuat = [0, 0, 0, 1];
      this._tmpQuat2 = [0, 0, 0, 1];
      this._tmpQuat3 = [0, 0, 0, 1];

      const properties = this._getInitProperties();
      if (properties) {
        this._xAngle = properties[0];
        this._yAngle = properties[1];
        this._zAngle = properties[2];
        this._xOffset = properties[3];
        this._yOffset = properties[4];
        this._zOffset = properties[5];
        this._xScale = properties[6];
        this._yScale = properties[7];
        this._zScale = properties[8];
      }

      if (
        this._xOffset !== 0 ||
        this._yOffset !== 0 ||
        this._zOffset !== 0 ||
        this._xScale !== 1 ||
        this._yScale !== 1 ||
        this._zScale !== 1
      )
        this._warnUnsupported();

      this._setTicking2(true);
    }

    // ================= CAW event helpers (template) ========================
    _trigger(method) {
      this.dispatch(method);
      super._trigger(self.C3[AddonTypeMap[addonType]][id].Cnds[method]);
    }

    on(tag, callback, options) {
      if (!this.events[tag]) this.events[tag] = [];
      this.events[tag].push({ callback, options });
    }

    off(tag, callback) {
      if (this.events[tag]) {
        this.events[tag] = this.events[tag].filter(
          (event) => event.callback !== callback
        );
      }
    }

    dispatch(tag) {
      if (this.events[tag]) {
        this.events[tag].forEach((event) => {
          if (event.options && event.options.params) {
            const fn = self.C3[AddonTypeMap[addonType]][id].Cnds[tag];
            if (fn && !fn.call(this, ...event.options.params)) return;
          }
          event.callback();
          if (event.options && event.options.once)
            this.off(tag, event.callback);
        });
      }
    }

    _markDirty() {
      this._dirty = true;
    }

    _warnUnsupported() {
      if (warnedUnsupported) return;
      warnedUnsupported = true;
      console.warn(
        "[Rotate 3D v2] center offset / 3D scale are not supported by the " +
          "native-quaternion port (values are stored but not applied)."
      );
    }

    // Original seed rule (behavior.js:279-283): a non-zero 2D angle at
    // creation overrides angle-z with the negated angle in degrees.
    _seed() {
      if (this._seeded) return;
      this._seeded = true;
      const a = this.instance.angle || 0;
      if (a !== 0) this._zAngle = (-a * 180) / Math.PI;
    }

    // Compute and push the native quaternion. desired = M · Rz(angle2D)
    // where M is the original draw-hook rotation; stored = Rz(-a) · desired.
    _apply() {
      const inst = this.instance;
      if (typeof inst.setQuaternion !== "function") {
        if (!warnedNoQuatApi) {
          warnedNoQuatApi = true;
          console.warn(
            "[Rotate 3D v2] this object does not expose setQuaternion() — " +
              "native rotation unavailable, behavior inactive."
          );
        }
        return;
      }
      const a = inst.angle || 0;
      let M = this._tmpQuat;
      if (this._useQuaternion) {
        quatNormalize(M, this._quaternion);
        // original: rotate = quaternion · fromEuler(0, 0, zAngle)
        const rz = quatFromEulerZYX(this._tmpQuat2, 0, 0, this._zAngle);
        quatMultiply(M, M, rz);
      } else {
        quatFromEulerZYX(M, this._xAngle, this._yAngle, this._zAngle);
      }
      // desired world rotation = M · Rz(a); native composes Rz(a) · stored
      const qa = quatFromZAngle(this._tmpQuat2, a);
      const desired = quatMultiply(this._tmpQuat2, M, qa);
      const qna = quatFromZAngle(this._tmpQuat3, -a);
      const stored = quatMultiply(this._tmpQuat3, qna, desired);
      try {
        inst.setQuaternion(stored[0], stored[1], stored[2], stored[3]);
      } catch (e) {}
      this._lastAngle = a;
      this._dirty = false;
    }

    _rotateTowardsPosition(x, y, z, ax, ay, az, upX, upY, upZ) {
      const inst = this.instance;
      const posZ =
        inst.totalZ ?? inst.totalZElevation ?? inst.zElevation ?? inst.z ?? 0;
      const q = quatTargetTo(
        this._tmpQuat,
        [inst.x, inst.y, posZ],
        [x, y, z],
        [upX, upY, upZ]
      );
      // original applies additional rotations in Y, X, Z order (radians)
      if (ay !== 0) quatRotateY(q, q, (ay * Math.PI) / 180);
      if (ax !== 0) quatRotateX(q, q, (ax * Math.PI) / 180);
      if (az !== 0) quatRotateZ(q, q, (az * Math.PI) / 180);
      quatNormalize(q, q);
      this._quaternion = [q[0], q[1], q[2], q[3]];
      this._useQuaternion = true;
      this._markDirty();
    }

    _tick2() {
      this._seed();
      if (this._dirty || (this.instance.angle || 0) !== this._lastAngle)
        this._apply();
    }

    _release() {
      super._release();
    }

    _saveToJson() {
      return {
        ax: this._xAngle,
        ay: this._yAngle,
        az: this._zAngle,
        ox: this._xOffset,
        oy: this._yOffset,
        oz: this._zOffset,
        sx: this._xScale,
        sy: this._yScale,
        sz: this._zScale,
        q: this._quaternion,
        uq: this._useQuaternion,
        fl: this._fragLight,
      };
    }

    _loadFromJson(o) {
      if (!o) return;
      this._xAngle = o.ax ?? 0;
      this._yAngle = o.ay ?? 0;
      this._zAngle = o.az ?? 0;
      this._xOffset = o.ox ?? 0;
      this._yOffset = o.oy ?? 0;
      this._zOffset = o.oz ?? 0;
      this._xScale = o.sx ?? 1;
      this._yScale = o.sy ?? 1;
      this._zScale = o.sz ?? 1;
      this._quaternion = o.q ?? [0, 0, 0, 1];
      this._useQuaternion = !!o.uq;
      this._fragLight = !!o.fl;
      this._seeded = true; // don't re-seed on savegame load
      this._markDirty();
    }
  };
}
