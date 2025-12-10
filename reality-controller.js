import { REALITIES, DEFAULT_REALITY_ID } from "./reality-config.js";

/**
 * Keeps track of realities and emits changes so the UI can stay decoupled
 * from the background/media loading details.
 */
export class RealityController {
  constructor({ onRealityChange, defaultRealityId } = {}) {
    this._realities = new Map();
    REALITIES.forEach((reality) => {
      if (reality?.id) this._realities.set(reality.id, reality);
    });

    this._onRealityChange = onRealityChange;
    const initialId =
      defaultRealityId || DEFAULT_REALITY_ID || REALITIES[0]?.id || null;
    this._currentReality = initialId
      ? this._realities.get(initialId) || null
      : null;
  }

  getCurrentReality() {
    return this._currentReality;
  }

  listRealities() {
    return Array.from(this._realities.values());
  }

  getReality(id) {
    return this._realities.get(id) || null;
  }

  setReality(idOrReality) {
    const nextReality =
      typeof idOrReality === "string" ? this.getReality(idOrReality) : idOrReality;

    if (!nextReality || nextReality.id === this._currentReality?.id) {
      return this._currentReality;
    }

    this._currentReality = nextReality;
    if (typeof this._onRealityChange === "function") {
      this._onRealityChange(nextReality);
    }
    return nextReality;
  }
}
