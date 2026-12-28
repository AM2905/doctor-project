import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Art, Box, Check, Group, Halo, NavyButton, Tap, Text, Wood } from "../components/basics";
import TopBar from "../components/TopBar";
import boxes from "../data/artBoxes.json";
import { AREAS, CLINICS, COMMANDS, CONTACTS, FIELDS, FIELD_COLORS } from "../data/contacts";
import { motionTime } from "../motion";
import { getPhoneVideo } from "../preload";
import { useProgress } from "../progress";

function PhoneIcon({ color }) {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
      <path fill={color} d="M6.600 10.800a15 15 0 0 0 6.600 6.600l2.200-2.200a1 1 0 0 1 1-.25 11.400 11.400 0 0 0 3.600.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.500a1 1 0 0 1 1 1c0 1.250.2 2.450.57 3.570a1 1 0 0 1-.25 1z" />
    </svg>
  );
}

const VIDEO_END = 4; // the last second of the video does not move

function Ringing({ onAnswer }) {
  const [answering, setAnswering] = useState(false);

  // Without motion, or if the video cannot play, go straight to the next part.
  function answer() {
    if (motionTime(1)) setAnswering(true);
    else onAnswer();
  }

  if (answering) {
    return (
      <Group>
        <video
          className="abs phone-video"
          src={getPhoneVideo()}
          autoPlay
          muted
          playsInline
          onTimeUpdate={(event) => event.currentTarget.currentTime >= VIDEO_END && onAnswer()}
          onEnded={onAnswer}
          onError={onAnswer}
        />
      </Group>
    );
  }

  return (
    <>
      <Box at={[40, 112, 359, 44]} className="white-card" />
      <Text at={[40, 112, 359, 44]} size={22} color="#263e53">- תענו לטלפון -</Text>
      <Tap at={[84, 320, 272, 286]} keep label="מענה לטלפון" className="ring" onClick={answer}>
        <Art name="phone-top" at={[0, 0, 272, 286]} />
        <Halo name="phone-top" size={[272, 286]} />
      </Tap>
    </>
  );
}

// The words are part of the picture, so larger words are written over them.
function Handset({ up = 0, className = "" }) {
  const [x, y, width, height] = boxes.handset;
  return (
    <Box at={[x, y - up, width, height]} keep className={className}>
      <Art name="handset" at={[0, 0, width, height]} className="soft-edges" />
      <Box at={[116 - x, 202 - y, 304, 74]} style={{ background: "#fff", borderRadius: 13 }} />
      <Text at={[118 - x, 202 - y, 300, 74]} size={18} color="#000">{"שלום, הגעתם למערך התזונה!\nלמי תרצו לפנות?"}</Text>
    </Box>
  );
}

function Answered({ onNext }) {
  return (
    <>
      <Group>
        <Art name="phone-base" className="soft-edges" />
        <Handset className="fade-in" />
      </Group>
      <NavyButton onClick={onNext}>המשך</NavyButton>
    </>
  );
}

function ContactList({ seen, setSeen, onNext }) {
  const [open, setOpen] = useState(null);
  const finished = seen.length === CONTACTS.length;

  function show(index) {
    setOpen(open === index ? null : index);
    setSeen(seen.includes(index) ? seen : [...seen, index]);
  }

  return (
    <>
      <Handset up={82} />
      <div className="abs contact-list">
        <p>לחצו על איש הקשר כדי ללמוד</p>
        {CONTACTS.map((contact, index) => (
          <button key={contact.title} type="button" className="tap contact" aria-expanded={open === index} onClick={() => show(index)}>
            <span className="contact__row">
              <span className="contact__picture keep">
                <Art name={`contact-${index + 1}`} at={[4, 5, 66, 66]} />
                {seen.includes(index) && <Check at={[48, -8, 32, 34]} />}
              </span>
              <span className="contact__title">{contact.title}</span>
              <span className="contact__number" style={{ background: contact.color, color: contact.ink }}>
                {index + 1} <PhoneIcon color={contact.ink} />
              </span>
            </span>
            {open === index && (
              <span className="contact__text fade-in" style={{ background: contact.color }}>
                {contact.headline && <strong>{contact.headline}</strong>}
                {contact.text}
              </span>
            )}
          </button>
        ))}
      </div>
      {finished && (
        <>
          <Box at={[16, 786, 406, 93]} style={{ background: "#fff2bf", borderRadius: 12 }} />
          <Art name="doctors" />
          <Text at={[28, 791, 281, 84]} size={15} color="#000" align="start">
            {"הפרעות אכילה מטופלות במרפאות ייעודיות (מרפאה מרכזית וחיל האוויר)\nבמעקב משותף של הקב״ן והתזונאית."}
          </Text>
          <NavyButton onClick={onNext}>המשך</NavyButton>
        </>
      )}
    </>
  );
}

function Chips({ options, value, onChange, label }) {
  return (
    <div className="chips" role="group" aria-label={label}>
      <span>{label}:</span>
      <div>
        {options.map((option) => (
          <button key={option} type="button" className={`tap chip ${option === value ? "chip--on" : ""}`} aria-pressed={option === value} onClick={() => onChange(option)}>
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

function ClinicFinder({ onNext }) {
  const [area, setArea] = useState("מרכז");
  const [field, setField] = useState("גסטרו");
  const results = CLINICS.filter((clinic) => clinic.area === area && clinic.fields.includes(field));
  return (
    <>
      <Box at={[94, 96, 256, 38]} className="pill-title">תזונאים במרפאות</Box>
      <Text at={[-1, 132, 439, 28]} size={18} color="#5c5c5c">בחרו אזור ותחום כדי למצוא מרפאה</Text>
      <Box at={[9, 159, 422, 152]} className="cream finder">
        <Chips label="אזור" options={AREAS} value={area} onChange={setArea} />
        <hr />
        <Chips label="תחום" options={FIELDS} value={field} onChange={setField} />
      </Box>
      <Box at={[9, 322, 422, 410]} className="cream results" aria-live="polite">
        <p>{results.length} תוצאות נמצאו : {area} , {field}</p>
        {!results.length && <div className="results__empty">לא נמצאו מרפאות. נסו אזור או תחום אחר.</div>}
        {results.map((clinic) => (
          <article key={`${area}-${field}-${clinic.name}`} className="rise">
            <div>
              <h2>{clinic.name}</h2>
              {clinic.fields.map((name) => (
                <span key={name} className="tag" style={{ background: FIELD_COLORS[name] }}>{name === "רגיל/כללי" ? "רגיל" : name}</span>
              ))}
              {clinic.note && <span className="tag" style={{ background: "#efdebe" }}>{clinic.note}</span>}
            </div>
            <span className="results__picture keep"><Art name="clinic" at={[0, 0, 86, 66]} /></span>
          </article>
        ))}
      </Box>
      <NavyButton onClick={onNext}>המשך</NavyButton>
    </>
  );
}

function CommandList({ onNext }) {
  return (
    <>
      <Box at={[36, 100, 367, 42]} className="pill-title">תזונאים בפיקודים ובזרועות</Box>
      <ul className="abs commands">
        {COMMANDS.map((name) => (
          <li key={name} className="rise">
            <span className="keep"><Art name="icon-cross" at={[0, 0, 52, 50]} /></span>
            {name}
          </li>
        ))}
      </ul>
      <NavyButton onClick={onNext}>המשך</NavyButton>
    </>
  );
}

function Contacts() {
  const navigate = useNavigate();
  const { complete } = useProgress();
  const [page, setPage] = useState(0);
  const [seen, setSeen] = useState([]);
  const next = () => setPage(page + 1);

  function finish() {
    complete("contacts");
    navigate("/menu");
  }

  return (
    <main className="page-in">
      <Wood />
      {page === 0 && <Ringing onAnswer={() => setPage(1)} />}
      {page > 0 && (
        <div key={page} className={page > 1 ? "page-in" : ""}>
          {page === 1 && <Answered onNext={next} />}
          {page === 2 && <ContactList seen={seen} setSeen={setSeen} onNext={next} />}
          {page === 3 && <ClinicFinder onNext={next} />}
          {page === 4 && <CommandList onNext={finish} />}
        </div>
      )}
      <TopBar onHome={() => navigate("/menu")} onBack={page > 2 ? () => setPage(page - 1) : undefined} />
    </main>
  );
}

export default Contacts;
