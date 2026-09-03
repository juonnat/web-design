"use client";

import { Canvas, extend, useFrame, useThree } from "@react-three/fiber";
import { useAspect, useTexture } from "@react-three/drei";
import { useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useRef, useSyncExternalStore } from "react";
import * as THREE from "three/webgpu";
import { bloom } from "three/examples/jsm/tsl/display/BloomNode.js";
import type { Mesh } from "three";
import {
  abs,
  add,
  blendScreen,
  float,
  mix,
  mod,
  mx_cell_noise_float,
  oneMinus,
  pass,
  saturation,
  smoothstep,
  texture,
  uniform,
  uv,
  vec2,
  vec3,
} from "three/tsl";

// three/webgpu's namespace export is a module record, not the object literal
// R3F's Catalogue type describes, so it has to be cast — but through
// `unknown` to the real parameter type rather than through `any`.
extend(THREE as unknown as Parameters<typeof extend>[0]);

const WIDTH = 300;
const HEIGHT = 300;

/** A TSL uniform seen through the only face the frame loop touches. */
type MutableUniform = { value: number };

/**
 * WebGPU-only visual (async THREE.WebGPURenderer.init()). Browsers without
 * WebGPU never get here — Hero.tsx code-splits this module and only imports
 * it once the support check has passed, and HeroFuturistic below re-checks
 * and falls back to nothing (the ground behind it) rather than a blank
 * canvas. This is a decorative overlay, never the only visual.
 */
const PostProcessing = ({ strength = 1, threshold = 1 }: { strength?: number; threshold?: number }) => {
  const { gl, scene, camera } = useThree();

  const { render, scanProgress } = useMemo(() => {
    const postProcessing = new THREE.PostProcessing(gl as unknown as THREE.WebGPURenderer);
    const scenePass = pass(scene, camera);
    const scenePassColor = scenePass.getTextureNode("output");
    const bloomPass = bloom(scenePassColor, strength, 0.5, threshold);

    const uScanProgress = uniform(0);

    const scanPos = float(uScanProgress.value);
    const uvY = uv().y;
    const scanWidth = float(0.05);
    const scanLine = smoothstep(0, scanWidth, abs(uvY.sub(scanPos)));
    const scanOverlay = vec3(0.85, 0.87, 0.9).mul(oneMinus(scanLine)).mul(0.35);

    const withScanEffect = mix(scenePassColor, add(scenePassColor, scanOverlay), smoothstep(0.9, 1.0, oneMinus(scanLine)));
    // bloom() disperses slightly per-channel (visible as red/green/blue
    // fringing on the dot highlights) — force it back to pure neutral gray
    // to match the zero-color-cast chrome palette; this only strips hue,
    // luminance/bloom intensity is untouched.
    const final = saturation(withScanEffect.add(bloomPass), 0);

    postProcessing.outputNode = final;
    return { render: postProcessing, scanProgress: uScanProgress as unknown as MutableUniform };
  }, [camera, gl, scene, strength, threshold]);

  // The frame loop writes to the uniform 60 times a second. Reach it through
  // a ref assigned in an effect — never assigned during render — so nothing
  // React handed out during render is mutated afterwards.
  const progressRef = useRef<MutableUniform | null>(null);
  useEffect(() => {
    progressRef.current = scanProgress;
  }, [scanProgress]);

  useFrame(({ clock }) => {
    if (progressRef.current) {
      progressRef.current.value = Math.sin(clock.getElapsedTime() * 0.5) * 0.5 + 0.5;
    }
    render.renderAsync();
  }, 1);

  return null;
};

const Scene = ({ textureSrc, depthSrc }: { textureSrc: string; depthSrc: string }) => {
  // useTexture suspends until both maps are decoded, so by the time this
  // renders the textures are ready — no "loaded?" state, and no setState
  // from an effect, is needed to know that.
  const [rawMap, depthMap] = useTexture([textureSrc, depthSrc]);
  const meshRef = useRef<Mesh>(null);

  const { material, uniforms } = useMemo(() => {
    const uPointer = uniform(new THREE.Vector2(0));
    const uProgress = uniform(0);
    const strength = 0.01;

    const tDepthMap = texture(depthMap);
    const tMap = texture(rawMap, uv().add(tDepthMap.r.mul(uPointer).mul(strength)));

    const aspect = float(WIDTH).div(HEIGHT);
    const tUv = vec2(uv().x.mul(aspect), uv().y);
    const tiling = vec2(220.0);
    const tiledUv = mod(tUv.mul(tiling), 2.0).sub(1.0);
    const brightness = mx_cell_noise_float(tUv.mul(tiling).div(2));
    const dist = float(tiledUv.length());
    const dot = float(smoothstep(0.5, 0.49, dist)).mul(brightness);

    const flow = oneMinus(smoothstep(0, 0.02, abs(tDepthMap.sub(uProgress))));
    const mask = dot.mul(flow).mul(vec3(9.5, 9.5, 9.5));
    const final = blendScreen(tMap, mask);

    const material = new THREE.MeshBasicNodeMaterial({
      colorNode: final,
      transparent: true,
      // Starts fully transparent and is lerped up to its resting opacity by
      // the frame loop below, so the overlay fades in instead of popping.
      opacity: 0,
    });

    return { material, uniforms: { uPointer, uProgress } };
  }, [rawMap, depthMap]);

  // Same reasoning as PostProcessing: the per-frame writes go through a ref,
  // not through the object useMemo returned during render.
  const uniformsRef = useRef<typeof uniforms | null>(null);
  useEffect(() => {
    uniformsRef.current = uniforms;
  }, [uniforms]);

  const [w, h] = useAspect(WIDTH, HEIGHT);

  useFrame(({ clock }) => {
    const live = uniformsRef.current;
    if (live) live.uProgress.value = Math.sin(clock.getElapsedTime() * 0.5) * 0.5 + 0.5;
    const mat = meshRef.current?.material as THREE.MeshBasicNodeMaterial | undefined;
    if (mat) mat.opacity = THREE.MathUtils.lerp(mat.opacity, 0.4, 0.07);
  });

  useFrame(({ pointer }) => {
    const live = uniformsRef.current;
    if (live) live.uPointer.value = pointer;
  });

  const scaleFactor = 0.65;
  return (
    <mesh ref={meshRef} scale={[w * scaleFactor, h * scaleFactor, 1]} material={material}>
      <planeGeometry />
    </mesh>
  );
};

type HeroFuturisticProps = {
  textureSrc: string;
  depthSrc: string;
};

/**
 * Decorative animated overlay (chrome scan-line + bloom + parallax grid)
 * meant to sit above the hero ground, not replace it — the abstract shader
 * texture has no tattoo-parlor content of its own. See Hero.tsx for how it's
 * layered.
 */
function HeroFuturisticCanvas({ textureSrc, depthSrc }: HeroFuturisticProps) {
  return (
    <Canvas
      flat
      dpr={[1, 2]}
      gl={async (props) => {
        const renderer = new THREE.WebGPURenderer(props as ConstructorParameters<typeof THREE.WebGPURenderer>[0]);
        await renderer.init();
        return renderer;
      }}
    >
      <PostProcessing strength={0.4} threshold={1.1} />
      <Scene textureSrc={textureSrc} depthSrc={depthSrc} />
    </Canvas>
  );
}

const DEFAULT_TEXTURE = "/hero-futuristic/texture.png";
const DEFAULT_DEPTH = "/hero-futuristic/depth.webp";

// WebGPU support is a browser capability rather than component state, so it
// is read as an external store: the server and the first hydration render
// both answer "no", and a supporting browser flips it in one extra render —
// no setState cascade from inside an effect.
const subscribeNever = () => () => {};
const hasWebGpu = () => typeof navigator !== "undefined" && "gpu" in navigator;
const noWebGpu = () => false;

/**
 * Public entry point, and the second line of defence: Hero.tsx already
 * refuses to even import this module without WebGPU and with reduced motion
 * preferred, and this repeats both checks so the component stays safe if it
 * is ever mounted from somewhere else. It renders nothing at all when either
 * check fails — this is a purely decorative continuous animation loop
 * (scan-line + bloom + parallax grid), so per CLAUDE.md it must not run
 * under prefers-reduced-motion. The ground behind it in Hero.tsx is always
 * the real fallback, so skipping it entirely is safe.
 */
export function HeroFuturistic({
  textureSrc = DEFAULT_TEXTURE,
  depthSrc = DEFAULT_DEPTH,
}: Partial<HeroFuturisticProps>) {
  const supported = useSyncExternalStore(subscribeNever, hasWebGpu, noWebGpu);
  const reduceMotion = useReducedMotion();

  if (!supported || reduceMotion) return null;

  return (
    <div className="pointer-events-none absolute inset-0 mix-blend-screen opacity-40">
      <HeroFuturisticCanvas textureSrc={textureSrc} depthSrc={depthSrc} />
    </div>
  );
}

export default HeroFuturistic;
