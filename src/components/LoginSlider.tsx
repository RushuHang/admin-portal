import { useEffect, useRef, useState } from "react";

const SLIDES = [
  { src: "sct1.jpg", caption: "Fast settlements, clear insights" },
  { src: "sct2.jpg", caption: "Secure banking integrations" },
  { src: "sct3.jpg", caption: "Real-time monitoring & alerts" },
  { src: "sct4.png", caption: "Realtime dashboard insights" },
  { src: "sct5.jpg", caption: "Reliable digital transactions" },
];

export default function LoginSlider() {
  const [idx, setIdx] = useState(0);
  const timerRef = useRef<number | null>(null);

  // auto-advance every 5 seconds
  useEffect(() => {
    start();
    return stop;
  }, [idx]);

  const start = () => {
    stop();
    timerRef.current = window.setTimeout(() => {
      setIdx((i) => (i + 1) % SLIDES.length);
    }, 5000);
  };

  const stop = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
  };

  const goTo = (n: number) => setIdx(n % SLIDES.length);

  return (
    <div className="relative w-full min-h-screen overflow-hidden">
      {/* Slides */}
      {SLIDES.map((s, i) => (
        <img
          key={i}
          src={s.src}
          alt={s.caption}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            i === idx ? "opacity-100" : "opacity-0"
          }`}
          draggable={false}
        />
      ))}

      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Caption */}
      <div className="absolute bottom-6 left-6 right-6 text-white drop-shadow-sm">
        <div className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur px-3 py-1 text-xs mb-3">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <span>Trusted Admin Portal</span>
        </div>
        <h3 className="text-2xl font-semibold leading-snug">
          {SLIDES[idx].caption}
        </h3>
      </div>

      {/* Slide controls */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => goTo(i)}
            onMouseEnter={stop}
            onMouseLeave={start}
            className={`h-2 rounded-full transition-all ${
              i === idx ? "w-6 bg-white" : "w-2 bg-white/60 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
