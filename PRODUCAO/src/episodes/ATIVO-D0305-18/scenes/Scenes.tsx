import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0305-18 — "A casa que mudou de país" (grade 05/03/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: fronteira passa por baixo da casa, cidade cortada, porta da frente decide o país, medem de novo, trocam porta por janela.
 * Folha 2 (mergulho): regra que não vale aqui, casa na divisa, imposto cobrado por duas cidades, três papéis, duas prefeituras, escola e posto, a linha anda. Desenhos simplificados.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Casa de frente em linha (~330 × 340; chão em 0): `sw` 0–1 troca a porta (direita) com a janela (esquerda). */
export const Csn: React.FC<{ x: number; y: number; s?: number; sw?: number; cor?: string; porta?: string }> = ({ x, y, s = 1, sw = 0, cor = C.text, porta = C.text }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor}><path d="M-160 0 V-190 H160 V0 Z" strokeWidth={13} fill={ESC} /><path d="M-190 -182 L0 -330 L190 -182 Z" strokeWidth={13} fill={ESC} /><g transform={`translate(${75 - 150 * sw} 0)`} stroke={porta}><path d="M-38 0 V-130 H38 V0" strokeWidth={12} fill={ESC} /><path d="M18 -62 V-58" strokeWidth={13} /></g><g transform={`translate(${-75 + 150 * sw} 0)`}><rect x={-42} y={-132} width={84} height={74} rx={5} strokeWidth={11} fill={ESC} /><path d="M0 -132 V-58" strokeWidth={8} /></g></g>;
/** Linha de fronteira na vertical com cruzinhas: de `a` a `b`. */
export const Fnt: React.FC<{ x: number; a: number; b: number; cor?: string }> = ({ x, a, b, cor = A.hex }) => <g {...LJ} stroke={cor}><path d={`M${x} ${a} V${b}`} strokeWidth={13} strokeDasharray="34 26" />{Array.from({ length: Math.max(1, Math.floor((b - a) / 170)) }, (_, i) => <path key={i} d={`M${x - 26} ${a + 78 + i * 170} H${x + 26}`} strokeWidth={13} />)}</g>;
/** Prefeitura de frente (~300 × 260; chão em 0). */
const Prf: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = C.text }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={12}><path d="M-150 0 V-26 H150 V0 Z M-160 -160 L0 -250 L160 -160 Z" fill={ESC} /><path d="M-112 -32 V-154 M-38 -32 V-154 M38 -32 V-154 M112 -32 V-154 M0 -250 V-310 H52 V-276 H0" /></g>;
/** Escola (0) e posto de saúde (1) (~260 × 230; chão em 0). */
const Edf: React.FC<{ i: number; x: number; y: number; s?: number; cor?: string }> = ({ i, x, y, s = 1, cor = A.hex }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={12}>{i === 0 ? <><path d="M-140 0 V-120 H140 V0 Z M-60 -120 L0 -190 L60 -120" fill={ESC} /><path d="M0 -190 V-256 H50 V-222 H0" /><path d="M-28 0 V-70 H28 V0" /><rect x={-108} y={-84} width={44} height={40} rx={4} strokeWidth={9} /><rect x={64} y={-84} width={44} height={40} rx={4} strokeWidth={9} /></> : <><path d="M-140 0 V-200 H140 V0 Z" fill={ESC} /><path d="M0 -168 V-92 M-38 -130 H38" strokeWidth={24} /><path d="M-32 0 V-60 H32 V0" /></>}</g>;
/** Carimbo inclinado (~`w` × 130). */
const Cb2: React.FC<{ x: number; y: number; w: number; cor: string; p: number; r?: number; s?: number; children: string }> = ({ x, y, w, cor, p, r = -5, s = 78, children }) => p < 0.02 ? null : <g transform={`translate(${x} ${y}) rotate(${r}) scale(${1.3 - 0.3 * p})`} opacity={p}><rect x={-w / 2} y={-68} width={w} height={136} rx={16} {...LJ} stroke={cor} strokeWidth={13} fill={ESC} /><Tt x={0} y={28} s={s} cor={cor}>{children}</Tt></g>;
/** Pessoa em linha (~100 de altura em s = 1, base em 0). */
const Gt: React.FC<{ x: number; y: number; s?: number; cor: string }> = ({ x, y, s = 1, cor }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={6}><circle cy={-86} r={14} fill={ESC} /><path d="M-22 0 V-40 Q-22 -64 0 -64 Q22 -64 22 -40 V0" fill={ESC} /></g>;

/* ------------------------------------------------ 1 · a porta que decide o país ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, X = c.v_regra - 0.35;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 1.05, 0.2);
  const baa = c.t_baarle - 0.7, reg = Math.min(c.t_porta - 2.6, c.t_dentro + 1.6), med = c.p_mediram - 0.7, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(-0.5, baa), q2 = w(baa, reg), q3 = prog(t, reg, 0.25);
  const lx = 760 - 440 * prog(t, 0.35, Math.max(0.6, c.h_pais - 0.3), ease.inOut);
  const cai = prog(t, c.p_caiu - 0.5, 0.5, ease.inOut), sw = prog(t, c.p_trocaram - 0.2, 0.9, ease.inOut), volta = li(c.p_voltou), hol = cai > 0.5 && volta < 0.5;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.04 }, { t: c.h_pais, s: 1.0, e: ease.inOut }, { t: c.t_baarle, s: 1.02, e: ease.inOut }, { t: c.t_dentro, s: 1.0, e: ease.inOut }, { t: c.t_porta, s: 1.02, e: ease.inOut }, { t: c.p_mediram, s: 1.0, e: ease.inOut }, { t: c.p_caiu, s: 1.02, e: ease.inOut }, { t: c.p_trocaram, s: 1.0, e: ease.inOut }, { t: c.p_voltou, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q1 > 0.01 ? <g opacity={q1}><Tt x={215} y={120} s={54} cor={lx > 540 ? A.hex : C.muted}>Bélgica</Tt><Tt x={865} y={120} s={54} cor={lx > 540 ? C.muted : A.hex}>Holanda</Tt><path d="M90 620 H990" {...LJ} stroke={C.text} strokeWidth={13} /><Fnt x={lx} a={160} b={760} /><Csn x={540} y={614} s={1.15} /></g> : null}
            {q2 > 0.01 ? <g opacity={q2}>{([[110, 120, 190, 130], [350, 120, 170, 130], [760, 120, 220, 130], [110, 310, 150, 150], [320, 310, 210, 150], [790, 320, 190, 140], [110, 520, 220, 130], [390, 520, 130, 130], [760, 520, 220, 130]] as number[][]).map(([x, y, l, h], i) => <rect key={i} x={x} y={y} width={l} height={h} rx={8} {...LJ} stroke={C.muted} strokeWidth={8} />)}<rect x={580} y={300} width={170} height={170} rx={8} {...LJ} stroke={li(c.t_dentro) > 0.5 ? A.hex : C.muted} strokeWidth={li(c.t_dentro) > 0.5 ? 15 : 8} fill={ESC} /><path d="M650 90 L620 280 L690 390 L640 500 L700 690" {...LJ} stroke={A.hex} strokeWidth={14} strokeDasharray="34 24" /><Tt x={300} y={756} s={58} cor={C.text}>Bélgica</Tt><Tt x={840} y={756} s={58} cor={C.text}>Holanda</Tt></g> : null}
            {q3 > 0.01 ? <g opacity={q3}><Tt x={215} y={110} s={54} cor={C.text}>Bélgica</Tt><Tt x={865} y={110} s={54} cor={C.text}>Holanda</Tt><path d="M90 600 H990" {...LJ} stroke={C.text} strokeWidth={13} /><Csn x={540} y={594} s={1.4} sw={sw} porta={t < c.t_porta - 0.35 ? C.text : hol ? C.warn : A.hex} /><Fnt x={730 - 190 * cai} a={150} b={650} cor={hol ? C.warn : A.hex} /><Tt x={540} y={740} s={66} cor={hol ? C.warn : A.hex} o={li(c.t_porta)}>{hol ? "agora é da Holanda" : volta > 0.5 ? "voltou para a Bélgica" : "a casa é da Bélgica"}</Tt></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={56} cor={C.text}>e aqui no</Tt><Tt x={540} y={724} s={56} cor={C.text}>Brasil?</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, baa - 0.12, 0.2))} size={58}>MUDOU <G>DE PAÍS</G></TituloFolha>
      <TituloFolha p={prog(t, baa + 0.13, 0.3) * (1 - prog(t, reg - 0.12, 0.2))} size={58}>BAARLE, <G>CORTADA AO MEIO</G></TituloFolha>
      <TituloFolha p={prog(t, reg + 0.13, 0.3) * (1 - prog(t, med - 0.12, 0.2))} size={58}>A <G>PORTA</G> DECIDE</TituloFolha>
      <TituloFolha p={prog(t, med + 0.13, 0.3) * (1 - prog(t, X - 1.0, 0.2))} size={58}>MEDIRAM <G>DE NOVO</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · a divisa das cidades ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_regra - 0.8, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const div = c.v_divisa - 1.1, ser = c.a_sergipe - 0.6, tre = c.a_anuncio - 2.2, per = c.a_pergunte - 0.4, esc = c.a_escola - 1.3, anda = c.d_casa - 0.6, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, div), q2 = w(div, ser), q3 = w(ser, tre), q4 = w(tre, per), q5 = w(per, esc), q6 = w(esc, anda), q7 = prog(t, anda, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.v_regra, s: 1.0, e: ease.inOut }, { t: c.v_divisa, s: 1.02, e: ease.inOut }, { t: c.a_sergipe, s: 1.0, e: ease.inOut }, { t: c.a_vizinha, s: 1.02, e: ease.inOut }, { t: c.a_justica, s: 1.0, e: ease.inOut }, { t: c.a_anuncio, s: 1.02, e: ease.inOut }, { t: c.a_registro, s: 1.0, e: ease.inOut }, { t: c.a_iptu, s: 1.02, e: ease.inOut }, { t: c.a_pergunte, s: 1.0, e: ease.inOut }, { t: c.a_escola, s: 1.02, e: ease.inOut }, { t: c.a_posto, s: 1.0, e: ease.inOut }, { t: c.d_casa, s: 1.02, e: ease.inOut }, { t: c.d_linha, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><path d="M90 600 H990" {...LJ} stroke={C.text} strokeWidth={13} /><Csn x={540} y={594} s={1.3} porta={A.hex} cor={C.muted} /><g opacity={li(c.v_regra)}><path d="M530 350 L750 640 M750 350 L530 640" {...LJ} stroke={C.warn} strokeWidth={22} /><Tt x={540} y={740} s={64} cor={C.warn}>essa regra não vale aqui</Tt></g></g> : null}
          {q2 > 0.01 ? <g opacity={q2}><Tt x={215} y={120} s={54} cor={C.text}>cidade A</Tt><Tt x={865} y={120} s={54} cor={C.text}>cidade B</Tt><path d="M90 620 H990" {...LJ} stroke={C.text} strokeWidth={13} /><Csn x={540} y={614} s={1.25} /><Fnt x={540} a={150} b={680} cor={li(c.v_divisa) > 0.5 ? A.hex : C.muted} /><Tt x={540} y={750} s={62} cor={A.hex} o={li(c.v_divisa)}>em cima da divisa</Tt></g> : null}
          {q3 > 0.01 ? <g opacity={q3}>{([["cidade A", 250, c.a_sergipe + 0.7, A.hex], ["cidade B", 830, c.a_vizinha, C.warn]] as [string, number, number, string][]).map(([x, px, k, cor]) => { const q = li(k); return <g key={x} opacity={0.35 + 0.65 * q}><path d={`M${px - 140} 130 H${px + 90} L${px + 140} 180 V470 H${px - 140} Z`} {...LJ} stroke={q > 0.5 ? cor : C.text} strokeWidth={13} fill={ESC} /><Tt x={px - 10} y={230} s={62} cor={C.text}>IPTU</Tt><path d={`M${px - 96} 270 H${px + 96}`} {...LJ} stroke={C.muted} strokeWidth={9} /><Tt x={px} y={350} s={56} cor={q > 0.5 ? cor : C.text}>{x}</Tt><path d={`M${px - 96} 410 H${px + 40}`} {...LJ} stroke={C.muted} strokeWidth={9} /></g>; })}<Csn x={540} y={470} s={0.62} /><Tt x={540} y={560} s={48} cor={C.muted}>uma casa só</Tt><Cb2 x={540} y={690} w={560} cor={C.warn} p={li(c.a_justica)} s={84}>na Justiça</Cb2></g> : null}
          {q4 > 0.01 ? <g opacity={q4}>{([["anúncio", 240, c.a_anuncio, "A"], ["matrícula", 540, c.a_registro, "A"], ["IPTU", 840, c.a_iptu, "B"]] as [string, number, number, string][]).map(([x, px, k, v], i) => { const q = li(k), cor = q > 0.5 ? (i === 2 ? C.warn : A.hex) : C.text; return <g key={x} opacity={0.4 + 0.6 * q}><rect x={px - 135} y={150} width={270} height={400} rx={22} {...LJ} stroke={cor} strokeWidth={12} fill={ESC} /><Tt x={px} y={230} s={52} cor={C.text}>{x}</Tt><path d={`M${px - 95} 264 H${px + 95}`} {...LJ} stroke={C.muted} strokeWidth={8} /><Tt x={px} y={330} s={42} cor={C.muted}>cidade</Tt><Tt x={px} y={490} s={150} cor={cor}>{q > 0.5 ? v : "?"}</Tt></g>; })}<Tt x={540} y={690} s={68} cor={C.warn} o={li(c.a_iptu + 0.35)}>não bateram?</Tt></g> : null}
          {q5 > 0.01 ? <g opacity={q5}><path d="M90 600 H990" {...LJ} stroke={C.text} strokeWidth={13} /><Prf x={280} y={594} s={1.15} cor={A.hex} /><Prf x={800} y={594} s={1.15} cor={A.hex} /><Tt x={280} y={690} s={56} cor={C.text}>cidade A</Tt><Tt x={800} y={690} s={56} cor={C.text}>cidade B</Tt><Gt x={540} y={594} s={1.9} cor={C.text} /><Tt x={540} y={390} s={110} cor={A.hex}>?</Tt><Tt x={540} y={130} s={60} cor={C.text} o={li(c.a_pergunte + 1.0)}>antes da proposta</Tt></g> : null}
          {q6 > 0.01 ? <g opacity={q6}>{([["escola", 290, c.a_escola], ["posto de saúde", 770, c.a_posto]] as [string, number, number][]).map(([x, px, k], i) => { const q = li(k); return <g key={x} opacity={0.4 + 0.6 * q}><Edf i={i} x={px} y={520} s={1.4} cor={q > 0.5 ? A.hex : C.text} /><Tt x={px} y={620} s={56} cor={C.text}>{x}</Tt></g>; })}<path d="M90 526 H990" {...LJ} stroke={C.muted} strokeWidth={9} /><Tt x={540} y={750} s={62} cor={A.hex} o={li(c.a_escola - 0.5)}>de qual cidade?</Tt></g> : null}
          {q7 > 0.01 ? <g opacity={q7}><path d="M90 620 H990" {...LJ} stroke={C.text} strokeWidth={13} /><Fnt x={760 - 440 * prog(t, c.d_linha - 0.5, 1.6, ease.inOut)} a={110} b={760} /><Csn x={540} y={614} s={1.3} /></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, div - 0.12, 0.2))} size={58}>E NO <G>BRASIL?</G></TituloFolha>
      <TituloFolha p={prog(t, div + 0.13, 0.3) * (1 - prog(t, ser - 0.12, 0.2))} size={58}>DUAS CIDADES, <G>UMA CASA</G></TituloFolha>
      <TituloFolha p={prog(t, ser + 0.13, 0.3) * (1 - prog(t, tre - 0.12, 0.2))} size={58}>DOIS <G>IMPOSTOS</G></TituloFolha>
      <TituloFolha p={prog(t, tre + 0.13, 0.3) * (1 - prog(t, per - 0.12, 0.2))} size={58}>COMPARE <G>TRÊS PAPÉIS</G></TituloFolha>
      <TituloFolha p={prog(t, per + 0.13, 0.3) * (1 - prog(t, esc - 0.12, 0.2))} size={58}>PERGUNTE <G>NAS DUAS</G></TituloFolha>
      <TituloFolha p={prog(t, esc + 0.13, 0.3) * (1 - prog(t, anda - 0.12, 0.2))} size={58}>MUDA <G>A ROTINA</G></TituloFolha>
      <TituloFolha p={prog(t, anda + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>A LINHA <G>ANDA</G></TituloFolha>
    </div>
  );
};
