'use client';

import { useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";

function Girl() {
  return <svg className="character girl" viewBox="0 0 220 300" role="img" aria-label="Cute girl character">
    <ellipse cx="110" cy="285" rx="58" ry="8" fill="#c9b9bd" opacity=".25" />
    <path d="M48 117 C26 65 62 19 112 22 C166 18 194 62 176 126 L185 205 Q177 254 142 260 L54 245 Q22 220 36 170Z" fill="#49301f" stroke="#352419" strokeWidth="3" />
    <path d="M62 112 C60 74 83 49 116 49 C150 48 168 75 162 115 C157 151 143 170 111 172 C78 170 62 146 62 112Z" fill="#f6e8d9" stroke="#49301f" strokeWidth="3" />
    <path d="M54 119 C44 66 76 27 119 29 C161 28 183 65 166 120 C153 99 146 77 128 67 C110 94 83 103 54 119Z" fill="#49301f" />
    <path d="M52 95 C26 129 40 198 28 223 C19 244 35 265 57 258 C76 249 70 202 72 167Z" fill="#49301f" />
    <path d="M151 95 C179 120 177 185 192 213 C202 234 185 253 168 245 C151 235 158 186 146 154Z" fill="#49301f" />
    <path d="M85 121 Q95 114 104 122" fill="none" stroke="#49301f" strokeWidth="4" strokeLinecap="round" />
    <path d="M119 122 Q129 114 138 121" fill="none" stroke="#49301f" strokeWidth="4" strokeLinecap="round" />
    <path d="M105 139 Q112 145 119 139" fill="none" stroke="#9b6d64" strokeWidth="2.5" strokeLinecap="round" />
    <ellipse cx="82" cy="139" rx="13" ry="7" fill="#e99c9b" opacity=".55" /><ellipse cx="143" cy="139" rx="13" ry="7" fill="#e99c9b" opacity=".55" />
    <path d="M65 172 Q110 188 156 171 L177 242 Q111 264 44 240Z" fill="#f4eee8" stroke="#c8b9aa" strokeWidth="3" />
    <path d="M69 241 L150 241 L160 282 L62 282Z" fill="#a79a91" stroke="#786d68" strokeWidth="3" />
    <path d="M73 252 L67 279 M91 250 L88 281 M111 250 L111 282 M132 250 L137 280" stroke="#7e746f" strokeWidth="2" />
    <path d="M145 189 Q178 185 190 211" fill="none" stroke="#f4eee8" strokeWidth="16" strokeLinecap="round" />
    <path d="M184 210 Q195 208 199 217" fill="none" stroke="#f0d9c9" strokeWidth="8" strokeLinecap="round" />
    <path d="M74 282 L70 294 M151 282 L155 294" stroke="#f4eee8" strokeWidth="8" strokeLinecap="round" />
    <path d="M57 294 Q77 300 91 294 M140 294 Q160 300 174 294" stroke="#8b9ca9" strokeWidth="10" strokeLinecap="round" />
  </svg>;
}

function Boy() {
  return <svg className="character boy" viewBox="0 0 220 300" role="img" aria-label="Cute boy character">
    <ellipse cx="110" cy="285" rx="58" ry="8" fill="#c9b9bd" opacity=".25" />
    {/* Short cropped hair: deliberately different from the girl's long hair */}
    <path d="M49 112 C38 77 45 35 81 22 C112 8 154 18 173 48 C188 73 178 111 168 128
      L157 112 L59 121Z" fill="#49301f" stroke="#352419" strokeWidth="3" />
    <path d="M62 94 C62 57 82 42 113 42 C146 42 163 63 160 103
      C158 139 140 163 111 165 C82 163 63 139 62 94Z"
      fill="#f6e8d9" stroke="#49301f" strokeWidth="3" />
    <path d="M49 91 C47 55 69 27 103 24 C135 16 166 34 175 65
      C158 63 146 53 137 42 C126 60 106 71 88 76
      C73 80 61 87 49 101Z" fill="#49301f" />
    <path d="M52 78 C64 48 88 31 115 29 C98 42 91 58 88 75
      C73 77 62 86 52 96Z" fill="#49301f" />
    {/* Brows and open eyes give him a more distinct expression */}
    <path d="M79 108 Q89 102 99 108 M125 108 Q135 102 145 108"
      stroke="#49301f" strokeWidth="4.5" strokeLinecap="round" fill="none" />
    <ellipse cx="90" cy="120" rx="4" ry="6" fill="#49301f" />
    <ellipse cx="134" cy="120" rx="4" ry="6" fill="#49301f" />
    <path d="M105 140 Q112 146 119 140" stroke="#9b6d64" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    <ellipse cx="82" cy="141" rx="12" ry="6" fill="#e99c9b" opacity=".48" />
    <ellipse cx="145" cy="141" rx="12" ry="6" fill="#e99c9b" opacity=".48" />
    {/* Neck and relaxed oversized sweatshirt */}
    <path d="M94 158 L94 178 L128 178 L128 158" fill="#f0d9c9" stroke="#49301f" strokeWidth="2" />
    <path d="M48 181 Q110 160 172 181 L190 251 Q111 272 30 251Z"
      fill="#aeb8c2" stroke="#87939d" strokeWidth="3" />
    <path d="M87 173 L91 188 L130 188 L135 173" fill="none" stroke="#e8ddd5" strokeWidth="7" />
    <path d="M56 250 L164 250 L157 286 L65 286Z" fill="#292827" stroke="#171717" strokeWidth="3" />
    <path d="M51 195 Q28 207 37 237 M169 195 Q192 207 183 237"
      stroke="#aeb8c2" strokeWidth="17" strokeLinecap="round" fill="none" />
    <path d="M70 286 L65 296 M151 286 L155 296" stroke="#f2eee8" strokeWidth="8" strokeLinecap="round" />
    <path d="M54 296 Q74 302 89 296 M139 296 Q159 302 175 296"
      stroke="#8b9ca9" strokeWidth="10" strokeLinecap="round" />
    <path d="M112 211 l5 5 5 -5 -5 -5Z" fill="#fff" opacity=".85" />
  </svg>;
}

const heartMessages = [
  { title: "Tiny reminder", message: "You make ordinary days feel a little more magical. ♡" },
  { title: "Birthday rule", message: "Today you must accept extra nakhra(wink)" },
  { title: "To my panda", message: "You are very loved, thank you for always being there for me" },
  { title: "A little wish", message: "May your year be full of happy surprises and cozy days." },
  { title: "Secret note", message: "P.S. You're someone's favorite person. And the person is very proud of you♡" }
];

const threadHearts = [
  { x: 230, y: 430 },
  { x: 350, y: 355 },
  { x: 470, y: 310 },
  { x: 605, y: 270 },
  { x: 730, y: 205 }
];

export default function Home() {
  const [opened, setOpened] = useState(false);
  const [muted, setMuted] = useState(false);
  const [wishMade, setWishMade] = useState(false);
  const [activeHeart, setActiveHeart] = useState<number | null>(null);
  const [visitedHearts, setVisitedHearts] = useState<number[]>([]);
  const [showScrollHint, setShowScrollHint] = useState(false);
  const firstAudio = useRef<HTMLAudioElement>(null);
  const secondAudio = useRef<HTMLAudioElement>(null);
  const wishCakeRef = useRef<HTMLButtonElement>(null);
  const audioStarted = useRef(false);

  const burst = (big = false) => {
    confetti({
      particleCount: big ? 190 : 95, spread: big ? 115 : 80, startVelocity: big ? 52 : 38,
      origin: { y: big ? 0.58 : 0.65 }, scalar: big ? 1.15 : 0.9,
      colors: ["#f5a8b8", "#c8b5ef", "#f7dca2", "#ffffff", "#a8c9c2"]
    });
  };

  const startFirstSong = async () => {
    if (audioStarted.current || muted) return;
    audioStarted.current = true;
    try { await firstAudio.current?.play(); } catch { audioStarted.current = false; }
  };

  const openSurprise = async () => {
    await startFirstSong();
    burst(true);
    setOpened(true);
    firstAudio.current?.pause();
    if (!muted && secondAudio.current) {
      secondAudio.current.currentTime = 0;
      secondAudio.current.play().catch(() => { });
    }
  };

  useEffect(() => { burst(false); }, []);

  useEffect(() => {
    if (firstAudio.current) firstAudio.current.muted = muted;
    if (secondAudio.current) secondAudio.current.muted = muted;
  }, [muted]);

  useEffect(() => {
    if (activeHeart === null) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveHeart(null);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [activeHeart]);

  useEffect(() => {
    if (!opened) {
      setShowScrollHint(false);
      return;
    }

    const updateScrollHint = () => {
      const remaining = document.documentElement.scrollHeight - window.innerHeight - window.scrollY;
      setShowScrollHint(remaining > 36);
    };

    const rafId = window.requestAnimationFrame(updateScrollHint);
    window.addEventListener("scroll", updateScrollHint, { passive: true });
    window.addEventListener("resize", updateScrollHint);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", updateScrollHint);
      window.removeEventListener("resize", updateScrollHint);
    };
  }, [opened]);

  const openHeart = (index: number) => {
    setActiveHeart(index);
    setVisitedHearts(prev => (prev.includes(index) ? prev : [...prev, index]));
  };

  return <main className="page">
    <audio ref={firstAudio} src="/audio/first-song.mp3" loop preload="none" />
    <audio ref={secondAudio} src="/audio/baby-voice-song.mp3" loop preload="none" />
    {opened && (
      <button className="sound-toggle" onClick={() => setMuted(v => !v)} aria-label={muted ? "Unmute music" : "Mute music"}>
        {muted ? "♫ muted" : "♫ sound on"}
      </button>
    )}

    {!opened ? <section className="intro">
      <div className="sparkle s1">✦</div><div className="sparkle s2">✧</div><div className="sparkle s3">✦</div>
      <div className="intro-card">
        <p className="eyebrow">a tiny celebration, made just for you</p>
        <div className="cake" aria-hidden="true"><span>✦</span><div className="candle" /><div className="cake-top" /><div className="cake-body" /></div>
        <h1>Happy Birthday<br /><em>my pooki wookie dooki</em></h1>
        <p className="intro-note">I have a little something for you...</p>
        <button className="open-button" onClick={openSurprise}>OPEN <span>♡</span></button>
      </div>
      <div className="floating-note note-left">made with love</div>
      <div className="floating-note note-right">your day ♡</div>
    </section> : <section className="celebration">
      <div className="glow glow-one" /><div className="glow glow-two" />
      <p className="eyebrow top-eyebrow">to the love of my life</p>
      <h1>Happy birthday <em>Panda</em></h1>
      <p className="subtitle">my favourite human, my forever soft spot ♡</p>
      <div className="scene">
        <svg className="thread" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true">
          <path d="M105 485 C260 430 330 335 470 310 S720 215 890 85" fill="none" stroke="#b68e91" strokeWidth="2.2" strokeDasharray="3 5" opacity=".85" />
          <path d="M105 485 C260 430 330 335 470 310 S720 215 890 85" fill="none" stroke="#fff" strokeWidth="1" opacity=".8" />
        </svg>
        <div className="thread-hearts" role="group" aria-label="Birthday message hearts">
          {threadHearts.map(({ x, y }, i) => {
            const isVisited = visitedHearts.includes(i);
            return (
              <button
                key={i}
                type="button"
                className={`thread-heart ${isVisited ? "is-visited" : ""}`}
                style={{ left: `${x / 10}%`, top: `${y / 6}%` }}
                aria-label={`Read birthday message ${i + 1}${isVisited ? " (opened)" : ""}`}
                onClick={() => openHeart(i)}
              >
                <span className="thread-heart-pulse" style={{ animationDelay: `${i * 0.65}s` }} aria-hidden="true" />
                <span className="thread-heart-badge" aria-hidden="true">
                  <svg className="thread-heart-icon" viewBox="-20 -6 40 34">
                    <path d="M0 5 C-17 -8 -24 9 0 25 C24 9 17 -8 0 5Z" />
                    <circle className="thread-heart-glint" cx="-6" cy="2" r="2.1" />
                  </svg>
                </span>
                <span className="thread-heart-tip" aria-hidden="true">
                  {isVisited ? "read again ♡" : "open note ♡"}
                </span>
              </button>
            );
          })}
        </div>
        <div className="person person-girl"><Girl /><span className="character-label">your smol yelow susti</span></div>
        <div className="person person-boy"><Boy /><span className="character-label">birthday panda</span></div>
        <span className="scene-heart heart-a">♡</span><span className="scene-heart heart-b">♥</span><span className="scene-heart heart-c">✧</span>
      </div>
      <div className="message-card">
        <span className="tiny-flower">✿</span>
        <p>You always make me excited and my reason to smile, thank you honeypieee. I want you to be happiii alwayssss</p>
        <p className="love-line">I love youu to moon and back ♡</p>
      </div>
      <button
        ref={wishCakeRef}
        className={`wish-cake ${wishMade ? "wish-made" : ""}`}
        onClick={() => {
          if (!wishMade) {
            setWishMade(true);
            confetti({ particleCount: 85, spread: 75, startVelocity: 34, origin: { y: 0.78 }, colors: ["#f5a8b8", "#c8b5ef", "#f7dca2", "#ffffff"] });
          }
        }}
        aria-label="Make a birthday wish"
      >
        <span className="wish-flame">{wishMade ? "✧" : "♨"}</span>
        <span className="wish-candle" />
        <span className="wish-icing" />
        <span className="wish-base" />
        <span className="wish-copy">{wishMade ? "yayyyy! your wish will be granted ♡" : "tap the cake & make a wish"}</span>
      </button>
      <p className="footer-note">11-12-2026 ✧</p>
      <button
        type="button"
        className={`scroll-hint ${showScrollHint ? "" : "is-hidden"}`}
        aria-label="Scroll down to birthday cake"
        aria-hidden={!showScrollHint}
        tabIndex={showScrollHint ? 0 : -1}
        onClick={() => wishCakeRef.current?.scrollIntoView({ behavior: "smooth", block: "center" })}
      >
        <svg className="scroll-hint-arrow" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M5 7.5 L10 12.5 L15 7.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </section>}
    {activeHeart !== null && (
      <div className="heart-note-backdrop" onClick={() => setActiveHeart(null)}>
        <section
          className="heart-note"
          role="dialog"
          aria-modal="true"
          aria-labelledby="heart-note-title"
          onClick={event => event.stopPropagation()}
        >
          <svg className="heart-note-shape" viewBox="0 0 320 280" aria-hidden="true">
            <path d="M160 258 C132 232 12 162 12 88 C12 20 101 2 160 68 C219 2 308 20 308 88 C308 162 188 232 160 258Z" />
          </svg>
          <button className="heart-note-close" onClick={() => setActiveHeart(null)} aria-label="Close birthday message">×</button>
          <div className="heart-note-content">
            <p className="heart-note-kicker">a little note for you</p>
            <h2 id="heart-note-title">{heartMessages[activeHeart].title}</h2>
            <p>{heartMessages[activeHeart].message}</p>
          </div>
        </section>
      </div>
    )}
    <div className="ambient-dots" aria-hidden="true">{Array.from({ length: 18 }, (_, i) => <i key={i} style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 100}%`, animationDelay: `${(i % 7) * -.7}s` }} />)}</div>
  </main>;
}
