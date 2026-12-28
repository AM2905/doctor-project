import { useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import {
  ArrowButton, Art, Box, Bulb, Check, CloseButton, Corridor, Group, Halo, LinkTap, Modal, NavyButton, Tap, Text,
} from "../components/basics";
import {
  APPLE_SLICES, COATS, DUTIES, GOALS, GUIDELINES, KNOWLEDGE, PLASTERS, POPULATIONS,
} from "../data/intro";
import boxes from "../data/artBoxes.json";
import DoorPair from "../components/DoorPair";
import Person from "../components/Person";

const INK = "#263e53";
const HINT = "#00c0ca";

function Hint({ y, children }) {
  return <Text at={[17, y, 407, 38]} size={18} color={HINT}>{children}</Text>;
}

function Title({ children, size = 22, y = 54 }) {
  return (
    <>
      <Box at={[47, y + 3, 340, 47]} className="strip" />
      <Text as="h1" at={[55, y, 324, 53]} size={size} color={INK}>{children}</Text>
    </>
  );
}

// Keeps track of which items were opened by a click.
function useOpened() {
  const [opened, setOpened] = useState([]);
  const open = (index) => setOpened((list) => (list.includes(index) ? list : [...list, index]));
  return [opened, open];
}

// White text on a sand colored brush stroke.
function Label({ art, at, children }) {
  return (
    <>
      <Art name={art} at={at} stretch />
      <Text at={at} size={18} color="#fff">{children}</Text>
    </>
  );
}

function DoctorTalk({ children, next }) {
  return (
    <>
      <Box at={[199, 800, 228, 54]} keep style={{ borderRadius: "50%", background: "rgb(199 169 150 / 54%)" }} />
      <Person name="doctor" at={[194, 298, 260, 556]} className="person--standing" />
      <Box at={[25, 91, 390, 177]} className="bubble" />
      <Text at={[60, 91, 333, 177]} size={19} color={INK}>{children}</Text>
      <ArrowButton at={[38, 202, 53, 53]} to="left" onClick={next} />
    </>
  );
}

function DoctorBust({ at }) {
  return (
    <Box at={at} keep style={{ overflow: "hidden" }}>
      <Person name="doctor" at={[-6, 0, 180, 385]} />
    </Box>
  );
}

function Hello({ next }) {
  return (
    <>
      <DoctorTalk next={next}>
        היי קוראים לי יואב ואני רופא במרפ״א, אני אלווה אתכם בלומדה הבאה!
      </DoctorTalk>
      {/* On this page, a press anywhere moves on. */}
      <Tap at={[0, 0, 439, 986]} label="המשך" onClick={next} />
    </>
  );
}

function Goals({ next }) {
  return (
    <>
      <DoctorBust at={[273, 42, 167, 152]} />
      <Box at={[31, 194, 390, 709]} className="panel" style={{ border: "2px solid #858585" }} />
      <Art name="bubble-tail" at={[200.4, 137.9, 95.2, 78.4]} />
      <Box at={[46, 207, 361, 47]} className="strip" />
      <Text as="h1" at={[37, 204, 377, 53]} size={20} color={INK}>מה תדעו בסיום הלומדה?</Text>
      {GOALS.map((goal) => {
        const [x, y, w, h] = goal.at;
        return (
          <div key={goal.title}>
            <Art name={goal.art} at={goal.at} stretch />
            <Text at={[x + 18, y + 10, w - 36, h - 20]} size={16} color={INK}>
              <strong className="goal-title">{goal.title}</strong>
              {goal.text}
            </Text>
          </div>
        );
      })}
      <Tap at={[118, 819, 217, 57]} className="start-button" onClick={next}>בואו נתחיל!</Tap>
    </>
  );
}

function Plasters({ next, back }) {
  const [opened, open] = useOpened();
  const finished = opened.length === PLASTERS.length;
  return (
    <>
      <Box at={[27, 35, 390, 138]} className="bubble bubble--plain" />
      <Text at={[63, 35, 333, 138]} size={19} color={INK}>
        תזונה משפיעה על הבריאות, על התפקוד ועל הכשירות של המשרתים
      </Text>
      <Box at={[31, 194, 390, 611]} className="panel" />
      <Box at={[40, 200, 372, 62]} className="strip" />
      <Text as="h1" at={[44, 200, 364, 62]} size={20} color={INK}>במרפאה פוגשים לעיתים קרובות בעיות כמו:</Text>
      <Hint y={263}>לחצו על הפלסטרים כדי לגלות</Hint>
      {PLASTERS.map((item, index) =>
        opened.includes(index) ? (
          <Box key={item.text} at={[66, item.y, 320, 82]} keep>
            <Box at={[-3, 0, 268, 82]} style={{ background: item.color, borderRadius: 41 }} />
            <Box at={[12, 13, 56, 56]} style={{ background: "#fff", border: `2px solid ${item.ring}`, borderRadius: "50%" }} />
            <Art name={item.icon} at={[22, 21, 36, 40]} fit="contain" />
            <Text at={[70, 0, 106, 82]} size={17} color={INK} align="start">{item.text}</Text>
            <Box at={[0, 0, 320, 82]} className="plaster-cover">
              <Art name="plaster" at={[0, 0, 320, 82]} />
            </Box>
            <Art name="plaster-peel" at={[186, -1, 135, 84]} className="plaster-peel" />
            <Check at={[293, -5, 33, 34]} />
          </Box>
        ) : (
          <Tap key={item.text} at={[66, item.y, 320, 82]} keep label={`פלסטר ${index + 1}`} style={{ borderRadius: 41, overflow: "hidden" }} onClick={() => open(index)}>
            <Art name="plaster" at={[0, 0, 320, 82]} />
          </Tap>
        )
      )}
      <Text at={[53, 769, 347, 36]} size={18} color={INK}>מצבים אלה עשויים לנבוע מתזונה לקויה</Text>
      <Box at={[14, 812, 368, 88]} className="white-card" />
      <Text at={[18, 812, 360, 88]} size={18} color={INK}>
        זיהוי מוקדם של בעיה תזונתית והפניה בזמן לתזונאי/ת יכולים לקדם את הטיפול ולמנוע החמרה.
      </Text>
      <Bulb at={[384, 830, 46, 46]} />
      <ArrowButton onClick={back} />
      {finished && <NavyButton onClick={next}>המשך</NavyButton>}
    </>
  );
}

function Populations({ next, back }) {
  const [showing, setShowing] = useState(false);
  const [seen, setSeen] = useState(false);
  return (
    <>
      <DoctorBust at={[292, 179, 167, 152]} />
      <Box at={[27, 35, 390, 138]} className="bubble" />
      <Text at={[63, 35, 333, 138]} size={19} color="#2a5277">
        בצה״ל משרתים אנשים עם <b>צרכים תזונתיים שונים.</b> חשוב להכיר אותם ולוודא שכל משרת מקבל מענה מתאים
      </Text>
      <Box at={[15, 331, 414, 471]} className="panel" />
      {POPULATIONS.map((person) => (
        <div key={person.text}>
          <Person name={person.art} />
          <Label art={person.labelArt} at={person.label}>{person.text}</Label>
        </div>
      ))}
      <Tap at={[185, 827, 86, 85]} label="מידע נוסף" keep onClick={() => { setShowing(true); setSeen(true); }}>
        {!seen && <Halo name="icon-bulb" size={[86, 85]} />}
        <Bulb at={[0, 0, 86, 85]} />
      </Tap>
      {seen && <Check at={[247, 831, 33, 34]} />}
      <ArrowButton onClick={back} />
      {seen && <NavyButton onClick={next}>המשך</NavyButton>}
      {showing && (
        <Modal at={[21, 149, 397, 641]} shade="rgb(42 82 119 / 34%)" label="לזכור" onClose={() => setShowing(false)}>
          <Bulb at={[191, 166, 58, 57]} />
          <Art name="well" />
          <Text at={[65, 439, 311, 138]} size={24} color={INK}>&quot;לרפא מחלה זה כמו לחכות לצמא לפני שחופרים באר&quot;</Text>
          <Text at={[112, 546, 218, 47]} size={21} color="#213d47">לי שיזן, המאה ה-16</Text>
          <Box at={[44, 604, 354, 152]} style={{ background: "#ecf1ff", borderRadius: 18 }} />
          <Text at={[54, 606, 334, 148]} size={21} color="#213d47">
            רפואה טובה אינה מסתכמת בטיפול בבעיה לאחר שהופיעה. זיהוי מוקדם ומניעה הם חלק <b>בלתי נפרד</b> מהתהליך.
          </Text>
          <CloseButton at={[37, 164, 44, 44]} onClick={() => setShowing(false)} />
        </Modal>
      )}
    </>
  );
}

function BigTitle({ y, children }) {
  return (
    <>
      <Box at={[27, y, 386, 66]} className="strip" />
      <Text as="h1" at={[34, y, 372, 66]} size={19} color={INK}>{children}</Text>
    </>
  );
}

function Structure({ next, back }) {
  const [level, setLevel] = useState(0);
  const line = { background: "#cdcdcd" };
  return (
    <>
      <Art name="title-brush" stretch />
      <Text as="h1" at={[60, 53, 324, 53]} size={30} color="#2a5277">מערך התזונה בצה״ל</Text>
      <Box at={[16, 136, 407, 758]} className="panel" />
      <Box at={[28, 148, 383, 190]} className="strip" />
      <Text at={[33, 148, 373, 190]} size={18} color="#0d0d0d">
        {"מערך התזונה בצה\"ל פועל תחת ענף בריאות הצבא (ברה״צ) , במפקדת קצין הרפואה הראשי.\n\nהמערך מעניק "}
        <b>שירותי תזונה קליניים ומשלב טיפול תזונתי פרטני במרפאות, לצד ליווי מקצועי</b> בפיקודים ובזרועות
      </Text>
      <Hint y={338}>לחצו בשביל לגלות את מבנה המערך</Hint>
      {level >= 1 && <Box at={[222, 440, 5, level >= 2 ? 132 : 40]} style={line} />}
      {level >= 2 && (
        <>
          <Box at={[110, 570, 230, 5]} style={line} />
          <Box at={[110, 570, 5, 40]} style={line} />
          <Box at={[335, 570, 5, 40]} style={line} />
          <Box at={[218, 590, 197, 152]} style={{ background: "#e9f2fb", borderRadius: 16 }} />
          <Art name="icon-hospital" move={[-9, 18]} />
          <Text at={[220, 652, 193, 86]} size={16} color="#000">{"טיפול פרטני במרפאות\n(גסטרו, בריאטריה, הריון והפרעות אכילה)"}</Text>
          <Box at={[28, 590, 180, 126]} style={{ background: "#e9f2fb", borderRadius: 16 }} />
          <Art name="icon-people" move={[-3, 26]} />
          <Text at={[30, 650, 176, 62]} size={16} color="#000">ליווי יחידות בפיקודים ובזרועות</Text>
        </>
      )}
      <Tap at={[40, 378, 359, 76]} className={level === 0 ? "glow-box" : ""} disabled={level > 0} onClick={() => setLevel(1)} style={{ background: "#b9e0f2", borderRadius: 16 }}>
        <Art name="emblem" at={[12, 8, 66, 64]} />
        <Text as="span" at={[84, 0, 262, 76]} size={18} color="#000" align="start">{"ענף בריאות הצבא\nמפקדת קצין הרפואה הראשי"}</Text>
      </Tap>
      {level >= 1 && (
        <Tap at={[40, 470, 359, 82]} className={level === 1 ? "glow-box" : ""} disabled={level > 1} onClick={() => setLevel(2)} style={{ background: "#098695", color: "#fff", borderRadius: 16, fontSize: "calc(var(--f) * 21px)", lineHeight: 1.15 }}>
          מטה: תזונאית ראשית, רת״ח תזונת הלוחם, רת״ח תזונה מוסדית
        </Tap>
      )}
      <Box at={[26, 752, 262, 92]} className="soft-bubble" style={{ "--tail": "222px" }} />
      <Text at={[32, 754, 250, 88]} size={17} color="#000">צה&quot;ל פועל בתחום זה כ&quot;קופת חולים חמישית וגם כלשכת הבריאות&quot;.</Text>
      <DoctorBust at={[288, 735, 143, 159]} />
      <ArrowButton onClick={back} />
      {level === 2 && <NavyButton onClick={next}>המשך</NavyButton>}
    </>
  );
}

function Knowledge({ next, back }) {
  const [opened, open] = useOpened();
  const groups = [
    { text: "לוחמים ולוחמות", art: "figure-fighters", at: [316, 128, 78, 76], move: [0, 0], label: [291, 238, 126, 80], color: "#ffd3bd", size: 17 },
    { text: "משרתים בעלי גורמי סיכון מטאבוליים", art: "figure-risk", at: [174, 128, 94, 74], move: [0, 0], label: [158, 238, 126, 80], color: "#c5d8ff", size: 16 },
    { text: "משרתות בהריון", art: "figure-pregnant", label: [25, 238, 126, 80], color: "#fbdcf5", size: 17 },
  ];
  return (
    <>
      <Box at={[17, 37, 407, 857]} className="panel" />
      <BigTitle y={48}>צה״ל אחראי לבריאותם של אוכלוסיות מגוונות:</BigTitle>
      {groups.map((group) => (
        <div key={group.text}>
          <Art name={group.art} at={group.at} move={group.move ?? [-6, -12]} />
          <Box at={group.label} style={{ background: group.color, borderRadius: 8 }} />
          <Text at={[group.label[0] + 7, group.label[1], group.label[2] - 14, group.label[3]]} size={group.size} color="#1c1c1c">{group.text}</Text>
        </div>
      ))}
      <BigTitle y={330}>לכן, תזונאי צה&quot;ל נדרשים לידע מקצועי רחב:</BigTitle>
      <Hint y={397}>לחצו על האוכל כדי לגלות</Hint>
      {KNOWLEDGE.map((row, index) => {
        const isOpen = opened.includes(index);
        return (
          <div key={row.title}>
            <Tap at={[27, 440 + index * 150, 386, 140]} label={isOpen ? row.title : `מנה ${index + 1}`} disabled={isOpen} onClick={() => open(index)} style={{ background: "#f5f8ff", borderRadius: 18 }}>
              <Art name="plate" at={[10, 36, 96, 68]} />
              <Art name="food" at={isOpen ? [12, 33, 90, 62] : [280, 33, 90, 62]} className="slide" />
            </Tap>
            {isOpen && (
              <>
                <Text as="h2" at={[144, 446 + index * 150, 256, 30]} size={20} color="#000" align="start">{row.title}</Text>
                <Text at={[144, 476 + index * 150, 256, 100]} size={16} color="#000" align="start" style={{ justifyContent: "flex-start", paddingTop: 6 }}>{row.text}</Text>
                <Check at={[112, 446 + index * 150, 33, 34]} />
              </>
            )}
          </div>
        );
      })}
      <ArrowButton onClick={back} />
      {opened.length === KNOWLEDGE.length && <NavyButton onClick={next}>המשך</NavyButton>}
    </>
  );
}

function Coats({ next, back }) {
  const [opened, open] = useOpened();
  return (
    <>
      <Box at={[17, 37, 407, 832]} className="panel" />
      <Title>איפה את/ה נכנס/ת תמונה?</Title>
      <Hint y={112}>לחצו על הכרטיסיות כדי לגלות</Hint>
      <Box at={[30, 163, 382, 668]} style={{ background: "#f5f8ff" }} />
      {COATS.map((coat, index) => {
        const isOpen = opened.includes(index);
        return (
          <div key={coat.title}>
            <Tap at={[46, coat.y - 1, 356, 304]} label={isOpen ? coat.title : `חלוק ${index + 1}`} disabled={isOpen} onClick={() => open(index)}>
              <Art name={isOpen ? "coat-open" : "coat-closed"} at={[0, 0, 356, 304]} stretch />
            </Tap>
            {isOpen && (
              <>
                <Text as="h2" at={[88, coat.y + 8, 263, 72]} size={24} color="#0e8a90">{coat.title}</Text>
                <Text at={[88, coat.y + 82, 266, 208]} size={22} color="#0e8a90">{coat.text}</Text>
                <DoorPair name="coat-closed" picture={[46, coat.y - 1, 356, 304]} at={[46, coat.y - 1, 356, 304]} className="doors--coat" />
                <Check at={[354, coat.y + 2, 48, 48]} />
              </>
            )}
          </div>
        );
      })}
      <ArrowButton onClick={back} />
      {opened.length === COATS.length && <NavyButton onClick={next}>המשך</NavyButton>}
    </>
  );
}

function Duties({ next, back }) {
  const [opened, open] = useOpened();
  return (
    <>
      <Box at={[10, 26, 419, 872]} className="panel" />
      <Title size={24}>אוכלוסיות ייחודיות</Title>
      <Person name="person-fighter" at={[299, 131, 114, 132]} />
      <Label art="label-medium" at={[299, 266, 114, 40]}>לוחמות</Label>
      <Person name="person-vegan" at={[167, 121, 114, 138]} />
      <Label art="label-narrow" at={[164, 260, 120, 86]}>{"טבעונים/\nצמחונים"}</Label>
      <Person name="person-celiac" at={[34, 139, 114, 122]} />
      <Label art="label-medium" at={[34, 264, 114, 40]}>חולי צליאק</Label>
      <Text at={[20, 354, 399, 55]} size={21} color={INK}>לרופא היחידה יש 3 תחומי אחראיות :</Text>
      <Hint y={418}>הפכו את הכרטיסיות כדי לגלות</Hint>
      {DUTIES.map((duty, index) => {
        const isOpen = opened.includes(index);
        return (
          <Tap key={duty.title} at={[33, duty.y, 379, duty.height]} label={isOpen ? undefined : `כרטיסייה ${index + 1}`} disabled={isOpen} className={`flip ${isOpen ? "flip--open" : ""}`} onClick={() => open(index)}>
            <span className="abs flip__face">
              <Art name="icon-tap" at={[166, duty.height / 2 - 35, 48, 70]} />
            </span>
            <span className="abs flip__face flip__face--back" aria-hidden={!isOpen}>
              <Text as="span" at={[15, 6, 349, 40]} size={23} color="#213d47">{duty.title}</Text>
              <Text as="span" at={[15, 48, 349, duty.height - 58]} size={19} color="#213d47">{duty.text}</Text>
            </span>
          </Tap>
        );
      })}
      <ArrowButton onClick={back} />
      {opened.length === DUTIES.length && <NavyButton onClick={next}>המשך</NavyButton>}
    </>
  );
}

function DocumentIcon({ at }) {
  return (
    <Box at={at} keep>
      <svg viewBox="0 0 30 38" width="100%" height="100%" aria-hidden="true">
        <path fill="#fff" d="M5 0h14v9a3 3 0 0 0 3 3h8v21a5 5 0 0 1-5 5H5a5 5 0 0 1-5-5V5a5 5 0 0 1 5-5Zm17 0 8 9h-8Z" />
        <path stroke="#6c8dbe" strokeWidth="3" strokeLinecap="round" d="M9.5 21h11M9.5 28.5h11" />
      </svg>
    </Box>
  );
}

function Guidelines({ next, back }) {
  return (
    <>
      <Box at={[17, 37, 407, 832]} className="panel" />
      <Title>קישורים להנחיות</Title>
      <Hint y={124}>לחצו על המלבנים בשביל ללמוד</Hint>
      {GUIDELINES.map((guideline, index) => (
        <LinkTap key={guideline.title} at={[61, 218 + index * 148, 321, 94]} href={guideline.link} style={{ background: guideline.link ? "#6c8dbe" : "#a9b8d0", borderRadius: 10 }}>
          <DocumentIcon at={[268, 27, 30, 38]} />
          <Text as="span" at={[20, 0, 226, 94]} size={20} color="#fff" align="start">
            {guideline.title}
            {!guideline.link && <small className="soon">יתווסף בקרוב</small>}
          </Text>
        </LinkTap>
      ))}
      <ArrowButton onClick={back} />
      <NavyButton onClick={next}>המשך</NavyButton>
    </>
  );
}

const APPLES = [0, 1, 2, 3, 4, 5].map((number) => `apple-${number}`);

function Apple({ next, back }) {
  const [count, setCount] = useState(0);
  const finished = count === APPLE_SLICES.length;
  return (
    <>
      <Box at={[17, 37, 407, 862]} className="panel" />
      <BigTitle y={44}>מה מקבל המטופל במרפאת התזונה?</BigTitle>
      <Hint y={112}>לחצו על התפוח לגלות</Hint>
      {/* Every slice and every apple is ready in advance, so a tap shows it at once. */}
      {count > 0 && <Text at={[16, 340, 407, 30]} size={19} color={INK}>הטיפול כולל:</Text>}
      {APPLE_SLICES.map((text, index) => {
        const y = 370 + index * 98;
        return (
          <div key={text} className={index < count ? "slice slice--shown" : "slice"} aria-hidden={index >= count}>
            <Art name="apple-slice" at={[22, y, 394, 126]} stretch />
            {/* The rounder corner follows the red line of the peel. */}
            <Box at={[132, y + 33, 230, 72]} style={{ background: "#fff3e1", borderRadius: "20px 20px 20px 50px" }} />
            <Text at={[138, y + 33, 220, 72]} size={16} color={INK}>{text}</Text>
            <Box at={[367, y + 46, 36, 36]} keep style={{ background: "#fffcf6", borderRadius: "50%" }} />
            <Text at={[367, y + 46, 36, 36]} size={20} color="#ac1d00">{index + 1}</Text>
          </div>
        );
      })}
      <Group>
        <Tap at={boxes[`apple-${count}`]} label="תפוח" disabled={finished} onClick={() => setCount(count + 1)}>
          {count === 0 && <Halo name="apple-0" size={boxes["apple-0"].slice(2)} />}
          {APPLES.map((name, index) => (
            <Art key={name} name={name} at={[0, 0, ...boxes[name].slice(2)]} style={{ visibility: index === count ? "visible" : "hidden" }} />
          ))}
        </Tap>
      </Group>
      <ArrowButton onClick={back} />
      {finished && <NavyButton onClick={next}>המשך</NavyButton>}
    </>
  );
}

function ToClinic({ next }) {
  return (
    <DoctorTalk next={next}>
      אוקיי, עכשיו אחרי שלמדתם את חשיבות התזונה כחלק מהטיפול, בואו נלך למרפאה ונתחיל לעבוד!
    </DoctorTalk>
  );
}

const STEPS = [
  Hello, Goals, Plasters, Populations, Structure, Knowledge, Coats, Duties, Guidelines, Apple, ToClinic,
];

function Intro() {
  const { step } = useParams();
  const navigate = useNavigate();
  const index = Number(step) - 1;
  const Step = STEPS[index];
  if (!Step) return <Navigate to="/intro/1" replace />;

  const next = () => navigate(index + 1 < STEPS.length ? `/intro/${index + 2}` : "/menu");
  const back = () => navigate(index > 0 ? `/intro/${index}` : "/entrance");

  return (
    <main>
      <Corridor />
      <div key={index} className="page-in">
        <Step next={next} back={back} />
      </div>
    </main>
  );
}

export default Intro;
