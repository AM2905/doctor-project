import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Art, Box, NavyButton, Tap, Text } from "../components/basics";
import Office from "../components/Office";
import Person from "../components/Person";
import TopBar from "../components/TopBar";
import { TOPICS } from "../data/whenToRefer";
import { useDrag } from "../motion";
import { useProgress } from "../progress";

const LAST = TOPICS.length - 1;
const CARD_STEP = 371; // the distance between two cards

function Patient() {
  return (
    <>
      <Office />
      <Person name="patient" at={[76, 243, 300, 332]} />
      <Box at={[30, 103, 379, 140]} className="soft-bubble" style={{ "--tail": "322px" }} />
      <Text at={[53, 105, 336, 134]} size={20} color="#2a5277">
        ״ בחודשיים האחרונים ירדתי במשקל הרבה בלי שהתכוונתי. אני גם פחות רעב בזמן האחרון, אבל חשבתי שזה בגלל העומס ביחידה ״
      </Text>
    </>
  );
}

// `away` is how far something is from the middle: 0 is the current card,
// 1 is the next one (waiting on the left), -1 is the previous one.
function cardStyle(away) {
  const side = Math.min(1, Math.abs(away));
  return { transform: `translateX(calc(var(--k) * ${-away * CARD_STEP}px)) scale(${1 - 0.09 * side})` };
}

function numberStyle(away) {
  const side = Math.min(1, Math.abs(away));
  return {
    transform: `translate(calc(var(--k) * ${-away * 162}px), ${side * 63}px) scale(${1 - 0.23 * side})`,
    opacity: Math.max(0, Math.min(1, 2 - Math.abs(away))),
    background: Math.abs(away) < 0.5 ? "#0ac0ff" : away > 0 ? "#9cbbc5" : "#69bfdd",
  };
}

function Carousel({ index, go }) {
  // The next card waits on the left, so dragging to the right brings it in.
  const { offset, dragging, handlers } = useDrag("x", (distance) => {
    if (Math.abs(distance) > 40) go(index + Math.sign(distance));
  });
  const position = Math.max(-0.2, Math.min(LAST + 0.2, index + offset / CARD_STEP));

  return (
    <div className={`abs swipe ${dragging ? "swipe--dragging" : ""}`} {...handlers}>
      {TOPICS.map((topic, i) => {
        if (Math.abs(i - index) > 2) return null;
        return (
          <div key={topic.title} className="abs swipe__card" style={cardStyle(i - position)} aria-hidden={i !== index}>
            <Box at={[33, 172, 375, 641]} className="panel" style={{ background: "rgb(255 255 255 / 92%)" }} />
            <Text as="h1" at={[32, 183, 382, 67]} size={37} color="#2a5277">{topic.title}</Text>
            <Art name="underline" stretch />
            <Art name={`topic-${i + 1}`} />
            <Box at={[84, 568, 275, 2]} style={{ background: "#d4dce4" }} />
            <Text at={[81, 580, 291, 170]} size={25} color="#213d47">{topic.text}</Text>
          </div>
        );
      })}
      {TOPICS.map((topic, i) => {
        const away = i - index;
        return (
          <Tap
            key={topic.title}
            at={[172, 778, 110, 110]}
            keep
            label={away === 1 ? "לתחום הבא" : away === -1 ? "לתחום הקודם" : undefined}
            className={`big-number ${away === 0 ? "big-number--current" : ""}`}
            disabled={Math.abs(away) !== 1}
            aria-hidden={Math.abs(away) > 1}
            style={numberStyle(i - position)}
            onClick={() => go(i)}
          >
            {i + 1}
          </Tap>
        );
      })}
    </div>
  );
}

function WhenToRefer() {
  const navigate = useNavigate();
  const { complete } = useProgress();
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const go = (next) => setIndex(Math.max(0, Math.min(LAST, next)));

  function finish() {
    complete("when-to-refer");
    navigate("/menu");
  }

  return (
    <main className="page-in">
      <Patient />
      {started ? (
        <div className="fade-in">
          <Box at={[0, 31, 439, 988]} style={{ background: "rgb(42 82 119 / 81%)" }} />
          <Text at={[3, 102, 436, 36]} size={28} color="#f1f3f6">תחומי טיפול עיקריים</Text>
          <Text at={[4, 134, 436, 24]} size={18} color="#f1f3f6">החליקו על המסך כדי ללמוד</Text>
          <Carousel index={index} go={go} />
          {index === LAST && <NavyButton onClick={finish}>המשך</NavyButton>}
        </div>
      ) : (
        <>
          <Box at={[0, 559, 439, 427]} style={{ background: "#ebf2fa", boxShadow: "0 -2px 9px rgb(0 0 0 / 25%)" }} />
          <Text as="h1" at={[62, 600, 328, 50]} size={24} color="#263e53">מתי להפנות לתזונאית?</Text>
          <Text at={[71, 660, 305, 145]} size={23} color="#213d47">
            ההחלטה על ההפניה נעשית בהתאם לממצאים ותלונות המטופל, וניתנת על פי קריטריונים קליניים מוגדרים
          </Text>
          <NavyButton at={[60, 821, 320, 57]} onClick={() => setStarted(true)}>תחומי הטיפול העיקריים</NavyButton>
        </>
      )}
      <TopBar
        onHome={() => navigate("/menu")}
        onBack={started ? () => (index > 0 ? go(index - 1) : setStarted(false)) : undefined}
      />
    </main>
  );
}

export default WhenToRefer;
