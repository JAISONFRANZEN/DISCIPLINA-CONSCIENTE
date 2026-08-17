import { createFileRoute, Link } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ScaledSlide } from "@/components/ScaledSlide";
import { slides } from "@/components/deck";

export const Route = createFileRoute("/apresentacao")({
  head: () => ({
    meta: [
      { title: "Disciplina Consciente — A Arquitetura da Ética" },
      {
        name: "description",
        content:
          "Apresentação em 16:9 sobre disciplina consciente: a passagem da conduta governada pelo olhar externo para a conduta governada pela própria consciência.",
      },
      { property: "og:title", content: "Disciplina Consciente — A Arquitetura da Ética" },
      {
        property: "og:description",
        content:
          "Doze telas, notas do apresentador e cronômetro para uma palestra de 30 minutos sobre ética e autodomínio.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/disciplina-consciente-apresentacao.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "/disciplina-consciente-apresentacao.jpg" },
    ],
  }),
  component: Presentation,
});

function fmt(total: number) {
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

const MUSIC_URL = "/audio/ambiente.mp3";
const MUSIC_VOLUME = 0.18;
const MUSIC_FADE_MS = 1800;

function Presentation() {
  const [index, setIndex] = useState(0);
  const [step, setStep] = useState(1);
  const [showNotes, setShowNotes] = useState(false);
  const [showTimer, setShowTimer] = useState(false);
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [uiVisible, setUiVisible] = useState(true);
  const [musicOn, setMusicOn] = useState(true);
  const hideRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const musicRef = useRef<HTMLAudioElement>(null);
  const fadeRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const slide = slides[index] ?? slides[0]!;
  const total = slides.length;

  const fadeMusic = useCallback((target: number, then?: () => void) => {
    const audio = musicRef.current;
    if (!audio) return;
    if (fadeRef.current) clearInterval(fadeRef.current);
    const steps = 24;
    const stepMs = MUSIC_FADE_MS / steps;
    const start = audio.volume;
    let i = 0;
    fadeRef.current = setInterval(() => {
      i += 1;
      audio.volume = Math.min(1, Math.max(0, start + ((target - start) * i) / steps));
      if (i >= steps) {
        if (fadeRef.current) clearInterval(fadeRef.current);
        fadeRef.current = null;
        then?.();
      }
    }, stepMs);
  }, []);

  // Só toca após o primeiro clique/tecla do usuário — navegadores bloqueiam
  // áudio com som antes de uma interação real.
  const ensureMusicPlaying = useCallback(() => {
    const audio = musicRef.current;
    if (!audio || !musicOn || !audio.paused) return;
    audio.volume = 0;
    void audio
      .play()
      .then(() => fadeMusic(MUSIC_VOLUME))
      .catch(() => {});
  }, [musicOn, fadeMusic]);

  const toggleMusic = useCallback(() => {
    const audio = musicRef.current;
    const turningOn = !musicOn;
    if (audio) {
      if (turningOn) {
        if (audio.paused) {
          audio.volume = 0;
          void audio
            .play()
            .then(() => fadeMusic(MUSIC_VOLUME))
            .catch(() => {});
        } else {
          fadeMusic(MUSIC_VOLUME);
        }
      } else {
        fadeMusic(0, () => audio.pause());
      }
    }
    setMusicOn(turningOn);
  }, [musicOn, fadeMusic]);

  useEffect(() => {
    return () => {
      if (fadeRef.current) clearInterval(fadeRef.current);
    };
  }, []);

  // Posição preservada pelo hash da URL
  useEffect(() => {
    const m = /^#slide-(\d+)$/.exec(window.location.hash);
    if (m) {
      const i = Math.min(Math.max(Number(m[1]) - 1, 0), slides.length - 1);
      setIndex(i);
      setStep(slides[i]!.steps);
    }
  }, []);

  useEffect(() => {
    window.history.replaceState(null, "", `#slide-${String(index + 1).padStart(2, "0")}`);
    document.title = `${index + 1}/${total} — ${slide.title} · Disciplina Consciente`;
  }, [index, total, slide.title]);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(id);
  }, [running]);

  const next = useCallback(() => {
    ensureMusicPlaying();
    setStep((s) => {
      if (s < slides[index]!.steps) return s + 1;
      if (index < slides.length - 1) {
        setIndex((i) => i + 1);
        return 1;
      }
      return s;
    });
  }, [index, ensureMusicPlaying]);

  const prev = useCallback(() => {
    ensureMusicPlaying();
    setStep((s) => {
      if (s > 1) return s - 1;
      let restored = 1;
      setIndex((i) => {
        if (i === 0) return i;
        restored = slides[i - 1]!.steps;
        return i - 1;
      });
      return restored;
    });
  }, [ensureMusicPlaying]);

  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void document.documentElement.requestFullscreen();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      ensureMusicPlaying();
      switch (e.key) {
        case "ArrowRight":
        case "ArrowDown":
        case "PageDown":
        case " ":
          e.preventDefault();
          next();
          break;
        case "ArrowLeft":
        case "ArrowUp":
        case "PageUp":
          e.preventDefault();
          prev();
          break;
        case "Home":
          setIndex(0);
          setStep(1);
          break;
        case "End":
          setIndex(slides.length - 1);
          setStep(1);
          break;
        case "f":
        case "F":
          toggleFullscreen();
          break;
        case "n":
        case "N":
          setShowNotes((v) => !v);
          break;
        case "t":
        case "T":
          setShowTimer((v) => {
            if (!v) setRunning(true);
            return !v;
          });
          break;
        case "m":
        case "M":
          toggleMusic();
          break;
        case "r":
        case "R":
          if (window.confirm("Reiniciar o cronômetro?")) {
            setElapsed(0);
            setRunning(true);
          }
          break;
        case "Escape":
          if (showNotes) {
            e.preventDefault();
            setShowNotes(false);
          }
          break;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, toggleFullscreen, showNotes, ensureMusicPlaying, toggleMusic]);

  const wake = useCallback(() => {
    setUiVisible(true);
    if (hideRef.current) clearTimeout(hideRef.current);
    hideRef.current = setTimeout(() => setUiVisible(false), 3000);
  }, []);

  useEffect(() => {
    wake();
    return () => {
      if (hideRef.current) clearTimeout(hideRef.current);
    };
  }, [wake]);

  const progress = useMemo(() => {
    const done = index + step / slide.steps;
    return (done / total) * 100;
  }, [index, step, slide.steps, total]);

  const targetSeconds = useMemo(() => {
    const [m, s] = slide.time.split(":").map(Number);
    return (m ?? 0) * 60 + (s ?? 0);
  }, [slide.time]);
  const late = elapsed - targetSeconds > 60;

  return (
    <main
      lang="pt-BR"
      className="relative h-screen w-screen overflow-hidden bg-void"
      onMouseMove={wake}
      onTouchStart={wake}
    >
      <h1 className="sr-only">Disciplina Consciente: a arquitetura da ética</h1>

      <audio ref={musicRef} src={MUSIC_URL} loop preload="none" className="hidden" />

      <ScaledSlide>
        <div key={slide.id}>{slide.render(step)}</div>
      </ScaledSlide>

      {/* Zonas de clique */}
      <button
        aria-label="Tela ou fragmento anterior"
        className="no-print absolute inset-y-0 left-0 w-[18%] cursor-w-resize outline-none focus-visible:ring-2 focus-visible:ring-gold"
        onClick={prev}
      />
      <button
        aria-label="Próximo fragmento ou próxima tela"
        className="no-print absolute inset-y-0 right-0 w-[18%] cursor-e-resize outline-none focus-visible:ring-2 focus-visible:ring-gold"
        onClick={next}
      />

      {/* Linha de progresso */}
      <div className="no-print absolute inset-x-0 bottom-0 h-[2px] bg-border">
        <div
          className="h-full bg-gold transition-[width] duration-700 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Chrome discreto */}
      <div
        className={`no-print pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between px-8 pb-6 transition-opacity duration-500 ${
          uiVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        <span className="font-mono text-xs uppercase tracking-[0.22em] text-muted-foreground/70">
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")} · {slide.title}
        </span>
        <span className="flex items-center gap-5 font-mono text-xs tracking-[0.18em] text-muted-foreground/50">
          <span>← → navegar · N notas · T cronômetro · F tela cheia · M música</span>
          <button
            type="button"
            onClick={toggleMusic}
            className="pointer-events-auto uppercase tracking-[0.22em] text-gold hover:underline"
          >
            Música: {musicOn ? "on" : "off"}
          </button>
          <Link
            to="/audio"
            className="pointer-events-auto uppercase tracking-[0.22em] text-gold hover:underline"
          >
            Áudio MP3
          </Link>
          <a
            href="/disciplina-consciente-apresentacao.jpg"
            download="disciplina-consciente-apresentacao.jpg"
            className="pointer-events-auto uppercase tracking-[0.22em] text-gold hover:underline"
          >
            Baixar imagem
          </a>
        </span>
      </div>

      {/* Cronômetro */}
      {showTimer && (
        <div className="no-print absolute right-8 top-6 flex items-center gap-4 border border-border bg-stone/80 px-5 py-2 backdrop-blur">
          <span
            className={`font-mono text-lg tabular-nums ${late ? "text-ember" : "text-foreground"}`}
          >
            {fmt(elapsed)}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            alvo {slide.time}
          </span>
          <button
            className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold"
            onClick={() => setRunning((r) => !r)}
          >
            {running ? "pausar" : "iniciar"}
          </button>
        </div>
      )}

      {/* Notas do apresentador */}
      <aside
        aria-label="Notas do apresentador"
        className={`no-print absolute inset-y-0 right-0 w-[420px] border-l border-border bg-stone/95 p-8 backdrop-blur transition-transform duration-500 ${
          showNotes ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-gold">
          {slide.time} · fragmento {step}/{slide.steps}
        </p>
        <h2 className="mt-4 font-serif text-2xl text-foreground">{slide.title}</h2>
        <div className="mt-6 space-y-4 overflow-y-auto pr-2 text-sm leading-relaxed text-muted-foreground [max-height:calc(100vh-220px)]">
          {slide.notes.map((n) => (
            <p key={n}>{n}</p>
          ))}
        </div>
        <p className="absolute bottom-8 left-8 font-mono text-[11px] uppercase tracking-[0.2em] text-iron">
          Próxima: {slides[index + 1]?.title ?? "—"}
        </p>
      </aside>
    </main>
  );
}
