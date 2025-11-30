import React, { useState, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

// Remplacez le chemin par votre mp4 de transition
const TRANSITION_VIDEO = "/assets/transition.mp4";
const TRANSITION_SOUND = "/assets/zawa.mp3";

const RouteTransition = ({ children }) => {
  const location = useLocation();
  const prevPathname = useRef(location.pathname);
  const [showTransition, setShowTransition] = useState(false);
  const [displayChildren, setDisplayChildren] = useState(children);

  useEffect(() => {
    if (location.pathname !== prevPathname.current) {
      setShowTransition(true);
      // Joue le son
      const audio = new window.Audio(TRANSITION_SOUND);
      audio.play();
      const timeout = setTimeout(() => {
        setShowTransition(false);
        setDisplayChildren(children);
        prevPathname.current = location.pathname;
      }, 1500); // Durée de la vidéo en ms
      return () => {
        clearTimeout(timeout);
        audio.pause();
        audio.currentTime = 0;
      };
    } else {
      setDisplayChildren(children);
    }
    // eslint-disable-next-line
  }, [location.pathname]);

  return (
    <>
      {showTransition && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black bg-opacity-80 transition-gif-fade">
          <video
            src={TRANSITION_VIDEO}
            autoPlay
            muted={false}
            playsInline
            className="absolute top-0 left-0 w-[100vw] h-[100vh] object-cover"
            style={{ pointerEvents: 'none' }}
          />
        </div>
      )}
      <div style={{ opacity: showTransition ? 0 : 1, transition: 'opacity 0.3s' }}>
        {displayChildren}
      </div>
    </>
  );
};

export default RouteTransition;
