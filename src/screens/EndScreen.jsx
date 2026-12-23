import { useNavigate } from "react-router-dom";
import { Art, Backdrop, Box, Tap, Text } from "../components/basics";
import FullScreenButton from "../components/FullScreenButton";
import { useProgress } from "../progress";

function EndScreen() {
  const navigate = useNavigate();
  const { reset } = useProgress();

  function restart() {
    reset();
    navigate("/open");
  }

  return (
    <main className="page-in">
      <Backdrop name="open-scene" top={168} height={827} focus="50% 20%" />
      <Art name="open-wave" at={[-16, -49, 457, 392]} stretch />
      <Text as="h1" at={[23, 106, 398, 143]} size={53} color="#e9f2fd">סיימתם בהצלחה את הלומדה!</Text>
      <Text at={[0, 243, 437, 55]} size={20} color="#fbfcff">תזונה כחלק מהטיפול</Text>
      <Tap at={[73, 662, 294, 65]} className="pill-button" onClick={restart}>להתחלה מחדש</Tap>
      <Box at={[28, 802, 387, 139]} style={{ background: "#fff", borderRadius: 11 }} />
      <Box at={[40, 816, 364, 113]} style={{ background: "#ebf2fd", borderRadius: 14 }} />
      <Text as="h2" at={[81, 813, 295, 65]} size={31} color="#2a5277">אודות</Text>
      <Text at={[54, 855, 345, 65]} size={19} color="#2a5277">מערך התזונה, ענף ברה״צ - גרסה 1/1/27</Text>
      <FullScreenButton at={[376, 16, 46, 46]} light />
    </main>
  );
}

export default EndScreen;
