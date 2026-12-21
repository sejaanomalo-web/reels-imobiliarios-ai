import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Contorno, LINHA, Prancha, SeloPlanta, TRACO, TituloFolha, clamp01, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D1222-18 — "O anúncio de Pompeia" (grade 22/12/2026 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: no alto, o muro com o anúncio pintado (ALUGA-SE + três linhas: O QUÊ, COM QUEM, QUANDO); embaixo, a elevação
 * do quarteirão: lojas no térreo com sobreloja, apartamentos em cima e, ao lado, uma casa. Cada linha acende quando é
 * dita e liga-se à parte do desenho; o calendário marca 1º DE JULHO. Mergulho no anúncio → Folha 2: um anúncio de hoje
 * com três campos; o QUANDO está vazio (vermelho) e depois é preenchido: LIVRE A PARTIR DE; o cliente que se muda naquele
 * mês vê na hora que serve. Inscrição CIL IV 138 (Pompeia); desenho e anúncio de hoje ilustrativos.
 */
const M = "JetBrains Mono";
const TOP = 380;
const fade = (p: number) => clamp01(p * 1.5);
const TELA = { x: 110, y: 110, w: 860, h: 660 };
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const brilho = (k: number, x: number, y: number, w: number, h: number) => (k > 0.02 ? <rect x={x} y={y} width={w} height={h} fill="none" stroke={aa(0.35 * k)} strokeWidth={14} style={{ filter: "blur(10px)" }} /> : null);
const Rot: React.FC<{ x: number; y: number; texto: string; p: number; cor?: string; size?: number; anchor?: "middle" | "end" | "start" }> = ({ x, y, texto, p, cor = C.muted, size = 24, anchor = "middle" }) => (
  <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily={M} fontWeight={700} fontSize={size} letterSpacing="0.1em" opacity={fade(p)}>{texto}</text>
);

/* o muro com o anúncio */
const MURO = { x: 110, y: 70, w: 860, h: 280 };
const LINHAS = [
  { tag: "O QUÊ", txt: "LOJAS, APTOS E CASA", y: 196 },
  { tag: "COM QUEM", txt: "PRIMUS", y: 254 },
  { tag: "QUANDO", txt: "A PARTIR DE 1º DE JULHO", y: 312 },
];
/* a elevação do quarteirão */
const CHAO = 820;
const INS = { x: 90, w: 610, t1: 660, t2: 490 }; // térreo de t1 a CHAO; andar de t2 a t1
const PORTAS = [120, 315, 510];
const DOM = { x: 760, w: 230, topo: 640, cume: 570 };

export const Muro: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const mg = prog(t, c.v_hoje - 0.9, 0.8, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, MURO, TELA);
  const muro = prog(t, -0.1, 0.8, ease.out);
  const pinta = prog(t, c.h_pintou - 0.2, 0.8, ease.out);
  const aluga = prog(t, c.h_aluguel - 0.3, 0.5);
  const elev = prog(t, c.h_dois - 0.4, 1.2, ease.out);
  const l = [
    prog(t, c.o_disponivel - 0.25, 0.5),
    prog(t, c.q_quem - 0.25, 0.5),
    prog(t, c.q_quando - 0.25, 0.5),
  ];
  const ac = [
    prog(t, c.o_disponivel - 0.2, 0.4) * (1 - prog(t, c.q_quem - 0.3, 0.4)),
    prog(t, c.q_quem - 0.2, 0.4) * (1 - prog(t, c.q_quando - 0.3, 0.4)),
    prog(t, c.q_quando - 0.2, 0.4),
  ];
  const lojas = prog(t, c.o_lojas - 0.2, 0.4) * (1 - prog(t, c.o_apartamentos - 0.3, 0.4));
  const aptos = prog(t, c.o_apartamentos - 0.2, 0.4) * (1 - prog(t, c.o_casa - 0.3, 0.4));
  const casa = prog(t, c.o_casa - 0.2, 0.4) * (1 - prog(t, c.q_quem - 0.3, 0.4));
  const primus = prog(t, c.q_primus - 0.25, 0.5);
  const julho = prog(t, c.q_julho - 0.25, 0.5);
  const cl = (k: number) => (k > 0.5 ? A.hex : LINHA);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[
        { t: 0, s: 1.05, y: -50 },
        { t: c.h_dois, s: 1.0, y: 0, e: ease.inOut },
        { t: c.o_lojas, s: 1.04, y: -50, x: 30, e: ease.inOut },
        { t: c.o_casa, s: 1.04, y: -50, x: -60, e: ease.inOut },
        { t: c.q_quem, s: 1.02, y: -40, x: 0, e: ease.inOut },
        { t: c.q_julho, s: 1.04, y: -50, e: ease.inOut },
        { t: c.v_hoje - 0.9, s: 1.0, y: 0, e: ease.inOut },
      ]}>
        <Prancha top={TOP} h={900}>
          <g transform={m.transform} opacity={m.opacity}>
            <g opacity={m.outros}>
              {/* a elevação do quarteirão */}
              <g opacity={fade(elev)} stroke={LINHA} strokeWidth={TRACO} fill="none" strokeLinejoin="round">
                <line x1={40} y1={CHAO} x2={1040} y2={CHAO} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - elev} />
                {/* andar de cima: apartamentos */}
                <rect x={INS.x} y={INS.t2} width={INS.w} height={INS.t1 - INS.t2} stroke={cl(aptos)} fill={aa(0.08 * aptos)} />
                {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={INS.x + 40 + i * 116} y={INS.t2 + 45} width={56} height={70} stroke={cl(aptos)} strokeWidth={TRACO * 0.8} />)}
                <line x1={INS.x - 14} y1={INS.t2} x2={INS.x + INS.w + 14} y2={INS.t2} strokeWidth={TRACO * 1.5} />
                {/* térreo: lojas com sobreloja */}
                <rect x={INS.x} y={INS.t1} width={INS.w} height={CHAO - INS.t1} stroke={cl(lojas)} fill={aa(0.08 * lojas)} />
                {PORTAS.map((x) => (
                  <g key={x} stroke={cl(lojas)}>
                    <rect x={x} y={INS.t1 + 30} width={150} height={CHAO - INS.t1 - 30} />
                    <line x1={x} y1={INS.t1 + 74} x2={x + 150} y2={INS.t1 + 74} strokeWidth={TRACO * 0.8} strokeDasharray="10 8" />
                  </g>
                ))}
                {/* a casa ao lado */}
                <path d={`M${DOM.x} ${CHAO} L${DOM.x} ${DOM.topo} L${DOM.x + DOM.w / 2} ${DOM.cume} L${DOM.x + DOM.w} ${DOM.topo} L${DOM.x + DOM.w} ${CHAO}`} stroke={cl(casa)} fill={aa(0.08 * casa)} />
                <rect x={DOM.x + DOM.w / 2 - 34} y={CHAO - 100} width={68} height={100} stroke={cl(casa)} strokeWidth={TRACO * 0.8} />
              </g>
              {brilho(lojas, INS.x, INS.t1, INS.w, CHAO - INS.t1)}
              {brilho(aptos, INS.x, INS.t2, INS.w, INS.t1 - INS.t2)}
              {brilho(casa, DOM.x, DOM.topo, DOM.w, CHAO - DOM.topo)}
              <Rot x={INS.x + INS.w / 2} y={CHAO + 46} texto="LOJAS COM SOBRELOJA" p={lojas} cor={A.hex} />
              <Rot x={INS.x + INS.w / 2} y={INS.t2 - 22} texto="APARTAMENTOS" p={aptos} cor={A.hex} />
              <Rot x={DOM.x + DOM.w / 2 - 20} y={CHAO + 46} texto="CASA" p={casa} cor={A.hex} />
              {/* Primus na porta */}
              <g opacity={fade(primus)} stroke={A.hex} strokeWidth={TRACO * 1.3} fill="none" strokeLinecap="round">
                <circle cx={PORTAS[0] + 75} cy={CHAO - 108} r={13} />
                <line x1={PORTAS[0] + 75} y1={CHAO - 92} x2={PORTAS[0] + 75} y2={CHAO - 42} />
                <line x1={PORTAS[0] + 75} y1={CHAO - 42} x2={PORTAS[0] + 62} y2={CHAO - 4} />
                <line x1={PORTAS[0] + 75} y1={CHAO - 42} x2={PORTAS[0] + 88} y2={CHAO - 4} />
                <line x1={PORTAS[0] + 58} y1={CHAO - 74} x2={PORTAS[0] + 92} y2={CHAO - 74} />
              </g>
              <Rot x={PORTAS[0] + 75} y={CHAO + 46} texto="PRIMUS" p={primus * (1 - prog(t, c.q_quando - 0.3, 0.4))} cor={A.hex} />
              {/* o muro com o anúncio pintado */}
              <rect x={MURO.x} y={MURO.y} width={MURO.w} height={MURO.h} fill="rgba(7,8,10,0.7)" stroke={LINHA} strokeWidth={TRACO} opacity={fade(muro)} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - muro} />
              {[0, 1, 2, 3].map((i) => <line key={i} x1={MURO.x} y1={MURO.y + 72 * (i + 1)} x2={MURO.x + 40} y2={MURO.y + 72 * (i + 1)} stroke={C.dim} strokeWidth={2} opacity={fade(muro)} />)}
              <text x={540} y={MURO.y + 74} textAnchor="middle" fill={aluga > 0.5 ? A.hex : C.text} fontFamily={M} fontWeight={700} fontSize={44} letterSpacing="0.3em" opacity={fade(pinta)}>ALUGA-SE</text>
              {LINHAS.map((ln, i) => (
                <g key={i} opacity={fade(l[i])}>
                  <text x={170} y={ln.y} fill={ac[i] > 0.5 ? A.hex : C.muted} fontFamily={M} fontWeight={700} fontSize={26} letterSpacing="0.1em">{ln.tag}</text>
                  <text x={380} y={ln.y} fill={ac[i] > 0.5 ? A.hex : C.text} fontFamily={M} fontWeight={700} fontSize={28}>{ln.txt}</text>
                </g>
              ))}
              {brilho(ac[2] * julho, MURO.x + 20, LINHAS[2].y - 40, MURO.w - 40, 56)}
            </g>
            <rect x={MURO.x} y={MURO.y} width={MURO.w} height={MURO.h} fill="none" stroke={LINHA} strokeWidth={TRACO} opacity={mg > 0 ? 1 : 0} />
          </g>
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, 0, 0.4) * (1 - prog(t, c.o_disponivel - 0.45, 0.2))} size={50}>POMPEIA, <G>QUASE 2 MIL ANOS</G></TituloFolha>
      <TituloFolha p={prog(t, c.o_disponivel - 0.25, 0.35) * (1 - prog(t, c.q_quem - 0.45, 0.2))} size={56}>O QUE ESTAVA <G>LIVRE</G></TituloFolha>
      <TituloFolha p={prog(t, c.q_quem - 0.25, 0.35) * (1 - prog(t, c.q_quando - 0.45, 0.2))} size={58}>COM QUEM <G>FALAR</G></TituloFolha>
      <TituloFolha p={prog(t, c.q_quando - 0.25, 0.35) * (1 - prog(t, c.v_hoje - 0.6, 0.25))} size={58}>E <G>QUANDO</G></TituloFolha>
      <SeloPlanta texto="INSCRIÇÃO DE POMPEIA · DESENHO ILUSTRATIVO" p={prog(t, 0.4, 0.4) * (1 - prog(t, c.o_lojas - 0.5, 0.3))} />
    </div>
  );
};

/* ------------------------------------------------ 2 · o anúncio de hoje ------------------------------------------------ */
const Campo: React.FC<{ y: number; tag: string; valor: string; p: number; estado: "ok" | "vazio" | "verde"; k?: number }> = ({ y, tag, valor, p, estado, k = 1 }) => {
  const cor = estado === "vazio" ? C.warn : estado === "verde" ? A.hex : LINHA;
  return (
    <g opacity={fade(p)}>
      <rect x={170} y={y} width={740} height={84} rx={12} fill={estado === "verde" ? aa(0.12) : estado === "vazio" ? "rgba(40,8,8,0.55)" : "rgba(7,8,10,0.75)"} stroke={cor} strokeWidth={TRACO} />
      <text x={200} y={y + 53} fill={estado === "ok" ? C.muted : cor} fontFamily={M} fontWeight={700} fontSize={26} letterSpacing="0.1em">{tag}</text>
      <text x={420} y={y + 53} fill={estado === "ok" ? C.text : cor} fontFamily={M} fontWeight={700} fontSize={28}>{valor.slice(0, Math.round(valor.length * clamp01(k)))}</text>
    </g>
  );
};

export const Hoje: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_hoje - 0.15;
  if (t < ini - 0.05 || t > c.cta_quer + 0.4) return null;
  const sai = prog(t, c.cta_quer - 0.2, 0.5);
  const f1 = prog(t, ini + 0.1, 0.4), f2 = prog(t, ini + 0.3, 0.4), f3 = prog(t, ini + 0.5, 0.4);
  const vazio = prog(t, c.v_quando - 0.25, 0.4);
  const preenche = prog(t, c.a_livre - 0.15, 0.9, ease.linear);
  const cli = prog(t, c.a_mudar - 0.25, 0.5);
  const mes = prog(t, c.a_mes - 0.2, 0.4);
  const serve = prog(t, c.a_serve - 0.2, 0.5);
  const d = [prog(t, c.d_que - 0.2, 0.4), prog(t, c.d_quem - 0.2, 0.4), prog(t, c.d_quando - 0.2, 0.4)];
  const estado3 = d[2] > 0.5 ? "verde" : preenche > 0 ? "ok" : vazio > 0.5 ? "vazio" : "ok";
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.3), 1 - sai) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.v_quando, s: 1.05, y: -40, e: ease.out }, { t: c.a_mudar, s: 1.03, y: -90, e: ease.inOut }, { t: c.d_que, s: 1.0, y: 0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <Contorno {...TELA} p={prog(t, ini, 0.6, ease.out)} tom={d[2] > 0.5 ? "accent" : "linha"} />
          <text x={150} y={170} fill={C.text} fontFamily={M} fontWeight={700} fontSize={28} letterSpacing="0.1em" opacity={fade(prog(t, ini + 0.2, 0.4))}>ANÚNCIO DE HOJE</text>
          {/* a foto do imóvel (esquema) */}
          <g opacity={fade(prog(t, ini + 0.15, 0.4))} stroke={LINHA} strokeWidth={TRACO * 0.8} fill="none">
            <rect x={170} y={200} width={740} height={150} rx={10} />
            <path d="M470 330 L470 270 L540 225 L610 270 L610 330 Z" />
            <rect x={525} y={290} width={30} height={40} />
          </g>
          <Campo y={380} tag="O QUÊ" valor="APTO, 2 QUARTOS" p={f1} estado={d[0] > 0.5 ? "verde" : "ok"} />
          <Campo y={480} tag="COM QUEM" valor="SEU CORRETOR" p={f2} estado={d[1] > 0.5 ? "verde" : "ok"} />
          <Campo y={580} tag="QUANDO" valor={preenche > 0 ? "LIVRE A PARTIR DE 15/01" : vazio > 0.5 ? "?" : "—"} k={preenche > 0 ? preenche : 1} p={f3} estado={estado3 as "ok" | "vazio" | "verde"} />
          <g opacity={fade(cli)}>
            <text x={190} y={724} textAnchor="start" fill={mes > 0.5 ? C.text : C.muted} fontFamily={M} fontWeight={700} fontSize={26} letterSpacing="0.08em">CLIENTE: MUDA EM JANEIRO</text>
          </g>
          <g opacity={fade(serve)}>
            <rect x={690} y={688} width={210} height={56} rx={28} fill={aa(0.15)} stroke={A.hex} strokeWidth={TRACO} />
            <path d="M716 716 L728 728 L746 704" fill="none" stroke={A.hex} strokeWidth={TRACO * 1.4} strokeLinecap="round" strokeLinejoin="round" />
            <text x={810} y={727} textAnchor="middle" fill={A.hex} fontFamily={M} fontWeight={700} fontSize={28} letterSpacing="0.1em">SERVE</text>
          </g>
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.35) * (1 - prog(t, c.a_data - 0.45, 0.2))} size={56}>ESQUECE <G>O QUANDO</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_data - 0.25, 0.35) * (1 - prog(t, c.a_serve - 0.45, 0.2))} size={52}>COLOQUE <G>A DATA</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_serve - 0.25, 0.35) * (1 - prog(t, c.d_que - 0.45, 0.2))} size={52}>SABE NA HORA <G>SE SERVE</G></TituloFolha>
      <TituloFolha p={prog(t, c.d_que - 0.25, 0.35)} size={48}>O QUÊ, COM QUEM <G>E QUANDO</G></TituloFolha>
      <SeloPlanta texto="ANÚNCIO E DATA ILUSTRATIVOS" p={prog(t, ini + 0.3, 0.4) * (1 - prog(t, c.a_mudar - 0.4, 0.3))} />
    </div>
  );
};
