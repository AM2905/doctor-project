import art from "./components/art";
import phoneMp4 from "./assets/video/phone-answer.mp4";
import phoneWebm from "./assets/video/phone-answer.webm";
import { motionTime } from "./motion";

const SHORTEST = 1500; // the spinning stethoscope is shown at least this long
const LONGEST = 30000; // on a very slow connection, start anyway

const keep = []; // holds the pictures, so the browser does not drop them
let phoneVideo = null;

function loadPicture(url) {
  const picture = new Image();
  picture.src = url;
  keep.push(picture);
  return picture.decode();
}

async function loadVideo() {
  const canPlayMp4 = document.createElement("video").canPlayType('video/mp4; codecs="avc1.42E01E"');
  phoneVideo = canPlayMp4 ? phoneMp4 : phoneWebm;
  const response = await fetch(phoneVideo);
  if (response.ok) phoneVideo = URL.createObjectURL(await response.blob());
}

const wait = (milliseconds) => new Promise((done) => setTimeout(done, milliseconds));

let loading = null;

// Loads every picture, the font and the phone video once.
export function preload() {
  loading ??= Promise.all([
    wait(motionTime(SHORTEST)),
    Promise.race([
      wait(LONGEST),
      Promise.allSettled([
        ...Object.values(art).map(loadPicture),
        document.fonts.load('20px "Yarden AlefAlefAlef"', "א"),
        loadVideo(),
      ]),
    ]),
  ]);
  return loading;
}

export const getPhoneVideo = () => phoneVideo ?? phoneMp4;
