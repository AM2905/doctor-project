import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowButton, Art, Box, CloseButton, Modal, NavyButton, Tap, Text } from "../components/basics";
import TopBar from "../components/TopBar";
import { CASE_STORY, QUESTIONS } from "../data/practice";

const NAVY = "#2a5277";
const NEXT_DELAY = 1500; // how long a correct answer stays on screen, in milliseconds
// A correct answer moves on by itself, after a moment to see that it is right.
function useNextWhenRight(status, paused, onNext) {
  const goNext = useRef(onNext);
  useEffect(() => {
    goNext.current = onNext;
  });
  useEffect(() => {
    if (status !== "right" || paused) return;
    const timer = setTimeout(() => goNext.current(), NEXT_DELAY);
    return () => clearTimeout(timer);
  }, [status, paused]);
}

const same = (a, b) => a.length === b.length && a.every((value) => b.includes(value));
const toggle = (list, value) => (list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);

// "wrong" allows another try. "shown" means that the answer is on the screen.
const MESSAGES = {
  right: "נכון מאוד!",
  wrong: "לא מדויק, נסו שוב",
  shown: "לא מדויק. זו התשובה הנכונה",
};

function Feedback({ y, status }) {
  if (!status) return null;
  return (
    <div className="abs feedback" role="status" style={{ top: y, left: 0, width: 439, textAlign: "center", color: status === "right" ? "#187a55" : "#a33c3c" }}>
      {MESSAGES[status]}
    </div>
  );
}

function CheckButton({ y, status, disabled, onCheck, onNext }) {
  return (
    <Tap at={[31, y, 382, 49]} className="check-button" disabled={disabled || status === "right"} onClick={status === "shown" ? onNext : onCheck}>
      {status === "shown" ? "המשך" : "בדיקה"}
    </Tap>
  );
}

function Single({ question, paused, onNext }) {
  const [chosen, setChosen] = useState(null);
  const status = chosen === null ? null : chosen === question.answer ? "right" : "wrong";
  const top = question.patient ? 645 : question.heading ? 437 : 354;
  const gap = 80;
  const end = top + question.options.length * gap;
  useNextWhenRight(status, paused, onNext);

  return (
    <>
      {question.patient && (
        <>
          <Art name="office" at={[-12, 50, 449, 786]} style={{ opacity: 0.47 }} />
          <Art name={question.patient} at={question.patient === "patient" ? [79, 282, 280, 310] : undefined} />
          <Box at={[30, 103, 379, 160]} className="soft-bubble" style={{ "--tail": "322px" }} />
          <Text at={[48, 103, 344, 160]} size={20} color={NAVY}>{question.says}</Text>
          <Box at={[0, 560, 439, 427]} style={{ background: "#ebf2fa", boxShadow: "0 -2px 9px rgb(0 0 0 / 25%)" }} />
        </>
      )}
      {question.heading && <Text at={[11, 168, 416, 57]} size={26} color={NAVY}>{question.heading}</Text>}
      <Text as="h1" at={question.patient ? [0, 588, 439, 50] : [20, top - 80, 400, 74]} size={question.patient ? 25 : 23} color={NAVY}>
        {question.title}
      </Text>
      {question.options.map((option, index) => (
        <Tap
          key={option}
          at={[28, top + index * gap, 386, 66]}
          className={`option ${chosen === index ? `option--${status}` : ""}`}
          aria-pressed={chosen === index}
          disabled={status === "right"}
          style={{ fontSize: question.patient ? 16 : 15 }}
          onClick={() => setChosen(index)}
        >
          <span className="option__mark" />
          {option}
        </Tap>
      ))}
      {question.patient
        ? status === "wrong" && <Box at={[120, 530, 200, 34]} className="feedback-pill" role="status">לא מדויק, נסו שוב</Box>
        : <Feedback y={end + 4} status={status} />}
    </>
  );
}

function Multi({ question, paused, onNext }) {
  const [chosen, setChosen] = useState([]);
  const [status, setStatus] = useState(null);
  const y = 301 + question.options.length * 71 + 12;
  const { answers, alsoCorrect = [] } = question;
  useNextWhenRight(status, paused, onNext);

  // After a wrong check, the correct answers are green and the mistakes are red.
  function look(index) {
    const picked = chosen.includes(index);
    if (status !== "shown") return picked ? "option--on" : "";
    if (answers.includes(index) || alsoCorrect.includes(index)) return "option--right";
    return picked ? "option--wrong" : "";
  }

  function check() {
    const right = same(chosen, answers) || (alsoCorrect.length > 0 && (same(chosen, alsoCorrect) || same(chosen, [...alsoCorrect, ...answers])));
    setStatus(right ? "right" : "shown");
  }

  return (
    <>
      <Text as="h1" at={[23, 195, 401, 60]} size={23} color={NAVY}>{question.title}</Text>
      <Text at={[23, 258, 401, 36]} size={18} color="#6f7780">(ניתן לבחור יותר מתשובה אחת)</Text>
      {question.options.map((option, index) => (
        <Tap
          key={option}
          at={[28, 301 + index * 71, 386, 59]}
          className={`option ${look(index)}`}
          aria-pressed={chosen.includes(index)}
          disabled={status !== null}
          style={{ fontSize: 15 }}
          onClick={() => setChosen(toggle(chosen, index))}
        >
          <span className="option__mark option__mark--square" />
          {option}
        </Tap>
      ))}
      <CheckButton y={y} status={status} disabled={!chosen.length} onCheck={check} onNext={onNext} />
      <Feedback y={y + 54} status={status} />
    </>
  );
}

function Order({ question, paused, onNext }) {
  const [order, setOrder] = useState(question.start);
  const [status, setStatus] = useState(null);
  const [drag, setDrag] = useState(null);
  const area = useRef(null);
  const TOP = 352;
  const GAP = 71;
  const y = TOP + order.length * GAP + 34;
  useNextWhenRight(status, paused, onNext);

  // A wrong order slides into the correct one.
  function check() {
    const correct = order.map((item, index) => index);
    const right = order.every((item, index) => item === index);
    setOrder(correct);
    setStatus(right ? "right" : "shown");
  }

  function move(from, to) {
    if (to < 0 || to >= order.length || from === to) return;
    const next = [...order];
    next.splice(to, 0, next.splice(from, 1)[0]);
    setOrder(next);
  }

  // The stage is scaled, so screen pixels are converted to design pixels.
  const toDesign = (pixels) => (pixels * 439) / area.current.getBoundingClientRect().width;

  function down(event, item) {
    if (status) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    setDrag({ item, startY: event.clientY, startIndex: order.indexOf(item), offset: 0 });
  }

  function dragTo(event) {
    if (!drag) return;
    const offset = toDesign(event.clientY - drag.startY);
    setDrag({ ...drag, offset });
    const target = Math.max(0, Math.min(order.length - 1, drag.startIndex + Math.round(offset / GAP)));
    move(order.indexOf(drag.item), target);
  }

  return (
    <div ref={area} className="abs" style={{ width: 439, height: 0, top: 0, left: 0 }}>
      <Text as="h1" at={[11, 215, 416, 78]} size={23} color={NAVY}>{question.title}</Text>
      <Text at={[0, 295, 439, 40]} size={18} color="#6f7780">(גררו את הכרטיסיות למעלה או למטה)</Text>
      {question.options.map((text, item) => {
        const index = order.indexOf(item);
        const dragging = drag?.item === item;
        const top = dragging ? TOP + drag.startIndex * GAP + drag.offset : TOP + index * GAP;
        const result = status && "option--right";
        return (
          <Tap
            key={text}
            at={[29, top, 386, 59]}
            className={`option sortable ${dragging ? "sortable--dragging" : ""} ${result || ""}`}
            style={{ fontSize: 15 }}
            aria-label={`${index + 1}. ${text}. חיצים למעלה ולמטה משנים את המיקום`}
            onPointerDown={(event) => down(event, item)}
            onPointerMove={dragTo}
            onPointerUp={() => setDrag(null)}
            onPointerCancel={() => setDrag(null)}
            onKeyDown={(event) => {
              const step = { ArrowUp: -1, ArrowDown: 1 }[event.key];
              if (step && !status) {
                event.preventDefault();
                move(index, index + step);
              }
            }}
          >
            <span className="option__number">{index + 1}</span>
            {text}
            <span className="option__grip" />
          </Tap>
        );
      })}
      <CheckButton y={y} status={status} onCheck={check} onNext={onNext} />
      <Feedback y={y + 54} status={status} />
    </div>
  );
}

function Pick({ question, paused, onNext }) {
  const [chosen, setChosen] = useState([]);
  const [status, setStatus] = useState(null);
  const { options } = question;
  const lines = options.filter((option) => option.line);
  useNextWhenRight(status, paused, onNext);

  function check() {
    const allNeeded = options.every((option, index) => !option.line || chosen.includes(index));
    const noneWrong = chosen.every((index) => options[index].line || options[index].neutral);
    setStatus(allNeeded && noneWrong ? "right" : "shown");
  }

  return (
    <>
      <Text as="h1" at={[11, 168, 416, 57]} size={23} color={NAVY}>{question.title}</Text>
      <Text at={[0, 207, 439, 40]} size={18} color="#6f7780">(לחצו על הפריטים המתאימים)</Text>
      <Box at={[31, 259, 386, 273]} className="referral">
        <ul>
          {lines.map((option) => {
            const written = status === "shown" || chosen.includes(options.indexOf(option));
            return (
              <li key={option.line} className={written ? "referral__on" : ""}>
                {written ? option.line : "..........................."}
              </li>
            );
          })}
        </ul>
        <span className="referral__rings" />
      </Box>
      <div className="abs picks">
        {options.map((option, index) => {
          const picked = chosen.includes(index);
          const wrong = status === "shown" && picked && !option.line && !option.neutral;
          const on = picked || (status === "shown" && Boolean(option.line));
          return (
            <button key={option.text} type="button" className={`tap chip ${on ? "chip--on" : ""} ${wrong ? "chip--wrong" : ""}`} aria-pressed={on} disabled={status !== null} onClick={() => setChosen(toggle(chosen, index))}>
              {option.text}
            </button>
          );
        })}
      </div>
      <Feedback y={872} status={status} />
      <CheckButton y={904} status={status} disabled={!chosen.length} onCheck={check} onNext={onNext} />
    </>
  );
}

function Case({ onNext }) {
  return (
    <>
      <Art name="case-patient" />
      <Text at={[27, 345, 385, 145]} size={23} color={NAVY}>{CASE_STORY[0]}</Text>
      <Text at={[27, 515, 385, 70]} size={23} color={NAVY}>{CASE_STORY[1]}</Text>
      <Text at={[20, 598, 399, 90]} size={23} color={NAVY}>
        תוכלו ללחוץ על אייקון <span className="inline-avatar"><Art name="case-avatar" at={[0, 0, 55, 58]} /></span> בשביל המידע
      </Text>
      <ArrowButton at={[188, 762, 64, 64]} to="left" onClick={onNext} />
    </>
  );
}

const KINDS = { single: Single, multi: Multi, order: Order, pick: Pick, case: Case };

function Practice() {
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);
  const [dialog, setDialog] = useState("intro");
  const question = QUESTIONS[index];
  const Question = KINDS[question.type];
  const progress = ((index + 1) / QUESTIONS.length) * 100;

  function next() {
    if (index + 1 < QUESTIONS.length) setIndex(index + 1);
    else navigate("/end");
  }

  return (
    <main className="abs practice" style={{ inset: 0 }}>
      {!question.patient && (
        <>
          <Box at={[-37, -45, 239, 232]} style={{ borderRadius: "50%", background: "rgb(201 220 221 / 36%)" }} />
          <Box at={[242, 843, 239, 232]} style={{ borderRadius: "50%", background: "#a9e9f0" }} />
          <Box at={[347, 774, 119, 119]} style={{ borderRadius: "50%", background: "rgb(110 184 191 / 21%)" }} />
        </>
      )}
      <div key={index} className="question-in">
        <Question question={question} paused={dialog !== null} onNext={next} />
      </div>
      <Box at={question.patient ? [43, 576, 363, 9] : [48, 118, 363, 9]} className="quiz-progress" role="progressbar" aria-label="התקדמות בתרגול" aria-valuenow={index + 1} aria-valuemin={1} aria-valuemax={QUESTIONS.length}>
        <span style={{ width: `${progress}%` }} />
      </Box>
      <TopBar
        onHome={() => setDialog("home")}
        right={question.hasCase && (
          <Tap at={[364, 7, 55, 58]} label="המידע על המטופל" className="round" onClick={() => setDialog("case")}>
            <Art name="case-avatar" at={[0, 0, 55, 58]} />
          </Tap>
        )}
      />

      {dialog === "intro" && (
        <Modal at={[22, 213, 397, 542]} shade="rgb(70 108 144 / 64%)" label="תרגול" onClose={() => setDialog(null)}>
          <Art name="doctor-idea" move={[0, 64]} />
          <Text at={[45, 540, 351, 64]} size={24} color="#263e53">הגיע הזמן לתרגל מה שלמדתם!</Text>
          <NavyButton at={[119, 630, 214, 57]} onClick={() => setDialog(null)}>בואו נתחיל</NavyButton>
        </Modal>
      )}
      {dialog === "home" && (
        <Modal at={[29, 343, 388, 290]} shade="rgb(42 82 119 / 82%)" label="חזרה למסך הבית" onClose={() => setDialog(null)}>
          <Art name="icon-home-dialog" />
          <Text as="h2" at={[60, 449, 324, 39]} size={21} color={NAVY}>חזרה למסך הבית</Text>
          <Text at={[52, 492, 336, 60]} size={20} color={NAVY}>האם ברצונכם לחזור למסך הבית ולאפס את התקדמות השאלות?</Text>
          <NavyButton at={[235, 576, 147, 39]} size={20} onClick={() => navigate("/menu")}>כן, למסך הבית</NavyButton>
          <Tap at={[58, 576, 147, 39]} className="quiet-button" onClick={() => setDialog(null)}>המשך בתרגול</Tap>
        </Modal>
      )}
      {dialog === "case" && (
        <Modal at={[38, 203, 370, 598]} shade="rgb(42 82 119 / 55%)" label="המידע על המטופל" onClose={() => setDialog(null)}>
          <Art name="case-avatar" />
          <Text at={[66, 370, 314, 190]} size={23} color={NAVY}>{CASE_STORY[0]}</Text>
          <Text at={[70, 590, 308, 100]} size={23} color={NAVY}>{CASE_STORY[1]}</Text>
          <CloseButton at={[52, 216, 36, 35]} onClick={() => setDialog(null)} />
        </Modal>
      )}
    </main>
  );
}

export default Practice;
