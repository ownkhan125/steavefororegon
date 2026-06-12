"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { cn } from "@/utils/cn";
import { FORMATS, getPostFileUrl } from "@/lib/social-posts";

// useLayoutEffect on the client, useEffect during SSR — avoids the
// "useLayoutEffect does nothing on the server" warning while still
// scaling synchronously after layout in the browser.
const useIsoLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Renders a campaign HTML creative inside a responsive frame that
 * preserves its native aspect ratio (1:1 or 9:16) without cropping.
 *
 * The iframe is rendered at the creative's native pixel canvas
 * (1080 × 1080 or 1080 × 1920) so its pixel-based layout stays
 * intact, and a ResizeObserver keeps a `transform: scale(...)` in
 * sync with the container's width — so the design shrinks to fit any
 * card width while remaining pixel-perfect.
 *
 * `interactive` controls whether the user can scroll/click into the
 * iframe (used in the full-view modal). Defaults to inert thumbnail.
 */
export default function CreativeFrame({
  post,
  className,
  interactive = false,
  rounded = "rounded-2xl",
  showLoader = true,
}) {
  const format = FORMATS[post.format];
  const src = getPostFileUrl(post);
  const [loaded, setLoaded] = useState(false);
  const wrapperRef = useRef(null);
  const iframeRef = useRef(null);

  useEffect(() => {
    setLoaded(false);
  }, [src]);

  useIsoLayoutEffect(() => {
    const wrap = wrapperRef.current;
    const iframe = iframeRef.current;
    if (!wrap || !iframe) return;

    const apply = () => {
      const width = wrap.clientWidth;
      if (!width) return;
      const scale = width / format.width;
      iframe.style.transform = `scale(${scale})`;
    };

    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(wrap);
    return () => ro.disconnect();
  }, [format.width]);

  // Iframes can finish loading before React attaches the onLoad handler
  // (especially on fast networks with small documents) — check the
  // contentDocument's readyState manually after mount so the spinner
  // doesn't get stuck.
  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;
    let cancelled = false;
    const check = () => {
      if (cancelled) return;
      try {
        if (iframe.contentDocument?.readyState === "complete") {
          setLoaded(true);
          return;
        }
      } catch {
        // Cross-origin or detached — treat as loaded so we don't hang.
        setLoaded(true);
        return;
      }
      setTimeout(check, 80);
    };
    check();
    return () => {
      cancelled = true;
    };
  }, [src]);

  return (
    <div
      ref={wrapperRef}
      className={cn(
        "relative w-full overflow-hidden border border-line bg-canvas-soft",
        rounded,
        className,
      )}
      style={{ aspectRatio: format.aspect }}
    >
      <iframe
        ref={iframeRef}
        src={src}
        title={post.title}
        loading="lazy"
        scrolling="no"
        onLoad={() => setLoaded(true)}
        tabIndex={interactive ? 0 : -1}
        aria-hidden={interactive ? undefined : true}
        style={{
          width: `${format.width}px`,
          height: `${format.height}px`,
          border: 0,
          transformOrigin: "top left",
          pointerEvents: interactive ? "auto" : "none",
          position: "absolute",
          top: 0,
          left: 0,
          opacity: loaded ? 1 : 0,
          transition: "opacity 0.5s ease",
        }}
      />

      {showLoader && !loaded && <FrameLoader />}
    </div>
  );
}

function FrameLoader() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 flex items-center justify-center"
    >
      <div className="relative h-10 w-10">
        <span className="absolute inset-0 rounded-full border border-line" />
        <span className="absolute inset-0 rounded-full border border-transparent border-t-ember animate-spin" />
      </div>
    </div>
  );
}
