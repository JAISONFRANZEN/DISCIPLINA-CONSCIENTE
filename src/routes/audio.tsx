import { createFileRoute, Link } from "@tanstack/react-router";
import corredor from "@/assets/corredor.jpg";

const AUDIO_URL = "/audio/disciplina-consciente.mp3";

export const Route = createFileRoute("/audio")({
  head: () => ({
    meta: [
      { title: "Podcast em MP3 — Disciplina Consciente" },
      {
        name: "description",
        content:
          "Ouça ou baixe em MP3 o roteiro integral 'Disciplina Consciente: A Arquitetura da Ética', narrativa maçônica sobre ética, autodomínio e consciência.",
      },
      { property: "og:title", content: "Podcast em MP3 — Disciplina Consciente" },
      {
        property: "og:description",
        content:
          "Narração completa do roteiro 'Disciplina Consciente: A Arquitetura da Ética' para ouvir online ou baixar em MP3.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/disciplina-consciente-apresentacao.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "/disciplina-consciente-apresentacao.jpg" },
    ],
  }),
  component: AudioPage,
});

const chapters = [
  "Abertura — O corredor",
  "1. Livre de quê?",
  "2. Quem governa suas escolhas?",
  "3. O intervalo entre o impulso e a ação",
  "4. Força precisa de direção",
  "5. O silêncio governa o ego",
  "6. O tribunal sem testemunhas",
  "7. O primeiro laboratório é o lar",
  "8. A oficina continua lá fora",
  "9. Quatro ferramentas. Quatro provas.",
  "10. O avental termina. A obra não.",
  "11. Voltamos ao corredor",
  "12. A pergunta que fica",
];

function AudioPage() {
  return (
    <main lang="pt-BR" className="relative min-h-screen bg-void">
      <img
        src={corredor}
        alt="Corredor institucional vazio à noite, iluminado por luzes de emergência"
        className="absolute inset-0 h-full w-full object-cover opacity-30"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,11,12,.82),rgba(9,11,12,.92))]" />

      <div className="relative mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-6 py-20">
        <p className="font-mono text-[11px] uppercase tracking-[0.32em] text-gold">
          Podcast narrativo · Templo Adonhiramita — GOSC
        </p>
        <h1 className="mt-6 font-serif text-5xl leading-[1.05] text-foreground sm:text-6xl">
          Disciplina Consciente
          <span className="block text-muted-foreground">A Arquitetura da Ética</span>
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
          A ética se prova quando ninguém vê. Roteiro integral narrado — da conduta governada pelo
          olhar externo à conduta governada pela própria consciência.
        </p>

        <div className="mt-10 border border-border bg-stone/70 p-6 backdrop-blur">
          <audio controls preload="none" src={AUDIO_URL} className="w-full">
            Seu navegador não suporta áudio.
          </audio>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <a
              href={AUDIO_URL}
              download="Disciplina-Consciente-A-Arquitetura-da-Etica.mp3"
              className="inline-flex items-center justify-center border border-gold px-6 py-3 font-mono text-[12px] uppercase tracking-[0.22em] text-gold transition-colors hover:bg-gold hover:text-void"
            >
              Baixar MP3
            </a>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground/70">
              MP3 · 26 min · 12 MB
            </span>
          </div>
        </div>

        <h2 className="mt-14 font-mono text-[11px] uppercase tracking-[0.28em] text-muted-foreground">
          Estrutura do episódio
        </h2>
        <ol className="mt-5 grid gap-2 sm:grid-cols-2">
          {chapters.map((c) => (
            <li key={c} className="text-sm text-muted-foreground/85">
              {c}
            </li>
          ))}
        </ol>

        <Link
          to="/apresentacao"
          className="mt-14 font-mono text-[11px] uppercase tracking-[0.22em] text-gold hover:underline"
        >
          ← Voltar à apresentação
        </Link>
      </div>
    </main>
  );
}
