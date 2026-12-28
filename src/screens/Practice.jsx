import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowButton, Art, Box, CloseButton, Modal, NavyButton, Tap, Text } from "../components/basics";
import art from "../components/art";
import Office from "../components/Office";
import Person from "../components/Person";
import TopBar from "../components/TopBar";
import { CASE_STORY, QUESTIONS } from "../data/practice";
import { useAfter } from "../motion";

const NAVY = "#2a5277";
const NEXT_DELAY = 1500; // how long a correct answer stays on screen, in milliseconds
const TRIES = 3; // after this many wrong checks, the correct answer appears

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

// Mixes the answers, so that the correct one is not always in the same place.
function mix(question) {
  if (question.type !== "single" && question.type !== "multi") return question;
  const last = question.options.length - 1;
  const order = question.options.map((option, index) => index);
  for (let i = question.lastStays ? last - 1 : last; i > 0; i -= 1) {
    const other = Math.floor(Math.random() * (i + 1));
    [order[i], order[other]] = [order[other], order[i]];
  }
  const moved = (index) => order.indexOf(index);
  return {
    ...question,
    options: order.map((index) => question.options[index]),
    answer: moved(question.answer),
    answers: question.answers?.map(moved),
    alsoCorrect: question.alsoCorrect?.map(moved),
  };
}

// "wrong" allows another try. "shown" means that the answer is on the screen.
const MESSAGES = {
  right: "נכון מאוד!",
  wrong: "לא מדויק, נסו שוב",
  shown: "לא מדויק. זו התשובה הנכונה",
};

function Feedback({ y, status }) {
  if (!status) return null;
  return (
    <div className="abs feedback" role="status" style={{ top: y, left: 0, width: "calc(var(--k) * 439px)", textAlign: "center", color: status === "right" ? "#187a55" : "#a33c3c" }}>
      {MESSAGES[status]}
    </div>
  );
}

function CheckButton({ y, status, disabled, onCheck, onNext }) {
  return (
    <Tap at={[31, y, 382, 49]} className="check-button" disabled={disabled || status === "right" || status === "wrong"} onClick={status === "shown" ? onNext : onCheck}>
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
          style={{ fontSize: `calc(var(--f) * ${question.patient ? 16 : 15}px)` }}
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
  const [tries, setTries] = useState(1);
  const y = 301 + question.options.length * 71 + 12;
  const { answers, alsoCorrect = [] } = question;
  useNextWhenRight(status, paused, onNext);

  // When the answer is shown, it is green and the mistakes are red.
  function look(index) {
    const picked = chosen.includes(index);
    if (status !== "shown") return picked ? "option--on" : "";
    if (answers.includes(index)) return "option--right";
    return picked && !alsoCorrect.includes(index) ? "option--wrong" : "";
  }

  function check() {
    const right = same(chosen, answers) || (alsoCorrect.length > 0 && (same(chosen, alsoCorrect) || same(chosen, [...alsoCorrect, ...answers])));
    setStatus(right ? "right" : tries < TRIES ? "wrong" : "shown");
    setTries(tries + 1);
  }

  return (
    <>
      <Text as="h1" at={[14, 140, 411, 114]} size={23} color={NAVY}>{question.title}</Text>
      <Text at={[23, 258, 401, 36]} size={18} color="#6f7780">(ניתן לבחור יותר מתשובה אחת)</Text>
      {question.options.map((option, index) => (
        <Tap
          key={option}
          at={[28, 301 + index * 71, 386, 59]}
          className={`option ${look(index)}`}
          aria-pressed={chosen.includes(index)}
          disabled={status === "right" || status === "shown"}
          style={{ fontSize: "calc(var(--f) * 15px)" }}
          onClick={() => { setChosen(toggle(chosen, index)); setStatus(null); }}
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

  // The full order is never shown. After a check, the steps that are in
  // their place turn green and the others turn red.
  function check() {
    setStatus(order.every((item, index) => item === index) ? "right" : "wrong");
  }

  function move(from, to) {
    if (to < 0 || to >= order.length || from === to) return;
    const next = [...order];
    next.splice(to, 0, next.splice(from, 1)[0]);
    setOrder(next);
    setStatus(null);
  }

  // The stage is scaled, so screen pixels are converted to design pixels.
  const toDesign = (pixels) => (pixels * 439) / area.current.getBoundingClientRect().width;

  function down(event, item) {
    if (status === "right") return;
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
      <Text as="h1" at={[11, 176, 416, 116]} size={23} color={NAVY}>{question.title}</Text>
      <Text at={[0, 295, 439, 40]} size={18} color="#6f7780">(גררו את הכרטיסיות למעלה או למטה)</Text>
      {question.options.map((text, item) => {
        const index = order.indexOf(item);
        const dragging = drag?.item === item;
        const top = dragging ? TOP + drag.startIndex * GAP + drag.offset : TOP + index * GAP;
        const result = status && (item === index ? "option--right" : "option--wrong");
        return (
          <Tap
            key={text}
            at={[29, top, 386, 59]}
            className={`option sortable ${dragging ? "sortable--dragging" : ""} ${result || ""}`}
            style={{ fontSize: "calc(var(--f) * 15px)" }}
            aria-label={`${index + 1}. ${text}. חיצים למעלה ולמטה משנים את המיקום`}
            onPointerDown={(event) => down(event, item)}
            onPointerMove={dragTo}
            onPointerUp={() => setDrag(null)}
            onPointerCancel={() => setDrag(null)}
            onKeyDown={(event) => {
              const step = { ArrowUp: -1, ArrowDown: 1 }[event.key];
              if (step && status !== "right") {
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

const NOTEBOOK = [6, 196, 428, 386];
const NOTEBOOK_TOP = 200; // how much of the notebook comes from the top of the picture

// Everything that is chosen is written in the notebook, also the mistakes.
function Referral({ items }) {
  const empty = Math.max(0, 10 - items.length);
  const picture = { backgroundImage: `url(${art["notebook-cut"]})` };
  const [x, y, width, height] = NOTEBOOK;
  return (
    <>
      <Box at={[x, y, width, NOTEBOOK_TOP + 1]} className="referral" style={picture} />
      <Box at={[x, y + NOTEBOOK_TOP, width, height - NOTEBOOK_TOP]} className="referral referral__bottom" style={picture} />
      <Box at={[62, y + 46, 322, height - 88]}>
        <ul className="referral__list" style={{ height: "100%" }} aria-live="polite">
          {items.map((item) => (
            <li key={item.text} className={item.wrong ? "referral__wrong" : ""}>
              <span>{item.text}</span>
            </li>
          ))}
          {Array.from({ length: empty }, (_, index) => (
            <li key={index} className="referral__empty" aria-hidden="true" />
          ))}
        </ul>
      </Box>
    </>
  );
}

function Pick({ question, paused, onNext }) {
  const [chosen, setChosen] = useState([]);
  const [mistakes, setMistakes] = useState([]);
  const [status, setStatus] = useState(null);
  const [tries, setTries] = useState(1);
  const { options } = question;
  const finished = status === "right" || status === "shown";
  useNextWhenRight(status, paused, onNext);

  function check() {
    const needed = options.map((option, index) => index).filter((index) => options[index].line);
    const wrong = chosen.filter((index) => !options[index].line && !options[index].neutral);
    const missing = needed.filter((index) => !chosen.includes(index));
    const right = !wrong.length && !missing.length;
    const showAnswer = !right && tries >= TRIES;
    setMistakes(wrong);
    if (showAnswer) setChosen([...chosen, ...missing]);
    setStatus(right ? "right" : showAnswer ? "shown" : "wrong");
    setTries(tries + 1);
  }

  function choose(index) {
    setChosen(toggle(chosen, index));
    setMistakes(mistakes.filter((mistake) => mistake !== index));
    setStatus(null);
  }

  return (
    <>
      <Text as="h1" at={[11, 128, 416, 40]} size={23} color={NAVY}>{question.title}</Text>
      <Text at={[0, 162, 439, 32]} size={18} color="#6f7780">(לחצו על הפריטים המתאימים)</Text>
      <Referral items={chosen.map((index) => ({ text: options[index].line ?? options[index].text, wrong: mistakes.includes(index) }))} />
      <div className="abs picks">
        {options.map((option, index) => {
          const on = chosen.includes(index);
          return (
            <button key={option.text} type="button" className={`tap chip ${on ? "chip--on" : ""} ${mistakes.includes(index) ? "chip--wrong" : ""}`} aria-pressed={on} disabled={finished} onClick={() => choose(index)}>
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
      <Person name="case-patient" />
      <Text at={[18, 338, 403, 178]} size={23} color={NAVY}>{CASE_STORY[0]}</Text>
      <Text at={[18, 524, 403, 106]} size={23} color={NAVY}>{CASE_STORY[1]}</Text>
      <Text at={[10, 640, 419, 96]} size={23} color={NAVY}>
        תוכלו ללחוץ על אייקון <span className="inline-avatar keep"><Art name="case-avatar" at={[0, 0, 55, 58]} /></span> בשביל המידע
      </Text>
      <ArrowButton at={[188, 762, 64, 64]} to="left" onClick={onNext} />
    </>
  );
}

const PATIENT_TIME = 700;
const patientBox = (name) => (name === "patient" ? [79, 282, 280, 310] : undefined);

// The room stays the same. Only the patient and the words change.
function PatientScene({ question, leaving }) {
  return (
    <div className="page-in">
      <Office top={-15} />
      {leaving && <Person key={leaving} name={leaving} at={patientBox(leaving)} className="patient-out" />}
      <Person key={question.patient} name={question.patient} at={patientBox(question.patient)} className="patient-in" />
      <Box at={[30, 103, 379, 160]} className="soft-bubble" style={{ "--tail": "322px" }} />
      <div key={question.says} className="fade-in">
        <Text at={[48, 103, 344, 160]} size={20} color={NAVY}>{question.says}</Text>
      </div>
      <Box at={[0, 560, 439, 427]} style={{ background: "#ebf2fa", boxShadow: "0 -2px 9px rgb(0 0 0 / 25%)" }} />
    </div>
  );
}

const KINDS = { single: Single, multi: Multi, order: Order, pick: Pick, case: Case };

function Practice() {
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);
  const [dialog, setDialog] = useState("intro");
  const [questions] = useState(() => QUESTIONS.map(mix));
  const [leaving, setLeaving] = useState(null);
  const after = useAfter();
  const question = questions[index];
  const Question = KINDS[question.type];
  const progress = ((index + 1) / QUESTIONS.length) * 100;

  function next() {
    if (index + 1 === questions.length) {
      navigate("/end");
      return;
    }
    setLeaving(question.patient);
    after(() => setLeaving(null), PATIENT_TIME);
    setIndex(index + 1);
  }

  return (
    <main className="abs practice" style={{ inset: 0 }}>
      {question.patient ? (
        <PatientScene question={question} leaving={leaving} />
      ) : (
        <>
          <Box at={[-37, -45, 239, 232]} keep style={{ borderRadius: "50%", background: "rgb(201 220 221 / 36%)" }} />
          <Box at={[242, 843, 239, 232]} keep style={{ borderRadius: "50%", background: "#a9e9f0" }} />
          <Box at={[347, 774, 119, 119]} keep style={{ borderRadius: "50%", background: "rgb(110 184 191 / 21%)" }} />
        </>
      )}
      <div key={index} className="abs question-in" style={{ "--middle": question.patient ? "78%" : "50%" }}>
        <Question question={question} paused={dialog !== null} onNext={next} />
      </div>
      <Box at={question.patient ? [43, 576, 363, 9] : [48, 118, 363, 9]} className="quiz-progress" role="progressbar" aria-label="התקדמות בתרגול" aria-valuenow={index + 1} aria-valuemin={1} aria-valuemax={QUESTIONS.length}>
        <span style={{ width: `${progress}%` }} />
      </Box>
      <TopBar
        onHome={() => setDialog("home")}
        right={question.hasCase && (
          <Tap keep at={[364, 7, 55, 58]} label="המידע על המטופל" className="round" onClick={() => setDialog("case")}>
            <Art name="case-avatar" at={[0, 0, 55, 58]} />
          </Tap>
        )}
      />

      {dialog === "intro" && (
        <Modal at={[22, 213, 397, 542]} shade="rgb(70 108 144 / 64%)" label="תרגול" onClose={() => setDialog(null)}>
          <Person name="doctor-idea" move={[0, 64]} />
          <Text at={[45, 540, 351, 64]} size={24} color="#263e53">הגיע הזמן לתרגל מה שלמדתם!</Text>
          <NavyButton at={[119, 630, 214, 57]} onClick={() => setDialog(null)}>בואו נתחיל</NavyButton>
        </Modal>
      )}
      {dialog === "home" && (
        <Modal at={[29, 343, 388, 290]} shade="rgb(42 82 119 / 82%)" label="חזרה למסך הבית" onClose={() => setDialog(null)}>
          <Art name="icon-home-dialog" />
          <Text as="h2" at={[60, 449, 324, 39]} size={21} color={NAVY}>חזרה למסך הבית</Text>
          <Text at={[52, 492, 336, 60]} size={20} color={NAVY}>האם ברצונכם לחזור למסך הבית ולאפס את התקדמות השאלות?</Text>
          <NavyButton at={[222, 572, 170, 44]} size={20} onClick={() => navigate("/menu")}>כן, למסך הבית</NavyButton>
          <Tap at={[46, 572, 164, 44]} className="quiet-button" onClick={() => setDialog(null)}>המשך בתרגול</Tap>
        </Modal>
      )}
      {dialog === "case" && (
        <Modal at={[38, 203, 370, 598]} shade="rgb(42 82 119 / 55%)" label="המידע על המטופל" onClose={() => setDialog(null)}>
          <Art name="case-avatar" />
          <Text at={[50, 352, 346, 240]} size={23} color={NAVY}>{CASE_STORY[0]}</Text>
          <Text at={[50, 606, 346, 140]} size={23} color={NAVY}>{CASE_STORY[1]}</Text>
          <CloseButton at={[52, 216, 36, 35]} onClick={() => setDialog(null)} />
        </Modal>
      )}
    </main>
  );
}

export default Practice;
