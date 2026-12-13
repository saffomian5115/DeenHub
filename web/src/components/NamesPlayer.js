"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import NameCard from "./cards/NameCard";
import ViewToggle from "./ViewToggle";

const hasAudio = (name) => typeof name?.audioStart === "number" && typeof name?.audioEnd === "number";

const clock = (seconds) => {
  const t = Math.max(0, Math.floor(seconds));
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
};

/**
 * "Play" button: current naam se aakhir tak lagataar.
 * Neeche kisi card pe click: sirf usi naam ka audio.
 */
export default function NamesPlayer({ names }) {
  const timed = names.filter(hasAudio);
  const first = timed.length ? timed[0].audioStart : 0;
  const end = timed.length ? Math.max(...timed.map((n) => n.audioEnd)) : 0;

  const [index, setIndex] = useState(0);
  const [time, setTime] = useState(first);
  const [playing, setPlaying] = useState(false);

  const audioRef = useRef(null);
  const frame = useRef(0);
  const indexRef = useRef(0);
  const playingRef = useRef(false);
  const stopAt = useRef(null); // sirf aik naam chalana ho to us ka end
  const broken = useRef(false); // audio na chale to slides apni ghari se chalti hain
  const virtualStart = useRef(0);

  const now = () => (broken.current ? (performance.now() - virtualStart.current) / 1000 : audioRef.current.currentTime);

  const show = useCallback((i) => {
    indexRef.current = i;
    setIndex(i);
  }, []);

  const seek = useCallback((seconds) => {
    virtualStart.current = performance.now() - seconds * 1000;
    if (!broken.current && audioRef.current) audioRef.current.currentTime = seconds;
    setTime(seconds);
  }, []);

  const stop = useCallback(() => {
    playingRef.current = false;
    stopAt.current = null;
    setPlaying(false);
    cancelAnimationFrame(frame.current);
    audioRef.current?.pause();
  }, []);

  function tick() {
    if (!playingRef.current) return;
    const t = now();
    if (t >= (stopAt.current ?? end)) {
      const single = stopAt.current !== null;
      stop();
      if (!single) setTime(end); // aakhri naam screen pe rehta hai
      return;
    }
    // Aik naam wali mode me screen wahi naam dikhati rahe
    if (stopAt.current === null) {
      let current = indexRef.current;
      // 0.05: seek ke baad time zara pehle aa sakta hai
      names.forEach((n, i) => {
        if (hasAudio(n) && t + 0.05 >= n.audioStart) current = i;
      });
      if (current !== indexRef.current) show(current);
    }
    setTime(t);
    frame.current = requestAnimationFrame(tick);
  }

  function start() {
    playingRef.current = true;
    setPlaying(true);
    if (!broken.current) {
      audioRef.current.play().catch((error) => {
        if (error.name === "AbortError") return; // foran pause dabaya gaya
        console.warn("Audio nahi chali, sirf slides chalengi:", error);
        broken.current = true;
        virtualStart.current = performance.now() - names[indexRef.current].audioStart * 1000;
      });
    }
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(tick);
  }

  function toggle() {
    if (playingRef.current) return stop();
    let name = names[indexRef.current];
    const finished = time >= end - 0.15;
    if (finished) {
      show(0);
      name = names[0];
    }
    if (!hasAudio(name)) return;
    const t = broken.current ? time : audioRef.current.currentTime;
    // Beech me pause kiya tha to wahin se, warna is naam ke shuru se (intro skip)
    seek(finished || t < name.audioStart || t >= name.audioEnd ? name.audioStart : t);
    start();
  }

  function go(target) {
    const i = Math.max(0, Math.min(names.length - 1, target));
    stopAt.current = null;
    show(i);
    if (hasAudio(names[i])) seek(names[i].audioStart);
    else stop();
  }

  function playOne(name) {
    stop();
    const i = names.findIndex((n) => n.number === name.number);
    show(i);
    if (!hasAudio(name)) return;
    seek(name.audioStart);
    stopAt.current = name.audioEnd;
    start();
  }

  useEffect(() => {
    const audio = audioRef.current;
    audio.volume = 0.8;
    if (audio.error) broken.current = true; // page load hone se pehle hi fail

    // /names#name-5 se aaye to wahi naam dikhao
    const match = window.location.hash.match(/^#name-(\d+)$/);
    const i = match ? names.findIndex((n) => n.number === Number(match[1])) : -1;
    if (i >= 0) {
      show(i);
      if (hasAudio(names[i])) seek(names[i].audioStart);
    }

    return () => {
      playingRef.current = false;
      cancelAnimationFrame(frame.current);
      audio.pause();
    };
  }, [names, show, seek]);

  // Keyboard: arrows se naam badlo, Space se play / pause
  const keys = useRef(null);
  useEffect(() => {
    keys.current = { go, toggle };
  });
  useEffect(() => {
    const onKey = (event) => {
      const tag = event.target.tagName;
      if (["INPUT", "SELECT", "TEXTAREA"].includes(tag)) return;
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault();
        keys.current.go(indexRef.current + (event.key === "ArrowRight" ? 1 : -1));
      } else if (event.code === "Space" && !["BUTTON", "A"].includes(tag)) {
        event.preventDefault();
        keys.current.toggle();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const name = names[index] ?? names[0];
  const percent = end > first ? Math.max(0, Math.min(100, ((time - first) / (end - first)) * 100)) : 0;

  return (
    <>
      <section className="mx-auto max-w-2xl">
        <div aria-live="polite">
          <div key={name.number} className="card name-hero in">
            <p className="muted">{index + 1} / {names.length}</p>
            <p className="arabic" lang="ar">{name.arabic}</p>
            <p className="roman">{name.roman}</p>
            <p className="urdu lang-ur" lang="ur">{name.urdu}</p>
            <p className="english lang-en">{name.english}</p>
          </div>
        </div>

        <div className="progress mt-5"><div style={{ width: `${percent}%` }} /></div>
        <p className="muted my-2 text-center text-xs tabular-nums">{clock(time)} / {clock(end)}</p>

        <div className="flex justify-center gap-3">
          <button type="button" className="btn" onClick={() => go(index - 1)} aria-label="Previous name">‹</button>
          <button type="button" className="btn btn-primary min-w-32" onClick={toggle}>{playing ? "❚❚ Pause" : "▶ Play"}</button>
          <button type="button" className="btn" onClick={() => go(index + 1)} aria-label="Next name">›</button>
        </div>

        <label className="muted mt-4 flex items-center justify-center gap-2 text-sm">
          Volume
          <input type="range" min="0" max="1" step="0.05" defaultValue="0.8" onChange={(e) => (audioRef.current.volume = Number(e.target.value))} />
        </label>

        <audio ref={audioRef} src="/audio.mp3" preload="auto" onError={() => (broken.current = true)} />
      </section>

      <div className="mb-4 mt-10 flex items-end justify-between gap-3">
        <div>
          <h2 className="mb-1 text-xl font-semibold text-[var(--gold)]">All Names</h2>
          <p className="muted text-sm">Click a name to hear it.</p>
        </div>
        <ViewToggle />
      </div>
      <div className="grid-cards">
        {names.map((n, i) => (
          <NameCard key={n.number} name={n} active={i === index} onSelect={playOne} />
        ))}
      </div>
    </>
  );
}
