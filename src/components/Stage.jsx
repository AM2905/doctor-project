import { useEffect, useState } from "react";
import { STAGE_HEIGHT, STAGE_WIDTH } from "../stageSize";

const WIDEST = 1.45; // on tablets and computers the stage stops growing here
const TALLEST = 1.08;

// The stage always fills the phone. The height of the Figma screen fits the
// height of the phone, and the stage becomes wider when the phone is wider:
//   --k  how much wider the stage is than in Figma (positions and widths)
//   --f  how much larger the text is
//   --g  how much larger groups of pictures are
function measure() {
  const { innerWidth, innerHeight } = window;
  const scale = Math.min(innerWidth / STAGE_WIDTH, innerHeight / STAGE_HEIGHT);
  const width = Math.min(innerWidth / scale, STAGE_WIDTH * WIDEST);
  // Phones that are even taller than the design get a slightly taller stage.
  const scaleY = Math.min(innerHeight / STAGE_HEIGHT, scale * TALLEST);
  return { width, scale, scaleY, k: width / STAGE_WIDTH };
}

function Stage({ children }) {
  const [size, setSize] = useState(measure);
  const { width, scale, scaleY, k } = size;

  useEffect(() => {
    const update = () => setSize(measure());
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <div className="stage-frame" style={{ width: width * scale, height: STAGE_HEIGHT * scaleY }}>
      <div
        className="stage"
        style={{
          width,
          transform: `scale(${scale}, ${scaleY})`,
          "--k": k,
          "--f": `calc(var(--text) * ${Math.min(1.12, Math.sqrt(k))})`,
          "--g": Math.min(1.2, k),
        }}
      >
        {children}
      </div>
    </div>
  );
}

export default Stage;
