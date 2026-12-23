import { Art, Tap } from "./basics";
import FullScreenButton from "./FullScreenButton";
import { STATIONS } from "../data/stations";
import { useProgress } from "../progress";

// The blue header: home button, the five station dots, and a back arrow.
function TopBar({ onHome, onBack, right }) {
  const { done } = useProgress();
  const current = STATIONS.findIndex((station) => !done.includes(station.id));

  return (
    <header>
      <Art name="header-wave" at={[-19, -47, 465, 145]} stretch />
      <ol className="abs dots" aria-label="התקדמות בתחנות">
        {STATIONS.map((station, index) => {
          const isDone = done.includes(station.id);
          const state = isDone ? "done" : index === current ? "current" : "next";
          return (
            <li key={station.id} className={`dot dot--${state}`} aria-label={`${station.title}${isDone ? " - הושלם" : ""}`}>
              {isDone && (
                <svg viewBox="0 0 22 22" aria-hidden="true">
                  <path d="M6.500 11.500l3 3 6-7" fill="none" stroke="#fff" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </li>
          );
        })}
      </ol>
      {onHome && (
        <Tap keep at={[14, 16, 46, 44]} label="למסך הבית" className="round" onClick={onHome}>
          <Art name="icon-home" at={[0, 0, 46, 44]} />
        </Tap>
      )}
      {onBack && (
        <Tap keep at={[378, 16, 44, 44]} label="חזרה" className="round" onClick={onBack}>
          <Art name="icon-back" at={[0, 0, 44, 44]} />
        </Tap>
      )}
      <FullScreenButton at={onHome ? [66, 16, 44, 44] : [14, 16, 44, 44]} light />
      {right}
    </header>
  );
}

export default TopBar;
