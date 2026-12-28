import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowButton, Art, Box, Check, CloseButton, Group, Halo, Modal, NavyButton, Tap, Text, Wood } from "../components/basics";
import Person from "../components/Person";
import TopBar from "../components/TopBar";
import boxes from "../data/artBoxes.json";
import { FLAGS, NOTES } from "../data/redFlags";
import { onBackground } from "../onBackground";
import { useAfter } from "../motion";
import { useProgress } from "../progress";

function Frame() {
  return <Box at={[0, 70, 439, 916]} style={{ border: "20px solid rgb(178 118 52 / 19%)" }} />;
}

// One sticky note with its text. Number 0 is the cover.
function StickyNote({ number }) {
  if (number === 0) {
    return (
      <>
        <Art name="note-title" move={[-40, -305]} />
        <Text as="span" at={[25, 144, 318, 82]} size={48} color="#fff" rotate={5}>דגשים קליניים</Text>
      </>
    );
  }
  const note = NOTES[number - 1];
  return (
    <>
      <Art name={`note-${number}`} move={[-40, -305]} />
      <Text as="span" at={[24, 44, 312, 84]} size={25} color={note.color} rotate={note.rotate}>{note.title}</Text>
      <Text as="span" at={[22, 126, 316, 196]} size={21} color={note.color} rotate={note.rotate}>{note.text}</Text>
    </>
  );
}

const FLY_TIME = 650;

// One note flies to the left, the next one to the right.
const sideOf = (number) => ({ "--side": number % 2 ? 1 : -1 });

// The stack of sticky notes. A click throws the top note off to the side.
function NoteStack({ onFinish }) {
  const after = useAfter();
  const [page, setPage] = useState(0);
  const [flying, setFlying] = useState(null);
  const [returned, setReturned] = useState(false);
  const isLast = page === NOTES.length;

  function next() {
    setFlying(page);
    setReturned(false);
    setPage(page + 1);
    after(() => setFlying((current) => (current === page ? null : current)), FLY_TIME);
  }

  function back() {
    setFlying(null);
    setReturned(true);
    setPage(page - 1);
  }

  return (
    <>
      <Text as="h1" at={[-1, 192, 439, 38]} size={28} color="#562e21">דגשים קליניים</Text>
      <Box at={[62, 240, 315, 27]} className="white-card" style={{ borderRadius: 4 }} />
      <Text at={[26, 234, 387, 38]} size={20} color="#562e21">לחצו על הפתקים בשביל ללמוד</Text>
      <Group grow center={300}>
        {NOTES.map((item, index) => index + 1 > page && <Art key={item.title} name={`note-${index + 1}`} />).reverse()}
        <Tap key={page} at={[40, 305, 360, 375]} label={isLast ? undefined : "לפתק הבא"} disabled={isLast} className={returned ? "note-return" : ""} style={sideOf(page)} onClick={next}>
          <StickyNote number={page} />
        </Tap>
        {flying !== null && (
          <Box key={`flying-${flying}`} at={[40, 305, 360, 375]} className="note-fly" aria-hidden="true" style={sideOf(flying)}>
            <StickyNote number={flying} />
          </Box>
        )}
        {NOTES.map((item, index) => (
          <Box key={item.title} at={[266 - index * 15.5, 706, 11, 11]} style={{ borderRadius: "50%", background: index + 1 === page ? "#d29a5b" : "#fffdfd" }} />
        ))}
      </Group>
      {page > 0 && <ArrowButton at={[347, 895, 64, 64]} onClick={back} />}
      {isLast && <NavyButton onClick={onFinish}>המשך</NavyButton>}
    </>
  );
}

function FlagDialog({ index, onClose, onMove }) {
  const { title, theme, signs, actions } = FLAGS[index];
  const list = (items) => items.map((item) => <li key={item}>{item}</li>);
  return (
    <div className="abs modal flag-modal" role="dialog" aria-modal="true" aria-label={title} onClick={onBackground(onClose)}>
      <div key={index} className="flag-card pop-in" style={{ background: theme.card, color: theme.ink }}>
        <Art name="tape" at={[119, -34, 148, 50]} />
        <CloseButton at={[17, 13, 36, 35]} onClick={onClose} />
        <span className="flag-badge" style={{ background: theme.badge }}>מצב {index + 1} מתוך {FLAGS.length}</span>
        <h1 style={{ borderColor: theme.line }}>{title}</h1>
        <h2><FlagIcon name="icon-warning" />סימני אזהרה</h2>
        <p>יש לשים לב להופעת אחד או יותר מהסימנים הבאים:</p>
        <ul className="line-list">{list(signs)}</ul>
        <h2><FlagIcon name="icon-action" />פעולות נדרשות</h2>
        <ul className="line-list">{list(actions)}</ul>
        <div className="flag-buttons">
          <NavyButton at={[0, 0, 120, 37]} size={24} onClick={() => onMove(1)}>
            {index === FLAGS.length - 1 ? "סיום" : "הבא"}
          </NavyButton>
          {index > 0 && <ArrowButton at={[314, -2, 41, 41]} onClick={() => onMove(-1)} />}
        </div>
      </div>
    </div>
  );
}

function FlagIcon({ name }) {
  const [, , width, height] = boxes[name];
  return (
    <span className="flag-icon keep" style={{ width, height }}>
      <Art name={name} at={[0, 0, width, height]} />
    </span>
  );
}

function FlagBoard({ onFinish }) {
  const [open, setOpen] = useState(null);
  const [seen, setSeen] = useState([]);

  function show(index) {
    setOpen(index);
    setSeen((list) => (list.includes(index) ? list : [...list, index]));
  }

  function move(direction) {
    const next = open + direction;
    if (next >= FLAGS.length) setOpen(null);
    else show(next);
  }

  return (
    <>
      <Text as="h1" at={[0, 91, 439, 42]} size={29} color="#562e21">מצבים שדורשים בירור רפואי</Text>
      <Text at={[26, 131, 387, 30]} size={20} color="#562e21">לחצו על הפתקים בשביל ללמוד</Text>
      {FLAGS.map((flag, index) => {
        const at = boxes[`flag-${index + 1}`];
        const [x, y, w, h] = flag.label;
        return (
          <Tap key={flag.title} at={at} keep label={flag.title} onClick={() => show(index)}>
            {index === 0 && !seen.length && <Halo name="flag-1" size={at.slice(2)} />}
            <Art name={`flag-${index + 1}`} at={[0, 0, at[2], at[3]]} />
            <Text as="span" at={[x - at[0] - 24, y - at[1] - 12, w + 48, h + 24]} size={21} color={flag.theme.ink} rotate={flag.rotate} style={{ lineHeight: 1.12 }}>{flag.title}</Text>
            {seen.includes(index) && <Check at={[flag.check[0] - at[0], flag.check[1] - at[1], 34, 36]} />}
          </Tap>
        );
      })}
      {seen.length === FLAGS.length && open === null && <NavyButton onClick={onFinish}>המשך</NavyButton>}
      {open !== null && <FlagDialog index={open} onClose={() => setOpen(null)} onMove={move} />}
    </>
  );
}

function RedFlags() {
  const navigate = useNavigate();
  const { complete } = useProgress();
  const [showIntro, setShowIntro] = useState(true);
  const [part, setPart] = useState("notes");

  function finish() {
    complete("red-flags");
    navigate("/menu");
  }

  return (
    <main className="page-in">
      <Wood />
      <Frame />
      {part === "notes" ? <NoteStack onFinish={() => setPart("board")} /> : <FlagBoard onFinish={finish} />}
      {showIntro && (
        <Modal at={[22, 149, 397, 670]} label="לפני שמתחילים" onClose={() => setShowIntro(false)}>
          <Person name="doctor-idea" at={[152, 160, 140, 198]} />
          <Text at={[42, 360, 357, 106]} size={24} color="#263e53">הפניה לתזונאית אינה מחליפה בירור רפואי, כאשר קיימים סימני אזהרה.</Text>
          <Box at={[38, 470, 365, 262]} className="note-box" />
          <Text at={[48, 472, 345, 258]} size={21} color="#213d47">
            במפגש עם מטופל הסובל מבעיה תזונתית, חשוב לזהות תחילה את מקורה באמצעות אנמנזה תזונתית והערכה ראשונית. לצד זאת, יש לזהות סימני אזהרה העלולים להעיד על מצב רפואי המחייב בירור או התערבות דחופה.
          </Text>
          <NavyButton at={[114, 746, 214, 57]} onClick={() => setShowIntro(false)}>סבבה הבנתי!</NavyButton>
        </Modal>
      )}
      <TopBar onHome={() => navigate("/menu")} onBack={part === "board" ? () => setPart("notes") : undefined} />
    </main>
  );
}

export default RedFlags;
