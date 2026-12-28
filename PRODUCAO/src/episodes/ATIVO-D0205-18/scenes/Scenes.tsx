import React from "react";
import { C, DS, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0205-18 — "A casa sem cozinha" (grade 05/02/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: a elevação do chalé de Santos Dumont, a escada do pé direito e a comida que vinha do hotel.
 * Folha 2 (mergulho): a lista do cliente em planta, os cômodos vazios riscados e os imóveis que se abrem. Desenhos ilustrativos; fontes na Parte A.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Chalé de três andares na ladeira (900 × 640, canto em 90,80); `coz` 0–1 mostra a cozinha que não existe. */
export const Chale: React.FC<{ p: number; coz?: number }> = ({ p, coz = 0 }) => <g {...LJ} stroke={C.text} strokeWidth={10}><path d="M90 736 H300 L420 612 H990" stroke={C.muted} strokeWidth={9} opacity={p} /><g opacity={p}><path d="M430 612 V330 H690 V612 Z" fill={ESC} /><path d="M392 344 L560 146 L728 344 Z" fill={DS.cor.acento.deep} stroke={A.hex} /><path d="M430 430 H690 M430 522 H690" strokeWidth={7} stroke={C.muted} />{[[470, 356], [592, 356], [592, 448], [592, 540]].map(([x, y]) => <rect key={`${x}${y}`} x={x} y={y} width={60} height={50} strokeWidth={8} />)}<path d="M462 612 V540 H526 V612" /><path d="M300 736 V716 H326 V692 H352 V668 H378 V644 H404 V620 H430" stroke={A.hex} /></g>
  {coz > 0.01 ? <g opacity={coz}><rect x={764} y={420} width={210} height={190} strokeDasharray="22 16" stroke={C.muted} /><g stroke="none"><Tt x={869} y={390} s={50}>cozinha</Tt></g><path d="M790 446 L948 586 M948 446 L790 586" stroke={C.warn} strokeWidth={16} /></g> : null}</g>;
/** Escada vista de cima: cinco degraus recortados, alternando o lado; `n` pegadas acesas. */
const Recorte: React.FC<{ n: number }> = ({ n }) => <g>{[0, 1, 2, 3, 4].map((i) => { const dir = i % 2 === 0, y = 640 - i * 118; return <g key={i}><path d={dir ? `M400 ${y} H500 V${y - 46} H700 V${y + 62} H400 Z` : `M400 ${y - 46} H600 V${y} H700 V${y + 62} H400 Z`} {...LJ} stroke={C.text} strokeWidth={10} fill={ESC} />{n > i ? <g transform={`translate(${dir ? 612 : 488} ${y + 10}) scale(${dir ? 1 : -1} 1)`}><path d="M-22 40 Q-34 6 -26 -18 Q-20 -40 4 -40 Q28 -38 26 -8 Q24 16 14 42 Q-4 54 -22 40 Z" fill={dir ? A.hex : C.text} /></g> : null}</g>; })}</g>;
/** Hotel com a bandeja que viaja até o chalé. */
const Hotel: React.FC<{ o: number; k: number }> = ({ o, k }) => o < 0.01 ? null : <g opacity={o}><rect x={800} y={330} width={170} height={282} {...LJ} stroke={A.hex} strokeWidth={10} fill={ESC} />{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={826 + (i % 2) * 68} y={360 + Math.floor(i / 2) * 70} width={46} height={40} {...LJ} stroke={C.text} strokeWidth={7} />)}<Tt x={885} y={304} s={54} cor={A.hex}>hotel</Tt><g transform={`translate(${800 - 150 * k} ${570 - 60 * Math.sin(Math.PI * k)})`}><path d="M-56 0 H56 M-42 -4 Q-42 -46 0 -46 Q42 -46 42 -4 Z M0 -46 V-60" {...LJ} stroke={A.hex} strokeWidth={10} fill={DS.cor.acento.deep} /></g></g>;
type Amb = [string, number, number, number, number];
const AMB: Amb[] = [["sala", 90, 90, 290, 250], ["cozinha", 380, 90, 210, 250], ["jantar", 590, 90, 400, 250], ["quarto 1", 90, 340, 300, 210], ["quarto 2", 390, 340, 300, 210], ["quarto 3", 690, 340, 300, 210], ["vaga 1", 90, 580, 440, 150], ["vaga 2", 550, 580, 440, 150]];
/** A lista em planta; `on` acende, `x` risca. */
export const Lista8: React.FC<{ on: (n: string) => number; x: (n: string) => number; vazio?: number }> = ({ on, x, vazio = 0 }) => <g>{AMB.map(([n, a, b, w, h]) => { const k = on(n), r = x(n); return <g key={n}><rect x={a} y={b} width={w} height={h} {...LJ} stroke={r > 0.5 ? C.warn : k > 0.5 ? A.hex : C.text} strokeWidth={k > 0.5 || r > 0.5 ? 12 : 8} fill={k > 0.5 && r < 0.5 ? DS.cor.acento.deep : ESC} /><Tt x={a + w / 2} y={b + h / 2 + (h < 200 ? -4 : 18)} s={n === "cozinha" ? 46 : 52} cor={r > 0.5 ? C.warn : k > 0.5 ? A.hex : C.text}>{n}</Tt>{vazio > 0.02 && (n === "jantar" || n === "vaga 2") ? <Tt x={a + w / 2} y={b + h / 2 + (h < 200 ? 46 : 66)} s={42} cor={C.muted} o={vazio * (1 - r)}>vazio</Tt> : null}{r > 0.02 ? <path d={`M${a + 24} ${b + h - 22} L${a + 24 + (w - 48) * r} ${b + h - 22 - (h - 44) * r}`} {...LJ} stroke={C.warn} strokeWidth={14} /> : null}</g>; })}</g>;

/* ------------------------------------------------ 1 · o chalé ------------------------------------------------ */
export const Encantada: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const mg = prog(t, c.v_lista - 1.15, 0.6, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, c.v_lista - 1.4, 0.22);
  const esc = prog(t, c.t_escada - 0.3, 0.3) * (1 - prog(t, c.t_comida - 0.55, 0.3)), ho = prog(t, c.t_comida - 0.25, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.04 }, { t: c.h_dumont, s: 1.0, e: ease.inOut }, { t: c.h_cozinha, s: 1.02, e: ease.inOut }, { t: c.t_petropolis, s: 1.0, e: ease.inOut }, { t: c.t_escada, s: 1.02, e: ease.inOut }, { t: c.t_pe, s: 1.0, e: ease.inOut }, { t: c.t_comida, s: 1.02, e: ease.inOut }, { t: c.t_hotel, s: 1.0, e: ease.inOut }, { t: c.p_faltava, s: 1.02, e: ease.inOut }, { t: c.p_nada, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            <g opacity={1 - esc}><Chale p={prog(t, -0.3, 0.5)} coz={prog(t, c.h_cozinha - 0.35, 0.2) * (1 - prog(t, c.t_petropolis - 0.2, 0.3))} /><Tt x={230} y={240} s={76} cor={A.hex} o={prog(t, c.t_petropolis + 0.2, 0.25) * (1 - ho)}>1918</Tt><Hotel o={ho} k={prog(t, c.t_hotel - 0.6, 1.1, ease.inOut)} /><g opacity={prog(t, c.p_faltava - 0.4, 0.25) * (1 - prog(t, c.p_nada - 0.9, 0.2))}><Tt x={230} y={240} s={56} cor={C.warn}>falta algo?</Tt></g><Tt x={250} y={240} s={48} cor={A.hex} o={prog(t, c.p_nada - 0.4, 0.2)}>para ele, não</Tt></g>
            {esc > 0.01 ? <g opacity={esc}><Recorte n={5 * prog(t, c.t_pe - 0.5, 1.0, ease.linear)} /><Tt x={210} y={420} s={56} cor={A.hex} o={prog(t, c.t_pe - 0.2, 0.2)}>pé direito</Tt><Tt x={210} y={486} s={56} cor={A.hex} o={prog(t, c.t_pe - 0.2, 0.2)}>primeiro</Tt></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={A.hex} strokeWidth={9} /><Tt x={540} y={688} s={58} cor={C.text}>a lista dele</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, c.t_escada - 0.45, 0.2))} size={58}>A CASA DE <G>SANTOS DUMONT</G></TituloFolha>
      <TituloFolha p={prog(t, c.t_escada - 0.15, 0.3) * (1 - prog(t, c.t_comida - 0.5, 0.2))} size={58}>A <G>ESCADA</G></TituloFolha>
      <TituloFolha p={prog(t, c.t_comida - 0.2, 0.3) * (1 - prog(t, c.v_lista - 1.35, 0.2))} size={58}>A COMIDA <G>VINHA DE FORA</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · a lista ------------------------------------------------ */
export const Cortes: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_lista - 0.75, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const pl = 1 - prog(t, c.a_abre - 0.5, 0.22), ab = prog(t, c.a_abre - 0.4, 0.25) * (1 - prog(t, c.d_tudo - 0.95, 0.22)), pf = prog(t, c.d_tudo - 0.85, 0.3);
  const acende = (n: string) => n === "jantar" ? Math.max(prog(t, c.v_jantar - 0.25, 0.15) * (1 - prog(t, c.v_usa - 0.8, 0.2)), 0) : n.startsWith("quarto") ? prog(t, c.v_quartos - 0.25 + Number(n.slice(-1)) * 0.08, 0.12) * (1 - prog(t, c.v_usa - 0.8, 0.2)) : n.startsWith("vaga") ? prog(t, c.v_vagas - 0.25 + Number(n.slice(-1)) * 0.08, 0.12) * (1 - prog(t, c.v_usa - 0.8, 0.2)) : 0;
  const risca = (n: string) => n === "jantar" ? prog(t, c.a_risque - 0.1, 0.25) : n === "vaga 2" ? prog(t, c.a_risque + 0.2, 0.25) : 0;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.v_lista, s: 1.0, e: ease.inOut }, { t: c.v_jantar, s: 1.02, e: ease.inOut }, { t: c.v_quartos, s: 1.0, e: ease.inOut }, { t: c.v_vagas, s: 1.02, e: ease.inOut }, { t: c.v_usa, s: 1.0, e: ease.inOut }, { t: c.a_pergunte, s: 1.02, e: ease.inOut }, { t: c.a_vazio, s: 1.0, e: ease.inOut }, { t: c.a_jantar, s: 1.02, e: ease.inOut }, { t: c.a_vaga, s: 1.0, e: ease.inOut }, { t: c.a_risque, s: 1.02, e: ease.inOut }, { t: c.a_abre, s: 1.0, e: ease.inOut }, { t: c.d_tudo, s: 1.02, e: ease.inOut }, { t: c.d_usa, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {pl > 0.01 ? <g opacity={pl}><Lista8 on={(n) => Math.max(acende(n), n === "jantar" ? prog(t, c.a_jantar - 0.25, 0.12) : n === "vaga 2" ? prog(t, c.a_vaga - 0.25, 0.12) : 0)} x={risca} vazio={prog(t, c.a_vazio - 0.3, 0.2)} /></g> : null}
          {ab > 0.01 ? <g opacity={ab}>{[0, 1, 2, 3, 4, 5].map((i) => { const k = i < 2 ? 1 : prog(t, c.a_abre - 0.15 + (i - 2) * 0.16, 0.16), on = i >= 2 && k > 0.5; return <g key={i} transform={`translate(${245 + (i % 3) * 295} ${240 + Math.floor(i / 3) * 330})`}><rect x={-130} y={-130} width={260} height={270} rx={18} {...LJ} stroke={on ? A.hex : C.muted} strokeWidth={on ? 12 : 8} fill={on ? DS.cor.acento.deep : ESC} opacity={i < 2 ? 1 : 0.35 + 0.65 * k} /><g {...LJ} stroke={on ? A.hex : C.muted} strokeWidth={9} opacity={i < 2 ? 1 : 0.35 + 0.65 * k}><path d="M-76 84 V-20 L0 -86 L76 -20 V84 Z M-20 84 V24 H24 V84" /></g></g>; })}</g> : null}
          {pf > 0.01 ? <g opacity={pf}><Lista8 on={(n) => ["jantar", "vaga 2"].includes(n) ? 0 : prog(t, c.d_usa - 0.35, 0.2)} x={(n) => ["jantar", "vaga 2"].includes(n) ? 1 : 0} /></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.v_usa - 1.0, 0.2))} size={58}>A CASA <G>TEM QUE TER</G></TituloFolha>
      <TituloFolha p={prog(t, c.v_usa - 0.7, 0.3) * (1 - prog(t, c.a_vazio - 1.2, 0.2))} size={58}>E O QUE <G>NÃO USA?</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_vazio - 0.9, 0.3) * (1 - prog(t, c.a_risque - 0.35, 0.2))} size={58}>VAZIO <G>A SEMANA TODA</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_risque - 0.1, 0.3) * (1 - prog(t, c.d_tudo - 0.95, 0.2))} size={58}>RISCOU, <G>ABRIU OPÇÕES</G></TituloFolha>
      <TituloFolha p={prog(t, c.d_tudo - 0.7, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>TEM O QUE <G>ELE USA</G></TituloFolha>
    </div>
  );
};
