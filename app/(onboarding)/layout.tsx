"use client";

import { ShaderBackgroundWithControls } from "./breakfast/shader-background-with-controls";

export default function OnboardingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen">
      <ShaderBackgroundWithControls />
      <div className="fixed inset-0 -z-10 bg-white/10" aria-hidden />
      {children}
    </div>
  );
}
