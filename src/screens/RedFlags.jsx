import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowButton, Art, Box, Check, CloseButton, Modal, NavyButton, Tap, Text, Wood } from "../components/basics";
import TopBar from "../components/TopBar";
import boxes from "../data/artBoxes.json";
import { FLAGS, NOTES } from "../data/redFlags";
import { useProgress } from "../progress";

function Frame() {
  return <Box at={[0, 70, 439, 916]} style={{ border: "20px solid rgb(178 118 52 / 19%)" }} />;
}

// The stack of sticky notes. Page 0 is the cover, then one page for each note.
function NoteStack({ onFinish }) {
  const [page, setPage] = useState(0);
  const note = NOTES[page - 1];
  const isLast = page === NOTES.length;
  return (
    <>
      <Text as="h1" at={[-1, 200, 439, 38]} size={28} color="#562e21">דגשים קליניים</Text>
      <Box at={[89, 240, 262, 20]} className="white-card" style={{ borderRadius: 4 }} />
      <Text at={[26, 231, 387, 38]} size={20} color="#562e21">לחצו על הפתקים בשביל ללמוד</Text>
      {NOTES.map((item, index) => index + 1 > page && <Art key={item.title} name={`note-${index + 1}`} style={{ zIndex: 0 }} />).reverse()}
      <Tap at={[40, 305, 360, 375]} label={isLast ? undefined : "לפתק הבא"} disabled={isLast} onClick={() => setPage(page + 1)}>
        <div key={page} className="fade-in">
          {note ? (
            <>
              <Art name={`note-${page}`} move={[-40, -305]} />
              <Text as="span" at={[24, 66, 312, 70]} size={25} color={note.color} rotate={note.rotate}>{note.title}</Text>
              <Text as="span" at={[26, 142, 308, 140]} size={21} color={note.color} rotate={note.rotate}>{note.text}</Text>
            </>
          ) : (
            <>
              <Art name="note-title" move={[-40, -305]} />
              <Text as="span" at={[25, 144, 318, 82]} size={48} color="#fff" rotate={5}>דגשים קליניים</Text>
            </>
          )}
        </div>
      </Tap>
      {NOTES.map((item, index) => (
        <Box key={item.title} at={[266 - index * 15.500, 706, 11, 11]} style={{ borderRadius: "50%", background: index + 1 === page ? "#d29a5b" : "#fffdfd" }} />
      ))}
      {page > 0 && <ArrowButton at={[347, 895, 64, 64]} onClick={() => setPage(page - 1)} />}
      {isLast && <NavyButton onClick={onFinish}>המשך</NavyButton>}
    </>
  );
}

function FlagDialog({ index, onClose, onMove }) {
  const { title, theme, signs, actions } = FLAGS[index];
  const list = (items) => items.map((item) => <li key={item}>{item}</li>);
  return (
    <div className="abs modal flag-modal" role="dialog" aria-modal="true" aria-label={title}>
      <div key={index} className="flag-card fade-in" style={{ background: theme.card, color: theme.ink }}>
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
    <span className="flag-icon" style={{ width, height }}>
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
      <Text as="h1" at={[3, 94, 439, 38]} size={31} color="#562e21">מצבים שדורשים בירור רפואי</Text>
      <Text at={[26, 123, 387, 38]} size={20} color="#562e21">לחצו על הפתקים בשביל ללמוד</Text>
      {FLAGS.map((flag, index) => {
        const at = boxes[`flag-${index + 1}`];
        const [x, y, w, h] = flag.label;
        return (
          <div key={flag.title}>
            <Tap at={at} label={flag.title} className={index === 0 && !seen.length ? "glow" : ""} onClick={() => show(index)}>
              <Art name={`flag-${index + 1}`} at={[0, 0, at[2], at[3]]} />
              <Text as="span" at={[x - at[0], y - at[1], w, h]} size={21} color={flag.theme.ink} rotate={flag.rotate} style={{ lineHeight: 1.12 }}>{flag.title}</Text>
            </Tap>
            {seen.includes(index) && <Check at={[...flag.check, 34, 36]} />}
          </div>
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
    <main>
      <Wood />
      <Frame />
      {part === "notes" ? <NoteStack onFinish={() => setPart("board")} /> : <FlagBoard onFinish={finish} />}
      {showIntro && (
        <Modal at={[22, 149, 397, 670]} label="לפני שמתחילים">
          <Art name="doctor-idea" move={[0, -23]} />
          <Text at={[66, 430, 311, 92]} size={24} color="#263e53">הפניה לתזונאית אינה מחליפה בירור רפואי, כאשר קיימים סימני אזהרה.</Text>
          <Box at={[46, 532, 354, 185]} className="note-box" />
          <Text at={[62, 532, 322, 185]} size={21} color="#213d47">
            במפגש עם מטופל הסובל מבעיה תזונתית, חשוב לזהות תחילה את מקורה באמצעות אנמנזה תזונתית והערכה ראשונית. לצד זאת, יש לזהות סימני אזהרה העלולים להעיד על מצב רפואי המחייב בירור או התערבות דחופה.
          </Text>
          <NavyButton at={[119, 732, 214, 57]} onClick={() => setShowIntro(false)}>סבבה הבנתי!</NavyButton>
        </Modal>
      )}
      <TopBar onHome={() => navigate("/menu")} onBack={part === "board" ? () => setPart("notes") : undefined} />
    </main>
  );
}

export default RedFlags;
