"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * Tracks whether a target element is intersecting the viewport AND the browser tab is visible.
 * Ensures WebGL rendering and demo timers suspend when offscreen or backgrounded.
 */
export function useVisibility(
  ref: RefObject<Element | null>,
  threshold = 0.08
) {
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);

  useEffect(() => {
    const updateTab = () => {
      setTabVisible(!document.hidden);
    };
    updateTab();
    document.addEventListener("visibilitychange", updateTab);
    return () => {
      document.removeEventListener("visibilitychange", updateTab);
    };
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, threshold]);

  return {
    inView,
    tabVisible,
    isVisible: inView && tabVisible,
  };
}
