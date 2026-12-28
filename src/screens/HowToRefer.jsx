import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Art, Box, Check, CloseButton, Group, Modal, NavyButton, Tap, Text, Wood } from "../components/basics";
import Person from "../components/Person";
import TopBar from "../components/TopBar";
import { APPS, LAB_CARDS } from "../data/howToRefer";
import boxes from "../data/artBoxes.json";
import { onBackground } from "../onBackground";
import { useAfter, useDrag } from "../motion";
import { useProgress } from "../progress";

const LAUNCH_TIME = 280;

// Grows out of its icon on the monitor, like an app that opens.
function Window({ app, closing, children, onClose }) {
  const [x, y, width, height] = app.icon.at;
  return (
    <>
      <Box at={[0, 0, 439, 986]} className={closing ? "fade-out" : "fade-in"} style={{ background: "rgb(126 126 126 / 80%)" }} />
      <div
        className={`abs launch ${closing ? "launch--closing" : ""}`}
        style={{ transformOrigin: `calc(var(--k) * ${x + width / 2}px) ${y + height / 2}px` }}
        role="dialog"
        aria-label={app.title}
        onClick={onBackground(onClose)}
      >
        <Box at={[20, 104, 405, 844]} className="window">
          <Box at={[0, 0, 399, 56]} style={{ background: app.color, borderBottom: `4px solid ${app.border}` }} />
        </Box>
        <Text as="h1" at={[72, 104, 291, 59]} size={app.title.length > 18 ? 21 : 25} color="#fff" align="start">{app.title}</Text>
        <Art name="icon-clipboard" />
        {children}
        <CloseButton at={[33, 116, 34, 33]} onClick={onClose} />
      </div>
    </>
  );
}

const BODY = [23, 170, 399, 775]; // the window without its title
const TRACK_TOP = 193;
const TRACK_STEP = 91.5;
const STEP_TIME = 500; // how long the wheel turns, in milliseconds
const DRAG_STEP = 170; // how far to drag for one full step

// The pictures sit on a wheel, 71 degrees apart. `away` is 0 for the current
// picture, 1 for the next one below it and -1 for the previous one.
function wheelStyle(away) {
  const angle = -133 - 71 * away;
  const side = Math.min(1, Math.abs(away));
  return {
    transform: `rotate(${angle}deg) translateX(calc(var(--k) * ${163 - 20 * side}px)) rotate(${-angle}deg) scale(${1 - 0.43 * side})`,
    opacity: Math.max(0, Math.min(1, 2 - Math.abs(away))),
  };
}

// Steps change by dragging, scrolling, the bar on the side, the arrow keys or a click.
function StepsWindow({ app, closing, onClose, onFinish }) {
  const [index, setIndex] = useState(0);
  const [bar, setBar] = useState(null); // the position while the side bar is dragged
  const lastWheel = useRef(0);
  const lastStep = useRef(-Infinity);
  const barStart = useRef(0);
  const last = app.steps.length - 1;
  const step = app.steps[index];
  const clamp = (value) => Math.max(0, Math.min(last, value));

  // Only one step at a time, and only after the wheel has stopped turning.
  function go(direction) {
    const now = performance.now();
    if (now - lastStep.current < STEP_TIME) return;
    lastStep.current = now;
    setIndex((current) => clamp(current + direction));
  }

  const { offset, dragging, handlers } = useDrag("y", (distance) => {
    if (Math.abs(distance) > 40) go(-Math.sign(distance));
  });
  const position = bar ?? Math.max(-0.25, Math.min(last + 0.25, index - Math.max(-1, Math.min(1, offset / DRAG_STEP))));
  const moving = dragging || bar !== null;

  // A touchpad keeps sending events after the fingers stop, so a new step
  // needs a short pause first.
  function wheel(event) {
    const paused = event.timeStamp - lastWheel.current > 160;
    lastWheel.current = event.timeStamp;
    if (paused && event.deltaY) go(Math.sign(event.deltaY));
  }

  function key(event) {
    if (event.key === "ArrowDown") go(1);
    if (event.key === "ArrowUp") go(-1);
  }

  // The side bar also moves one step for each drag.
  function dragBar(event) {
    if (event.type === "pointerdown") {
      event.currentTarget.setPointerCapture(event.pointerId);
      barStart.current = event.clientY;
    } else if (bar === null) return;
    event.stopPropagation();
    const box = event.currentTarget.getBoundingClientRect();
    const moved = (((event.clientY - barStart.current) / box.height) * 407) / TRACK_STEP;
    setBar(clamp(index + Math.max(-1, Math.min(1, moved))));
  }

  function dropBar() {
    if (Math.abs(bar - index) > 0.3) go(Math.sign(bar - index));
    setBar(null);
  }

  return (
    <Window app={app} closing={closing} onClose={onClose}>
      <div className={`abs wheel-area ${moving ? "wheel-area--dragging" : ""}`} onWheel={wheel} {...handlers}>
        <Tap at={[23, 170, 365, 700]} label={index === last ? "השלב האחרון" : "לשלב הבא"} className="scroll-area" onKeyDown={key} onClick={() => go(1)} />
        <Box at={BODY} className="wheel-window">
          <Box at={[216, 599, 215, 215]} keep className="wheel" style={{ backgroundColor: app.color, transform: `rotate(${71 * position}deg)` }} />
          {app.steps.map((item, i) => (
            <Box key={item.text} at={[217, 600, 212, 212]} keep className="wheel__picture" style={wheelStyle(i - position)}>
              <Art name={`${app.art}-${i + 1}`} at={[0, 0, 212, 206]} />
            </Box>
          ))}
        </Box>
        <div className="abs untouchable">
          <Text at={[98, 170, 242, 38]} size={20} color="#000">
            <span style={{ fontSize: "calc(var(--text) * 25px)" }}>{app.step} {index + 1}</span> מתוך {app.steps.length}
          </Text>
          <Text at={[30, 205, 387, 38]} size={20} color="#009cea">גללו למטה בשביל ללמוד</Text>
          <div key={index} className="fade-in">
            <Text as="h2" at={[46, 242, 334, 62]} size={app.id === "process" ? 33 : 27} color="#000">{step.title}</Text>
            <Text at={[46, 306, 334, 284]} size={26} color="#000">{step.text}</Text>
          </div>
        </div>
        {index > 0 && <Tap at={[352, 690, 70, 116]} label="לשלב הקודם" onClick={() => go(-1)} />}
        <Box
          at={[384, TRACK_TOP, 32, 407]}
          className="scroll-bar"
          onPointerDown={dragBar}
          onPointerMove={dragBar}
          onPointerUp={dropBar}
          onPointerCancel={() => setBar(null)}
        >
          <Box at={[10, 0, 12, 407]} className="scroll-track" />
          <Box at={[10, position * TRACK_STEP, 12, 41]} className="scroll-thumb" style={{ background: app.color }} />
        </Box>
      </div>
      {index === last && <NavyButton at={[35, 877, 165, 57]} onClick={onFinish}>המשך</NavyButton>}
    </Window>
  );
}

const SHUFFLE_TIME = 600;

function LabWindow({ app, closing, onClose, onFinish }) {
  const after = useAfter();
  const [index, setIndex] = useState(0);
  const [seen, setSeen] = useState(1);
  const [leaving, setLeaving] = useState(null);
  const total = LAB_CARDS.length;

  function next() {
    if (leaving !== null) return;
    const following = (index + 1) % total;
    setLeaving(index);
    setIndex(following);
    setSeen(Math.max(seen, following + 1));
    after(() => setLeaving(null), SHUFFLE_TIME);
  }

  return (
    <Window app={app} closing={closing} onClose={onClose}>
      <Text as="h2" at={[24, 192, 396, 42]} size={27} color="#000">חשוב להפנות לבדיקות דם!</Text>
      <Text at={[27, 235, 387, 38]} size={20} color="#009cea">לחצו על הכרטיסייה כדי ללמוד</Text>
      {LAB_CARDS.map((card, i) => {
        const place = (i - index + total) % total; // 0 front, 1 left, 2 right
        return (
          <Tap
            key={card.title}
            at={[76, 284, 291, 500]}
            className={`flip-card flip-card--${place} ${leaving === i ? "flip-card--leaving" : ""}`}
            style={{ background: card.background }}
            disabled={place !== 0}
            aria-hidden={place !== 0}
            onClick={next}
          >
            <span className="flip-card__text">
              <Text as="span" at={[12, 16, 267, 132]} size={29} color={card.titleColor}>{card.title}</Text>
              <Text as="span" at={[12, 152, 267, 336]} size={26} color={card.color}>{card.text}</Text>
            </span>
          </Tap>
        );
      })}
      {LAB_CARDS.map((item, dot) => (
        <Box key={item.title} at={[238 - dot * 19, 806, 14, 14]} keep style={{ borderRadius: "50%", background: dot === index ? "#f8a9a9" : "#b3b3b3" }} />
      ))}
      {seen === total && <NavyButton at={[35, 877, 165, 57]} onClick={onFinish}>המשך</NavyButton>}
    </Window>
  );
}

function HowToRefer() {
  const navigate = useNavigate();
  const { complete } = useProgress();
  const [showIntro, setShowIntro] = useState(true);
  const after = useAfter();
  const [openApp, setOpenApp] = useState(null);
  const [closing, setClosing] = useState(false);
  const [seen, setSeen] = useState([]);
  const nextApp = APPS.find((app) => !seen.includes(app.id));
  const app = APPS.find((item) => item.id === openApp);

  function finishApp() {
    setSeen((list) => (list.includes(openApp) ? list : [...list, openApp]));
    closeApp();
  }

  function closeApp() {
    setClosing(true);
    after(() => {
      setClosing(false);
      setOpenApp(null);
    }, LAUNCH_TIME);
  }

  function finish() {
    complete("how-to-refer");
    navigate("/menu");
  }

  const AppWindow = app?.id === "lab" ? LabWindow : StepsWindow;
  return (
    <main className="page-in">
      <Wood />
      <Text as="h1" at={[1, 116, 439, 48]} size={31} color="#363636">איך מפנים בפועל?</Text>
      <Text at={[28, 164, 387, 38]} size={20} color="#009cea">לחצו על האפליקציות בשביל ללמוד</Text>
      <Group grow center={560}>
        <Art name="monitor" />
        <Art name="keyboard" />
        {APPS.map((item) => {
          const isSeen = seen.includes(item.id);
          const isNext = item === nextApp;
          const active = isSeen || isNext;
          const [x, y] = item.icon.at;
          const icon = boxes[item.icon.name];
          return (
            <div key={item.id}>
              <Tap at={item.icon.at} label={item.label} disabled={!active} onClick={() => setOpenApp(item.id)}>
                <Box at={[2, 2, 79, 73]} rotate={4} style={{ borderRadius: 8, background: active ? item.color : "#b7b7b7", border: `1px solid ${active ? item.border : "#9d9d9d"}` }} />
                <Art name={item.icon.name} at={[icon[0] - x, icon[1] - y, icon[2], icon[3]]} />
              </Tap>
              <Text at={item.icon.label} size={15} rotate={3} color="#363636">{item.label}</Text>
              {isSeen && <Check at={item.icon.check} />}
              {isNext && <Art name="hand-pointer" at={[x + 56, y + 26, 45, 53]} className="nudge" style={{ pointerEvents: "none" }} />}
            </div>
          );
        })}
      </Group>
      {!nextApp && <NavyButton onClick={finish}>המשך</NavyButton>}
      {app && <AppWindow key={app.id} app={app} closing={closing} onClose={closeApp} onFinish={finishApp} />}
      <TopBar onHome={() => navigate("/menu")} />
      {showIntro && (
        <Modal at={[22, 149, 397, 670]} label="איך מפנים?" onClose={() => setShowIntro(false)}>
          <Person name="doctor-think" />
          <Text at={[44, 432, 350, 148]} size={25} color="#000">
            משרתים בחובה <span style={{ color: "#56baf1" }}>וגם בקבע</span> העונים על הקריטריונים להפנייה נדרשים בהפניה מהרופא המטפל!
          </Text>
          <Box at={[45, 581, 354, 127]} className="note-box" />
          <Text at={[72, 581, 305, 127]} size={21} color="#213d47">
            הרופא מוציא הפניה מפורטת והמטופל <span style={{ color: "#009cea" }}>קובע בעצמו</span> תור לתזונאית.
          </Text>
          <NavyButton at={[119, 732, 214, 57]} onClick={() => setShowIntro(false)}>איך מפנים?</NavyButton>
        </Modal>
      )}
    </main>
  );
}

export default HowToRefer;
