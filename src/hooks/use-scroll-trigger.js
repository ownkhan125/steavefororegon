"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

let registered = false;

async function ensureScrollTrigger() {
  if (registered) return;
  const { ScrollTrigger } = await import("gsap/ScrollTrigger");
  gsap.registerPlugin(ScrollTrigger);
  registered = true;
  return ScrollTrigger;
}

export function useScrollTrigger(setup, deps = []) {
  const scope = useRef(null);

  useEffect(() => {
    let ctx;
    let cancelled = false;

    ensureScrollTrigger().then(() => {
      if (cancelled || !scope.current) return;
      ctx = gsap.context(setup, scope);
    });

    return () => {
      cancelled = true;
      ctx?.revert();
    };

  }, deps);

  return scope;
}
