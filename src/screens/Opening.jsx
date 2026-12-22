import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Art, Box, Tap, Text } from "../components/basics";

export function LoadingScreen() {
  const navigate = useNavigate();
  return (
    <Tap at={[0, 0, 439, 986]} className="loading-screen" onClick={() => navigate("/open")}>
      <Art name="stethoscope" at={[156, 358, 139, 129]} />
      <Text as="span" at={[2, 501, 437, 55]} size={20}>
        טוענים את הלומדה...
      </Text>
    </Tap>
  );
}

export function OpenScreen() {
  const navigate = useNavigate();
  return (
    <main>
      <Art name="open-scene" at={[-23, 168, 467, 827]} fit="cover" />
      <Art name="open-wave" at={[-16, -49, 457, 392]} />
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
    </main>
  );
}

export function EntranceScreen() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  function enter() {
    if (open) return navigate("/intro/1");
    setOpen(true);
  }

  return (
    <main>
      <Box at={[0, 0, 439, 128]} style={{ background: "#82bcfa" }} />
      <Art name="clinic-entrance" at={[-26, 127, 483, 858]} />
      {/* The design covers the sign and the emblem in the original picture. */}
      <Box at={[51, 341, 342, 71]} style={{ background: "linear-gradient(#f7e6d6, #ded6d6)" }} />
      <Box at={[393, 499, 46, 69]} style={{ background: "#f2ecea" }} />
      {/* Mirrored, so that the leaves continue up from the picture below. */}
      <Art name="entrance-leaves" at={[0, 0, 235, 132]} fit="cover" style={{ transform: "scaleY(-1)" }} />
      <Art name="entrance-sky" at={[29, -4, 412, 139]} />
      {open && <Art name="entrance-door-open" />}
      {!open && (
        <>
          <Box at={[24, 38, 390, 97]} className="white-card" />
          <Text at={[24, 38, 390, 97]} size={25} color="#263e53">
            {"ברוכים הבאים למרפאה!\nלחצו על הדלת בשביל להכנס"}
          </Text>
          <Box at={[174, 560, 100, 100]} className="door-pulse" />
          <Art name="hand-pointer" at={[235, 612, 54, 63]} />
        </>
      )}
      <Tap at={open ? [0, 0, 439, 986] : [61, 440, 327, 330]} label={open ? "כניסה למרפאה" : "פתיחת הדלת"} onClick={enter} />
    </main>
  );
}
