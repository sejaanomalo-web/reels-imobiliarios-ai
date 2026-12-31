import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0405-18 — "O prédio mais alto do mundo, sem contrato" (grade 05/04/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: torre e balança; duas torres medidas e a ponta escondida; a ponta sobe e passa a rival; cobrança sem folha assinada.
 * Folha 2 (mergulho): carteira com imóveis só na palavra, folha de cinco itens, assinatura antes da câmera, celular, frase ao dono, autorização por escrito, torre e folha.
 * Desenhos ilustrativos, fora de escala.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Torre escalonada (base em 0, ~200 × 500, mais a ponta de 170): `e` ponta para fora 0–1, `i` ponta escondida acesa. */
export const Twr: React.FC<{ x: number; y: number; s?: number; k: string; e?: number; i?: number }> = ({ x, y, s = 1, k, e = 0, i = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={15}><path d={`M0 -500 V${-500 - 170 * e}`} stroke={A.hex} strokeWidth={17} opacity={e > 0.02 ? 1 : 0} /><path d="M-110 0 V-250 H-80 V-370 H-52 V-420 Q-46 -484 0 -510 Q46 -484 52 -420 V-370 H80 V-250 H110 V0 Z" fill={ESC} /><path d="M-52 -420 H52 M-80 -370 H80 M-110 -250 H110" strokeWidth={11} /><path d="M-66 -210 V-30 M66 -210 V-30" stroke={C.muted} strokeWidth={11} />{i > 0.02 && e < 0.02 ? <path d="M0 -400 V-210" stroke={A.hex} strokeWidth={19} strokeDasharray="26 20" opacity={i} /> : <path d="M0 -330 V-30" stroke={C.muted} strokeWidth={11} />}</g>;
/** Torre rival (base em 0, ~190 × 540). */
const Rvl: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={14}><path d="M-95 0 V-420 H-60 V-470 L0 -550 L60 -470 V-420 H95 V0 Z" fill={ESC} /><path d="M-40 -390 V-30 M0 -390 V-30 M40 -390 V-30" stroke={C.muted} strokeWidth={10} /></g>;
/** Balança (base em 0, ~260 × 300): `p` inclinação -1–1. */
const Bal: React.FC<{ x: number; y: number; s?: number; k: string; p: number }> = ({ x, y, s = 1, k, p }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={14}><path d="M0 0 V-270 M-70 0 H70" /><g transform={`translate(0 -262) rotate(${12 * p})`}><path d="M-140 0 H140" />{[-140, 140].map((q) => <g key={q} transform={`translate(${q} 0) rotate(${-12 * p})`}><path d="M0 0 L-54 100 M0 0 L54 100 M-66 100 Q0 160 66 100 Z" /></g>)}</g></g>;
/** Folha (centro em 0, `w` × `h`): `t` tracejada. */
const Fol: React.FC<{ x: number; y: number; w: number; h: number; k: string; t?: boolean }> = ({ x, y, w, h, k, t }) => <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={20} {...LJ} stroke={k} strokeWidth={16} fill={ESC} strokeDasharray={t ? "30 24" : undefined} />;
/** Casa pequena (base em 0, ~180 × 170): `t` tracejada. */
const Lar: React.FC<{ x: number; y: number; s?: number; k: string; t?: boolean }> = ({ x, y, s = 1, k, t }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={14}><path d="M-74 0 V-92 L0 -160 L74 -92 V0 Z" fill={ESC} strokeDasharray={t ? "24 18" : undefined} /><path d="M-18 0 V-54 H18 V0" strokeWidth={11} /></g>;
/** Pessoa (~44 × 100, base em 0). */
const Gt: React.FC<{ x: number; y: number; s?: number; cor: string }> = ({ x, y, s = 1, cor }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={5}><circle cy={-86} r={14} fill={ESC} /><path d="M-22 0 V-40 Q-22 -64 0 -64 Q22 -64 22 -40 V0 Z" fill={ESC} /></g>;
/** Balão de fala (canto em 0). */
const Bla: React.FC<{ x: number; y: number; w: number; h: number; k: string }> = ({ x, y, w, h, k }) => <path transform={`translate(${x} ${y})`} d={`M36 0 H${w - 36} Q${w} 0 ${w} 36 V${h - 36} Q${w} ${h} ${w - 36} ${h} H180 L120 ${h + 64} L90 ${h} H36 Q0 ${h} 0 ${h - 36} V36 Q0 0 36 0 Z`} {...LJ} stroke={k} strokeWidth={15} fill={ESC} />;
/** Assinatura (centro em 0, ~260): `p` traço 0–1. */
const Ass: React.FC<{ x: number; y: number; s?: number; p: number }> = ({ x, y, s = 1, p }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M-130 10 q34 -80 62 -8 t52 -8 t48 -18 t40 20 T130 -6" {...LJ} stroke={A.hex} strokeWidth={15} pathLength={1} strokeDasharray={`${p} 2`} opacity={p > 0.02 ? 1 : 0} />;

/* ------------------------------------------------ 1 · a ponta escondida ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0, X = seg("acao") + 0.75;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 0.95, 0.2);
  const pon = seg("ponta") - 0.05, sub = seg("subiu") - 0.05, vir = seg("virada") - 0.05, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(-0.5, pon), q2 = w(pon, sub), q3 = w(sub, vir), q4 = prog(t, vir, 0.25);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  const al = (k: number) => (li(k) > 0.5 ? C.warn : C.text);
  const alt = prog(t, c.p_subiu - 0.6, 0.9, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.03 }, { t: c.h_predio, s: 1.0, e: ease.inOut }, { t: c.h_justica, s: 1.02, e: ease.inOut }, { t: c.t_torres, s: 1.0, e: ease.inOut }, { t: c.t_ponta, s: 1.02, e: ease.inOut }, { t: c.p_subiu, s: 1.0, e: ease.inOut }, { t: c.v_cobrou, s: 1.02, e: ease.inOut }, { t: c.v_contrato, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q1 > 0.01 ? <g opacity={q1}><path d="M80 740 H1000" {...LJ} stroke={C.text} strokeWidth={18} /><Twr x={320} y={730} s={0.98} k={on(c.h_predio)} e={1} /><g opacity={0.3 + 0.7 * li(c.h_justica)}><Bal x={745} y={730} s={1.12} k={al(c.h_justica)} p={Math.sin(t * 2.2) * 0.8} /></g></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><path d="M80 740 H1000" {...LJ} stroke={C.text} strokeWidth={18} /><Twr x={320} y={730} s={1.06} k={on(c.t_torres)} i={li(c.t_ponta)} /><Rvl x={760} y={730} s={1.06} k={C.text} />{li(c.t_torres) > 0.02 ? <g {...LJ} stroke={C.muted} strokeWidth={13} opacity={li(c.t_torres)}><path d="M540 200 V730 M506 200 H574 M506 730 H574" /></g> : null}<g opacity={li(c.t_ponta + 0.3)}><path d="M352 380 H470" {...LJ} stroke={A.hex} strokeWidth={13} /><rect x={420} y={336} width={240} height={88} rx={18} {...LJ} stroke={A.hex} strokeWidth={13} fill={ESC} /><Tt x={540} y={398} s={60} cor={A.hex}>ponta</Tt></g></g> : null}
            {q3 > 0.01 ? <g opacity={q3}><path d="M80 740 H1000" {...LJ} stroke={C.text} strokeWidth={18} /><Twr x={320} y={730} s={1.0} k={on(c.p_subiu)} e={alt} /><Rvl x={760} y={730} s={1.0} k={al(c.p_rival)} /><path d={`M${380} ${230 - 170 * alt} H920`} {...LJ} stroke={A.hex} strokeWidth={13} strokeDasharray="28 22" /></g> : null}
            {q4 > 0.01 ? <g opacity={q4}><Fol x={290} y={410} w={360} h={520} k={on(c.v_cobrou)} /><Tt x={290} y={262} s={62} cor={C.text}>cobrança</Tt><path d="M160 310 H420" {...LJ} stroke={C.muted} strokeWidth={13} /><Tt x={290} y={470} s={170} cor={on(c.v_cobrou)}>$</Tt><path d="M170 560 H410 M170 610 H340" {...LJ} stroke={C.muted} strokeWidth={14} /><g opacity={0.3 + 0.7 * li(c.v_contrato)}><Fol x={780} y={410} w={360} h={520} k={al(c.v_contrato)} t /><Tt x={780} y={262} s={62} cor={C.text}>contrato</Tt><Tt x={780} y={510} s={200} cor={al(c.v_contrato)}>?</Tt></g></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={58} cor={C.text}>na sua</Tt><Tt x={540} y={730} s={58} cor={C.text}>carteira</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.3) * (1 - prog(t, pon - 0.12, 0.2))} size={56}>O MAIS ALTO <G>DO MUNDO</G></TituloFolha>
      <TituloFolha p={prog(t, pon + 0.13, 0.3) * (1 - prog(t, sub - 0.12, 0.2))} size={56}>A PONTA <G>ESCONDIDA</G></TituloFolha>
      <TituloFolha p={prog(t, sub + 0.13, 0.3) * (1 - prog(t, vir - 0.12, 0.2))} size={56}>SUBIU EM <G>UMA HORA E MEIA</G></TituloFolha>
      <TituloFolha p={prog(t, vir + 0.13, 0.3) * (1 - prog(t, X - 0.95, 0.2))} size={56}>SEM CONTRATO <G>ASSINADO</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · a folha que faltou ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const ini = seg("acao") + 0.35, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const fol = c.a_preco - 4.0, ass = c.a_assinatura - 0.45, cel = c.a_celular - 1.0, fra = c.a_celular + 0.65, reg = c.a_permite + 1.9, des = seg("desfecho") - 0.05, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, fol), q2 = w(fol, ass), q3 = w(ass, cel), q4 = w(cel, fra), q5 = w(fra, reg), q6 = w(reg, des), q7 = prog(t, des, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_carteira, s: 1.0, e: ease.inOut }, { t: c.a_palavra, s: 1.02, e: ease.inOut }, { t: c.a_preco, s: 1.0, e: ease.inOut }, { t: c.a_vale, s: 1.02, e: ease.inOut }, { t: c.a_assinatura, s: 1.0, e: ease.inOut }, { t: c.a_celular, s: 1.02, e: ease.inOut }, { t: c.a_permite, s: 1.0, e: ease.inOut }, { t: c.a_autorizacao, s: 1.02, e: ease.inOut }, { t: c.d_predio, s: 1.0, e: ease.inOut }, { t: c.d_folha, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}>{[0, 1, 2, 3, 4, 5].map((i) => { const b = i === 1 || i === 3 || i === 5; return <g key={i}><Lar x={250 + (i % 3) * 290} y={360 + Math.floor(i / 3) * 350} s={1.24} k={b && li(c.a_palavra) > 0.5 ? C.warn : C.text} t={b && li(c.a_palavra) > 0.5} />{b ? <Tt x={250 + (i % 3) * 290} y={420 + Math.floor(i / 3) * 350} s={50} cor={C.warn} o={li(c.a_palavra + 0.1)}>só palavra</Tt> : null}</g>; })}</g> : null}
          {q2 > 0.01 ? <g opacity={q2}><Fol x={540} y={420} w={700} h={690} k={A.hex} />{([["dono", fol + 1.4], ["imóvel", fol + 2.7], ["preço", c.a_preco], ["comissão", c.a_preco + 0.8], ["vale até", c.a_vale]] as [string, number][]).map(([a, k], i) => <g key={a} opacity={0.25 + 0.75 * li(k)}><rect x={236} y={128 + i * 124} width={62} height={62} rx={12} {...LJ} stroke={on(k)} strokeWidth={13} />{li(k) > 0.5 ? <path d={`M250 ${160 + i * 124} l14 16 l26 -32`} {...LJ} stroke={A.hex} strokeWidth={13} /> : null}<Tt x={560} y={184 + i * 124} s={76} cor={C.text}>{a}</Tt></g>)}</g> : null}
          {q3 > 0.01 ? <g opacity={q3}><Fol x={300} y={420} w={380} h={540} k={A.hex} /><path d="M170 240 H430 M170 310 H430 M170 380 H350" {...LJ} stroke={C.muted} strokeWidth={14} /><Ass x={300} y={580} s={0.98} p={prog(t, c.a_assinatura - 0.3, 0.8, ease.inOut)} /><path d="M526 420 H610 m-32 -32 l34 32 l-34 32" {...LJ} stroke={C.muted} strokeWidth={17} /><g opacity={0.3 + 0.7 * li(c.a_assinatura + 0.9)} {...LJ} stroke={C.text} strokeWidth={16}><path d="M660 330 H730 L758 280 H862 L890 330 H960 V560 H660 Z" fill={ESC} /><circle cx={810} cy={446} r={68} /></g><Tt x={300} y={770} s={64} cor={A.hex}>1º</Tt><Tt x={810} y={770} s={64} cor={C.text}>2º</Tt></g> : null}
          {q4 > 0.01 ? <g opacity={q4}><rect x={370} y={90} width={340} height={650} rx={50} {...LJ} stroke={on(c.a_celular)} strokeWidth={19} fill={ESC} /><path d="M430 220 H650 M430 290 H650 M430 360 H570" {...LJ} stroke={C.muted} strokeWidth={14} /><path d="M430 590 H650" {...LJ} stroke={C.text} strokeWidth={11} /><Ass x={540} y={540} s={0.76} p={prog(t, c.a_celular - 0.3, 0.7, ease.inOut)} /></g> : null}
          {q5 > 0.01 ? <g opacity={q5}><Gt x={250} y={750} s={2.6} cor={A.hex} /><Gt x={830} y={750} s={2.6} cor={C.text} /><Bla x={120} y={90} w={840} h={310} k={A.hex} /><Tt x={540} y={210} s={74} cor={C.text}>Essa folha me deixa</Tt><Tt x={540} y={320} s={74} cor={on(c.a_permite)}>anunciar o imóvel.</Tt></g> : null}
          {q6 > 0.01 ? <g opacity={q6}><Fol x={540} y={420} w={760} h={620} k={on(c.a_autorizacao)} /><Tt x={540} y={236} s={70} cor={C.text}>regra da profissão</Tt><path d="M220 290 H860" {...LJ} stroke={C.muted} strokeWidth={13} /><g opacity={0.25 + 0.75 * li(c.a_autorizacao)}><Tt x={540} y={420} s={92} cor={on(c.a_autorizacao)}>autorização</Tt><Tt x={540} y={530} s={92} cor={on(c.a_autorizacao)}>por escrito</Tt></g><path d="M220 610 H700 M220 664 H560" {...LJ} stroke={C.muted} strokeWidth={14} /></g> : null}
          {q7 > 0.01 ? <g opacity={q7}><path d="M100 740 H980" {...LJ} stroke={C.text} strokeWidth={17} /><Twr x={320} y={730} s={0.96} k={on(c.d_predio)} e={1} /><g opacity={0.35 + 0.65 * li(c.d_folha - 0.5)}><Fol x={760} y={480} w={330} h={440} k={li(c.d_folha - 0.5) > 0.5 ? A.hex : C.muted} t={li(c.d_folha - 0.5) < 0.5} /><path d="M650 350 H870 M650 420 H870 M650 490 H800" {...LJ} stroke={C.muted} strokeWidth={14} /><Ass x={760} y={630} s={0.8} p={prog(t, c.d_folha - 0.4, 0.7, ease.inOut)} /></g></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, fol - 0.12, 0.2))} size={56}>SÓ COM <G>A PALAVRA?</G></TituloFolha>
      <TituloFolha p={prog(t, fol + 0.13, 0.3) * (1 - prog(t, ass - 0.12, 0.2))} size={56}>CINCO ITENS, <G>UMA FOLHA</G></TituloFolha>
      <TituloFolha p={prog(t, ass + 0.13, 0.3) * (1 - prog(t, cel - 0.12, 0.2))} size={56}>ASSINA ANTES <G>DA FOTO</G></TituloFolha>
      <TituloFolha p={prog(t, cel + 0.13, 0.3) * (1 - prog(t, fra - 0.12, 0.2))} size={56}>PODE SER <G>PELO CELULAR</G></TituloFolha>
      <TituloFolha p={prog(t, fra + 0.13, 0.3) * (1 - prog(t, reg - 0.12, 0.2))} size={56}>ESTRANHOU? <G>DIGA ASSIM</G></TituloFolha>
      <TituloFolha p={prog(t, reg + 0.13, 0.3) * (1 - prog(t, des - 0.12, 0.2))} size={56}>E É <G>VERDADE</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={56}>FALTOU <G>UMA FOLHA</G></TituloFolha>
    </div>
  );
};
