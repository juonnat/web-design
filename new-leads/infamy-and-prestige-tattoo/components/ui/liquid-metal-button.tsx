"use client";

import { liquidMetalFragmentShader, ShaderMount } from "@paper-design/shaders";
import { useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";
import type React from "react";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";

/* ---------------------------------------------------------------------
   WebGL2 availability, tracked outside React.

   ShaderMount calls canvas.getContext("webgl2") and *throws* when it comes
   back null — which happens on any browser with hardware acceleration off,
   a blocklisted GPU, `webgl.disabled` set, or an exhausted context limit.
   Thrown from inside useEffect with no error boundary in the tree, React
   unwinds to Next's global error page and the entire site is replaced by an
   error screen. This is the primary CTA on every page, so that failure mode
   is unacceptable; below, it degrades to the plain cream pill instead.

   Support is a property of the browser, not of any one button, so it lives
   in a module-level store shared by every LiquidMetalButton on the page:
   the first one to discover the problem switches all of them over, and
   nothing has to setState from inside an effect to do it.
--------------------------------------------------------------------- */
type GlListener = () => void;

const glListeners = new Set<GlListener>();
let glUnavailable = false;

function subscribeGl(listener: GlListener) {
  glListeners.add(listener);
  return () => {
    glListeners.delete(listener);
  };
}

const getGlSnapshot = () => glUnavailable;
// SSR and the first hydration render both assume the shader will work, so
// the markup matches; a failure flips it one render later.
const getGlServerSnapshot = () => false;

function reportGlUnavailable() {
  if (glUnavailable) return;
  glUnavailable = true;
  for (const listener of glListeners) listener();
}

let webgl2Probe: boolean | null = null;

/** Cheap one-off probe: can this browser give us a WebGL2 context at all? */
function supportsWebGl2() {
  if (webgl2Probe !== null) return webgl2Probe;
  try {
    const canvas = document.createElement("canvas");
    canvas.width = 1;
    canvas.height = 1;
    const gl = canvas.getContext("webgl2");
    if (!gl) {
      webgl2Probe = false;
      return webgl2Probe;
    }
    // Release the probe context immediately — browsers cap the number of
    // live WebGL contexts (commonly 16) and every button on the page needs
    // one of them.
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    webgl2Probe = true;
  } catch {
    webgl2Probe = false;
  }
  return webgl2Probe;
}

/**
 * Engraved-label ink.
 *
 * The vendor default of #666666 fails WCAG AA against the pill gradient it
 * sits on: 2.84:1 on the #202020 top stop and 3.66:1 on the #000000 bottom
 * stop, where 14px text needs 4.5:1 — on the two most important strings on
 * the site ("Book a Session" and "Call to Book"). #a5aab2 measures 6.98:1
 * and 8.99:1 against those same two stops and still reads as engraved metal
 * rather than painted-on white.
 *
 * Deliberately not --color-ember-accent (#9a9fa8): per /CLAUDE.md the accent
 * never touches an interactive element.
 */
const LABEL_INK = "#a5aab2";

/**
 * Plain-pill fallback styling. Mirrors Button.tsx's `base` + `variants.filled`
 * verbatim; it is duplicated rather than imported because Button.tsx imports
 * *this* module and the reverse import would be circular. Keep the two in
 * sync. Focus is covered by the global `:focus-visible` rule in globals.css —
 * nothing here sets `outline-none`.
 */
const FALLBACK_BASE =
  "voice-label inline-flex min-h-11 items-center justify-center gap-2 py-3.5 text-label transition-[color,background-color,border-color,transform] duration-300 ease-[var(--ease-mass)] active:scale-[0.98] rounded-[var(--radius-pill)] bg-cream text-shadow hover:bg-cream/85";

interface LiquidMetalButtonProps {
  label?: string;
  onClick?: () => void;
  viewMode?: "text" | "icon";
  /**
   * When provided, the interactive hit target renders as a real <a href=…>
   * instead of a bare <button>, so tel:/mailto:/external links carry a
   * genuine href in the DOM (crawlers, screen readers, long-press-to-copy).
   */
  href?: string;
}

/**
 * WebGL liquid-metal shader button. Requires a browser GL context, so it
 * must only ever be rendered from a "use client" tree — never during SSR —
 * and it falls back to the plain cream pill wherever that context is
 * unavailable.
 */
export function LiquidMetalButton({
  label = "Get Started",
  onClick,
  viewMode = "text",
  href,
}: LiquidMetalButtonProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [ripples, setRipples] = useState<Array<{ x: number; y: number; id: number }>>([]);
  const shaderRef = useRef<HTMLDivElement>(null);
  const shaderMount = useRef<InstanceType<typeof ShaderMount> | null>(null);
  // Widened so the same ref can attach to either the <button> or the <a>
  // rendered below depending on whether `href` is provided — it's only
  // used for getBoundingClientRect() inside handleClick, which both
  // element types support identically.
  const buttonRef = useRef<HTMLButtonElement | HTMLAnchorElement>(null);
  const rippleId = useRef(0);
  const reduceMotion = useReducedMotion();
  const shaderBroken = useSyncExternalStore(subscribeGl, getGlSnapshot, getGlServerSnapshot);

  const dimensions = useMemo(() => {
    if (viewMode === "icon") {
      return { width: 46, height: 46, innerWidth: 42, innerHeight: 42, shaderWidth: 46, shaderHeight: 46 };
    }
    return { width: 142, height: 46, innerWidth: 138, innerHeight: 42, shaderWidth: 142, shaderHeight: 46 };
  }, [viewMode]);

  useEffect(() => {
    const styleId = "shader-canvas-style-exploded";
    if (!document.getElementById(styleId)) {
      const style = document.createElement("style");
      style.id = styleId;
      style.textContent = `
        .shader-container-exploded canvas {
          width: 100% !important;
          height: 100% !important;
          display: block !important;
          position: absolute !important;
          top: 0 !important;
          left: 0 !important;
          border-radius: 100px !important;
        }
        @keyframes ripple-animation {
          0% { transform: translate(-50%, -50%) scale(0); opacity: 0.6; }
          100% { transform: translate(-50%, -50%) scale(4); opacity: 0; }
        }
        .liquid-metal-btn:focus-visible {
          outline: 1px solid var(--color-warm-cream);
          outline-offset: -3px;
        }
      `;
      document.head.appendChild(style);
    }

    if (!shaderRef.current) return;

    // Gate before constructing: ShaderMount throws on a missing context.
    if (!supportsWebGl2()) {
      reportGlUnavailable();
      return;
    }

    shaderMount.current?.dispose();
    try {
      shaderMount.current = new ShaderMount(
        shaderRef.current,
        liquidMetalFragmentShader,
        {
          u_repetition: 4,
          u_softness: 0.5,
          u_shiftRed: 0.3,
          u_shiftBlue: 0.3,
          u_distortion: 0,
          u_contour: 0,
          u_angle: 45,
          u_scale: 8,
          u_shape: 1,
          u_offsetX: 0.1,
          u_offsetY: -0.1,
        },
        // Idle speed 0 — fully static at rest (per CLAUDE.md "motion is
        // scarce"; also stops rAF entirely per @paper-design/shaders'
        // own docs, eliminating the continuous main-thread cost this
        // button previously incurred on every page even when untouched).
        // Ramps up only on hover/click below, and never ramps at all
        // when the user prefers reduced motion.
        undefined,
        0,
      );
    } catch (error) {
      // Belt and braces: the probe above can pass and construction still
      // fail (context limit hit between the two, driver reset, …). Swallow
      // it here so it never unwinds React into the global error page.
      console.warn("Liquid-metal shader unavailable — falling back to the plain pill CTA.", error);
      shaderMount.current = null;
      reportGlUnavailable();
      return;
    }

    return () => {
      shaderMount.current?.dispose();
      shaderMount.current = null;
    };
  }, []);

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (!reduceMotion) shaderMount.current?.setSpeed(0.6);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setIsPressed(false);
    if (!reduceMotion) shaderMount.current?.setSpeed(0);
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
    if (!reduceMotion) {
      shaderMount.current?.setSpeed(2.4);
      setTimeout(() => {
        shaderMount.current?.setSpeed(isHovered ? 0.6 : 0);
      }, 300);
    }

    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      const ripple = { x: e.clientX - rect.left, y: e.clientY - rect.top, id: rippleId.current++ };
      setRipples((prev) => [...prev, ripple]);
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== ripple.id));
      }, 600);
    }

    onClick?.();
  };

  // No WebGL2: same element semantics, same routing, plain pill treatment.
  // External/tel/mailto targets keep their real <a href>; internal routes
  // stay a <button> whose onClick is Button.tsx's router.push.
  if (shaderBroken) {
    const fallbackClass = `${FALLBACK_BASE} ${viewMode === "icon" ? "px-3.5" : "px-6"}`;
    const content = viewMode === "icon" ? <Sparkles size={16} aria-hidden /> : label;

    return href ? (
      <a href={href} className={fallbackClass} aria-label={label} onClick={onClick}>
        {content}
      </a>
    ) : (
      <button type="button" className={fallbackClass} aria-label={label} onClick={onClick}>
        {content}
      </button>
    );
  }

  return (
    <div className="relative inline-block">
      <div style={{ perspective: "1000px", perspectiveOrigin: "50% 50%" }}>
        <div
          style={{
            position: "relative",
            width: `${dimensions.width}px`,
            height: `${dimensions.height}px`,
            transformStyle: "preserve-3d",
            transition: "all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1), width 0.4s ease, height 0.4s ease",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: `${dimensions.width}px`,
              height: `${dimensions.height}px`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "6px",
              transformStyle: "preserve-3d",
              transition: "all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1), gap 0.4s ease",
              transform: "translateZ(20px)",
              zIndex: 30,
              pointerEvents: "none",
            }}
          >
            {viewMode === "icon" && (
              <Sparkles
                size={16}
                style={{ color: LABEL_INK, filter: "drop-shadow(0px 1px 2px rgba(0, 0, 0, 0.5))" }}
              />
            )}
            {viewMode === "text" && (
              <span
                style={{
                  fontSize: "14px",
                  color: LABEL_INK,
                  fontWeight: 400,
                  textShadow: "0px 1px 2px rgba(0, 0, 0, 0.5)",
                  whiteSpace: "nowrap",
                }}
              >
                {label}
              </span>
            )}
          </div>

          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: `${dimensions.width}px`,
              height: `${dimensions.height}px`,
              transformStyle: "preserve-3d",
              transition: "all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)",
              transform: `translateZ(10px) ${isPressed ? "translateY(1px) scale(0.98)" : "translateY(0) scale(1)"}`,
              zIndex: 20,
            }}
          >
            <div
              style={{
                width: `${dimensions.innerWidth}px`,
                height: `${dimensions.innerHeight}px`,
                margin: "2px",
                borderRadius: "100px",
                background: "linear-gradient(180deg, #202020 0%, #000000 100%)",
                boxShadow: isPressed ? "inset 0px 2px 4px rgba(0, 0, 0, 0.4), inset 0px 1px 2px rgba(0, 0, 0, 0.3)" : "none",
                transition: "all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1)",
              }}
            />
          </div>

          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: `${dimensions.width}px`,
              height: `${dimensions.height}px`,
              transformStyle: "preserve-3d",
              transition: "all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)",
              transform: `translateZ(0px) ${isPressed ? "translateY(1px) scale(0.98)" : "translateY(0) scale(1)"}`,
              zIndex: 10,
            }}
          >
            <div
              style={{
                height: `${dimensions.height}px`,
                width: `${dimensions.width}px`,
                borderRadius: "100px",
                boxShadow: isPressed
                  ? "0px 0px 0px 1px rgba(0, 0, 0, 0.5), 0px 1px 2px 0px rgba(0, 0, 0, 0.3)"
                  : isHovered
                    ? "0px 0px 0px 1px rgba(0, 0, 0, 0.4), 0px 12px 6px 0px rgba(0, 0, 0, 0.05), 0px 8px 5px 0px rgba(0, 0, 0, 0.1), 0px 4px 4px 0px rgba(0, 0, 0, 0.15), 0px 1px 2px 0px rgba(0, 0, 0, 0.2)"
                    : "0px 0px 0px 1px rgba(0, 0, 0, 0.3), 0px 36px 14px 0px rgba(0, 0, 0, 0.02), 0px 20px 12px 0px rgba(0, 0, 0, 0.08), 0px 9px 9px 0px rgba(0, 0, 0, 0.12), 0px 2px 5px 0px rgba(0, 0, 0, 0.15)",
                transition: "all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1)",
                background: "rgb(0 0 0 / 0)",
              }}
            >
              <div
                ref={shaderRef}
                className="shader-container-exploded"
                style={{
                  borderRadius: "100px",
                  overflow: "hidden",
                  position: "relative",
                  width: `${dimensions.shaderWidth}px`,
                  maxWidth: `${dimensions.shaderWidth}px`,
                  height: `${dimensions.shaderHeight}px`,
                }}
              />
            </div>
          </div>

          {(() => {
            const rippleNodes = ripples.map((ripple) => (
              <span
                key={ripple.id}
                style={{
                  position: "absolute",
                  left: `${ripple.x}px`,
                  top: `${ripple.y}px`,
                  width: "20px",
                  height: "20px",
                  borderRadius: "50%",
                  background: "radial-gradient(circle, rgba(255, 255, 255, 0.4) 0%, rgba(255, 255, 255, 0) 70%)",
                  pointerEvents: "none",
                  animation: "ripple-animation 0.6s ease-out",
                }}
              />
            ));

            const hitTargetStyle: React.CSSProperties = {
              position: "absolute",
              top: 0,
              left: 0,
              width: `${dimensions.width}px`,
              height: `${dimensions.height}px`,
              background: "transparent",
              border: "none",
              cursor: "pointer",
              zIndex: 40,
              transformStyle: "preserve-3d",
              transform: "translateZ(25px)",
              transition: "all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)",
              overflow: "hidden",
              borderRadius: "100px",
              // <a> needs this reset explicitly; <button> gets it for free.
              display: "block",
              textDecoration: "none",
            };

            // When `href` is provided (tel:/mailto:/external links), render
            // a real <a href=…> so the URL is genuinely present in the DOM
            // — for long-press-to-copy on mobile, screen readers, and
            // crawlers — instead of only working via JS onClick.
            return href ? (
              <a
                ref={buttonRef as React.Ref<HTMLAnchorElement>}
                href={href}
                className="liquid-metal-btn"
                onClick={handleClick}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                onMouseDown={() => setIsPressed(true)}
                onMouseUp={() => setIsPressed(false)}
                style={hitTargetStyle}
                aria-label={label}
              >
                {rippleNodes}
              </a>
            ) : (
              <button
                ref={buttonRef as React.Ref<HTMLButtonElement>}
                className="liquid-metal-btn"
                onClick={handleClick}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                onMouseDown={() => setIsPressed(true)}
                onMouseUp={() => setIsPressed(false)}
                style={hitTargetStyle}
                aria-label={label}
              >
                {rippleNodes}
              </button>
            );
          })()}
        </div>
      </div>
    </div>
  );
}
