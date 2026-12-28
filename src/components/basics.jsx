import art from "./art";
import boxes from "../data/artBoxes.json";
import { onBackground } from "../onBackground";

// `at` is [x, y, width, height], copied from the Figma frame. The stage can be
// wider than in Figma (--k), so positions and widths grow with it. With `keep`,
// the size stays as it is and only the middle moves. Everything inside a kept
// box also keeps its own measurements.
function place([left, top, width, height], rotate, keep) {
  return {
    left: keep ? `calc(var(--k) * ${left + width / 2}px - ${width / 2}px)` : wide(left),
    top,
    width: keep ? width : wide(width),
    height,
    transform: rotate ? `rotate(${rotate}deg)` : undefined,
  };
}

const wide = (pixels) => `calc(var(--k) * ${pixels}px)`;
const letters = (pixels) => (pixels ? `calc(var(--f) * ${pixels}px)` : undefined);

export function Box({ at, rotate, keep, className = "", style, children, ...rest }) {
  return (
    <div
      className={`abs ${keep ? "keep" : ""} ${className}`}
      style={{ ...place(at, rotate, keep), ...style }}
      {...rest}
    >
      {children}
    </div>
  );
}

// Pictures that belong together. They keep their places next to each other,
// and with `grow` the whole group becomes larger on a wide stage.
export function Group({ grow, center = 493, className = "", children }) {
  return (
    <Box at={[0, 0, 439, 986]} keep className={`group ${grow ? "group--grow" : ""} ${className}`} style={{ transformOrigin: `50% ${center}px` }}>
      {children}
    </Box>
  );
}

// A background picture that always covers the full width.
export function Backdrop({ name, top = 0, height = 986, focus = "50% 50%", className = "" }) {
  return <img className={`abs backdrop ${className}`} src={art[name]} alt="" draggable="false" style={{ top, height, objectPosition: focus }} />;
}

// The blue light behind something that should be pressed. It is a ready-made
// picture that only fades in and out, because phones do that reliably.
export function Halo({ name, size: [width, height] }) {
  return <Art name={`halo-${name}`} at={[-30, -30, width + 60, height + 60]} className="halo" />;
}

export function Text({ at, size, color, rotate, align = "center", as = "p", style, children }) {
  const Tag = as;
  return (
    <Tag
      className={`abs text text--${align}`}
      style={{ ...place(at, rotate), fontSize: letters(size), color, ...style }}
    >
      <span>{children}</span>
    </Tag>
  );
}

// Shows a picture from src/assets/art. Without `at`, it goes to its own place
// in the Figma frame, which is stored in artBoxes.json. `move` shifts it, and
// `stretch` makes it wider together with the stage.
export function Art({ name, at = boxes[name], move = [0, 0], rotate, fit = "fill", alt = "", stretch, className = "", style }) {
  const [x, y, w, h] = at;
  return (
    <img
      className={`abs ${className}`}
      src={art[name]}
      alt={alt}
      draggable="false"
      decoding="sync"
      style={{ ...place([x + move[0], y + move[1], w, h], rotate, !stretch), objectFit: fit, ...style }}
    />
  );
}

export function Tap({ at, label, onClick, disabled, rotate, keep, className = "", style, children, ...rest }) {
  return (
    <button
      type="button"
      className={`abs tap ${keep ? "keep" : ""} ${className}`}
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      style={{ ...place(at, rotate, keep), ...style }}
      {...rest}
    >
      {children}
    </button>
  );
}

// Like Tap, but opens an address in a new tab.
export function LinkTap({ at, href, style, children }) {
  return (
    <a className="abs tap" href={href} target="_blank" rel="noreferrer" style={{ ...place(at), ...style }}>
      {children}
    </a>
  );
}

export function Check({ at }) {
  return <Art name="icon-check" at={at} className="check" />;
}

export function NavyButton({ at = [18, 912, 165, 57], size = 28, onClick, children }) {
  return (
    <Tap at={at} className="navy-button" style={{ fontSize: letters(size) }} onClick={onClick}>
      {children}
    </Tap>
  );
}

// `to` is the side the arrow points to. In Hebrew, right goes back.
export function ArrowButton({ at = [362, 910, 64, 64], to = "right", label, onClick, className = "" }) {
  return (
    <Tap at={at} keep className={`round ${className}`} label={label ?? (to === "right" ? "חזרה" : "הבא")} onClick={onClick}>
      <Art name="arrow-circle" at={[0, 0, at[2], at[3]]} rotate={to === "right" ? 0 : 180} />
    </Tap>
  );
}

export function CloseButton({ at, onClick }) {
  return (
    <Tap at={at} keep label="סגירה" className="round" onClick={onClick}>
      <Art name="icon-close" at={[0, 0, at[2], at[3]]} />
    </Tap>
  );
}

export function Modal({ at, shade = "rgb(42 82 119 / 77%)", children, label, onClose }) {
  return (
    <div className="abs modal" role="dialog" aria-modal="true" aria-label={label} style={{ background: shade }}>
      <div className="abs modal__content" onClick={onBackground(onClose)}>
        <Box at={at} className="modal__panel" />
        {children}
      </div>
    </div>
  );
}

export function Corridor() {
  return <Backdrop name="corridor" focus="50% 60%" />;
}

export function Wood() {
  return <div className="abs wood" style={{ backgroundImage: `url(${art.wood})` }} />;
}

export function Bulb({ at }) {
  return <Art name="icon-bulb" at={at} />;
}
