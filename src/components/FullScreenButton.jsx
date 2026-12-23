import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { CloseButton, Modal, Tap, Text } from "./basics";

const page = document.documentElement;
const request = page.requestFullscreen ?? page.webkitRequestFullscreen;
const exit = document.exitFullscreen ?? document.webkitExitFullscreen;
const allowed = Boolean(request && (document.fullscreenEnabled ?? document.webkitFullscreenEnabled));
const isPhoneOfApple = /iPhone|iPod/.test(navigator.userAgent);
// Opened from the home screen, the course already has the whole screen.
const isInstalled = navigator.standalone === true || window.matchMedia("(display-mode: standalone)").matches;

const current = () => Boolean(document.fullscreenElement ?? document.webkitFullscreenElement);

const ENTER = "M15 20v-5h5M28 15h5v5M33 28v5h-5M20 33h-5v-5";
const LEAVE = "M20 15v5h-5M33 20h-5v-5M28 33v-5h5M15 28h5v5";

// Enters full screen, and leaves it on the next press.
function FullScreenButton({ at, light }) {
  const [full, setFull] = useState(current);
  const [helping, setHelping] = useState(false);

  useEffect(() => {
    const update = () => setFull(current());
    document.addEventListener("fullscreenchange", update);
    document.addEventListener("webkitfullscreenchange", update);
    return () => {
      document.removeEventListener("fullscreenchange", update);
      document.removeEventListener("webkitfullscreenchange", update);
    };
  }, []);

  if (isInstalled || (!allowed && !isPhoneOfApple)) return null;

  async function toggle() {
    if (!allowed) {
      setHelping(true);
      return;
    }
    try {
      await (current() ? exit.call(document) : request.call(page));
    } catch {
      // The browser refused, so the course simply stays as it is.
    }
  }

  return (
    <>
      <Tap at={at} keep label={full ? "יציאה ממסך מלא" : "מסך מלא"} className={`round full-screen ${light ? "full-screen--light" : ""}`} onClick={toggle}>
        <svg viewBox="0 0 48 48" width="100%" height="100%" aria-hidden="true">
          <circle cx="24" cy="24" r="21.5" />
          <path d={full ? LEAVE : ENTER} />
        </svg>
      </Tap>
      {helping && createPortal(<HomeScreenHelp onClose={() => setHelping(false)} />, document.querySelector(".stage"))}
    </>
  );
}

// iPhones without full screen in the browser can open the course as an app.
function HomeScreenHelp({ onClose }) {
  return (
    <Modal at={[30, 250, 379, 470]} label="מסך מלא באייפון" onClose={onClose}>
      <CloseButton at={[46, 268, 40, 40]} onClick={onClose} />
      <Text as="h1" at={[50, 312, 339, 50]} size={27} color="#2a5277">מסך מלא באייפון</Text>
      <Text at={[54, 366, 331, 70]} size={20} color="#263e53">
        כדי לראות את הלומדה במסך מלא, הוסיפו אותה למסך הבית:
      </Text>
      <Text at={[60, 440, 319, 190]} size={20} color="#263e53" align="start">
        {"1. לחצו על כפתור השיתוף של הדפדפן (לפעמים הוא בתוך תפריט שלוש הנקודות)\n2. בחרו \"הוספה למסך הבית\"\n3. פתחו את הלומדה מהסמל החדש"}
      </Text>
      <Text at={[54, 640, 331, 60]} size={18} color="#2a5277">כדי לצאת, חזרו ללומדה בדפדפן</Text>
    </Modal>
  );
}

export default FullScreenButton;
