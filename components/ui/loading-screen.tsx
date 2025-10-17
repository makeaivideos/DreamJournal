import React from "react";

export default function LoadingScreen() {
  return (
    <div className="loading-screen w-full h-screen bg-black text-white overflow-hidden relative">
      <div className="stars" />
      <div className="stars-highlights" />
      <div className="planets">
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
      </div>

      <h1 className="heading text-center text-6xl font-bold tracking-widest">DREAM JOURNAL</h1>

      <div className="planets-2" />

      <div className="startails" />

      <div className="scene">
        <div className="sun" />
        <div className="planet" />
        <div className="planet-2" />
        <div className="planet-3" />
        <div className="planet-4" />
      </div>

      <button id="audiobutton" className="audio-icon-button absolute bottom-8 right-8 z-50">Play</button>
      <audio id="audio" loop src="https://assets.codepen.io/907471/cosmic_dreams.mp3" />
      <div className="highlight" />
      <div className="color-filter" />
      <svg className="filter" xmlns="http://www.w3.org/2000/svg">
        <filter id="stars">
          <feTurbulence baseFrequency="0.275" />
          <feColorMatrix values="0 0 0 9 -5
                                     0 0 0 9 -4
                                     0 0 0 9 -5
                                     0 0 0 0 1" />
        </filter>
        <filter id="stars-highlights">
          <feTurbulence baseFrequency="0.675" />
          <feColorMatrix values="0 0 0 9 -5
                                     0 0 0 9 -4
                                     0 0 0 9 -5
                                     0 0 0 0 1" />
        </filter>
      </svg>
      <script
        dangerouslySetInnerHTML={{
          __html: `(function(){ try{ const btn = document.getElementById('audiobutton'); const audio = document.getElementById('audio'); if(btn && audio){ btn.addEventListener('click', ()=>{ // @ts-ignore
            if(audio.paused){ // @ts-ignore
              audio.play(); } else { // @tsignore
              audio.pause(); } }); } } catch(e){ console.warn(e); } })();`,
        }}
      />
    </div>
  );
}