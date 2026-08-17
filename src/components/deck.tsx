import type { ReactNode } from "react";
import corredor from "@/assets/corredor.jpg";
import corredorInterior from "@/assets/corredor-interior.jpg";
import macoCinzel from "@/assets/maco-cinzel.jpg";
import silencio from "@/assets/silencio.jpg";
import lar from "@/assets/lar.jpg";
import avental from "@/assets/avental.jpg";
import templo from "@/assets/templo.jpg";
import correntes from "@/assets/correntes.jpg";
import bifurcacao from "@/assets/bifurcacao.jpg";
import pedra from "@/assets/pedra.jpg";

export type Slide = {
  id: string;
  title: string;
  time: string;
  steps: number;
  notes: string[];
  render: (step: number) => ReactNode;
};

function Frag({
  show,
  dim,
  className = "",
  children,
}: {
  show: boolean;
  dim?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`frag ${show ? (dim ? "frag-dim" : "frag-in") : ""} ${className}`}>
      {children}
    </div>
  );
}

function Photo({
  src,
  alt = "",
  overlay = "linear-gradient(90deg, rgba(9,11,12,.94) 0%, rgba(9,11,12,.72) 45%, rgba(9,11,12,.35) 100%)",
}: {
  src: string;
  alt?: string;
  overlay?: string;
}) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <img
        src={src}
        alt={alt}
        width={1920}
        height={1080}
        className="photo-drift h-full w-full object-cover"
      />
      <div className="absolute inset-0" style={{ background: overlay }} />
    </div>
  );
}

function Kicker({ children }: { children: ReactNode }) {
  return (
    <div className="slide-kicker flex items-center gap-6 text-gold/80">
      <span className="block h-px w-16 bg-gold/60" />
      {children}
    </div>
  );
}

export const slides: Slide[] = [
  {
    id: "capa",
    title: "Disciplina Consciente",
    time: "0:00",
    steps: 1,
    notes: [
      "Boa noite, meus Irmãos.",
      "[Pausa de dois segundos. Olhe para a plateia.]",
      "Esta noite, eu não quero começar com uma definição. Quero começar com uma escolha.",
    ],
    render: () => (
      <div className="slide-content slide-enter">
        <Photo
          src={templo}
          overlay="linear-gradient(180deg, rgba(9,11,12,.72), rgba(9,11,12,.55) 45%, rgba(9,11,12,.95))"
        />
        <div
          className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 rule-grow"
          style={{
            background:
              "linear-gradient(180deg, transparent, var(--gold) 25%, var(--gold) 70%, transparent)",
            opacity: 0.55,
          }}
        />
        <div className="slide-safe flex flex-col justify-end">
          <h1 className="slide-display max-w-[1100px] text-foreground">
            Disciplina
            <br />
            Consciente
          </h1>
          <p className="slide-subtitle mt-10 text-muted-foreground">A arquitetura da ética</p>
          <p className="slide-chrome mt-16 text-iron">Templo Adonhiramita · GOSC — 30 min</p>
        </div>
      </div>
    ),
  },
  {
    id: "corredor",
    title: "O corredor",
    time: "0:30",
    steps: 1,
    notes: [
      "Imaginem um homem. É meia-noite e vinte. Ele está sozinho em um prédio vazio.",
      "Não há câmera. Não há testemunha. Não há Loja, nem Irmãos, nem Venerável observando.",
      "Sobre uma mesa, ele encontra algo que não deveria estar ali. A escolha é real.",
      "Ele hesita. Guardem esse homem. Nós voltaremos a ele.",
    ],
    render: () => (
      <div className="slide-content slide-enter">
        <Photo
          src={corredor}
          overlay="linear-gradient(180deg, rgba(9,11,12,.55), rgba(9,11,12,.25) 50%, rgba(9,11,12,.85))"
        />
        <div className="slide-safe flex items-start">
          <span className="slide-chrome text-foreground/50">00:20</span>
        </div>
      </div>
    ),
  },
  {
    id: "livre",
    title: "Livre de quê?",
    time: "3:30",
    steps: 3,
    notes: [
      "Todo Aprendiz se apresenta como livre e de bons costumes.",
      "Um homem dominado pela vaidade faz o que quer, ou faz o que a vaidade exige?",
      "A ausência de correntes visíveis não prova que existe liberdade interior.",
      "Se retirarmos a câmera, a regra e a punição, o que sobra governando a escolha?",
    ],
    render: (s) => (
      <div className="slide-content slide-enter">
        <Photo
          src={correntes}
          overlay="linear-gradient(180deg, rgba(9,11,12,.86), rgba(9,11,12,.7) 45%, rgba(9,11,12,.94))"
        />
        <div className="slide-safe grid grid-cols-2 content-center gap-x-24">
          <Frag show={s >= 1}>
            <p className="slide-display text-foreground">
              LIVRE
              <br />
              <span className="text-gold">DE QUÊ?</span>
            </p>
          </Frag>
          <Frag show={s >= 2} className="text-right">
            <p className="slide-display text-foreground">
              LIVRE
              <br />
              <span className="text-gold">PARA QUÊ?</span>
            </p>
          </Frag>
          <Frag show={s >= 3} className="col-span-2 mt-24">
            <span className="block h-px w-full bg-border" />
            <p className="slide-body-lg mt-10 text-muted-foreground">
              Livre por fora não significa livre por dentro.
            </p>
          </Frag>
        </div>
      </div>
    ),
  },
  {
    id: "governo",
    title: "Quem governa suas escolhas?",
    time: "5:30",
    steps: 3,
    notes: [
      "Heteronomia: a conduta depende de uma força externa.",
      "Autonomia moral: governar a própria ação por consciência, razão e virtude.",
      "Autonomia não significa rejeitar regras; significa sustentar o princípio sem vigilância.",
      "Disciplina consciente é o nome dessa travessia enquanto ela está acontecendo.",
    ],
    render: (s) => (
      <div className="slide-content slide-enter">
        <Photo
          src={bifurcacao}
          overlay="linear-gradient(180deg, rgba(9,11,12,.88), rgba(9,11,12,.74) 45%, rgba(9,11,12,.94))"
        />
        <div className="slide-safe flex flex-col justify-center">
          <Kicker>Quem governa suas escolhas?</Kicker>
          <div className="mt-20 grid grid-cols-[1fr_auto_1fr] items-center gap-16">
            <Frag show={s >= 1} dim={s >= 2}>
              <div className="border-l-2 border-iron/60 pl-10">
                <h2 className="slide-title text-foreground">HETERONOMIA</h2>
                <p className="slide-body-lg mt-8 text-muted-foreground">“Ajo porque me vigiam.”</p>
              </div>
            </Frag>
            <Frag show={s >= 2}>
              <span className="slide-title text-gold">→</span>
            </Frag>
            <Frag show={s >= 2}>
              <div className="border-l-2 border-gold pl-10">
                <h2 className="slide-title text-foreground">AUTONOMIA</h2>
                <p className="slide-body-lg mt-8 text-muted-foreground">
                  “Ajo porque reconheço o que é justo.”
                </p>
              </div>
            </Frag>
          </div>
          <Frag show={s >= 3} className="mt-24">
            <p className="slide-body-lg text-warm">
              Disciplina consciente é o nome dessa travessia.
            </p>
          </Frag>
        </div>
      </div>
    ),
  },
  {
    id: "travessia",
    title: "A travessia",
    time: "8:00",
    steps: 4,
    notes: [
      "Disciplina consciente é criar um intervalo entre o impulso e a ação.",
      "Reconhecer o impulso, examinar a intenção, escolher resposta proporcional.",
      "A disciplina não elimina a força; impede que a força escolha sozinha o seu alvo.",
      "Disciplina é a condição para que a liberdade exista de verdade.",
    ],
    render: (s) => (
      <div className="slide-content slide-enter">
        <Photo
          src={pedra}
          overlay="linear-gradient(180deg, rgba(9,11,12,.9), rgba(9,11,12,.78) 45%, rgba(9,11,12,.95))"
        />
        <div className="slide-safe flex flex-col justify-center">
          <div className="grid grid-cols-3 gap-16">
            {[
              { k: "IMPULSO", d: "o traço irregular" },
              { k: "PAUSA", d: "o intervalo" },
              { k: "ESCOLHA", d: "a linha deliberada" },
            ].map((item, i) => (
              <Frag key={item.k} show={s >= i + 1} dim={s >= i + 2 && i < 2}>
                <div>
                  <span className="slide-chrome text-iron">0{i + 1}</span>
                  <h2 className="slide-title mt-6 text-foreground">{item.k}</h2>
                  <p className="slide-caption mt-6 text-muted-foreground">{item.d}</p>
                  <span
                    className="mt-12 block h-[2px] w-full"
                    style={{
                      background: i === 2 ? "var(--gold)" : "var(--iron)",
                      opacity: i === 1 ? 0.25 : 1,
                    }}
                  />
                </div>
              </Frag>
            ))}
          </div>
          <Frag show={s >= 4} className="mt-28">
            <p className="slide-subtitle text-gold">No intervalo mora a CONSCIÊNCIA.</p>
          </Frag>
        </div>
      </div>
    ),
  },
  {
    id: "forca",
    title: "Força precisa de direção",
    time: "10:00",
    steps: 3,
    notes: [
      "O Maço é força: energia, vontade, capacidade de agir. Sozinho, é cego.",
      "O Cinzel é discernimento: encontra o ponto preciso e dá direção à força.",
      "Vontade sem consciência destrói; consciência sem vontade não trabalha a pedra.",
    ],
    render: (s) => (
      <div className="slide-content slide-enter">
        <Photo src={macoCinzel} />
        <div className="slide-safe flex w-[58%] flex-col justify-center">
          <Frag show={s >= 1}>
            <h2 className="slide-title text-foreground">
              MAÇO <span className="text-iron">=</span> VONTADE
            </h2>
          </Frag>
          <Frag show={s >= 2} className="mt-12">
            <h2 className="slide-title text-foreground">
              CINZEL <span className="text-iron">=</span> DISCERNIMENTO
            </h2>
          </Frag>
          <Frag show={s >= 3} className="mt-20">
            <span className="block h-px w-2/3 bg-gold/60" />
            <p className="slide-subtitle mt-10 text-gold">
              Disciplina consciente = vontade dirigida
            </p>
          </Frag>
        </div>
      </div>
    ),
  },
  {
    id: "silencio",
    title: "O silêncio governa o ego",
    time: "12:30",
    steps: 2,
    notes: [
      "O silêncio do Aprendiz é um exercício exigente de governo de si.",
      "O corpo permanece em silêncio, mas o ego continua discursando.",
      "Fora do Templo, precisamos formar um Cobridor interno.",
      "O homem do corredor não tinha um Cobridor diante daquela sala. Mas tinha um por dentro?",
    ],
    render: (s) => (
      <div className="slide-content slide-enter">
        <Photo
          src={silencio}
          overlay="linear-gradient(90deg, rgba(9,11,12,.92) 0%, rgba(9,11,12,.6) 55%, rgba(9,11,12,.2) 100%)"
        />
        <div className="slide-safe flex w-[62%] flex-col justify-center">
          <Frag show={s >= 1}>
            <h2 className="slide-title text-foreground">
              SILENCIAR A LÍNGUA
              <br />
              PARA ESCUTAR
              <br />A CONSCIÊNCIA
            </h2>
          </Frag>
          <Frag show={s >= 2} className="mt-16">
            <p className="slide-body-lg text-muted-foreground">O primeiro Cobridor está dentro.</p>
          </Frag>
        </div>
      </div>
    ),
  },
  {
    id: "tribunal",
    title: "O tribunal sem testemunhas",
    time: "15:00",
    steps: 2,
    notes: [
      "A ética profissional, familiar e cívica dependem do tribunal da própria consciência.",
      "Eu não disse o que ele fez. E não direi.",
      "[Avance a animação.] O homem do corredor está sentado nesta Loja. Somos nós.",
      "A pergunta passa a ser: quem eu me torno cada vez que ninguém está olhando?",
    ],
    render: (s) => (
      <div className="slide-content slide-enter">
        {s >= 2 && (
          <Photo
            src={corredorInterior}
            overlay="linear-gradient(180deg, rgba(9,11,12,.8), rgba(9,11,12,.45) 50%, rgba(9,11,12,.9))"
          />
        )}
        {s < 2 && (
          <Photo
            src={silencio}
            overlay="linear-gradient(180deg, rgba(9,11,12,.92), rgba(9,11,12,.82) 45%, rgba(9,11,12,.96))"
          />
        )}
        {s < 2 && (
          <div
            className="absolute inset-0 breathe"
            style={{
              background:
                "radial-gradient(ellipse 34% 46% at 50% 62%, rgba(215,178,122,.14), transparent 70%)",
            }}
          />
        )}
        <div className="slide-safe flex flex-col justify-center">
          <Frag show={s >= 1 && s < 2}>
            <h2 className="slide-title max-w-[1400px] text-foreground">
              CARÁTER É O QUE PERMANECE QUANDO O OLHAR EXTERNO DESAPARECE.
            </h2>
          </Frag>
          <Frag show={s >= 2}>
            <h2 className="slide-display text-warm reveal-mask">
              O HOMEM DO CORREDOR
              <br />
              ESTÁ AQUI.
            </h2>
          </Frag>
        </div>
      </div>
    ),
  },
  {
    id: "lar",
    title: "O primeiro laboratório é o lar",
    time: "18:30",
    steps: 2,
    notes: [
      "Podemos falar de tolerância em Loja e ser impacientes em casa.",
      "O lar é o primeiro laboratório porque ali o personagem social perde a armadura.",
      "Ninguém concede medalha por uma palavra que decidimos não ferir.",
      "Não há coerência em quem busca esquadro no Templo e oferece desmedida aos seus.",
    ],
    render: (s) => (
      <div className="slide-content slide-enter">
        <Photo
          src={lar}
          overlay="linear-gradient(270deg, rgba(9,11,12,.95) 0%, rgba(9,11,12,.7) 45%, rgba(9,11,12,.15) 100%)"
        />
        <div className="slide-safe ml-auto flex w-[52%] flex-col justify-center">
          <Frag show={s >= 1}>
            <h2 className="slide-title text-foreground">
              A COERÊNCIA
              <br />
              COMEÇA EM CASA.
            </h2>
          </Frag>
          <Frag show={s >= 2} className="mt-16">
            <p className="slide-kicker text-warm">Presença · Paciência · Responsabilidade</p>
          </Frag>
        </div>
      </div>
    ),
  },
  {
    id: "oficina",
    title: "A oficina continua lá fora",
    time: "21:00",
    steps: 2,
    notes: [
      "O mercado, o serviço público e a convivência social submetem a obra à pressão real.",
      "Não existe uma moral para o avental e outra para o crachá.",
      "É no exercício de autoridade que essa coerência se torna visível.",
    ],
    render: (s) => (
      <div className="slide-content slide-enter">
        <Photo
          src={corredor}
          overlay="linear-gradient(180deg, rgba(9,11,12,.88), rgba(9,11,12,.72) 45%, rgba(9,11,12,.94))"
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(var(--iron) 1px, transparent 1px), linear-gradient(90deg, var(--iron) 1px, transparent 1px)",
            backgroundSize: "120px 120px",
            opacity: s >= 2 ? 0.14 : 0.05,
            transition: "opacity 800ms ease",
          }}
        />
        <div className="slide-safe flex flex-col justify-center">
          <Frag show={s >= 1}>
            <h2 className="slide-display text-foreground">O TEMPLO ENSINA.</h2>
          </Frag>
          <Frag show={s >= 2} className="mt-6">
            <h2 className="slide-display text-gold">A VIDA VERIFICA.</h2>
          </Frag>
        </div>
      </div>
    ),
  },
  {
    id: "ferramentas",
    title: "Quatro ferramentas. Quatro provas.",
    time: "22:30",
    steps: 4,
    notes: [
      "Esquadro: a palavra empenhada continua valendo depois que a conveniência mudou.",
      "Nível: o respeito não depende da posição de quem está diante de nós.",
      "Prumo: a pressão não inclina o princípio.",
      "Régua: o tempo serve à obra e à vida, na medida certa.",
    ],
    render: (s) => (
      <div className="slide-content slide-enter">
        <Photo
          src={macoCinzel}
          overlay="linear-gradient(180deg, rgba(9,11,12,.9), rgba(9,11,12,.8) 45%, rgba(9,11,12,.95))"
        />
        <div className="slide-safe flex flex-col justify-center">
          <Kicker>Quatro ferramentas · quatro provas</Kicker>
          <div className="mt-16 grid grid-cols-2 gap-x-24 gap-y-16">
            {[
              { t: "ESQUADRO", w: "Honestidade", a: "Palavra e ação formam ângulo reto." },
              { t: "NÍVEL", w: "Dignidade", a: "O respeito não depende da posição." },
              { t: "PRUMO", w: "Retidão", a: "A pressão não inclina o princípio." },
              { t: "RÉGUA", w: "Equilíbrio", a: "O tempo serve à obra e à vida." },
            ].map((f, i) => (
              <Frag key={f.t} show={s >= i + 1} dim={s >= i + 2}>
                <div className="border-t border-border pt-8">
                  <div className="flex items-baseline justify-between">
                    <h3 className="slide-subtitle text-foreground">{f.t}</h3>
                    <span className="slide-kicker text-gold">{f.w}</span>
                  </div>
                  <p className="slide-body mt-6 text-muted-foreground">{f.a}</p>
                </div>
              </Frag>
            ))}
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "obra",
    title: "O avental termina. A obra não.",
    time: "25:30",
    steps: 2,
    notes: [
      "O avental não transforma ninguém; ele recorda um compromisso.",
      "A sociedade conhece a Maçonaria pela presença que oferecemos fora do Templo.",
      "O verdadeiro Mestre de si continua Aprendiz da virtude.",
    ],
    render: (s) => (
      <div className="slide-content slide-enter">
        <Photo
          src={avental}
          overlay="linear-gradient(180deg, rgba(9,11,12,.75), rgba(9,11,12,.4) 45%, rgba(9,11,12,.92))"
        />
        <div className="slide-safe flex flex-col justify-end">
          <Frag show={s >= 1}>
            <h2 className="slide-title text-foreground">
              SEREMOS CONHECIDOS
              <br />
              POR NOSSAS OBRAS.
            </h2>
          </Frag>
          <Frag show={s >= 2} className="mt-12">
            <p className="slide-body-lg text-warm">
              O verdadeiro Mestre de si continua Aprendiz da virtude.
            </p>
          </Frag>
        </div>
      </div>
    ),
  },
  {
    id: "pergunta",
    title: "A pergunta que fica",
    time: "27:30",
    steps: 3,
    notes: [
      "Voltamos ao corredor. Não vou perguntar o que aquele homem faria.",
      "O que nós fizemos na última vez em que estivemos sozinhos diante de uma escolha assim?",
      "[Pausa de três segundos.] Talvez ninguém tenha visto. Mas nós vimos.",
      "O que escolheremos fazer da próxima vez? Não respondam agora.",
      "[Pausa final de quatro segundos. Sem resumo, sem pedido de aplausos.]",
    ],
    render: (s) => (
      <div className="slide-content slide-enter">
        <Photo
          src={corredorInterior}
          overlay="linear-gradient(180deg, rgba(9,11,12,.7), rgba(9,11,12,.5) 50%, rgba(9,11,12,.92))"
        />
        <div className="slide-safe flex flex-col justify-center">
          <Frag show={s >= 2 && s < 3}>
            <h2 className="slide-display text-foreground">
              QUEM VOCÊ É
              <br />
              QUANDO NINGUÉM VÊ?
            </h2>
          </Frag>
          <Frag show={s >= 3}>
            <h2 className="slide-display text-warm">
              E QUEM VOCÊ ESCOLHERÁ SER
              <br />
              DA PRÓXIMA VEZ?
            </h2>
          </Frag>
        </div>
      </div>
    ),
  },
  {
    id: "obrigado",
    title: "Obrigado",
    time: "29:30",
    steps: 1,
    notes: ["Agradeça e libere a palavra.", "Fim da apresentação."],
    render: () => (
      <div className="slide-content slide-enter flex flex-col items-center justify-center bg-void">
        <span className="mb-10 block h-px w-24 bg-gold/60" />
        <h2 className="slide-display text-foreground">OBRIGADO</h2>
      </div>
    ),
  },
];
