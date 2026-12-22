import { useEffect, useMemo, useState } from "react";
import { ProgressContext } from "../progress";

const KEY = "doctor-project-progress";
const EMPTY = { done: [], welcomed: false };

function load() {
  try {
    return { ...EMPTY, ...JSON.parse(localStorage.getItem(KEY)) };
  } catch {
    return EMPTY;
  }
}

// Remembers which stations were finished, also after the page is refreshed.
function ProgressProvider({ children }) {
  const [state, setState] = useState(load);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      // Private browsing can block storage. The app still works without it.
    }
  }, [state]);

  const value = useMemo(
    () => ({
      ...state,
      complete: (id) =>
        setState((s) => (s.done.includes(id) ? s : { ...s, done: [...s.done, id] })),
      welcome: () => setState((s) => ({ ...s, welcomed: true })),
      reset: () => setState(EMPTY),
    }),
    [state]
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export default ProgressProvider;
