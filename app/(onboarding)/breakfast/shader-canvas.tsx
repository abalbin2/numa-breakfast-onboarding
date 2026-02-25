"use client";

import { ShaderGradient, ShaderGradientCanvas } from "@shadergradient/react";

export type ShaderCanvasProps = {
  color1: string;
  color2: string;
  color3: string;
  cAzimuthAngle: number;
  cPolarAngle: number;
  cDistance: number;
  cameraZoom: number;
  type: "plane" | "sphere" | "waterPlane";
  positionX: number;
  positionY: number;
  positionZ: number;
  rotationX: number;
  rotationY: number;
  rotationZ: number;
  wireframe: boolean;
  animate: "on" | "off";
  uSpeed: number;
  uStrength: number;
  uFrequency: number;
  uAmplitude: number;
  uDensity: number;
  uTime: number;
  loop: "on" | "off";
  loopDuration: number;
  range: "enabled" | "disabled";
  rangeStart: number;
  rangeEnd: number;
  lightType: "3d" | "env";
  envPreset: "city" | "dawn" | "lobby";
  brightness: number;
  reflection: number;
  grain: "on" | "off";
  shader: string;
  fov: number;
};

export function ShaderCanvas(p: ShaderCanvasProps) {
  return (
    <ShaderGradientCanvas
      style={{
        position: "fixed",
        inset: 0,
        zIndex: -10,
        width: "100%",
        height: "100%",
      }}
      pixelDensity={1}
      fov={p.fov}
    >
      <ShaderGradient
        animate={p.animate}
        brightness={p.brightness}
        cAzimuthAngle={p.cAzimuthAngle}
        cDistance={p.cDistance}
        cPolarAngle={p.cPolarAngle}
        cameraZoom={p.cameraZoom}
        color1={p.color1}
        color2={p.color2}
        color3={p.color3}
        envPreset={p.envPreset}
        grain={p.grain}
        lightType={p.lightType}
        positionX={p.positionX}
        positionY={p.positionY}
        positionZ={p.positionZ}
        range={p.range}
        rangeEnd={p.rangeEnd}
        rangeStart={p.rangeStart}
        reflection={p.reflection}
        rotationX={p.rotationX}
        rotationY={p.rotationY}
        rotationZ={p.rotationZ}
        shader={p.shader}
        type={p.type}
        uAmplitude={p.uAmplitude}
        uDensity={p.uDensity}
        uFrequency={p.uFrequency}
        uSpeed={p.uSpeed}
        uStrength={p.uStrength}
        uTime={p.uTime}
        wireframe={p.wireframe}
        loop={p.loop}
        loopDuration={p.loopDuration}
      />
    </ShaderGradientCanvas>
  );
}
