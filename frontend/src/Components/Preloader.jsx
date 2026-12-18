import { useEffect, useState } from "react";
import "./Preloader.css";

const DISPLAY_TIME = 3000;
const REVEAL_TIME = 800;

const Preloader = () => {
  const [leaving, setLeaving] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const revealTimer = window.setTimeout(() => setLeaving(true), DISPLAY_TIME);
    const removeTimer = window.setTimeout(() => setVisible(false), DISPLAY_TIME + REVEAL_TIME);

    return () => {
      window.clearTimeout(revealTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className={`preloader ${leaving ? "preloader--leaving" : ""}`} aria-label="Loading Fulmo Films">
      <video
        className="preloader-video"
        src="/animations/ff.mp4"
        autoPlay
        muted
        playsInline
        aria-hidden="true"
      />
    </div>
  );
};

export default Preloader;