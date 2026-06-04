"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function useGsap(setup, deps = []) {
  const scope = useRef(null);

  useEffect(() => {
    if (!scope.current) return;
    const ctx = gsap.context(setup, scope);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return scope;
}
