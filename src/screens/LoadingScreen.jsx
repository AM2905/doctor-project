import { useNavigate } from "react-router-dom";
import stethoscope from "../assets/stethoscope.svg";
import "../css/LoadingScreen.css";

function LoadingScreen() {
  const navigate = useNavigate();

  // The whole screen is one button: a click anywhere moves to the next screen.
  return (
    <button
      type="button"
      className="loading-screen"
      onClick={() => navigate("/open")}
    >
      <img className="loading-screen__icon" src={stethoscope} alt="" />
      <span className="loading-screen__text">טוענים את הלומדה...</span>
    </button>
  );
}

export default LoadingScreen;
