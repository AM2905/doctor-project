import { Routes, Route } from "react-router-dom";
import LoadingScreen from "./screens/LoadingScreen.jsx";
import OpenScreen from "./screens/OpenScreen.jsx";
import "./css/App.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LoadingScreen />} />
      <Route path="/open" element={<OpenScreen />} />
    </Routes>
  );
}

export default App;
