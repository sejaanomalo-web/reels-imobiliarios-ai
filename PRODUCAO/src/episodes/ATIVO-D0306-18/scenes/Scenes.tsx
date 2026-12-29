import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0306-18 — "As casas que são só a frente" (grade 06/03/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: quatro fachadas, corte sem casa atrás, trem a vapor e buraco da fumaça, só a parede da frente, o trem passando atrás.
 * Folha 2 (mergulho): imagem do lançamento, letra miúda, memorial, quatro itens em verde ou vermelho, soma, imagem e chave. Desenhos simplificados.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Casa inglesa de frente em linha (~200 × 440; chão em 0). */
export const Fal: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = C.text }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor}><path d="M-98 0 V-420 H98 V0 Z M-108 -420 H108 V-446 H-108 Z" strokeWidth={12} fill={ESC} />{[-372, -274].map((yy) => [-48, 48].map((xx) => <g key={`${yy}${xx}`}><rect x={xx - 25} y={yy} width={50} height={68} rx={4} strokeWidth={9} fill={ESC} /><path d={`M${xx - 25} ${yy + 34} H${xx + 25}`} strokeWidth={6} /></g>))}<path d="M-98 -176 H98" strokeWidth={9} /><path d="M-72 0 V-128 H-12 V0 M-82 -128 H-2" strokeWidth={10} fill={ESC} /><path d="M-26 -58 V-54" strokeWidth={11} /><rect x={24} y={-126} width={50} height={70} rx={4} strokeWidth={9} fill={ESC} /></g>;
/** Trem a vapor de lado (~300 × 130; trilho em 0). */
const Trv: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = C.text }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={12}><path d="M-150 -30 V-130 H-60 V-30 Z" fill={ESC} /><rect x={-126} y={-108} width={44} height={36} rx={4} strokeWidth={8} /><path d="M-60 -96 H110 Q146 -96 146 -62 V-30 H-60 Z" fill={ESC} /><path d="M78 -96 V-140 H112 V-96" />{[-104, -20, 34, 96].map((k) => <circle key={k} cx={k} cy={-14} r={k === -104 ? 24 : 19} fill={ESC} strokeWidth={10} />)}</g>;
/** Fumaça em bolas subindo: `t` tempo · `h` altura. */
const Fum: React.FC<{ x: number; y: number; h: number; t: number; o?: number }> = ({ x, y, h, t, o = 1 }) => <g opacity={o}>{[0, 1, 2, 3].map((i) => { const q = (t * 0.45 + i * 0.25) % 1; return <circle key={i} cx={x + 16 * Math.sin(t * 2 + i * 2)} cy={y - h * q} r={16 + 26 * q} {...LJ} stroke={C.muted} strokeWidth={9} opacity={Math.min(1, 4 * q) * (1 - q * 0.75)} />; })}</g>;
/** Ícones do memorial (~130 de lado, centro em 0): 0 piso · 1 bancada · 2 vidro · 3 ar. */
const Icm: React.FC<{ i: number; x: number; y: number; cor: string }> = ({ i, x, y, cor }) => <g transform={`translate(${x} ${y})`} {...LJ} stroke={cor} strokeWidth={11}>{i === 0 ? <path d="M-64 -64 H64 V64 H-64 Z M0 -64 V64 M-64 0 H64" /> : i === 1 ? <path d="M-72 -14 H72 V14 H-72 Z M-58 14 V64 M58 14 V64 M10 -14 V-54 H44 V-40" /> : i === 2 ? <path d="M-68 -64 H68 V64 H-68 Z M-22 -64 V64 M22 -64 V64 M-52 20 L-38 -8 M38 20 L52 -8" /> : <path d="M-74 -52 H74 V6 H-74 Z M-48 -16 H48 M-40 30 V58 M0 30 V66 M40 30 V58" />}</g>;
/** Imagem do lançamento (560 × 400, centro em 0): sala, varanda com planta e ar. */
const Imo: React.FC<{ x: number; y: number; s?: number; cor?: string; q?: number }> = ({ x, y, s = 1, cor = C.text, q = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={12}><rect x={-280} y={-200} width={560} height={400} rx={18} fill={ESC} /><g opacity={0.25 + 0.75 * q}><path d="M-280 110 H280" strokeWidth={8} /><path d="M-220 110 V44 Q-220 22 -198 22 H-52 Q-30 22 -30 44 V110 M-220 74 H-30" /><rect x={-216} y={-150} width={130} height={48} rx={8} /><path d="M50 110 V-140 H240 V110 M145 -140 V110" /><path d="M192 110 V54 M192 64 Q160 50 158 10 Q192 20 192 64 Q194 20 226 6 Q226 50 192 64" strokeWidth={9} /></g></g>;
/** Prédio bonito da imagem (~260 × 420; chão em 0). */
const Pdb: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = A.hex }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={12}><path d="M-120 0 V-420 H120 V0 Z" fill={ESC} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M-150 ${-336 + i * 68} H-10 M20 ${-376 + i * 68} H90 V${-344 + i * 68} H20 Z`} strokeWidth={9} />)}<path d="M-30 0 V-44 H30 V0" /></g>;
/** Memorial descritivo (~300 × 380, centro em 0): `ch` 0–1 a chave. */
const Mem: React.FC<{ x: number; y: number; s?: number; cor?: string; ch?: number }> = ({ x, y, s = 1, cor = C.text, ch = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><g {...LJ} stroke={cor}><path d="M-160 -200 H110 L160 -150 V200 H-160 Z" strokeWidth={13} fill={ESC} /><path d="M-116 -50 H116 M-116 0 H116 M-116 50 H60" strokeWidth={10} stroke={C.muted} /></g><Tt x={-6} y={-104} s={56} cor={cor}>memorial</Tt>{ch > 0.02 ? <g {...LJ} stroke={A.hex} strokeWidth={17} opacity={ch} transform="translate(-62 132)"><circle r={32} /><path d="M32 0 H140 M108 0 V32 M138 0 V32" /></g> : null}</g>;
/** Carimbo inclinado (~`w` × 130). */
const Cb2: React.FC<{ x: number; y: number; w: number; cor: string; p: number; r?: number; s?: number; children: string }> = ({ x, y, w, cor, p, r = -5, s = 78, children }) => p < 0.02 ? null : <g transform={`translate(${x} ${y}) rotate(${r}) scale(${1.3 - 0.3 * p})`} opacity={p}><rect x={-w / 2} y={-68} width={w} height={136} rx={16} {...LJ} stroke={cor} strokeWidth={13} fill={ESC} /><Tt x={0} y={28} s={s} cor={cor}>{children}</Tt></g>;
/** Pessoa em linha (~100 de altura em s = 1, base em 0). */
const Gt: React.FC<{ x: number; y: number; s?: number; cor: string }> = ({ x, y, s = 1, cor }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={6}><circle cy={-86} r={14} fill={ESC} /><path d="M-22 0 V-40 Q-22 -64 0 -64 Q22 -64 22 -40 V0" fill={ESC} /></g>;

/* ------------------------------------------------ 1 · as casas sem casa ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, X = Math.max(c.v_planta + 0.9, c.p_trem + 1.6);
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 1.05, 0.2);
  const cor = c.h_casa - 0.75, lon = c.t_londres - 0.5, der = c.p_derrubaram - 0.7, cal = c.p_calcada - 0.7, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(-0.5, cor), q2 = w(cor, lon), q3 = w(lon, der), q4 = w(der, cal), q5 = prog(t, cal, 0.25);
  const cai = prog(t, c.p_derrubaram - 0.2, 0.7, ease.in), erg = prog(t, c.p_parede - 1.7, 1.2, ease.out), tx = 250 + 290 * prog(t, c.t_vapor - 0.9, 1.6, ease.out), tp = 1000 - 260 * prog(t, c.p_trem - 0.6, 1.2, ease.out);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.04 }, { t: c.h_porta, s: 1.0, e: ease.inOut }, { t: c.h_casa, s: 1.02, e: ease.inOut }, { t: c.t_londres, s: 1.0, e: ease.inOut }, { t: c.t_vapor, s: 1.02, e: ease.inOut }, { t: c.t_fumaca, s: 1.0, e: ease.inOut }, { t: c.p_derrubaram, s: 1.02, e: ease.inOut }, { t: c.p_parede, s: 1.0, e: ease.inOut }, { t: c.p_calcada, s: 1.02, e: ease.inOut }, { t: c.p_trem, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q1 > 0.01 ? <g opacity={q1}><path d="M90 640 H990" {...LJ} stroke={C.text} strokeWidth={13} />{[195, 425, 655, 885].map((x, i) => <Fal key={x} x={x} y={634} s={1.04} cor={i === 1 || i === 2 ? A.hex : C.muted} />)}<Tt x={540} y={742} s={62} cor={A.hex} o={li(c.h_porta)}>porta e janela</Tt></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><path d="M90 640 H990" {...LJ} stroke={C.text} strokeWidth={13} /><path d="M300 634 V190 H350 V634" {...LJ} stroke={A.hex} strokeWidth={14} fill={ESC} /><path d="M350 190 H880 V634" {...LJ} stroke={C.warn} strokeWidth={11} strokeDasharray="30 26" /><Tt x={325} y={150} s={52} cor={A.hex}>a frente</Tt><Tt x={615} y={440} s={74} cor={C.warn}>cadê a casa?</Tt></g> : null}
            {q3 > 0.01 ? <g opacity={q3}><path d="M90 330 H430 M650 330 H990" {...LJ} stroke={C.text} strokeWidth={14} /><path d="M90 400 H430 V330 M990 400 H650 V330 M90 660 H990" {...LJ} stroke={C.muted} strokeWidth={11} /><Fal x={210} y={324} s={0.5} cor={C.muted} /><Fal x={870} y={324} s={0.5} cor={C.muted} /><Trv x={tx} y={650} s={1.1} cor={li(c.t_vapor) > 0.5 ? A.hex : C.text} /><Fum x={tx + 104} y={480} h={330} t={t} o={li(c.t_vapor + 0.6)} /><Tt x={540} y={760} s={60} cor={C.text}>{t < c.t_fumaca - 1.6 ? "Londres, século 19" : "o buraco da fumaça"}</Tt></g> : null}
            {q4 > 0.01 ? <g opacity={q4}><path d="M90 640 H990" {...LJ} stroke={C.text} strokeWidth={13} /><Fal x={195} y={634} s={1.04} cor={C.muted} /><Fal x={885} y={634} s={1.04} cor={C.muted} />{[425, 655].map((x, i) => <g key={x}>{cai < 0.98 ? <g opacity={1 - cai} transform={`translate(0 ${120 * cai}) rotate(${(i ? 9 : -9) * cai} ${x} 634)`}><Fal x={x} y={634} s={1.04} cor={C.warn} /></g> : null}{erg > 0.02 ? <g transform={`translate(${x} 634) scale(1 ${erg}) translate(${-x} -634)`}><Fal x={x} y={634} s={1.04} cor={A.hex} /></g> : null}</g>)}<Tt x={540} y={742} s={62} cor={A.hex} o={li(c.p_parede)}>parede de 1,5 metro</Tt></g> : null}
            {q5 > 0.01 ? <g opacity={q5}><path d="M90 500 H490 V690 H990" {...LJ} stroke={C.text} strokeWidth={13} /><path d="M430 494 V130 H480 V494" {...LJ} stroke={A.hex} strokeWidth={14} fill={ESC} /><Gt x={250} y={494} s={1.9} cor={C.text} /><Tt x={250} y={590} s={56} cor={C.text}>calçada</Tt><g opacity={li(c.p_trem - 0.2)}><Trv x={tp} y={680} s={1.05} cor={C.warn} /><Fum x={tp + 100} y={515} h={330} t={t} /></g><Tt x={740} y={770} s={56} cor={C.warn} o={li(c.p_trem)}>o trem</Tt></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={56} cor={C.text}>e o imóvel</Tt><Tt x={540} y={724} s={56} cor={C.text}>na planta?</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, cor - 0.12, 0.2))} size={58}>DUAS CASAS <G>IGUAIS</G></TituloFolha>
      <TituloFolha p={prog(t, cor + 0.13, 0.3) * (1 - prog(t, lon - 0.12, 0.2))} size={58}>NÃO TÊM <G>CASA</G></TituloFolha>
      <TituloFolha p={prog(t, lon + 0.13, 0.3) * (1 - prog(t, der - 0.12, 0.2))} size={58}>O TREM <G>SOLTA FUMAÇA</G></TituloFolha>
      <TituloFolha p={prog(t, der + 0.13, 0.3) * (1 - prog(t, cal - 0.12, 0.2))} size={58}>ERGUERAM <G>SÓ A FRENTE</G></TituloFolha>
      <TituloFolha p={prog(t, cal + 0.13, 0.3) * (1 - prog(t, X - 1.0, 0.2))} size={58}>NINGUÉM <G>PERCEBE</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · a imagem e o memorial ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = Math.max(c.v_planta + 0.9, c.p_trem + 1.6) - 0.45, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const sal = c.a_sala - 0.5, mem = c.a_memorial - 1.1, mar = c.a_marcando - 0.6, som = c.a_some - 0.6, des = c.d_imagem - 0.55, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, sal), q2 = w(sal, mem), q3 = w(mem, mar), q4 = w(mar, som), q5 = w(som, des), q6 = prog(t, des, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_sala, s: 1.0, e: ease.inOut }, { t: c.a_miuda, s: 1.02, e: ease.inOut }, { t: c.a_memorial, s: 1.0, e: ease.inOut }, { t: c.a_marcando, s: 1.02, e: ease.inOut }, { t: c.a_piso, s: 1.0, e: ease.inOut }, { t: c.a_bancada, s: 1.02, e: ease.inOut }, { t: c.a_vidro, s: 1.0, e: ease.inOut }, { t: c.a_ar, s: 1.02, e: ease.inOut }, { t: c.a_verde, s: 1.0, e: ease.inOut }, { t: c.a_vermelho, s: 1.02, e: ease.inOut }, { t: c.a_some, s: 1.0, e: ease.inOut }, { t: c.d_imagem, s: 1.02, e: ease.inOut }, { t: c.d_chave, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><rect x={250} y={100} width={580} height={590} rx={20} {...LJ} stroke={C.text} strokeWidth={13} fill={ESC} /><Pdb x={540} y={640} s={1.12} /><path d="M290 640 H790" {...LJ} stroke={C.muted} strokeWidth={9} /><Tt x={540} y={770} s={60} cor={A.hex}>a frente bonita</Tt></g> : null}
          {q2 > 0.01 ? <g opacity={q2}><Imo x={540} y={350} s={1.3} q={li(c.a_sala)} /><Cb2 x={540} y={700} w={760} cor={C.warn} p={li(c.a_miuda + 0.7)} s={72}>imagem ilustrativa</Cb2><Tt x={540} y={560} s={26} cor={C.muted} o={1 - li(c.a_miuda + 0.5)}>imagem ilustrativa</Tt></g> : null}
          {q3 > 0.01 ? <g opacity={q3}><Mem x={540} y={360} s={1.45} cor={li(c.a_memorial) > 0.5 ? A.hex : C.text} /><Tt x={540} y={750} s={60} cor={C.text} o={li(c.a_memorial + 0.9)}>o que vai ser entregue</Tt></g> : null}
          {q4 > 0.01 ? <g opacity={q4}>{([["piso", c.a_piso], ["bancada", c.a_bancada], ["vidro", c.a_vidro], ["ar", c.a_ar]] as [string, number][]).map(([x, k], i) => { const q = li(k), v = li(i < 2 ? c.a_verde : c.a_vermelho), cr = v > 0.5 ? (i < 2 ? A.hex : C.warn) : C.text, px = i % 2 ? 765 : 315, py = i < 2 ? 220 : 560; return <g key={x} opacity={0.35 + 0.65 * q}><rect x={px - 205} y={py - 145} width={410} height={290} rx={24} {...LJ} stroke={cr} strokeWidth={13} fill={ESC} /><Icm i={i} x={px} y={py - 32} cor={cr} /><Tt x={px} y={py + 112} s={56} cor={C.text}>{x}</Tt>{v > 0.02 ? <path d={i < 2 ? `M${px + 118} ${py - 88} L${px + 142} ${py - 62} L${px + 180} ${py - 112}` : `M${px + 126} ${py - 112} L${px + 176} ${py - 62} M${px + 176} ${py - 112} L${px + 126} ${py - 62}`} {...LJ} stroke={cr} strokeWidth={16} opacity={v} /> : null}</g>; })}</g> : null}
          {q5 > 0.01 ? <g opacity={q5}><rect x={200} y={110} width={680} height={540} rx={24} {...LJ} stroke={C.text} strokeWidth={13} fill={ESC} /><Icm i={2} x={330} y={240} cor={C.warn} /><Tt x={610} y={262} s={70} cor={C.warn}>+ vidro</Tt><Icm i={3} x={330} y={410} cor={C.warn} /><Tt x={610} y={432} s={70} cor={C.warn}>+ ar</Tt><path d="M260 510 H820" {...LJ} stroke={C.muted} strokeWidth={10} /><Tt x={540} y={610} s={86} cor={A.hex} o={li(c.a_some)}>= quanto?</Tt><Tt x={540} y={756} s={62} cor={A.hex} o={li(c.a_some + 0.6)}>antes de assinar</Tt></g> : null}
          {q6 > 0.01 ? <g opacity={q6}><Imo x={310} y={330} s={0.75} cor={li(c.d_chave - 1.6) > 0.5 ? C.muted : A.hex} /><Tt x={310} y={580} s={58} cor={C.text}>o sonho</Tt><g opacity={0.35 + 0.65 * li(c.d_chave - 1.6)}><Mem x={780} y={330} s={1.02} cor={li(c.d_chave - 1.6) > 0.5 ? A.hex : C.text} ch={li(c.d_chave)} /><Tt x={780} y={620} s={58} cor={C.text}>o que vem</Tt></g></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, sal - 0.12, 0.2))} size={58}>PRIMEIRO, <G>A FRENTE</G></TituloFolha>
      <TituloFolha p={prog(t, sal + 0.13, 0.3) * (1 - prog(t, mem - 0.12, 0.2))} size={58}>EM LETRA <G>MIÚDA</G></TituloFolha>
      <TituloFolha p={prog(t, mem + 0.13, 0.3) * (1 - prog(t, mar - 0.12, 0.2))} size={58}>ABRA <G>O MEMORIAL</G></TituloFolha>
      <TituloFolha p={prog(t, mar + 0.13, 0.3) * (1 - prog(t, som - 0.12, 0.2))} size={58}>VEM <G>OU NÃO VEM?</G></TituloFolha>
      <TituloFolha p={prog(t, som + 0.13, 0.3) * (1 - prog(t, des - 0.12, 0.2))} size={58}>SOME <G>O VERMELHO</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>IMAGEM <G>E CHAVE</G></TituloFolha>
    </div>
  );
};
