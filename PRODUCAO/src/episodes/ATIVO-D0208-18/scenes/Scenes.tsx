import React from "react";
import { C, DS, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0208-18 — "A placa de oito lados" (grade 08/02/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: o octógono ganha os lados, a noite apaga a placa, mais lados = mais perigo.
 * Folha 2 (mergulho): anúncios com o nome tampado; três encaixes que se repetem; a forma antes do nome. Desenhos ilustrativos; fontes na Parte A.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Polígono regular de `n` lados, centro em 0; `p` desenha lado a lado. */
export const Pol: React.FC<{ n: number; r: number; p?: number; cor?: string; w?: number; fill?: string; g?: number }> = ({ n, r, p = 1, cor = C.text, w = 12, fill = ESC, g }) => { const a0 = g ?? (n === 8 ? Math.PI / 8 : n === 4 ? Math.PI / 4 : -Math.PI / 2), pt = Array.from({ length: n + 1 }, (_, i) => [r * Math.cos(a0 + (i * 2 * Math.PI) / n), r * Math.sin(a0 + (i * 2 * Math.PI) / n)]); return <path d={"M" + pt.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(" L")} {...LJ} stroke={cor} strokeWidth={w} fill={p > 0.99 ? fill : "none"} pathLength={1} strokeDasharray={p > 0.99 ? undefined : 1} strokeDashoffset={p > 0.99 ? undefined : 1 - p} />; };
/** Anúncio em linha (260 × 400, centro em 0): fotos, frase, cor e nome; `tapa` cobre o nome; `f`/`r`/`k` = encaixes iguais. */
export const Anu3: React.FC<{ v: number; tapa?: number; f?: number; r?: number; k?: number; nome?: number }> = ({ v, tapa = 0, f = 0, r = 0, k = 0, nome = 0 }) => { const G0: [number, number, number, number][][] = [[[-110, -180, 220, 120], [-110, -50, 104, 70], [6, -50, 104, 70]], [[-110, -180, 104, 190], [6, -180, 104, 90], [6, -80, 104, 90]], [[-110, -180, 220, 70], [-110, -100, 220, 120]]], ig = f > 0.5; return <g {...LJ} strokeWidth={9} stroke={C.text}><rect x={-130} y={-200} width={260} height={400} rx={18} fill={k > 0.5 ? DS.cor.acento.deep : ESC} stroke={k > 0.5 ? A.hex : C.text} strokeWidth={k > 0.5 ? 13 : 10} />{G0[ig ? 0 : v % 3].map(([x, y, w, h], i) => <g key={i}><rect x={x} y={y} width={w} height={h} rx={8} stroke={ig ? A.hex : C.muted} fill={ig ? aa(0.16) : "none"} />{ig ? <text x={x + w / 2} y={y + h / 2 + 15} textAnchor="middle" fill={A.hex} stroke="none" fontFamily={F.sans} fontWeight={800} fontSize={42}>{String(i + 1)}</text> : null}</g>)}<path d={r > 0.5 ? "M-106 58 H106 M-106 92 H40" : ["M-106 58 H30", "M-60 58 H60 M-90 92 H90", "M-10 58 H106 M-106 92 H-40"][v % 3]} stroke={r > 0.5 ? A.hex : C.muted} strokeWidth={r > 0.5 ? 17 : 13} />{nome > 0.5 ? <g><rect x={-108} y={122} width={216} height={58} rx={12} fill={A.hex} stroke="none" /><text x={0} y={164} textAnchor="middle" fill={DS.cor.acento.ink} stroke="none" fontFamily={F.sans} fontWeight={800} fontSize={40}>seu nome</text></g> : tapa > 0.02 ? <rect x={-112} y={120} width={224 * tapa} height={62} rx={8} fill={C.text} stroke="none" /> : <text x={0} y={166} textAnchor="middle" fill={C.text} stroke="none" fontFamily={F.sans} fontWeight={800} fontSize={40}>seu nome</text>}</g>; };

/* ------------------------------------------------ 1 · a placa ------------------------------------------------ */
export const Placa8: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const mg = prog(t, c.v_anuncios - 1.0, 0.55, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, c.v_anuncios - 1.35, 0.22);
  const est = c.t_unidos - 0.6, reg = c.p_regra - 0.6, sil = c.p_oito - 0.05;
  const s1 = 1 - prog(t, est, 0.25), s2 = prog(t, est + 0.1, 0.3) * (1 - prog(t, reg - 0.1, 0.25)), s3 = prog(t, reg + 0.05, 0.3) * (1 - prog(t, sil - 0.1, 0.25)), s4 = prog(t, sil + 0.05, 0.3);
  const lados = Math.min(8, 2 + 6 * prog(t, -0.1, c.h_lados + 0.1, ease.linear)), esc = prog(t, c.t_luz - 0.3, 0.5), FM: [number, string][] = [[3, "3"], [4, "4"], [6, "6"], [8, "8"]], anda = prog(t, c.p_ler - 0.8, 1.6, ease.out);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.04 }, { t: c.h_placa, s: 1.0, e: ease.inOut }, { t: c.h_lados, s: 1.02, e: ease.inOut }, { t: c.t_unidos, s: 1.0, e: ease.inOut }, { t: c.t_luz, s: 1.02, e: ease.inOut }, { t: c.t_ler, s: 1.0, e: ease.inOut }, { t: c.p_regra, s: 1.02, e: ease.inOut }, { t: c.p_perigo, s: 1.0, e: ease.inOut }, { t: c.p_oito, s: 1.02, e: ease.inOut }, { t: c.p_ler, s: 1.0, e: ease.inOut }, { t: c.p_forma, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {s1 > 0.01 ? <g opacity={s1}><g transform="translate(540 440)"><Pol n={8} r={300} p={lados / 8} cor={A.hex} w={20} /><Tt x={0} y={74} s={210} cor={C.text}>{String(Math.floor(lados + 0.02))}</Tt></g></g> : null}
            {s2 > 0.01 ? <g opacity={s2}><path d="M430 330 L120 760 M610 330 L960 760 M520 380 V440 M518 500 V590 M516 660 V750" {...LJ} stroke={C.muted} strokeWidth={9} /><path d="M80 330 H1000" {...LJ} stroke={C.muted} strokeWidth={7} /><g transform="translate(790 340)"><path d="M0 100 V390" {...LJ} stroke={C.text} strokeWidth={13} opacity={1 - 0.6 * esc} /><Pol n={4} r={150} cor={C.text} w={12} g={0} /><g opacity={1 - esc}><Tt x={0} y={20} s={58}>PARE</Tt></g><Tt x={0} y={42} s={120} cor={C.warn} o={prog(t, c.t_ler - 0.4, 0.2)}>?</Tt></g><rect x={-300} y={-500} width={1700} height={2000} fill="#05070B" opacity={0.42 * esc} />
              <g transform="translate(330 620)" {...LJ} stroke={C.text} strokeWidth={11}><path d="M-130 60 V-10 L-90 -30 L-60 -96 H70 L104 -30 L134 -10 V60 Z" fill={ESC} /><path d="M-52 -78 H-4 V-34 H-72 Z M16 -78 H58 L82 -34 H16 Z" strokeWidth={8} /><circle cx={-74} cy={62} r={34} fill={ESC} /><circle cx={78} cy={62} r={34} fill={ESC} /></g><Tt x={300} y={250} s={110} o={1 - prog(t, c.t_ler - 0.4, 0.2)}>1923</Tt><Tt x={330} y={250} s={64} cor={C.warn} o={prog(t, c.t_ler - 0.25, 0.2)}>quem lê?</Tt></g> : null}
            {s3 > 0.01 ? <g opacity={s3}>{FM.map(([n, r], i) => { const k = prog(t, reg + 0.1 + i * 0.22, 0.25, ease.out), x = 190 + i * 234; return k < 0.02 ? null : <g key={n} transform={`translate(${x} ${470 + 40 * (1 - k)})`} opacity={k}><Pol n={n} r={64 + i * 14} cor={i === 3 ? A.hex : C.text} w={11} /><Tt x={0} y={26} s={72} cor={i === 3 ? A.hex : C.text}>{r}</Tt></g>; })}<g {...LJ} stroke={C.warn} strokeWidth={13} opacity={prog(t, c.p_perigo - 0.5, 0.2)}><path d={`M130 670 H${130 + 800 * prog(t, c.p_perigo - 0.4, 0.5, ease.out)}`} /><path d="M898 638 L936 670 L898 702" opacity={prog(t, c.p_perigo, 0.2)} /></g><Tt x={540} y={300} s={66} o={1 - prog(t, c.p_perigo - 0.5, 0.2)}>mais lados</Tt><Tt x={540} y={300} s={66} cor={C.warn} o={prog(t, c.p_perigo - 0.3, 0.2)}>mais perigo</Tt></g> : null}
            {s4 > 0.01 ? <g opacity={s4}><path d="M90 746 H990" {...LJ} stroke={C.text} strokeWidth={12} /><path d="M740 560 V742" {...LJ} stroke={C.muted} strokeWidth={13} /><g transform="translate(740 400)"><Pol n={8} r={190} cor={A.hex} w={17} fill={t > c.p_forma - 0.3 ? aa(0.3) : ESC} /><Tt x={0} y={36} s={104} cor={C.text} o={(1 - prog(t, c.p_ler - 0.7, 0.3))}>PARE</Tt></g><g transform={`translate(${190 + 130 * anda} 672)`} {...LJ} stroke={C.text} strokeWidth={11}><path d="M-130 40 V-20 L-84 -36 L-56 -100 H60 L100 -36 L134 -20 V40 Z" fill={ESC} /><path d="M-46 -82 H0 V-40 H-66 Z M18 -82 H50 L76 -40 H18 Z" strokeWidth={8} /><circle cx={-74} cy={42} r={32} fill={ESC} /><circle cx={78} cy={42} r={32} fill={ESC} /></g><Tt x={300} y={330} s={72} cor={A.hex} o={prog(t, c.p_forma - 0.3, 0.2)}>é a forma</Tt></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={A.hex} strokeWidth={9} /><Tt x={540} y={688} s={58} cor={C.text}>anúncios</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, est, 0.2))} size={58}>POR QUE <G>OITO LADOS?</G></TituloFolha>
      <TituloFolha p={prog(t, est + 0.25, 0.3) * (1 - prog(t, reg - 0.1, 0.2))} size={58}>DE NOITE, <G>NINGUÉM LIA</G></TituloFolha>
      <TituloFolha p={prog(t, reg + 0.15, 0.3) * (1 - prog(t, sil - 0.1, 0.2))} size={58}>A REGRA <G>DOS LADOS</G></TituloFolha>
      <TituloFolha p={prog(t, sil + 0.15, 0.3) * (1 - prog(t, c.v_anuncios - 1.25, 0.2))} size={58}>NÃO LÊ. <G>RECONHECE</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · os seus anúncios ------------------------------------------------ */
export const Assina: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_anuncios - 0.6, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const tapa = prog(t, c.v_tampe - 0.15, 0.35), tres = c.a_tres - 0.7, des = c.d_forma - 0.75;
  const f = prog(t, c.a_ordem - 0.25, 0.1), r = prog(t, c.a_frase - 0.35, 0.1), k = prog(t, c.a_cor - 0.25, 0.1), nm = prog(t, c.d_nome - 0.25, 0.1), rep = prog(t, c.a_repita - 0.3, 0.4);
  const rot: [string, number, number, string][] = [["de quem são?", c.v_sabe - 0.3, tres - 0.1, C.warn], ["três coisas fixas", c.a_tres - 0.35, c.a_ordem - 0.45, C.text], ["1. ordem das fotos", c.a_ordem - 0.25, c.a_frase - 0.9, A.hex], ["2. primeira frase", c.a_frase - 0.7, c.a_cor - 0.4, A.hex], ["3. cor do post", c.a_cor - 0.22, c.a_repita - 0.45, A.hex], ["por um mês", c.a_repita - 0.25, des - 0.1, C.text]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.v_anuncios, s: 1.0, e: ease.inOut }, { t: c.v_tampe, s: 1.02, e: ease.inOut }, { t: c.v_sabe, s: 1.0, e: ease.inOut }, { t: c.a_tres, s: 1.02, e: ease.inOut }, { t: c.a_ordem, s: 1.0, e: ease.inOut }, { t: c.a_frase, s: 1.02, e: ease.inOut }, { t: c.a_cor, s: 1.0, e: ease.inOut }, { t: c.a_repita, s: 1.02, e: ease.inOut }, { t: c.d_forma, s: 1.0, e: ease.inOut }, { t: c.d_nome, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {[0, 1, 2].map((i) => <g key={i} transform={`translate(${230 + i * 310} ${500 + 8 * Math.sin(t * 2 + i) * rep}) scale(1.06)`}><Anu3 v={i} tapa={tapa} f={f} r={r} k={k} nome={nm} /></g>)}
          {rot.map(([x, a, b, cor]) => <Tt key={x} x={540} y={232} s={68} cor={cor} o={prog(t, a, 0.18) * (1 - prog(t, b, 0.18))}>{x}</Tt>)}
          <Tt x={540} y={232} s={68} cor={C.text} o={prog(t, c.d_forma - 0.4, 0.2) * (1 - prog(t, c.d_nome - 0.55, 0.18))}>primeiro, a forma</Tt>
          <Tt x={540} y={232} s={68} cor={A.hex} o={prog(t, c.d_nome - 0.3, 0.2)}>depois, o nome</Tt>
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, tres, 0.2))} size={58}>TAMPE <G>O SEU NOME</G></TituloFolha>
      <TituloFolha p={prog(t, tres + 0.25, 0.3) * (1 - prog(t, des, 0.2))} size={58}>A SUA <G>PLACA</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.25, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>FORMA <G>ANTES DO NOME</G></TituloFolha>
    </div>
  );
};
