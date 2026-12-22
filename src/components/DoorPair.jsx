import art from "./art";

// Cuts a picture down the middle and swings both halves open, like doors.
// `picture` is where the whole picture sits, `at` is the part that opens.
function DoorPair({ name, picture, at, className = "" }) {
  const [left, top, width, height] = at;
  const half = (side) => ({
    left: side === "left" ? 0 : width / 2,
    width: width / 2,
    height,
    backgroundImage: `url(${art[name]})`,
    backgroundSize: `${picture[2]}px ${picture[3]}px`,
    backgroundPosition: `${picture[0] - left - (side === "left" ? 0 : width / 2)}px ${picture[1] - top}px`,
  });
  return (
    <div className={`abs doors ${className}`} style={{ left, top, width, height }} aria-hidden="true">
      <div className="abs door door--left" style={half("left")} />
      <div className="abs door door--right" style={half("right")} />
    </div>
  );
}

export default DoorPair;
