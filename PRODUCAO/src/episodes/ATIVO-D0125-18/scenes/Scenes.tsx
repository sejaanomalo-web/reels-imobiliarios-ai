import React from "react";
import { C, DS, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { LINHA, Prancha, TRACO, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0125-18 — "A casa que parou o viaduto" (grade 25/01/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: o corte do vale, o viaduto que para na casa, a Justiça, a picareta e a inauguração. Folha 2: a venda e a assinatura vazia.
 * Folha 3 (mergulho): os nomes na matrícula, conferidos um a um. Folha 4: casa × nome. Desenho simplificado; fontes na Parte A do roteiro.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */
const Tr: React.FC<{ d: string; p: number; cor?: string; w?: number; fill?: string }> = ({ d, p, cor = LINHA, w = TRACO + 2, fill = "none" }) => p < 0.01 ? null : <path d={d} pathLength={1} strokeDasharray={p > 0.99 ? undefined : `${p} 1.01`} stroke={cor} strokeWidth={w} fill={p > 0.6 ? fill : "none"} strokeLinecap="round" strokeLinejoin="round" />;

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 390, y: 600, w: 300, h: 220 }, TELA = { x: 60, y: 60, w: 960, h: 760 };
const Cx: React.FC<{ x: number; y: number; w: number; h: number; cor?: string; children?: React.ReactNode }> = ({ x, y, w, h, cor = C.text, children }) => <g transform={`translate(${x} ${y})`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={20} fill={ESC} stroke={cor} strokeWidth={10} />{children}</g>;

/** Corte do vale; `k` = quanto do viaduto existe (0–1, a casa fica em 0,68); `casa` = opacidade da casa. */
export const Vale: React.FC<{ p?: number; k: number; casa: number; cor?: string; ac?: string }> = ({ p = 1, k, casa, cor = LINHA, ac = C.text }) => { const X = 90 + 900 * k; return <g>
  <Tr d="M90 330 H250 C330 330 330 640 450 640 H610 C700 640 690 330 760 330 H990" p={p} w={12} cor={C.muted} />
  {k > 0.01 ? <><path d={`M90 300 H${X} M90 330 H${X}`} stroke={cor} strokeWidth={11} fill="none" />{Array.from({ length: 26 }, (_, i) => 90 + i * 36).filter((x) => x < X - 20).map((x, i) => <path key={x} d={i % 2 ? `M${x} 330 L${x + 18} 300 L${x + 36} 330` : `M${x} 300 L${x + 18} 330 L${x + 36} 300`} stroke={cor} strokeWidth={5} fill="none" />)}{[360, 540, 700].filter((x) => x < X).map((x) => <path key={x} d={`M${x - 14} 330 L${x - 26} ${x === 540 ? 640 : x === 360 ? 560 : 560} M${x + 14} 330 L${x + 26} ${x === 540 ? 640 : x === 360 ? 600 : 540}`} stroke={cor} strokeWidth={9} fill="none" />)}</> : null}
  {casa > 0.01 ? <g opacity={casa} transform="translate(812 330)" stroke={ac} strokeWidth={11} strokeLinejoin="round" fill={ESC}><path d="M-100 0 V-150 H100 V0 Z M-124 -150 L0 -236 L124 -150 Z" /><path d="M-26 0 V-74 H26 V0 M-72 -114 H-42 V-80 H-72 Z M42 -114 H72 V-80 H42 Z" strokeWidth={8} /></g> : null}
</g>; };
const Pic: React.FC<{ x: number; y: number; r: number; m?: number }> = ({ x, y, r, m = 1 }) => <g transform={`translate(${x} ${y}) scale(${m} 1) rotate(${r})`} fill="none" stroke={C.text} strokeLinecap="round"><path d="M0 0 V-170" strokeWidth={15} /><path d="M-84 -138 Q0 -204 84 -138" strokeWidth={17} /></g>;
/** Contrato com três assinaturas; `f` mostra a que falta. */
const Contrato: React.FC<{ a: number; f: number }> = ({ a, f }) => <g><rect x={190} y={70} width={700} height={700} rx={24} fill={ESC} stroke={C.text} strokeWidth={11} /><Tt x={540} y={160} s={62}>VENDA</Tt><path d="M250 210 H830 M250 260 H740" stroke={C.muted} strokeWidth={10} strokeLinecap="round" />
  {[0, 1, 2].map((i) => { const y = 400 + i * 145, v = i === 2; return <g key={i}><path d={`M250 ${y} H830`} stroke={v && f > 0.5 ? C.warn : C.muted} strokeWidth={8} strokeDasharray={v ? "22 16" : undefined} />{v ? null : <Tr d={`M280 ${y - 22} c40 -70 70 -40 40 0 c-20 30 60 -80 90 -40 c20 30 -10 50 30 20 c40 -40 60 -20 90 0 c30 14 60 -20 110 -30`} p={prog(a, i * 0.5, 0.5)} w={11} cor={A.hex} />}</g>; })}
  <Tt x={540} y={668} s={64} cor={C.warn} o={f}>faltou alguém</Tt></g>;

/* ------------------------------------------------ 1 · o viaduto e a casa ------------------------------------------------ */
export const Viaduto: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const fim = c.v_venda - 0.75;
  if (t > fim + 0.4) return null;
  const k1 = 0.68 * prog(t, c.h_viaduto - 0.7, Math.max(1, c.h_parou - c.h_viaduto + 0.45), ease.linear), bate = prog(t, c.h_parou - 0.2, 0.2), cz = prog(t, c.h_casa - 0.3, 0.3), ju = prog(t, c.t_justica - 0.35, 0.35), pd = prog(t, c.p_perdeu - 0.25, 0.3), pi = prog(t, c.p_picareta - 0.5, 0.3) * (1 - prog(t, c.p_cha - 0.5, 0.25)), cai = prog(t, c.p_picareta, Math.max(0.6, c.p_cha - c.p_picareta - 0.4)), k = k1 + 0.32 * prog(t, c.p_cha - 0.5, 0.9, ease.inOut), ab = prog(t, c.p_cha - 0.1, 0.4), an = prog(t, c.p_noventa - 0.3, 0.35);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: 1 - prog(t, fim, 0.35) }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.02 }, { t: c.h_parou, s: 1.04, e: ease.inOut }, { t: c.t_caminho, s: 1.0, e: ease.inOut }, { t: c.t_barao, s: 1.03, e: ease.inOut }, { t: c.p_perdeu, s: 1.0, e: ease.inOut }, { t: c.p_picareta, s: 1.04, e: ease.inOut }, { t: c.p_noventa, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <Vale p={prog(t, -0.7, 0.8)} k={k} casa={1 - cai} cor={ab > 0.5 ? A.hex : LINHA} ac={cz > 0.5 && ju < 0.5 ? A.hex : pd > 0.5 ? C.warn : C.text} />
          <Tt x={560} y={236} s={60} cor={C.warn} o={bate * (1 - prog(t, c.t_caminho - 0.3, 0.3))}>parou</Tt><g opacity={bate * (1 - prog(t, c.p_cha - 0.6, 0.3))}><Tr d="M700 268 V362" p={bate} w={17} cor={C.warn} /></g>
          <Tt x={300} y={236} s={52} cor={C.muted} o={prog(t, c.h_viaduto, 0.3) * (1 - prog(t, c.h_parou + 1.2, 0.3))}>1888</Tt>
          <Tt x={330} y={186} s={58} cor={A.hex} o={prog(t, c.t_barao - 0.2, 0.3) * (1 - prog(t, c.p_perdeu - 0.3, 0.3))}>barão de Tatuí</Tt>
          <g opacity={ju * (1 - prog(t, c.p_cha - 0.6, 0.3))}><Cx x={540} y={724} w={520} h={104} cor={pd > 0.5 ? C.warn : A.hex}><Tt x={0} y={20} s={56} cor={pd > 0.5 ? C.warn : A.hex}>{pd > 0.5 ? "barão perdeu" : "Justiça"}</Tt></Cx></g>
          {pi > 0.02 ? <g opacity={pi}><Pic x={640} y={250} r={24 + 26 * Math.sin(t * 11)} /><Pic x={925} y={300} r={24 + 26 * Math.sin(t * 11 + 1.4)} m={-1} /></g> : null}
          <Tt x={540} y={200} s={66} cor={A.hex} o={ab}>Viaduto do Chá</Tt><Tt x={540} y={752} s={92} cor={A.hex} o={an}>1892</Tt>
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, c.h_parou - 0.5, 0.2))} size={56}>O <G>1º VIADUTO</G> DE SÃO PAULO</TituloFolha>
      <TituloFolha p={prog(t, c.h_parou - 0.25, 0.25) * (1 - prog(t, c.t_barao - 0.6, 0.2))} size={58}>PAROU POR <G>UMA CASA</G></TituloFolha>
      <TituloFolha p={prog(t, c.t_barao - 0.35, 0.3) * (1 - prog(t, c.p_picareta - 0.75, 0.2))} size={58}>O DONO <G>NÃO SAÍA</G></TituloFolha>
      <TituloFolha p={prog(t, c.p_picareta - 0.5, 0.3) * (1 - prog(t, c.p_cha - 0.6, 0.2))} size={58}>FORAM DE <G>PICARETA</G></TituloFolha>
      <TituloFolha p={prog(t, c.p_cha - 0.35, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>E ELE <G>ABRIU</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · a venda ------------------------------------------------ */
export const Venda: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_venda - 0.4;
  const mg = prog(t, c.a_irmao - 1.0, 0.65, ease.linear);
  if (t < ini - 0.05 || mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, c.a_irmao - 1.35, 0.25);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: prog(t, ini, 0.25) }}>
      <Camera drift={5} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.v_dono, s: 1.04, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.75 * card)}><Contrato a={prog(t, ini + 0.2, 1.1, ease.linear)} f={prog(t, c.v_dono - 0.55, 0.3)} /></g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={A.hex} strokeWidth={9} /><Tt x={540} y={690} s={46} cor={A.hex}>MATRÍCULA</Tt><path d="M430 734 H650 M430 776 H590" stroke={C.muted} strokeWidth={9} strokeLinecap="round" /></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.a_irmao - 1.0, 0.2))} size={58}>E A <G>SUA VENDA</G>?</TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 3 e 4 · os nomes e o fecho ------------------------------------------------ */
export const Nomes: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_irmao - 0.5, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const des = prog(t, c.d_viaduto - 0.6, 0.35), met = 1 - des, cf = prog(t, c.a_assinar + 0.9, 0.35), no = prog(t, c.d_nome - 0.5, 0.4);
  const R: [string, string, number][] = [["irmão", "herdou junto", c.a_irmao], ["ex-mulher", "ainda no papel", c.a_continua - 0.6], ["marido", "mora fora", c.a_marido]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_continua, s: 1.03, e: ease.inOut }, { t: c.a_assinar, s: 1.0, e: ease.inOut }, { t: c.a_fale, s: 1.04, e: ease.inOut }, { t: c.d_viaduto, s: 1.0, e: ease.inOut }, { t: c.d_nome, s: 1.03, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {met > 0.01 ? <g opacity={met}><Tr d="M90 60 H990 V776 H90 Z M90 180 H990 M90 378 H990 M90 576 H990" p={prog(t, ini, 0.6)} w={9} cor={C.muted} /><rect x={94} y={64} width={892} height={112} fill={aa(0.22 * cf)} /><Tt x={540} y={140} s={56} cor={cf > 0.5 ? A.hex : C.text}>MATRÍCULA</Tt>
            {R.map(([k, q, at], i) => { const p = prog(t, at - 0.3, 0.3), f = prog(t, c.a_fale - 0.2 + 0.25 * i, 0.25), y = 280 + i * 198; return p < 0.02 ? null : <g key={k} opacity={p}><g transform={`translate(180 ${y})`} fill="none" stroke={f > 0.5 ? A.hex : C.text} strokeWidth={11}><circle cy={-26} r={30} /><path d="M-54 56 Q0 -22 54 56" /></g><text x={270} y={y} fill={C.text} fontFamily={F.sans} fontWeight={800} fontSize={62}>{k}</text><text x={270} y={y + 58} fill={C.muted} fontFamily={F.sans} fontWeight={700} fontSize={46}>{q}</text>
              <rect x={740} y={y - 52} width={210} height={104} rx={22} fill={f > 0.5 ? A.hex : ESC} stroke={f > 0.5 ? A.hex : C.warn} strokeWidth={8} strokeDasharray={f > 0.5 ? undefined : "20 14"} opacity={prog(t, c.a_assinar - 0.4 + 0.1 * i, 0.25)} />{f > 0.02 ? <Tr d={`M806 ${y} L836 ${y + 26} L888 ${y - 26}`} p={f} w={15} cor={DS.cor.acento.ink} /> : null}</g>; })}</g> : null}
          {des > 0.01 ? <g opacity={des}><g transform="translate(110 40) scale(0.8)"><Vale k={0.68} casa={1} ac={C.warn} /><Tr d="M700 268 V362" p={1} w={17} cor={C.warn} /></g>
            {no > 0.02 ? <g opacity={no}><Cx x={540} y={682} w={860} h={170} cor={A.hex}><text x={-370} y={24} fill={A.hex} fontFamily={F.sans} fontWeight={800} fontSize={62}>quem mais assina?</text><path d="M210 30 H370" stroke={A.hex} strokeWidth={9} strokeDasharray="20 14" /></Cx></g> : null}</g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.a_assinar - 0.9, 0.2))} size={58}>TODO MUNDO <G>SABE</G>?</TituloFolha>
      <TituloFolha p={prog(t, c.a_assinar - 0.65, 0.3) * (1 - prog(t, c.a_fale - 0.6, 0.2))} size={58}>QUEM MAIS <G>ASSINA</G>?</TituloFolha>
      <TituloFolha p={prog(t, c.a_fale - 0.35, 0.3) * (1 - prog(t, c.d_viaduto - 0.8, 0.2))} size={58}>FALE COM <G>CADA UM</G></TituloFolha>
      <TituloFolha p={prog(t, c.d_viaduto - 0.45, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>UMA CASA. <G>UM NOME.</G></TituloFolha>
    </div>
  );
};
