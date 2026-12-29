import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0228-18 — "O prédio de trocar peças" (grade 28/02/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: a torre de cápsulas, a troca planejada, cinquenta anos sem nenhuma, a desmontagem, o carimbo no papel.
 * Folha 2 (mergulho): o que o corretor diz que troca depois, três perguntas, o vizinho que já fez, a janela trocada. Desenho simplificado da torre.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Cápsula de janela redonda (120 × 96, canto superior esquerdo em 0). */
const Cps: React.FC<{ x: number; y: number; cor?: string; o?: number; s?: number }> = ({ x, y, cor = C.text, o = 1, s = 1 }) => o < 0.02 ? null : <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} {...LJ} stroke={cor} strokeWidth={10}><rect width={120} height={96} rx={12} fill={ESC} /><circle cx={60} cy={48} r={27} strokeWidth={9} /></g>;
/** Torre de cápsulas (3 × 6, ~390 × 640, base em 0): `sai` some a do meio, `sol` 0–1 cápsulas caindo, `cor` do traço. */
export const Nkg: React.FC<{ x: number; y: number; s?: number; sai?: number; sol?: number; cor?: string }> = ({ x, y, s = 1, sai = 0, sol = 0, cor = C.text }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-30 0 V-690 H30 V0 M-30 -640 H30" {...LJ} stroke={C.muted} strokeWidth={9} />{Array.from({ length: 18 }, (_, i) => { const a = i % 3, b = Math.floor(i / 3); const q = Math.max(0, Math.min(1, sol * 18 - (17 - i))); const alvo = i === 10; return <Cps key={i} x={-192 + a * 130 + (a - 1) * 60 * q} y={-110 - b * 104 + (a === 1 ? -18 : 0) + 120 * q * q} cor={cor} o={(1 - q) * (alvo ? 1 - sai : 1)} />; })}<path d="M-230 0 H230" {...LJ} stroke={C.muted} strokeWidth={10} /></g>;
/** Linha de pergunta com número. */
const Lnh: React.FC<{ y: number; n: number; x: string; q: number }> = ({ y, n, x, q }) => <g opacity={0.4 + 0.6 * q} {...LJ}><rect x={100} y={y - 80} width={870} height={160} rx={24} stroke={q > 0.5 ? A.hex : C.text} strokeWidth={12} fill={ESC} /><circle cx={184} cy={y} r={42} stroke={q > 0.5 ? A.hex : C.text} strokeWidth={10} fill={ESC} /><Tt x={184} y={y + 18} s={50} cor={q > 0.5 ? A.hex : C.text}>{String(n)}</Tt><Tt x={590} y={y + 20} s={58} cor={C.text}>{x}</Tt></g>;
/** Janela de duas folhas (260 × 220, centro em 0). */
const Jnl: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = C.text }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={12}><path d="M-130 -110 H130 V110 H-130 Z M0 -110 V110 M-150 128 H150" fill={ESC} /><path d="M-90 -20 L-40 -76 M44 -20 L94 -76" stroke={C.muted} strokeWidth={8} /></g>;
/** Carimbo inclinado (~`w` × 130). */
const Cb2: React.FC<{ x: number; y: number; w: number; cor: string; p: number; r?: number; s?: number; children: string }> = ({ x, y, w, cor, p, r = -5, s = 78, children }) => p < 0.02 ? null : <g transform={`translate(${x} ${y}) rotate(${r}) scale(${1.3 - 0.3 * p})`} opacity={p}><rect x={-w / 2} y={-68} width={w} height={136} rx={16} {...LJ} stroke={cor} strokeWidth={13} fill={ESC} /><Tt x={0} y={28} s={s} cor={cor}>{children}</Tt></g>;
/** Pessoa em linha (~100 de altura em s = 1, base em 0). */
const Gt: React.FC<{ x: number; y: number; s?: number; cor: string }> = ({ x, y, s = 1, cor }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={6}><circle cy={-86} r={14} fill={ESC} /><path d="M-22 0 V-40 Q-22 -64 0 -64 Q22 -64 22 -40 V0" fill={ESC} /></g>;

/* ------------------------------------------------ 1 · a torre de cápsulas ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, X = c.a_facil - 1.5;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 1.05, 0.2);
  const ide = c.t_dois - 1.6, nen = c.p_nenhuma - 1.2, des = c.p_desmontaram - 1.5, pap = c.v_papel - 1.5, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(-0.5, ide), q2 = w(ide, nen), q3 = w(nen, des), q4 = w(des, pap), q5 = prog(t, pap, 0.25);
  const sai = prog(t, c.h_predio - 0.2, 0.9, ease.inOut), velha = prog(t, c.t_velha - 0.5, 0.7, ease.inOut), nova = prog(t, c.t_nova - 0.6, 0.6, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.04 }, { t: c.h_predio, s: 1.0, e: ease.inOut }, { t: c.h_capsula, s: 1.02, e: ease.inOut }, { t: c.t_dois, s: 1.0, e: ease.inOut }, { t: c.t_velha, s: 1.02, e: ease.inOut }, { t: c.t_nova, s: 1.0, e: ease.inOut }, { t: c.p_nenhuma, s: 1.02, e: ease.inOut }, { t: c.p_caro, s: 1.0, e: ease.inOut }, { t: c.p_outras, s: 1.02, e: ease.inOut }, { t: c.p_acertavam, s: 1.0, e: ease.inOut }, { t: c.p_desmontaram, s: 1.02, e: ease.inOut }, { t: c.v_papel, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q1 > 0.01 ? <g opacity={q1}><Nkg x={360} y={760} sai={sai > 0.02 ? 1 : 0} />{sai > 0.02 ? <Cps x={300 + 320 * sai} y={320 - 20 * sai} cor={A.hex} s={1 + 0.7 * sai} /> : null}<Tt x={775} y={560} s={44} cor={A.hex} o={li(c.h_capsula)}>um apartamento</Tt></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><Nkg x={360} y={760} sai={velha > 0.02 && nova < 0.98 ? 1 : 0} />{velha > 0.02 ? <><Cps x={300 + 470 * velha} y={320 + 190 * velha} cor={C.muted} /><Tt x={825} y={680} s={46} cor={C.muted} o={velha}>sai a velha</Tt></> : null}{velha > 0.5 ? <Cps x={770 - 470 * nova} y={300 + 20 * nova} cor={A.hex} /> : null}<Tt x={790} y={170} s={84} cor={C.text} o={li(c.t_dois)}>1972</Tt><Tt x={785} y={246} s={44} cor={A.hex} o={li(c.t_dois + 1.8)}>a cada 25 anos</Tt></g> : null}
            {q3 > 0.01 ? <g opacity={q3}><Nkg x={280} y={760} s={0.94} /><Tt x={740} y={170} s={58} cor={C.text}>50 anos</Tt><Tt x={740} y={250} s={66} cor={C.warn} o={li(c.p_nenhuma)}>0 trocas</Tt>{([["caro", c.p_caro], ["presa nas outras", c.p_outras], ["donos sem acordo", c.p_acertavam]] as [string, number][]).map(([x, k], i) => <g key={x} opacity={0.3 + 0.7 * li(k)} {...LJ}><rect x={510} y={310 + i * 146} width={460} height={116} rx={20} stroke={li(k) > 0.5 ? C.warn : C.text} strokeWidth={11} fill={ESC} /><Tt x={740} y={384 + i * 146} s={48} cor={C.text}>{x}</Tt></g>)}</g> : null}
            {q4 > 0.01 ? <g opacity={q4}><g opacity={0.35} strokeDasharray="16 16"><path d="M165 760 V80 H555 V760" {...LJ} stroke={C.muted} strokeWidth={9} /></g><Nkg x={360} y={760} sol={prog(t, c.p_desmontaram - 1.2, 2.2, ease.inOut)} /><Tt x={790} y={330} s={96} cor={C.text}>2022</Tt><Tt x={790} y={420} s={54} cor={C.warn} o={li(c.p_desmontaram)}>desmontado</Tt></g> : null}
            {q5 > 0.01 ? <g opacity={q5}><path d="M200 60 H880 V770 H200 Z" {...LJ} stroke={C.muted} strokeWidth={9} strokeDasharray="22 18" /><Nkg x={540} y={720} s={0.86} cor={C.muted} /><Cb2 x={540} y={440} w={560} cor={A.hex} p={li(c.v_papel)} s={92}>no papel</Cb2></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={54} cor={C.text}>depois</Tt><Tt x={540} y={722} s={54} cor={C.text}>você troca</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, ide - 0.12, 0.2))} size={58}>UM PRÉDIO <G>DE PEÇAS</G></TituloFolha>
      <TituloFolha p={prog(t, ide + 0.13, 0.3) * (1 - prog(t, nen - 0.12, 0.2))} size={58}>A IDEIA <G>ERA TROCAR</G></TituloFolha>
      <TituloFolha p={prog(t, nen + 0.13, 0.3) * (1 - prog(t, des - 0.12, 0.2))} size={58}>NENHUMA <G>FOI TROCADA</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.13, 0.3) * (1 - prog(t, pap - 0.12, 0.2))} size={58}>PEÇA <G>POR PEÇA</G></TituloFolha>
      <TituloFolha p={prog(t, pap + 0.13, 0.3) * (1 - prog(t, X - 1.0, 0.2))} size={58}>DAVA <G>PARA TROCAR</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · a frase da visita ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_facil - 1.95, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const per = c.a_condominio - 1.4, viz = c.a_ver - 0.9, pr = c.d_facil - 0.7, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, per), q2 = w(per, viz), q3 = w(viz, pr), q4 = prog(t, pr, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3), ar = c.a_piso + 1.0;
  const cj = li(c.a_janela) > 0.5 ? A.hex : C.text, cp = li(c.a_piso) > 0.5 ? A.hex : C.text, ca = li(ar) > 0.5 ? A.hex : C.text, nao = li(c.a_descubra);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_facil, s: 1.0, e: ease.inOut }, { t: c.a_janela, s: 1.02, e: ease.inOut }, { t: c.a_piso, s: 1.0, e: ease.inOut }, { t: c.a_condominio, s: 1.02, e: ease.inOut }, { t: c.a_custa, s: 1.0, e: ease.inOut }, { t: c.a_vizinho, s: 1.02, e: ease.inOut }, { t: c.a_ver, s: 1.0, e: ease.inOut }, { t: c.a_descubra, s: 1.02, e: ease.inOut }, { t: c.d_facil, s: 1.0, e: ease.inOut }, { t: c.d_trocou, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><path d="M90 90 H990 V700 H90 Z" {...LJ} stroke={C.text} strokeWidth={14} /><Jnl x={300} y={300} s={1.05} cor={cj} /><g {...LJ} stroke={ca} strokeWidth={12}><rect x={610} y={160} width={300} height={104} rx={20} fill={ESC} /><path d="M640 230 H880 M680 296 V326 M760 296 V336 M840 296 V326" /></g><path d="M90 640 H990 M230 640 L190 700 M390 640 L364 700 M540 640 V700 M700 640 L726 700 M850 640 L890 700" {...LJ} stroke={cp} strokeWidth={12} /><Gt x={760} y={636} s={2.2} cor={C.text} /><Tt x={300} y={492} s={50} cor={cj}>janela</Tt><Tt x={760} y={138} s={46} cor={ca}>ar</Tt><Tt x={300} y={616} s={50} cor={cp}>piso</Tt></g> : null}
          {q2 > 0.01 ? <g opacity={q2}><Lnh y={200} n={1} x="o condomínio deixa?" q={li(c.a_condominio)} /><Lnh y={410} n={2} x="quanto custa pronto?" q={li(c.a_custa)} /><Lnh y={620} n={3} x="um vizinho já fez?" q={li(c.a_vizinho)} /></g> : null}
          {q3 > 0.01 ? <g opacity={q3}><path d="M150 60 H650 V760 M150 60 V760 M90 760 H990" {...LJ} stroke={C.text} strokeWidth={14} />{Array.from({ length: 9 }, (_, i) => { const a = i % 3, b = Math.floor(i / 3), v = i === 4; return <Jnl key={i} x={240 + a * 160} y={180 + b * 210} s={v ? 0.52 : 0.46} cor={v ? (nao > 0.5 ? C.muted : A.hex) : C.muted} />; })}{nao < 0.5 ? <><path d="M470 390 H700" {...LJ} stroke={A.hex} strokeWidth={10} strokeDasharray="6 20" /><Tt x={830} y={376} s={56} cor={A.hex}>já fez?</Tt><Tt x={822} y={446} s={43} cor={A.hex}>peça para ver</Tt></> : <><Tt x={822} y={330} s={50} cor={C.warn}>20 anos</Tt><Tt x={822} y={400} s={50} cor={C.warn}>e ninguém?</Tt><Tt x={826} y={500} s={56} cor={C.text}>por quê?</Tt></>}</g> : null}
          {q4 > 0.01 ? <g opacity={q4}><Jnl x={540} y={390} s={2.1} cor={li(c.d_facil) > 0.5 ? A.hex : C.text} /><Cb2 x={760} y={650} w={400} cor={A.hex} p={li(c.d_trocou)} s={78}>trocada</Cb2></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, per - 0.12, 0.2))} size={58}>DEPOIS <G>VOCÊ TROCA?</G></TituloFolha>
      <TituloFolha p={prog(t, per + 0.13, 0.3) * (1 - prog(t, viz - 0.12, 0.2))} size={58}>RESPONDA <G>ANTES</G></TituloFolha>
      <TituloFolha p={prog(t, viz + 0.13, 0.3) * (1 - prog(t, pr - 0.12, 0.2))} size={58}>OLHE <G>OS VIZINHOS</G></TituloFolha>
      <TituloFolha p={prog(t, pr + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>ALGUÉM <G>JÁ TROCOU</G></TituloFolha>
    </div>
  );
};
