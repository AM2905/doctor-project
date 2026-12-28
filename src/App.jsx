import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Stage from "./components/Stage.jsx";
import ProgressProvider from "./components/ProgressProvider.jsx";
import { EntranceScreen, LoadingScreen, OpenScreen } from "./screens/Opening.jsx";
import Intro from "./screens/Intro.jsx";
import Menu from "./screens/Menu.jsx";
import WhenToRefer from "./screens/WhenToRefer.jsx";
import Evaluation from "./screens/Evaluation.jsx";
import HowToRefer from "./screens/HowToRefer.jsx";
import RedFlags from "./screens/RedFlags.jsx";
import Contacts from "./screens/Contacts.jsx";
import Practice from "./screens/Practice.jsx";
import EndScreen from "./screens/EndScreen.jsx";
import { openNewVersion } from "./newVersion";
import { preload } from "./preload";
import "./css/App.css";
import "./css/courseware.css";
import "./css/motion.css";

function App() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    Promise.all([openNewVersion(), preload()]).then(([reloading]) => {
      if (!reloading) setReady(true);
    });
  }, []);

  if (!ready) {
    return (
      <Stage>
        <LoadingScreen />
      </Stage>
    );
  }

  return (
    <ProgressProvider>
      <Stage>
        <Routes>
          <Route path="/open" element={<OpenScreen />} />
          <Route path="/entrance" element={<EntranceScreen />} />
          <Route path="/intro/:step" element={<Intro />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/when-to-refer" element={<WhenToRefer />} />
          <Route path="/evaluation" element={<Evaluation />} />
          <Route path="/how-to-refer" element={<HowToRefer />} />
          <Route path="/red-flags" element={<RedFlags />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path="/practice" element={<Practice />} />
          <Route path="/end" element={<EndScreen />} />
          <Route path="*" element={<Navigate to="/open" replace />} />
        </Routes>
      </Stage>
    </ProgressProvider>
  );
}

export default App;
