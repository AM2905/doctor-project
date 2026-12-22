import { useNavigate } from "react-router-dom";
import { Art, Box, Check, CloseButton, Modal, NavyButton, Tap, Text } from "../components/basics";
import TopBar from "../components/TopBar";
import { STATIONS } from "../data/stations";
import { useProgress } from "../progress";

// Where each station sits on the desk, and the place of its green check mark.
const DESK = {
  "when-to-refer": { art: "patient", at: [76, 243, 300, 332], check: [303, 376, 34, 36] },
  evaluation: { art: "desk-notebook", at: [26, 577, 143, 116], check: [134, 593, 34, 36] },
  "how-to-refer": { art: "desk-monitor", at: [226, 574, 204, 190], check: [381, 587, 34, 36] },
  "red-flags": { art: "desk-sticky", at: [31, 736, 134, 112], check: [118, 743, 34, 36] },
  contacts: { art: "desk-phone", at: [196, 822, 210, 153], check: [326, 823, 34, 36] },
};

const SHADOWS = [[11, 793, 162, 60], [32, 643, 145, 55], [255, 726, 151, 56], [207, 916, 162, 60]];

function Menu() {
  const navigate = useNavigate();
  const { done, welcomed, welcome } = useProgress();
  const nextStation = STATIONS.find((station) => !done.includes(station.id));

  return (
    <main className="page-in">
      <Art name="office" at={[-5, 0, 449, 786]} style={{ opacity: 0.47 }} />
      <Art name="wood" at={[0, 568, 449, 306]} />
      <Art name="wood" at={[-3, 758, 445, 303]} />
      <Box at={[65, 106, 319, 36]} className="white-card" />
      <Text at={[65, 106, 318, 36]} size={22} color="#263e53">
        {nextStation ? "- לחצו על האלמנט המהבהב -" : "עברתם על כל הנושאים!"}
      </Text>
      {SHADOWS.map((at) => (
        <Box key={at.join()} at={at} style={{ borderRadius: "50%", background: "rgb(223 175 123 / 67%)" }} />
      ))}
      {STATIONS.map((station) => {
        const item = DESK[station.id];
        const isDone = done.includes(station.id);
        const isNext = station === nextStation;
        return (
          <div key={station.id}>
            <Tap at={item.at} label={station.title} disabled={!isDone && !isNext} className={isNext ? "glow" : ""} onClick={() => navigate(`/${station.id}`)}>
              <Art name={item.art} at={[0, 0, item.at[2], item.at[3]]} />
            </Tap>
            {isDone && <Check at={item.check} />}
          </div>
        );
      })}
      <TopBar />
      {!nextStation && (
        <NavyButton at={[17, 910, 165, 57]} onClick={() => navigate("/practice")}>תרגול!</NavyButton>
      )}
      {!welcomed && (
        <Modal at={[20, 173, 397, 641]} shade="rgb(42 82 119 / 34%)" label="ברוכים הבאים" onClose={welcome}>
          <Text as="h1" at={[64, 210, 311, 138]} size={24} color="#263e53">ברוכים הבאים למשרד שלכם!</Text>
          <Text at={[71, 290, 305, 190]} size={23} color="#213d47">
            במרפאה מחכות לכם מספר תחנות למידה, שבכל אחת מהן נעסוק בהיבט אחר של הטיפול התזונתי.
          </Text>
          <Text at={[71, 470, 305, 88]} size={21} color="#213d47">
            לחצו על הפריטים המהבהבים, והשלימו את כל חלקי הלמידה
          </Text>
          <Box at={[164, 768, 116, 36]} style={{ borderRadius: "50%", background: "rgb(199 169 150 / 39%)" }} />
          <Box at={[147, 550, 167, 236]} style={{ overflow: "hidden" }}>
            <Art name="doctor" at={[0, 0, 167, 357]} />
          </Box>
          <CloseButton at={[36, 188, 46, 44]} onClick={welcome} />
        </Modal>
      )}
    </main>
  );
}

export default Menu;
