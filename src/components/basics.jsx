import art from "./art";
import boxes from "../data/artBoxes.json";
import { onBackground } from "../onBackground";

// `at` is [x, y, width, height], copied from the Figma frame.
function place([left, top, width, height], rotate) {
  return {
    left,
    top,
    width,
    height,
    transform: rotate ? `rotate(${rotate}deg)` : undefined,
  };
}

export function Box({ at, rotate, className = "", style, children, ...rest }) {
  return (
    <div
      className={`abs ${className}`}
      style={{ ...place(at, rotate), ...style }}
      {...rest}
    >
      {children}
    </div>
  );
}

export function Text({ at, size, color, rotate, align = "center", as = "p", style, children }) {
  const Tag = as;
  return (
    <Tag
      className={`abs text text--${align}`}
      style={{ ...place(at, rotate), fontSize: size, color, ...style }}
    >
      <span>{children}</span>
    </Tag>
  );
}

// Shows a picture from src/assets/art. Without `at`, it goes to its own place
// in the Figma frame, which is stored in artBoxes.json. `move` shifts it.
export function Art({ name, at = boxes[name], move = [0, 0], rotate, fit = "fill", alt = "", className = "", style }) {
  const [x, y, w, h] = at;
  return (
    <img
      className={`abs ${className}`}
      src={art[name]}
      alt={alt}
      draggable="false"
      style={{ ...place([x + move[0], y + move[1], w, h], rotate), objectFit: fit, ...style }}
    />
  );
}

export function Tap({ at, label, onClick, disabled, rotate, className = "", style, children, ...rest }) {
  return (
    <button
      type="button"
      className={`abs tap ${className}`}
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      style={{ ...place(at, rotate), ...style }}
      {...rest}
    >
      {children}
    </button>
  );
}

export function Check({ at }) {
  return <Art name="icon-check" at={at} className="check" />;
}

export function NavyButton({ at = [18, 912, 165, 57], size = 28, onClick, children }) {
  return (
    <Tap at={at} className="navy-button" style={{ fontSize: size }} onClick={onClick}>
      {children}
    </Tap>
  );
}

// `to` is the side the arrow points to. In Hebrew, right goes back.
export function ArrowButton({ at = [362, 910, 64, 64], to = "right", label, onClick, className = "" }) {
  return (
    <Tap at={at} className={`round ${className}`} label={label ?? (to === "right" ? "חזרה" : "הבא")} onClick={onClick}>
      <Art name="arrow-circle" at={[0, 0, at[2], at[3]]} rotate={to === "right" ? 0 : 180} />
    </Tap>
  );
}

export function CloseButton({ at, onClick }) {
  return (
    <Tap at={at} label="סגירה" className="round" onClick={onClick}>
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
  return <Art name="corridor" at={[-78, -14, 563, 1000]} style={{ opacity: 0.69 }} />;
}

export function Wood() {
  return <div className="abs wood" style={{ backgroundImage: `url(${art.wood})` }} />;
}

export function Bulb({ at }) {
  return <Art name="icon-bulb" at={at} />;
}
