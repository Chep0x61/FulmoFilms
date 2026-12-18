import { Route, Routes } from "react-router-dom";
import Home from "./Pages/Home";
import Film from "./Pages/Film";
import Commercial from "./Pages/Commercial";
import Projects from "./Pages/Projects";
import Music from "./Pages/Music";
import Photo from "./Pages/Photo";
import Services from "./Pages/Services";
import CV from "./Pages/CV";
import NotFound from "./Pages/NotFound";
import ColorBends from "./Components/ColorBends";
import Preloader from "./Components/Preloader";
import "./App.css";


const App = () => {
  return (
    <div className="app-shell">
      <Preloader />
      <ColorBends
        className="app-color-bends"
        colors={["#F97316"]}
        rotation={90}
        speed={0.20 }
        scale={3}
        frequency={1}
        warpStrength={1}
        mouseInfluence={0.1}
        noise={0.2}
        parallax={2}
        iterations={2}
        intensity={1.2}
        bandWidth={4.5}
        transparent
        autoRotate={-3}
      />
      <main className="app-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/film" element={<Film />} />
          <Route path="/commercial" element={<Commercial />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/musicvideo" element={<Music />} />
          <Route path="/photography" element={<Photo />} />
          <Route path="/services" element={<Services />} />
          <Route path="/cv" element={<CV />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
};

export default App;