import { useCallback, useEffect, useRef, useState } from "react";
import { STAGE_WIDTH } from "./stageSize";

// People can ask their device for less motion. Then every wait becomes zero.
export function motionTime(milliseconds) {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : milliseconds;
}

// Returns a function that runs something when an animation is over.
export function useAfter() {
  const timers = useRef(new Set());
  useEffect(() => {
    const running = timers.current;
    return () => running.forEach(clearTimeout);
  }, []);
  return useCallback((action, milliseconds) => {
    timers.current.add(setTimeout(action, motionTime(milliseconds)));
  }, []);
}

// Follows a finger or the mouse along one direction ("x" or "y").
// Put the handlers on an element that is as wide as the stage.
export function useDrag(axis, onEnd) {
  const start = useRef(null);
  const [offset, setOffset] = useState(0);
  const [dragging, setDragging] = useState(false);
  const position = (event) => (axis === "x" ? event.clientX : event.clientY);
  // The stage is scaled, so screen pixels are converted to design pixels.
  // Sideways also counts for a stage that is wider than the design.
  const distance = (event) => {
    const element = event.currentTarget;
    const width = axis === "x" ? STAGE_WIDTH : element.offsetWidth;
    return ((position(event) - start.current.at) * width) / element.getBoundingClientRect().width;
  };

  function finish(event, cancelled) {
    if (!start.current) return;
    const moved = start.current.moved ? distance(event) : 0;
    start.current = null;
    setDragging(false);
    setOffset(0);
    if (moved && !cancelled) onEnd(moved);
  }

  const handlers = {
    onPointerDown: (event) => {
      start.current = { at: position(event), moved: false };
    },
    onPointerMove: (event) => {
      if (!start.current) return;
      const moved = distance(event);
      if (!start.current.moved) {
        if (Math.abs(moved) < 8) return;
        start.current.moved = true;
        event.currentTarget.setPointerCapture(event.pointerId);
        setDragging(true);
      }
      setOffset(moved);
    },
    onPointerUp: (event) => finish(event, false),
    onPointerCancel: (event) => finish(event, true),
  };
  return { offset, dragging, handlers };
}
