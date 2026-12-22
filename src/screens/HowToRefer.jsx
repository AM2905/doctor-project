import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Art, Box, Check, CloseButton, Modal, NavyButton, Tap, Text, Wood } from "../components/basics";
import TopBar from "../components/TopBar";
import { APPS, LAB_CARDS } from "../data/howToRefer";
import boxes from "../data/artBoxes.json";
import { useProgress } from "../progress";

function Window({ app, children, onClose }) {
  return (
    <>
      <Box at={[0, 0, 439, 986]} style={{ background: "rgb(126 126 126 / 80%)" }} />
      <Box at={[20, 104, 405, 844]} className="window">
        <Box at={[0, 0, 399, 56]} style={{ background: app.color, borderBottom: `4px solid ${app.border}` }} />
      </Box>
      <Text as="h1" at={[80, 104, 285, 59]} size={25} color="#fff" align="start">{app.title}</Text>
      <Art name="icon-clipboard" />
      <CloseButton at={[33, 116, 34, 33]} onClick={onClose} />
      {children}
    </>
  );
}

// Steps change by scrolling, swiping up or down, the arrow keys, or a click.
function StepsWindow({ app, onClose, onFinish }) {
  const [index, setIndex] = useState(0);
  const startY = useRef(null);
  const lastWheel = useRef(0);
  const step = app.steps[index];
  const isLast = index === app.steps.length - 1;
  const go = (next) => setIndex(Math.max(0, Math.min(app.steps.length - 1, next)));

  function wheel(event) {
    if (event.timeStamp - lastWheel.current < 450 || Math.abs(event.deltaY) < 8) return;
    lastWheel.current = event.timeStamp;
    go(index + Math.sign(event.deltaY));
  }

  function release(event) {
    if (startY.current === null) return;
    const distance = event.clientY - startY.current;
    startY.current = null;
    if (Math.abs(distance) > 40) go(index - Math.sign(distance));
    else if (Math.abs(distance) < 10) go(index + 1);
  }

  function key(event) {
    if (event.key === "ArrowDown") go(index + 1);
    if (event.key === "ArrowUp") go(index - 1);
  }

  const picture = boxes[`${app.art}-${index + 1}`];
  return (
    <Window app={app} onClose={onClose}>
      <Box at={[23, 170, 399, 775]} style={{ overflow: "hidden", borderRadius: "0 0 16px 16px" }}>
        <Box at={[216, 599, 208, 215]} style={{ background: app.color, borderRadius: "50%" }} />
        {index > 0 && <Art name={`${app.art}-${index}`} at={[329, 515, 120, 116]} />}
        {!isLast && <Art name={`${app.art}-${index + 2}`} at={[133, 704, 125, 121]} />}
      </Box>
      <Text at={[98, 175, 242, 30]} size={20} color="#000">
        <span style={{ fontSize: 25 }}>{app.step} {index + 1}</span> מתוך {app.steps.length}
      </Text>
      <Text at={[30, 205, 387, 38]} size={20} color="#009cea">גללו למטה בשביל ללמוד</Text>
      <div key={index} className="fade-in">
        <Text as="h2" at={[50, 262, 339, 80]} size={app.id === "process" ? 33 : 27} color="#000">{step.title}</Text>
        <Text at={[64, 350, 317, 230]} size={26} color="#000">{step.text}</Text>
        <Art name={`${app.art}-${index + 1}`} at={picture} />
      </div>
      <Box at={[394, 193, 12, 407]} className="scroll-track" />
      <Box at={[394, 193 + index * 91.5, 12, 41]} className="scroll-thumb" style={{ background: app.color }} />
      <Tap
        at={[23, 170, 365, 700]}
        label={isLast ? "השלב האחרון" : "לשלב הבא"}
        className="scroll-area"
        onWheel={wheel}
        onKeyDown={key}
        onPointerDown={(event) => { startY.current = event.clientY; }}
        onPointerUp={release}
        onPointerCancel={() => { startY.current = null; }}
        onClick={(event) => { if (event.detail === 0) go(index + 1); }}
      />
      {!isLast && <Tap at={[133, 874, 125, 72]} label="לשלב הבא" onClick={() => go(index + 1)} />}
      {index > 0 && <Tap at={[352, 690, 70, 116]} label="לשלב הקודם" onClick={() => go(index - 1)} />}
      {isLast && <NavyButton at={[35, 877, 165, 57]} onClick={onFinish}>המשך</NavyButton>}
    </Window>
  );
}

function LabWindow({ app, onClose, onFinish }) {
  const [index, setIndex] = useState(0);
  const [seen, setSeen] = useState(1);
  const card = LAB_CARDS[index];
  const behind = (offset) => LAB_CARDS[(index + offset) % LAB_CARDS.length].background;

  function next() {
    const following = (index + 1) % LAB_CARDS.length;
    setIndex(following);
    setSeen(Math.max(seen, following + 1));
  }

  return (
    <Window app={app} onClose={onClose}>
      <Text as="h2" at={[63, 200, 317, 36]} size={27} color="#000">חשוב להפנות לבדיקות דם!</Text>
      <Text at={[27, 235, 387, 38]} size={20} color="#009cea">לחצו על הכרטיסייה כדי ללמוד</Text>
      <Box at={[133, 320, 265, 458]} rotate={3} className="flip-card" style={{ background: behind(2) }} />
      <Box at={[41, 320, 265, 458]} rotate={-3} className="flip-card" style={{ background: behind(1) }} />
      <Tap at={[90, 320, 265, 458]} className="flip-card" style={{ background: card.background }} onClick={next}>
        <Text as="span" at={[31, 20, 203, 112]} size={29} color={card.titleColor}>{card.title}</Text>
        <Text as="span" at={[20, 140, 225, 300]} size={26} color={card.color}>{card.text}</Text>
      </Tap>
      {LAB_CARDS.map((item, dot) => (
        <Box key={item.title} at={[238 - dot * 19, 795, 14, 14]} style={{ borderRadius: "50%", background: dot === index ? "#f8a9a9" : "#b3b3b3" }} />
      ))}
      {seen === LAB_CARDS.length && <NavyButton at={[35, 877, 165, 57]} onClick={onFinish}>המשך</NavyButton>}
    </Window>
  );
}

function HowToRefer() {
  const navigate = useNavigate();
  const { complete } = useProgress();
  const [showIntro, setShowIntro] = useState(true);
  const [openApp, setOpenApp] = useState(null);
  const [seen, setSeen] = useState([]);
  const nextApp = APPS.find((app) => !seen.includes(app.id));
  const app = APPS.find((item) => item.id === openApp);

  function finishApp() {
    setSeen((list) => (list.includes(openApp) ? list : [...list, openApp]));
    setOpenApp(null);
  }

  function finish() {
    complete("how-to-refer");
    navigate("/menu");
  }

  const AppWindow = app?.id === "lab" ? LabWindow : StepsWindow;
  return (
    <main>
      <Wood />
      <Text as="h1" at={[1, 123, 439, 42]} size={31} color="#363636">איך מפנים בפועל?</Text>
      <Text at={[28, 164, 387, 38]} size={20} color="#009cea">לחצו על האפליקציות בשביל ללמוד</Text>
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
              <Box at={[2, 2, 79, 73]} rotate={4} style={{ borderRadius: 8, background: active ? item.color : "#b7b7b7", border: `4px solid ${active ? item.border : "#9d9d9d"}` }} />
              <Art name={item.icon.name} at={[icon[0] - x, icon[1] - y, icon[2], icon[3]]} />
            </Tap>
            <Text at={item.icon.label} size={15} rotate={3} color="#363636">{item.label}</Text>
            {isSeen && <Check at={item.icon.check} />}
            {isNext && <Art name="hand-pointer" at={[x + 56, y + 26, 45, 53]} className="nudge" style={{ pointerEvents: "none" }} />}
          </div>
        );
      })}
      {!nextApp && <NavyButton onClick={finish}>המשך</NavyButton>}
      {app && <AppWindow key={app.id} app={app} onClose={() => setOpenApp(null)} onFinish={finishApp} />}
      <TopBar onHome={() => navigate("/menu")} />
      {showIntro && (
        <Modal at={[22, 149, 397, 670]} label="איך מפנים?">
          <Art name="doctor-think" />
          <Text at={[54, 446, 326, 130]} size={25} color="#000">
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
