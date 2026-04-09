import React, { useState, useRef, useEffect } from "react";
import Globe from 'react-globe.gl';
import { Songs } from "../constants/index.js";

const About = () => {
  const [hasCopied, setHasCopied] = useState(false);
  const [play, setPlay] = useState(false);
  const [selectedSongIndex, setSelectedSongIndex] = useState(0);

  const audioRef = useRef(null);
  const currentSong = Songs[selectedSongIndex];
  const SongsCount = Songs.length;

  const handleCopy = () => {
    navigator.clipboard.writeText('gabriel.saintlouis99@gmail.com');
    setHasCopied(true);
  const handleCopy = () => {
    navigator.clipboard.writeText('gabriel.saintlouis99@gmail.com');
    setHasCopied(true);
    setTimeout(() => setHasCopied(false), 2000);
  };
    setPlay(true);
    setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.load();
        audioRef.current.play().catch((err) => console.warn("Manual play blocked:", err));
      }
    }, 0);
  };

  const handleStop = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setPlay(false);
  };

  const handleNavigation = (direction) => {
    setSelectedSongIndex((prevIndex) => {
      if (direction === "previous") {
        return prevIndex === 0 ? SongsCount - 1 : prevIndex - 1;
      } else {
        return prevIndex === SongsCount - 1 ? 0 : prevIndex + 1;
      }
    });
  };

  useEffect(() => {
    if (audioRef.current && play) {
      audioRef.current.load();
      audioRef.current.play().catch((err) => console.warn("Autoplay blocked:", err));
    }
  }, [selectedSongIndex]);

  return (
    <section className="c-space my-20" id="about">
      <div className="grid xl:grid-cols-3 xl:grid-rows-6 md:grid-cols-2 grid-cols-1 gap-5 h-full">
        <div className="col-span-1 xl:row-span-3">
          <div className="grid-container">
            <img src="assets/hello.gif" alt="grid-1" className="w-full sm:h-[276px] h-fit object-contain" />
            <div>
              <p className="grid-headtext">Bonjour <span className="waving-hand">👋</span></p>
              <p className="grid-subtext">Je suis Gabriel Saint-Louis, passionné par le développement informatique.</p>
            </div>
          </div>
        </div>

        <div className="col-span-1 xl:row-span-3">
          <div className="grid-container">
            <img src="assets/grid-2.png" alt="grid-2" className="w-full sm:h-[276px] h-fit object-contain" />
            <div>
              <p className="grid-headtext">Tech Stack</p>
              <p className="grid-subtext">Je maîtrise une large palette de langages et frameworks pour répondre à vos besoins</p>
            </div>
          </div>
        </div>

        <div className="col-span-1 xl:row-span-4">
          <div className="grid-container">
            <div className="rounded-3xl w-full sm:h-[326px] h-fit flex justify-center items-center">
              <Globe
                height={326}
                width={326}
                backgroundColor="rgba(0, 0, 0, 0)"
                backgroundImageOpacity={0.5}
                showAtmosphere
                showGraticules
                globeImageUrl="//unpkg.com/three-globe/example/img/earth-night.jpg"
                bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
                labelsData={[{ lat: 40, lng: -100, text: 'Paris, France', color: 'white', size: 15 }]}
              />
            </div>
            <div>
              <p className="grid-headtext">Disponible et flexible pour vos projets</p>
              <p className="grid-subtext">Basé en région parisienne, je travaille en remote ou sur site selon vos besoins.</p><br />
              <button onClick={handlePlay} className="w-full mt-10 bg-white text-black py-2 px-4 rounded-xl font-bold">Musique ?</button>
            </div>
          </div>
        </div>

        <div className="xl:col-span-2 xl:row-span-3">
          <div className="grid-container">
            <img src="assets/grid3.png" alt="grid-3" className="w-full sm:h-[266px] h-fit object-contain" />
            <div>
              <p className="grid-headtext">Ma passion pour le développement</p>
              <p className="grid-subtext">Je transforme vos idées en solutions digitales performantes. Chaque projet est une opportunité de créer quelque chose d'unique et d'impactant.</p>
            </div>
          </div>
        </div>

        <div className="xl:col-span-1 xl:row-span-2">
          <div className="grid-container">
            <img src="assets/grid4.png" alt="grid-4" className="w-full md:h-[126px] sm:h-[276px] h-fit object-cover sm:object-top" />
            <div className="space-y-2">
              <p className="grid-subtext text-center">Contactez moi</p>
              <div className="copy-container" onClick={handleCopy}>
                <img src={hasCopied ? 'assets/tick.svg' : 'assets/copy.svg'} alt="copy" />
                <p className="lg:text-2xl md:text-xl font-medium text-gray_gradient text-white">Copier mon mail</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={play ? "fixed bottom-6 right-6 w-64 h-64 sm:w-96 sm:h-96 bg-black border border-white rounded-lg z-50 text-white sm:text-2xl text-base" : "hidden"}>
        <div className="sm:py-10 py-5 sm:px-5 px-2.5 flex flex-col items-center justify-center">
          <img src="/assets/nujabes.png" alt="Nujabes" className="sm:h-44 h-20 mb-4 rotate" />
          <p className="font-bold text-white text-center">{currentSong.name}</p>
          <div className="flex justify-between sm:gap-32 gap-10 items-center mt-7">
            <button className="arrow-btn" onClick={() => handleNavigation("previous")}>
              <img src="/assets/left-arrow.png" alt="Left Arrow" className="w-4 h-4" />
            </button>
            <button className="arrow-btn" onClick={handleStop}>
              <img src="/assets/stop.png" className="h-4" />
            </button>
            <button className="arrow-btn" onClick={() => handleNavigation("next")}>
              <img src="/assets/right-arrow.png" alt="Right Arrow" className="w-4 h-4" />
            </button>
          </div>
          <audio ref={audioRef} controls loop className="hidden">
            <source src={currentSong.song} type="audio/mp3" />
          </audio>
        </div>
      </div>
    </section>
  );
};

export default About;
