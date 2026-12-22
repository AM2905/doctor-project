import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Art, Box, Modal, NavyButton, Tap, Text, Wood } from "../components/basics";
import art from "../components/art";
import Person from "../components/Person";
import TopBar from "../components/TopBar";
import boxes from "../data/artBoxes.json";
import { BASIC_QUESTIONS, FOCUSED } from "../data/evaluation";
import { useAfter } from "../motion";
import { useProgress } from "../progress";

const NAVY = "#2a5277";
const EMPTY_LINES = [1, 2, 3, 4]; // shown before a topic is chosen
const SHEET = [38, 276, 376, 482]; // the paper inside the notebook
const TURN_TIME = 750;

function Questions({ list, top, gap }) {
  return list.map((question, index) => {
    const y = top + index * gap;
    return (
      <div key={question}>
        <Box at={[354, y + 14, 25, 26]} keep style={{ border: `3px solid ${NAVY}` }} />
        <Text at={[57, y, 280, 56]} size={17} color={NAVY} align="start">{typeof question === "string" && question}</Text>
        {index < list.length - 1 && <Box at={[112, y + gap - 9, 215, 1]} style={{ background: "#c0c0c0" }} />}
      </div>
    );
  });
}

// What is written on one page of the notebook.
function PageText({ page, active }) {
  const topic = FOCUSED[active];
  if (page === 0) {
    return (
      <>
        <Text as="h1" at={[88, 293, 271, 63]} size={24} color={NAVY}>הערכה ראשונית ואמנמנזה תזונתית</Text>
        <Text at={[50, 380, 344, 265]} size={20} color={NAVY}>
          {"במפגש הרפואי ניתן לשאול מספר שאלות פתוחות ולא שיפוטיות כדי לקבל תמונה ראשונית של דפוסי האכילה, השתייה והשינויים שחלו לאחרונה,\nאין צורך לבצע תשאול מלא בכל מפגש\n\nיש להתאים את השאלות לתלונה ולמצב הרפואי"}
        </Text>
      </>
    );
  }
  if (page === 1) {
    return (
      <>
        <Text as="h1" at={[88, 285, 271, 63]} size={24} color={NAVY}>
          {"שאלות בסיסיות -\n"}<small className="sub">לכל מטופל</small>
        </Text>
        <Art name="underline-short" stretch />
        <Questions list={BASIC_QUESTIONS} top={366} gap={71} />
      </>
    );
  }
  return (
    <>
      <Text as="h1" at={[87, 290, 271, 63]} size={24} color={NAVY}>
        {topic ? "שאלות ממוקדות -\n" : "שאלות ממוקדות"}
        {topic && <small className="sub">{topic.title}</small>}
      </Text>
      {topic && <Art name="underline-short" at={[138, 356, 170, 10]} stretch />}
      <Questions list={topic ? topic.questions : EMPTY_LINES} top={393} gap={73} />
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
  const { page, active } = shown;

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
        <PageText {...under} />
        {sheet && (
          <TurningSheet key={`${sheet.page}-${sheet.active}`} direction={turn.direction}>
            <PageText {...sheet} />
          </TurningSheet>
        )}
        <Art name="pen" />
      </div>

      {page === 2 && (
        <div className="fade-in">
          <Text at={[30, 99, 387, 38]} size={18} color="#363636">לחצו על הנושאים בשביל ללמוד</Text>
          {FOCUSED.map((item, index) => (
            <Tap
              key={item.title}
              at={item.at}
              className={`topic ${seen.includes(index) ? "topic--seen" : ""} ${active === index ? "topic--active" : ""}`}
              aria-pressed={active === index}
              onClick={() => openTopic(index)}
            >
              {item.title}
            </Tap>
          ))}
        </div>
      )}

      {page < 2 && <NavyButton onClick={() => turnTo({ page: page + 1, active: null })}>המשך</NavyButton>}
      {seen.length === FOCUSED.length && page === 2 && <NavyButton onClick={() => setShowTip(true)}>המשך</NavyButton>}
      <TopBar
        onHome={() => navigate("/menu")}
        onBack={page > 0 ? () => turnTo({ page: page - 1, active: null }, "back") : undefined}
      />

      {showTip && (
        <Modal at={[22, 149, 397, 670]} label="לזכור" onClose={() => setShowTip(false)}>
          <Person name="doctor-idea" />
          <Text at={[66, 460, 311, 80]} size={24} color="#263e53">שאלות פתוחות ולא שיפוטיות מעודדות תשובות כנות.</Text>
          <Box at={[46, 559, 354, 127]} className="note-box" />
          <Text at={[66, 559, 314, 127]} size={21} color="#213d47">
            בחשד להפרעת אכילה, מציעים שקילה, בוחנים את התגובה ולא מתעקשים במקרה של סירוב, <span style={{ color: "#2cabd7" }}>ולא מעירים</span> על המשקל עצמו.
          </Text>
          <NavyButton at={[119, 732, 214, 57]} onClick={finish}>סבבה הבנתי!</NavyButton>
        </Modal>
      )}
    </main>
  );
}

export default Evaluation;
