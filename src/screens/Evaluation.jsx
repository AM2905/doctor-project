import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Art, Box, Bulb, Check, Halo, Modal, NavyButton, Tap, Text, Wood } from "../components/basics";
import art from "../components/art";
import Person from "../components/Person";
import TopBar from "../components/TopBar";
import boxes from "../data/artBoxes.json";
import { BASIC_QUESTIONS, FOCUSED } from "../data/evaluation";
import { useAfter } from "../motion";
import { useProgress } from "../progress";

const NAVY = "#2a5277";
const SHEET = [38, 276, 376, 482]; // the paper inside the notebook
const TURN_TIME = 750;

function Questions({ list, top, gap }) {
  return list.map((question, index) => {
    const y = top + index * gap;
    return (
      <div key={question}>
        <Box at={[354, y + gap / 2 - 16, 25, 26]} keep style={{ border: `3px solid ${NAVY}` }} />
        <Text at={[46, y, 296, gap - 5]} size={17} color={NAVY} align="start" style={{ lineHeight: 1.12 }}>{question}</Text>
        {index < list.length - 1 && <Box at={[112, y + gap - 3, 215, 1]} style={{ background: "#c0c0c0" }} />}
      </div>
    );
  });
}

function TopicButton({ topic, y, className = "", onClick, ...rest }) {
  const [left, top, width, height] = topic.at;
  return (
    <Tap at={[left, top + y, width, height]} className={`topic ${className}`} onClick={onClick} {...rest}>
      {topic.title}
    </Tap>
  );
}

// What is written on one page of the notebook. A page that is turning over is
// only a picture, so it has no actions.
function PageText({ page, active, tipSeen, onTopic, onTip }) {
  const topic = FOCUSED[active];
  if (page === 0) {
    return (
      <>
        <Text as="h1" at={[60, 280, 320, 74]} size={24} color={NAVY}>הערכה ראשונית ואמנמנזה תזונתית</Text>
        <Text at={[44, 360, 356, 320]} size={20} color={NAVY}>
          {"במפגש הרפואי ניתן לשאול מספר שאלות פתוחות ולא שיפוטיות כדי לקבל תמונה ראשונית של דפוסי האכילה, השתייה והשינויים שחלו לאחרונה,\nאין צורך לבצע תשאול מלא בכל מפגש\n\nיש להתאים את השאלות לתלונה ולמצב הרפואי"}
        </Text>
      </>
    );
  }
  if (page === 1) {
    return (
      <>
        <Text as="h1" at={[88, 278, 271, 72]} size={24} color={NAVY}>
          {"שאלות בסיסיות -\n"}<small className="sub">לכל מטופל</small>
        </Text>
        <Art name="underline-short" stretch />
        <Questions list={BASIC_QUESTIONS} top={368} gap={76} />
      </>
    );
  }
  if (!topic) {
    return (
      <>
        <Text as="h1" at={[87, 300, 271, 46]} size={24} color={NAVY}>שאלות ממוקדות</Text>
        <Text at={[57, 346, 331, 34]} size={18} color="#363636">לחצו על הנושאים בשביל ללמוד</Text>
        {FOCUSED.map((item, index) => (
          <TopicButton key={item.title} topic={item} y={298} disabled={!onTopic} onClick={() => onTopic(index)} />
        ))}
      </>
    );
  }
  return (
    <>
      <Text as="h1" at={[60, 282, 324, 72]} size={24} color={NAVY}>
        {"שאלות ממוקדות -\n"}<small className="sub">{topic.title}</small>
      </Text>
      <Art name="underline-short" at={[138, 356, 170, 10]} stretch />
      <Questions list={topic.questions} top={376} gap={topic.hasTip ? 72 : 92} />
      {topic.hasTip && (
        <Tap at={[195, 672, 62, 62]} keep label="מידע נוסף" disabled={!onTip} onClick={onTip}>
          {!tipSeen && <Halo name="icon-bulb" size={[62, 62]} />}
          <Bulb at={[0, 0, 62, 62]} />
          {tipSeen && <Check at={[42, -4, 26, 27]} />}
        </Tap>
      )}
    </>
  );
}

// A sheet of paper that turns over the rings, with its own text on it.
function TurningSheet({ direction, children }) {
  const [x, y] = SHEET;
  const [left, top, width, height] = boxes.notebook;
  return (
    <Box
      at={SHEET}
      className={`sheet sheet--${direction}`}
      aria-hidden="true"
      style={{
        backgroundImage: `url(${art.notebook})`,
        backgroundSize: `calc(var(--k) * ${width}px) ${height}px`,
        backgroundPosition: `calc(var(--k) * ${left - x}px) ${top - y}px`,
      }}
    >
      <div className="abs" style={{ left: `calc(var(--k) * ${-x}px)`, top: -y }}>{children}</div>
    </Box>
  );
}

function Evaluation() {
  const navigate = useNavigate();
  const after = useAfter();
  const { complete } = useProgress();
  const [shown, setShown] = useState({ page: 0, active: null });
  const [turn, setTurn] = useState(null);
  const [seen, setSeen] = useState([]);
  const [showTip, setShowTip] = useState(false);
  const [tipSeen, setTipSeen] = useState(false);
  const { page, active } = shown;
  const finished = seen.length === FOCUSED.length;

  function turnTo(next, direction = "forward") {
    if (turn || (next.page === page && next.active === active)) return;
    setTurn({ from: shown, to: next, direction });
    setShown(next);
    after(() => setTurn(null), TURN_TIME);
  }

  function openTopic(index) {
    if (turn) return;
    turnTo({ page: 2, active: index });
    setSeen((list) => (list.includes(index) ? list : [...list, index]));
  }

  function openTip() {
    setShowTip(true);
    setTipSeen(true);
  }

  function finish() {
    complete("evaluation");
    navigate("/menu");
  }

  // Forward: the old page turns away. Back: the earlier page comes down again.
  const under = turn?.direction === "back" ? turn.from : shown;
  const sheet = turn && (turn.direction === "back" ? turn.to : turn.from);

  return (
    <main className="page-in">
      <Wood />
      <div className="abs notebook" style={{ transform: `translateY(${page === 2 ? 50 : 0}px)` }}>
        <Art name="notebook" stretch />
        <PageText {...under} tipSeen={tipSeen} onTopic={openTopic} onTip={openTip} />
        {sheet && (
          <TurningSheet key={`${sheet.page}-${sheet.active}`} direction={turn.direction}>
            <PageText {...sheet} tipSeen={tipSeen} />
          </TurningSheet>
        )}
        <Art name="pen" />
      </div>

      {page === 2 && active !== null && (
        <div className="fade-in">
          <Text at={[30, 99, 387, 38]} size={18} color="#363636">לחצו על הנושאים בשביל ללמוד</Text>
          {FOCUSED.map((item, index) => (
            <TopicButton
              key={item.title}
              topic={item}
              y={0}
              className={`${seen.includes(index) ? "topic--seen" : ""} ${active === index ? "topic--active" : ""}`}
              aria-pressed={active === index}
              onClick={() => openTopic(index)}
            />
          ))}
        </div>
      )}

      {page < 2 && <NavyButton onClick={() => turnTo({ page: page + 1, active: null })}>המשך</NavyButton>}
      {finished && page === 2 && <NavyButton onClick={tipSeen ? finish : openTip}>המשך</NavyButton>}
      <TopBar
        onHome={() => navigate("/menu")}
        onBack={page > 0 ? () => turnTo({ page: page - 1, active: null }, "back") : undefined}
      />

      {showTip && (
        <Modal at={[22, 134, 397, 714]} label="לזכור" onClose={() => setShowTip(false)}>
          <Bulb at={[190, 150, 62, 62]} />
          <Person name="doctor-idea" move={[-3, 13]} />
          <Text at={[40, 458, 360, 108]} size={24} color="#263e53">שאלות פתוחות ולא שיפוטיות מעודדות תשובות כנות.</Text>
          <Box at={[46, 571, 354, 135]} className="note-box" />
          <Text at={[60, 571, 326, 135]} size={21} color="#213d47">
            בחשד להפרעת אכילה, מציעים שקילה, בוחנים את התגובה ולא מתעקשים במקרה של סירוב, <span style={{ color: "#2cabd7" }}>ולא מעירים</span> על המשקל עצמו.
          </Text>
          <NavyButton at={[114, 744, 214, 57]} onClick={() => setShowTip(false)}>סבבה הבנתי!</NavyButton>
        </Modal>
      )}
    </main>
  );
}

export default Evaluation;
