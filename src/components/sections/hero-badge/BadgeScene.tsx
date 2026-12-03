"use client";

import { OrthographicCamera } from "@react-three/drei";
import { Canvas, useLoader, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useState } from "react";
import { TextureLoader } from "three";
import { backArtwork, frontArtwork } from "./badge-art";
import { badgeBaseZoom } from "./badge-framing";
import { BadgeRig } from "./BadgeRig";
import type { BadgeProfile } from "./HeroBadge";

type SceneProps = {
  profile: BadgeProfile;
  active: boolean;
  flipped: boolean;
  onFlip: () => void;
  onReady: () => void;
  onFailure: () => void;
};

function BadgeCamera({ onFailure }: Pick<SceneProps, "onFailure">) {
  const { width, height } = useThree(state => state.size);
  const canvas = useThree(state => state.gl.domElement);

  useEffect(() => {
    canvas.addEventListener("webglcontextlost", onFailure);
    return () => canvas.removeEventListener("webglcontextlost", onFailure);
  }, [canvas, onFailure]);

  return (
    <OrthographicCamera
      makeDefault
      position={[0, 1.65, 10]}
      rotation={[-Math.atan2(1.02, 10), 0, 0]}
      zoom={badgeBaseZoom(width, height)}
      near={0.1}
      far={30}
    />
  );
}

function MobileFrameLoop({ active }: { active: boolean }) {
  const invalidate = useThree(state => state.invalidate);

  useEffect(() => {
    if (!active) return;
    invalidate();
    // On narrow layouts the badge supports taps and gentle sway, so 30 fps is enough.
    const timer = window.setInterval(() => invalidate(), 1000 / 30);
    return () => window.clearInterval(timer);
  }, [active, invalidate]);

  return null;
}

function Studio({ profile, flipped, onFlip, onReady, mobile }: Omit<SceneProps, "active" | "onFailure"> & { mobile: boolean }) {
  const photo = useLoader(TextureLoader, profile.photoUrl);
  const narrow = useThree(state => state.size.width < 420);
  const compact = mobile || narrow;
  const [touch, setTouch] = useState(() => window.matchMedia("(pointer: coarse)").matches);
  const front = useMemo(() => frontArtwork(photo.image, profile, compact), [photo, profile, compact]);
  const back = useMemo(() => backArtwork(profile, touch, compact), [profile, touch, compact]);

  useEffect(() => {
    const pointer = window.matchMedia("(pointer: coarse)");
    const update = () => setTouch(pointer.matches);
    pointer.addEventListener("change", update);
    return () => pointer.removeEventListener("change", update);
  }, []);
  useEffect(() => () => front.dispose(), [front]);
  useEffect(() => () => back.dispose(), [back]);

  return (
    <>
      <ambientLight intensity={1} />
      <directionalLight color="#fff4dd" intensity={1.25} position={[-2.8, 4.2, 3.5]} />
      <directionalLight color="#dfe8d6" intensity={0.65} position={[3.5, 1.1, -2.5]} />
      <BadgeRig front={front} back={back} resumeUrl={profile.resumeUrl} compact={compact} flipped={flipped} onFlip={onFlip} onReady={onReady} />
    </>
  );
}

export default function BadgeScene({ active, onFailure, ...scene }: SceneProps) {
  const [mobile, setMobile] = useState(() => window.matchMedia("(max-width: 767px)").matches);

  useEffect(() => {
    const viewport = window.matchMedia("(max-width: 767px)");
    const update = () => setMobile(viewport.matches);
    viewport.addEventListener("change", update);
    return () => viewport.removeEventListener("change", update);
  }, []);

  return (
    <Canvas
      className="hero-badge-renderer"
      dpr={mobile ? 1 : [1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      frameloop={active ? (mobile ? "demand" : "always") : "never"}
    >
      <MobileFrameLoop active={active && mobile} />
      <BadgeCamera onFailure={onFailure} />
      <Suspense fallback={null}>
        <Studio {...scene} mobile={mobile} />
      </Suspense>
    </Canvas>
  );
}
