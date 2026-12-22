import { useEffect, useState } from "react";

// Every screen in Figma is 439 x 986. The stage keeps those measurements and
// scales the whole screen to fit the device, so positions match the design.
export const STAGE_WIDTH = 439;
export const STAGE_HEIGHT = 986;

function getScale() {
  return Math.min(
    window.innerWidth / STAGE_WIDTH,
    window.innerHeight / STAGE_HEIGHT
  );
}

function Stage({ children }) {
  const [scale, setScale] = useState(getScale);

  useEffect(() => {
    const update = () => setScale(getScale());
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <div
      className="stage-frame"
      style={{ width: STAGE_WIDTH * scale, height: STAGE_HEIGHT * scale }}
    >
      <div className="stage" style={{ transform: `scale(${scale})` }}>
        {children}
      </div>
    </div>
  );
}

export default Stage;
