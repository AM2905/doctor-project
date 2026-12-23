import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Art, Backdrop, Box, Corridor, Group, Tap, Text } from "../components/basics";
import FullScreenButton from "../components/FullScreenButton";
import DoorPair from "../components/DoorPair";
import { useAfter } from "../motion";

// Shown while every picture of the courseware is loading.
export function LoadingScreen() {
  return (
    <Box at={[0, 0, 439, 986]} className="loading-screen" role="status">
      <Art name="stethoscope" at={[156, 358, 139, 129]} className="spin" />
      <Text as="span" at={[2, 501, 437, 55]} size={20}>
        טוענים את הלומדה...
      </Text>
    </Box>
  );
}

export function OpenScreen() {
  const navigate = useNavigate();
  return (
    <main className="page-in">
      <Backdrop name="open-scene" top={168} height={827} focus="50% 20%" />
      <Art name="open-wave" at={[-16, -49, 457, 392]} stretch />
      <Art name="cloud" at={[18, 15, 125, 72]} />
      <Text at={[41, 34, 79, 29]} size={13} color="#007989">מערך התזונה</Text>
      <Text at={[18, 50, 125, 29]} size={14} color="#007989">ענף בהר”צ</Text>
      <Text as="h1" at={[0, 96, 439, 143]} size={57} color="#e9f2fd">תזונה כחלק מהטיפול</Text>
      <Text at={[0, 243, 437, 55]} size={20} color="#fbfcff">
        {"מדריך לרופא לזיהוי, הערכה\nוהפניה לטיפול תזונתי"}
      </Text>
      <Tap at={[73, 662, 294, 65]} className="pill-button" onClick={() => navigate("/entrance")}>
        להתחלת הלומדה
      </Tap>
      <FullScreenButton at={[376, 16, 46, 46]} light />
    </main>
  );
}

const ENTRANCE = [0, 0, 439, 986];
const DOORWAY = [84, 459, 272, 288];
const ENTER_TIME = 3400; // the doors open, then the zoom, then the fade

export function EntranceScreen() {
  const navigate = useNavigate();
  const after = useAfter();
  const [entering, setEntering] = useState(false);

  function enter() {
    setEntering(true);
    after(() => navigate("/intro/1"), ENTER_TIME);
  }

  return (
    <main>
      <div className={`abs entrance ${entering ? "entrance--zoom" : ""}`}>
        <Group className="scene">
          <Art name="clinic-entrance" at={ENTRANCE} />
          {entering ? (
            <>
              <Art name="entrance-door-open" className="entrance__inside" />
              <DoorPair name="clinic-entrance" picture={ENTRANCE} at={DOORWAY} className="doors--clinic" />
              <Art name="entrance-door-open" className="entrance__open" />
            </>
          ) : (
            <>
              <Box at={[174, 560, 100, 100]} className="door-pulse" />
              <Art name="hand-pointer" at={[235, 612, 54, 63]} />
              <Tap at={[61, 440, 327, 330]} label="פתיחת הדלת" onClick={enter} />
            </>
          )}
        </Group>
      </div>
      {entering ? (
        <div className="abs entrance__next">
          <Corridor />
        </div>
      ) : (
        <>
          <Box at={[24, 38, 390, 97]} className="white-card" />
          <Text at={[24, 38, 390, 97]} size={25} color="#263e53">
            {"ברוכים הבאים למרפאה!\nלחצו על הדלת בשביל להכנס"}
          </Text>
          <FullScreenButton at={[16, 914, 56, 56]} />
        </>
      )}
    </main>
  );
}
