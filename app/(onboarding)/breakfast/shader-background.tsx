"use client";

import { ShaderCanvas } from "./shader-canvas";
import { SHADER_DEFAULTS } from "./shader-defaults";

export function ShaderBackground() {
  return <ShaderCanvas {...SHADER_DEFAULTS} />;
}
