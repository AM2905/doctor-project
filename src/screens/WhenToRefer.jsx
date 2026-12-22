import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Art, Box, NavyButton, Tap, Text } from "../components/basics";
import TopBar from "../components/TopBar";
import { TOPICS } from "../data/whenToRefer";
import { useProgress } from "../progress";

function Patient() {
  return (
    <>
      <Art name="office" at={[-12, 50, 449, 786]} style={{ opacity: 0.47 }} />
      <Art name="patient" at={[76, 243, 300, 332]} />
      <Box at={[30, 103, 379, 140]} className="soft-bubble" style={{ "--tail": "322px" }} />
      <Text at={[53, 105, 336, 134]} size={20} color="#2a5277">
        ״ בחודשיים האחרונים ירדתי במשקל הרבה בלי שהתכוונתי. אני גם פחות רעב בזמן האחרון, אבל חשבתי שזה בגלל העומס ביחידה ״
      </Text>
    </>
  );
}

function WhenToRefer() {
  const navigate = useNavigate();
  const { complete } = useProgress();
  const [index, setIndex] = useState(-1);
  const startX = useRef(null);
  const topic = TOPICS[index];
  const isLast = index === TOPICS.length - 1;

  const go = (next) => setIndex(Math.max(-1, Math.min(TOPICS.length - 1, next)));

  function finish() {
    complete("when-to-refer");
    navigate("/menu");
  }

  // In a right-to-left deck the next card waits on the left,
  // so dragging to the right brings it in.
  function swipeEnd(event) {
    if (startX.current === null) return;
    const distance = event.clientX - startX.current;
    startX.current = null;
    if (distance > 40) go(index + 1);
    if (distance < -40) go(Math.max(0, index - 1));
  }

  if (!topic) {
    return (
      <main>
        <Patient />
        <Box at={[0, 559, 439, 427]} style={{ background: "#ebf2fa", boxShadow: "0 -2px 9px rgb(0 0 0 / 25%)" }} />
        <Text as="h1" at={[62, 600, 328, 50]} size={24} color="#263e53">מתי להפנות לתזונאית?</Text>
        <Text at={[71, 660, 305, 145]} size={23} color="#213d47">
          ההחלטה על ההפניה נעשית בהתאם לממצאים ותלונות המטופל, וניתנת על פי קריטריונים קליניים מוגדרים
        </Text>
        <NavyButton at={[60, 821, 320, 57]} onClick={() => go(0)}>תחומי הטיפול העיקריים</NavyButton>
        <TopBar onHome={() => navigate("/menu")} />
      </main>
    );
  }

  return (
    <main
      className="abs swipe"
      onPointerDown={(event) => { startX.current = event.clientX; }}
      onPointerUp={swipeEnd}
      onPointerCancel={() => { startX.current = null; }}
    >
      <Patient />
      <Box at={[0, 31, 439, 988]} style={{ background: "rgb(42 82 119 / 81%)" }} />
      <Text at={[3, 102, 436, 36]} size={28} color="#f1f3f6">תחומי טיפול עיקריים</Text>
      <Text at={[4, 134, 436, 24]} size={18} color="#f1f3f6">החליקו על המסך כדי ללמוד</Text>
      {!isLast && <Box at={[0, 203, 19, 583]} style={{ background: "rgb(255 255 255 / 92%)", borderRadius: "0 20px 20px 0" }} />}
      {index > 0 && <Box at={[420, 203, 19, 583]} style={{ background: "rgb(255 255 255 / 92%)", borderRadius: "20px 0 0 20px" }} />}
      <div key={index} className="fade-in">
        <Box at={[33, 172, 375, 641]} className="panel" style={{ background: "rgb(255 255 255 / 92%)" }} />
        <Text as="h1" at={[32, 183, 382, 67]} size={37} color="#2a5277">{topic.title}</Text>
        <Art name="underline" />
        <Art name={`topic-${index + 1}`} />
        <Box at={[84, 568, 275, 2]} style={{ background: "#d4dce4" }} />
        <Text at={[81, 580, 291, 170]} size={25} color="#213d47">{topic.text}</Text>
      </div>
      <Box at={[172, 778, 110, 110]} className="big-number">{index + 1}</Box>
      {!isLast && (
        <Tap at={[23, 854, 85, 85]} label="לתחום הבא" className="small-number" style={{ background: "#9cbbc5" }} onClick={() => go(index + 1)}>{index + 2}</Tap>
      )}
      {index > 0 && (
        <Tap at={[339, 854, 85, 85]} label="לתחום הקודם" className="small-number" style={{ background: "#69bfdd" }} onClick={() => go(index - 1)}>{index}</Tap>
      )}
      {isLast && <NavyButton onClick={finish}>המשך</NavyButton>}
      <TopBar onHome={() => navigate("/menu")} onBack={() => go(index - 1)} />
    </main>
  );
}

export default WhenToRefer;
