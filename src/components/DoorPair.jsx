import art from "./art";

const wide = (pixels) => `calc(var(--k) * ${pixels}px)`;

// Cuts a picture down the middle and swings both halves open, like doors.
// `picture` is where the whole picture sits, `at` is the part that opens.
function DoorPair({ name, picture, at, className = "" }) {
  const [left, top, width, height] = at;
  const half = (side) => ({
    left: side === "left" ? 0 : "50%",
    width: "50%",
    height,
    backgroundImage: `url(${art[name]})`,
    backgroundSize: `${wide(picture[2])} ${picture[3]}px`,
    backgroundPosition: `${wide(picture[0] - left - (side === "left" ? 0 : width / 2))} ${picture[1] - top}px`,
  });
  return (
    <div className={`abs doors ${className}`} style={{ left: wide(left), top, width: wide(width), height }} aria-hidden="true">
      <div className="abs door door--left" style={half("left")} />
      <div className="abs door door--right" style={half("right")} />
    </div>
  );
}

export default DoorPair;
