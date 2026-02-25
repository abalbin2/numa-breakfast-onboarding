"use client";

import gsap from "gsap";
import { ShaderCanvas, type ShaderCanvasProps } from "./shader-canvas";
import { SHADER_DEFAULTS } from "./shader-defaults";
import { LevaPanel, useControls, useCreateStore } from "leva";
import { useEffect, useRef, useState } from "react";

const schema = {
  color1: SHADER_DEFAULTS.color1,
  color2: SHADER_DEFAULTS.color2,
  color3: SHADER_DEFAULTS.color3,
  cAzimuthAngle: { value: SHADER_DEFAULTS.cAzimuthAngle, min: -180, max: 180, step: 1 },
  cPolarAngle: { value: SHADER_DEFAULTS.cPolarAngle, min: 0, max: 180, step: 1 },
  cDistance: { value: SHADER_DEFAULTS.cDistance, min: 0, max: 30, step: 0.1 },
  cameraZoom: { value: SHADER_DEFAULTS.cameraZoom, min: 0.1, max: 50, step: 0.1 },
  type: { value: SHADER_DEFAULTS.type, options: ["plane", "sphere", "waterPlane"] },
  positionX: { value: SHADER_DEFAULTS.positionX, min: -5, max: 5, step: 0.1 },
  positionY: { value: SHADER_DEFAULTS.positionY, min: -5, max: 5, step: 0.1 },
  positionZ: { value: SHADER_DEFAULTS.positionZ, min: -5, max: 5, step: 0.1 },
  rotationX: { value: SHADER_DEFAULTS.rotationX, min: -180, max: 180, step: 1 },
  rotationY: { value: SHADER_DEFAULTS.rotationY, min: -180, max: 180, step: 1 },
  rotationZ: { value: SHADER_DEFAULTS.rotationZ, min: -180, max: 180, step: 1 },
  wireframe: SHADER_DEFAULTS.wireframe,
  animate: { value: SHADER_DEFAULTS.animate, options: ["on", "off"] },
  uSpeed: { value: SHADER_DEFAULTS.uSpeed, min: 0, max: 2, step: 0.05 },
  uStrength: { value: SHADER_DEFAULTS.uStrength, min: 0, max: 10, step: 0.1 },
  uFrequency: { value: SHADER_DEFAULTS.uFrequency, min: 0, max: 20, step: 0.1 },
  uAmplitude: { value: SHADER_DEFAULTS.uAmplitude, min: 0, max: 5, step: 0.1 },
  uDensity: { value: SHADER_DEFAULTS.uDensity, min: 0, max: 5, step: 0.1 },
  uTime: { value: SHADER_DEFAULTS.uTime, min: 0, max: 100, step: 0.1 },
  loop: { value: SHADER_DEFAULTS.loop, options: ["on", "off"] },
  loopDuration: { value: SHADER_DEFAULTS.loopDuration, min: 1, max: 30, step: 0.5 },
  range: { value: SHADER_DEFAULTS.range, options: ["enabled", "disabled"] },
  rangeStart: { value: SHADER_DEFAULTS.rangeStart, min: 0, max: 100, step: 1 },
  rangeEnd: { value: SHADER_DEFAULTS.rangeEnd, min: 0, max: 100, step: 1 },
  lightType: { value: SHADER_DEFAULTS.lightType, options: ["3d", "env"] },
  envPreset: { value: SHADER_DEFAULTS.envPreset, options: ["city", "dawn", "lobby"] },
  brightness: { value: SHADER_DEFAULTS.brightness, min: 0, max: 3, step: 0.1 },
  reflection: { value: SHADER_DEFAULTS.reflection, min: 0, max: 1, step: 0.01 },
  grain: { value: SHADER_DEFAULTS.grain, options: ["on", "off"] },
  shader: { value: SHADER_DEFAULTS.shader, options: ["defaults"] },
  fov: { value: SHADER_DEFAULTS.fov, min: 10, max: 120, step: 1 },
};

export function ShaderBackgroundWithControls() {
  const [mounted, setMounted] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!mounted || !overlayRef.current) return;

    const timer = setTimeout(() => {
      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 0.4,
        ease: "power2.out",
      });
    }, 600);

    return () => clearTimeout(timer);
  }, [mounted]);

  // useCreateStore gives a fresh in-memory store — no localStorage persistence,
  // so it always starts with the schema defaults above.
  const store = useCreateStore();
  const controls = useControls(schema, { store });

  return (
    <>
      <LevaPanel store={store} titleBar={{ title: "Shader Gradient" }} collapsed={false} />
      {mounted && (
        <>
          <div
            ref={overlayRef}
            className="pointer-events-none"
            style={{
              position: "fixed",
              inset: 0,
              zIndex: -9,
              background: SHADER_DEFAULTS.color1,
            }}
            aria-hidden
          />
          <ShaderCanvas {...(controls as unknown as ShaderCanvasProps)} />
        </>
      )}
    </>
  );
}
