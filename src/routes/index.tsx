import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import corredor from "@/assets/corredor.jpg";
import templo from "@/assets/templo.jpg";
import pedra from "@/assets/pedra.jpg";
import avental from "@/assets/avental.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Disciplina Consciente — Newsletter e Ensaios Maçônicos" },
      {
        name: "description",
        content:
          "Espaço de ensino e aprendizado sobre ética, autodomínio e simbolismo maçônico. Apresentação, podcast em MP3 e uma newsletter em preparação.",
      },
      { property: "og:title", content: "Disciplina Consciente — Newsletter e Ensaios Maçônicos" },
      {
        property: "og:description",
        content:
          "Ensaios, apresentação em 16:9 e podcast sobre a arquitetura da ética. Assine a lista para receber as próximas edições.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/disciplina-consciente-apresentacao.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "/disciplina-consciente-apresentacao.jpg" },
    ],
  }),
  component: Landing,
});

const editions = [
  {
    n: "01",
    kicker: "Ensaio",
    title: "A escolha",
    text: "Por que obedecer quando ninguém observa? A passagem da regra externa para a lei interior.",
    img: corredor,
  },
  {
    n: "02",
    kicker: "Ensaio",
    title: "O governo de si",
    text: "Disciplina não é rigidez: é a arquitetura silenciosa que sustenta a liberdade.",
    img: templo,
  },
  {
    n: "03",
    kicker: "Ensaio",
    title: "A prova",
    text: "O cinzel não pune a pedra. Ele revela a forma que já estava contida nela.",
    img: pedra,
  },
  {
    n: "04",
    kicker: "Ensaio",
    title: "A obra",
    text: "O avental dobrado ao fim do dia: o que fica quando a jornada termina.",
    img: avental,
  },
];

function Landing() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <div className="min-h-screen bg-void text-foreground">
      {/* Navegação */}
      <header className="sticky top-0 z-30 border-b border-border bg-void/85 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-gold">
            Disciplina Consciente
          </span>
          <div className="flex items-center gap-6 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            <Link to="/apresentacao" className="hover:text-foreground">
              Apresentação
            </Link>
            <Link to="/audio" className="hover:text-foreground">
              Podcast
            </Link>
            <a href="#newsletter" className="text-gold hover:underline">
              Assinar
            </a>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <img
          src={corredor}
          alt="Corredor institucional em penumbra com luz âmbar ao fundo"
          className="absolute inset-0 h-full w-full object-cover opacity-45"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(9,11,12,.75), rgba(9,11,12,.6) 40%, rgba(9,11,12,.97))",
          }}
        />
        <div className="relative mx-auto max-w-6xl px-6 py-28 md:py-40">
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-gold">
            Espaço de ensino e aprendizado · GOSC
          </p>
          <h1 className="mt-8 max-w-3xl font-serif text-5xl leading-[1.05] tracking-tight text-foreground md:text-7xl">
            A arquitetura da ética,
            <br />
            uma edição por vez.
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            Ensaios sobre disciplina consciente: a conduta que deixa de obedecer ao olhar externo e
            passa a responder à própria consciência.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#newsletter"
              className="border border-gold px-7 py-3 font-mono text-[11px] uppercase tracking-[0.24em] text-gold transition-colors hover:bg-gold hover:text-primary-foreground"
            >
              Receber as edições
            </a>
            <Link
              to="/apresentacao"
              className="border border-border px-7 py-3 font-mono text-[11px] uppercase tracking-[0.24em] text-muted-foreground transition-colors hover:text-foreground"
            >
              Ver a apresentação
            </Link>
            <a
              href="/disciplina-consciente-apresentacao.jpg"
              download="disciplina-consciente-apresentacao.jpg"
              className="border border-border px-7 py-3 font-mono text-[11px] uppercase tracking-[0.24em] text-muted-foreground transition-colors hover:text-foreground"
            >
              Baixar imagem única
            </a>
          </div>
        </div>
      </section>

      {/* Edições */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <h2 className="font-mono text-[11px] uppercase tracking-[0.28em] text-gold">
          Em preparação — quatro atos
        </h2>
        <div className="mt-12 grid gap-px border border-border bg-border sm:grid-cols-2">
          {editions.map((e) => (
            <article key={e.n} className="group relative overflow-hidden bg-void p-10">
              <img
                src={e.img}
                alt=""
                aria-hidden="true"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover opacity-15 transition-transform duration-[1200ms] group-hover:scale-105"
              />
              <div className="relative">
                <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-iron">
                  {e.kicker} {e.n}
                </span>
                <h3 className="mt-5 font-serif text-3xl text-foreground">{e.title}</h3>
                <p className="mt-4 max-w-sm leading-relaxed text-muted-foreground">{e.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Formatos */}
      <section className="border-y border-border bg-stone/40">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-3">
          {[
            ["Apresentação", "Doze telas em 16:9, com notas e cronômetro.", "/apresentacao"],
            ["Podcast", "Roteiro integral narrado, disponível em MP3.", "/audio"],
            ["Newsletter", "Uma edição por mês, sem ruído.", "#newsletter"],
          ].map(([t, d, href]) => (
            <div key={t}>
              <h3 className="font-serif text-2xl text-foreground">{t}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{d}</p>
              {href!.startsWith("#") ? (
                <a
                  href={href!}
                  className="mt-5 inline-block font-mono text-[11px] uppercase tracking-[0.22em] text-gold hover:underline"
                >
                  Assinar
                </a>
              ) : (
                <Link
                  to={href!}
                  className="mt-5 inline-block font-mono text-[11px] uppercase tracking-[0.22em] text-gold hover:underline"
                >
                  Acessar
                </Link>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section id="newsletter" className="mx-auto max-w-3xl px-6 py-28 text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-gold">Newsletter</p>
        <h2 className="mt-6 font-serif text-4xl leading-tight text-foreground md:text-5xl">
          Entre na lista de espera
        </h2>
        <p className="mt-6 leading-relaxed text-muted-foreground">
          Deixe seu e-mail e avisamos quando a primeira edição for publicada.
        </p>
        <form
          className="mx-auto mt-10 flex max-w-md flex-col gap-3 sm:flex-row"
          onSubmit={(ev) => {
            ev.preventDefault();
            if (email.trim()) setSent(true);
          }}
        >
          <label htmlFor="email" className="sr-only">
            Seu e-mail
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(ev) => setEmail(ev.target.value)}
            placeholder="seu@email.com"
            className="flex-1 border border-border bg-stone/60 px-4 py-3 text-foreground outline-none placeholder:text-iron focus:border-gold"
          />
          <button
            type="submit"
            className="border border-gold px-6 py-3 font-mono text-[11px] uppercase tracking-[0.24em] text-gold transition-colors hover:bg-gold hover:text-primary-foreground"
          >
            Assinar
          </button>
        </form>
        {sent && (
          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.22em] text-warm">
            Registrado localmente — a lista será ativada em breve.
          </p>
        )}
      </section>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-10 font-mono text-[11px] uppercase tracking-[0.22em] text-iron sm:flex-row">
          <span>Disciplina Consciente · Templo Adonhiramita</span>
          <span>A arquitetura da ética</span>
        </div>
      </footer>
    </div>
  );
}
