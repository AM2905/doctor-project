import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Art, Box, Modal, NavyButton, Tap, Text, Wood } from "../components/basics";
import TopBar from "../components/TopBar";
import { BASIC_QUESTIONS, FOCUSED } from "../data/evaluation";
import { useProgress } from "../progress";

const NAVY = "#2a5277";
const EMPTY_LINES = [1, 2, 3, 4]; // shown before a topic is chosen

function Questions({ list, top, gap }) {
  return list.map((question, index) => {
    const y = top + index * gap;
    return (
      <div key={question}>
        <Box at={[354, y + 14, 25, 26]} style={{ border: `3px solid ${NAVY}` }} />
        <Text at={[57, y, 280, 56]} size={17} color={NAVY} align="start">{typeof question === "string" && question}</Text>
        {index < list.length - 1 && <Box at={[112, y + gap - 9, 215, 1]} style={{ background: "#c0c0c0" }} />}
      </div>
    );
  });
}

function Evaluation() {
  const navigate = useNavigate();
  const { complete } = useProgress();
  const [page, setPage] = useState(0);
  const [active, setActive] = useState(null);
  const [seen, setSeen] = useState([]);
  const [showTip, setShowTip] = useState(false);
  const topic = FOCUSED[active];
  const seenAll = seen.length === FOCUSED.length;

  function openTopic(index) {
    setActive(index);
    setSeen((list) => (list.includes(index) ? list : [...list, index]));
  }

  function finish() {
    complete("evaluation");
    navigate("/menu");
  }

  return (
    <main>
      <Wood />
      <Art name="notebook" move={page === 2 ? [0, 50] : [0, 0]} />
      <Art name="pen" move={page === 2 ? [-7, 50] : [0, 0]} />

      {page === 0 && (
        <>
          <Text as="h1" at={[88, 293, 271, 63]} size={24} color={NAVY}>הערכה ראשונית ואמנמנזה תזונתית</Text>
          <Text at={[50, 380, 344, 265]} size={20} color={NAVY}>
            {"במפגש הרפואי ניתן לשאול מספר שאלות פתוחות ולא שיפוטיות כדי לקבל תמונה ראשונית של דפוסי האכילה, השתייה והשינויים שחלו לאחרונה,\nאין צורך לבצע תשאול מלא בכל מפגש\n\nיש להתאים את השאלות לתלונה ולמצב הרפואי"}
          </Text>
        </>
      )}

      {page === 1 && (
        <>
          <Text as="h1" at={[88, 285, 271, 63]} size={24} color={NAVY}>
            {"שאלות בסיסיות -\n"}<small className="sub">לכל מטופל</small>
          </Text>
          <Art name="underline-short" />
          <Questions list={BASIC_QUESTIONS} top={366} gap={71} />
        </>
      )}

      {page === 2 && (
        <>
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
          <Text as="h1" at={[87, 340, 271, 63]} size={24} color={NAVY}>
            {topic ? "שאלות ממוקדות -\n" : "שאלות ממוקדות"}
            {topic && <small className="sub">{topic.title}</small>}
          </Text>
          {!topic && <Questions list={EMPTY_LINES} top={443} gap={73} />}
          {topic && (
            <div key={active} className="fade-in">
              <Art name="underline-short" at={[138, 406, 170, 10]} />
              <Questions list={topic.questions} top={443} gap={73} />
            </div>
          )}
        </>
      )}

      {page < 2 && <NavyButton onClick={() => setPage(page + 1)}>המשך</NavyButton>}
      {page === 2 && seenAll && <NavyButton onClick={() => setShowTip(true)}>המשך</NavyButton>}
      <TopBar onHome={() => navigate("/menu")} onBack={page > 0 ? () => setPage(page - 1) : undefined} />

      {showTip && (
        <Modal at={[22, 149, 397, 670]} label="לזכור">
          <Art name="doctor-idea" />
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
