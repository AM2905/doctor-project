import art from "./art";
import boxes from "../data/artBoxes.json";
import { Box } from "./basics";

// Where the head meets the body in each picture, in percent: [across, down].
const NECKS = {
  doctor: [42, 16.5],
  "doctor-idea": [46, 30],
  "doctor-think": [42, 29],
  patient: [52, 40],
  "patient-2": [54, 37],
  "patient-3": [49, 42],
  "patient-4": [48, 42],
  "case-patient": [51, 41],
  "person-vegan": [50, 45],
  "person-celiac": [50, 45],
  "person-fighter": [50, 45],
  "person-allergy": [50, 45],
  "person-haredi": [50, 47],
};

// A soldier who breathes and moves the head a little. The picture is used
// twice, so that the head can move on its own.
function Person({ name, at = boxes[name], move = [0, 0], className = "", style }) {
  const [x, y, width, height] = at;
  const [across, down] = NECKS[name];
  return (
    <Box
      at={[x + move[0], y + move[1], width, height]}
      keep
      className={`person ${className}`}
      style={{ "--across": `${across}%`, "--neck": `${down}%`, ...style }}
    >
      <img className="abs person__part person__body" src={art[name]} alt="" draggable="false" />
      <img className="abs person__part person__head" src={art[name]} alt="" draggable="false" />
    </Box>
  );
}

export default Person;
