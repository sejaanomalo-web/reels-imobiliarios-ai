import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0301-18 — "O prédio que voltou ao prumo" (grade 01/03/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: o prédio inclinado e ocupado, o chão mole, as estacas e os macacos, os vizinhos tortos à venda.
 * Folha 2 (mergulho): o que não dizer, quatro perguntas ao síndico, o laudo, a trinca da garagem, torto e medido. Inclinação exagerada no desenho.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Prédio de dezessete andares (~220 × 560, base em 0): `ang` inclinação, `cor` do traço, `luz` janelas acesas 0–1. */
export const Prt: React.FC<{ x: number; y: number; s?: number; ang?: number; cor?: string; luz?: number }> = ({ x, y, s = 1, ang = 0, cor = C.text, luz = 0 }) => <g transform={`translate(${x} ${y}) rotate(${ang}) scale(${s})`} {...LJ}><path d="M-110 0 V-560 H110 V0 Z M-60 -560 V-588 H60 V-560" stroke={cor} strokeWidth={12 / Math.max(0.6, s)} fill={ESC} />{Array.from({ length: 17 }, (_, i) => [0, 1, 2, 3].map((k) => { const on = (i * 7 + k * 5) % 6 < luz * 3; return <rect key={`${i}${k}`} x={-88 + k * 48} y={-546 + i * 32} width={32} height={18} rx={3} fill={on ? A.hex : C.muted} opacity={on ? 1 : 0.42} stroke="none" />; }))}</g>;
/** Fio de prumo do topo até o chão. */
const Fio: React.FC<{ x: number; y0: number; y1: number; o?: number }> = ({ x, y0, y1, o = 1 }) => <g opacity={o} {...LJ} stroke={A.hex}><path d={`M${x} ${y0} V${y1 - 40}`} strokeWidth={7} strokeDasharray="18 14" /><path d={`M${x - 16} ${y1 - 42} H${x + 16} L${x} ${y1} Z`} strokeWidth={8} fill={A.hex} /></g>;
/** Linha de pergunta com número. */
const Lnq: React.FC<{ y: number; n: number; x: string; q: number }> = ({ y, n, x, q }) => <g opacity={0.4 + 0.6 * q} {...LJ}><rect x={100} y={y - 70} width={870} height={140} rx={24} stroke={q > 0.5 ? A.hex : C.text} strokeWidth={12} fill={ESC} /><circle cx={180} cy={y} r={40} stroke={q > 0.5 ? A.hex : C.text} strokeWidth={10} fill={ESC} /><Tt x={180} y={y + 18} s={48} cor={q > 0.5 ? A.hex : C.text}>{String(n)}</Tt><Tt x={590} y={y + 20} s={56} cor={C.text}>{x}</Tt></g>;
/** Balão com a frase riscada: `p` 0–1 risco. */
const Rsc: React.FC<{ x: number; y: number; txt: string; p: number }> = ({ x, y, txt, p }) => <g transform={`translate(${x} ${y})`} {...LJ}><path d="M-190 -90 H190 Q216 -90 216 -64 V44 Q216 70 190 70 H-90 L-130 124 L-140 70 H-190 Q-216 70 -216 44 V-64 Q-216 -90 -190 -90 Z" stroke={C.text} strokeWidth={12} fill={ESC} /><Tt x={0} y={12} s={64} cor={C.text}>{txt}</Tt>{p > 0.03 ? <path d="M-196 60 L196 -80" stroke={C.warn} strokeWidth={18} strokeDasharray={`${420 * p} 500`} /> : null}</g>;
/** Carimbo inclinado (~`w` × 130). */
const Cb2: React.FC<{ x: number; y: number; w: number; cor: string; p: number; r?: number; s?: number; children: string }> = ({ x, y, w, cor, p, r = -5, s = 78, children }) => p < 0.02 ? null : <g transform={`translate(${x} ${y}) rotate(${r}) scale(${1.3 - 0.3 * p})`} opacity={p}><rect x={-w / 2} y={-68} width={w} height={136} rx={16} {...LJ} stroke={cor} strokeWidth={13} fill={ESC} /><Tt x={0} y={28} s={s} cor={cor}>{children}</Tt></g>;
/** Pessoa em linha (~100 de altura em s = 1, base em 0). */
const Gt: React.FC<{ x: number; y: number; s?: number; cor: string }> = ({ x, y, s = 1, cor }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={6}><circle cy={-86} r={14} fill={ESC} /><path d="M-22 0 V-40 Q-22 -64 0 -64 Q22 -64 22 -40 V0" fill={ESC} /></g>;

/* ------------------------------------------------ 1 · o prédio na orla ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, X = c.a_normal - 1.6;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 1.05, 0.2);
  const mol = c.t_mole - 2.0, est = c.p_estacas - 2.6, viz = c.v_certo - 0.5, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(-0.5, mol), q2 = w(mol, est), q3 = w(est, viz), q4 = prog(t, viz, 0.25);
  const cai = prog(t, c.t_afundando - 0.6, 1.8, ease.inOut), desce = prog(t, c.p_estacas - 0.6, 1.6, ease.inOut), volta = prog(t, c.p_macacos - 0.3, 2.0, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.04 }, { t: c.h_predio, s: 1.0, e: ease.inOut }, { t: c.h_gente, s: 1.02, e: ease.inOut }, { t: c.t_mole, s: 1.0, e: ease.inOut }, { t: c.t_afundando, s: 1.02, e: ease.inOut }, { t: c.p_estacas, s: 1.0, e: ease.inOut }, { t: c.p_macacos, s: 1.02, e: ease.inOut }, { t: c.p_centimetro, s: 1.0, e: ease.inOut }, { t: c.v_certo, s: 1.02, e: ease.inOut }, { t: c.v_vizinhos, s: 1.0, e: ease.inOut }, { t: c.v_comprando, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q1 > 0.01 ? <g opacity={q1}><path d="M80 760 H1000" {...LJ} stroke={C.text} strokeWidth={13} /><path d="M100 820 q40 -26 80 0 t80 0 t80 0 t80 0 t80 0" {...LJ} stroke={C.muted} strokeWidth={8} /><Prt x={390} y={756} s={1.16} ang={7 * prog(t, 0.05, 1.0, ease.out)} luz={li(c.h_gente)} /><Fio x={270} y0={110} y1={740} o={prog(t, 0.5, 0.4)} /><Tt x={790} y={330} s={64} cor={C.text} o={prog(t, 0.6, 0.3)}>17 andares</Tt><Tt x={790} y={430} s={58} cor={A.hex} o={li(c.h_gente)}>com gente</Tt><Tt x={790} y={496} s={58} cor={A.hex} o={li(c.h_gente)}>dentro</Tt></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><path d="M80 470 H1000" {...LJ} stroke={C.text} strokeWidth={13} /><path d="M80 560 H1000" {...LJ} stroke={C.muted} strokeWidth={9} strokeDasharray="22 16" /><Tt x={840} y={532} s={50} cor={C.text}>areia</Tt><g opacity={0.35 + 0.65 * li(c.t_mole)} {...LJ} stroke={C.warn} strokeWidth={9}>{[0, 1, 2].map((r) => <path key={r} d={`M90 ${620 + r * 58} ${Array.from({ length: 11 }, () => "q20 -22 40 0 t40 0").join(" ")}`} opacity={0.75} />)}</g><g transform={`translate(0 ${26 * cai})`}><path d="M250 466 H530 V500 H250 Z" {...LJ} stroke={C.text} strokeWidth={11} fill={ESC} transform={`rotate(${6 * cai} 390 480)`} /><Prt x={390} y={468} s={0.68} ang={6 * cai} luz={0.6} /></g><path d={`M590 ${330} V${330 + 90 * cai} M562 ${330 + 90 * cai - 28} L590 ${330 + 90 * cai} L618 ${330 + 90 * cai - 28}`} {...LJ} stroke={C.warn} strokeWidth={14} opacity={li(c.t_afundando)} /><Tt x={800} y={390} s={54} cor={C.warn} o={li(c.t_afundando)}>afunda</Tt><rect x={600} y={646} width={330} height={92} rx={16} fill={ESC} stroke={C.warn} strokeWidth={9} opacity={li(c.t_mole)} /><Tt x={765} y={710} s={54} cor={C.text} o={li(c.t_mole)}>chão mole</Tt></g> : null}
            {q3 > 0.01 ? <g opacity={q3}><path d="M80 420 H1000" {...LJ} stroke={C.text} strokeWidth={13} /><path d="M80 740 H1000" {...LJ} stroke={C.muted} strokeWidth={13} /><Tt x={800} y={716} s={48} cor={C.muted}>chão firme</Tt>{[250, 330, 450, 530].map((x) => <path key={x} d={`M${x} 440 V${440 + 300 * desce}`} {...LJ} stroke={A.hex} strokeWidth={20} />)}<path d="M640 440 V740 M616 440 H664 M616 740 H664" {...LJ} stroke={C.text} strokeWidth={8} opacity={desce} /><Tt x={800} y={610} s={80} cor={A.hex} o={desce}>56 m</Tt>{volta > 0.01 || li(c.p_macacos) > 0.1 ? [270, 510].map((x) => <g key={x} opacity={li(c.p_macacos)} {...LJ} stroke={A.hex} strokeWidth={11}><rect x={x - 30} y={380} width={60} height={36} rx={8} fill={ESC} /><path d={`M${x} 380 V356`} /></g>) : null}<Prt x={390} y={414 - 52 * li(c.p_macacos)} s={0.56} ang={6 * (1 - volta)} luz={0.7} cor={volta > 0.97 ? A.hex : C.text} /><Tt x={770} y={190} s={60} cor={C.text} o={li(c.p_estacas - 1.4)}>ano 2000</Tt><Tt x={770} y={290} s={54} cor={A.hex} o={li(c.p_centimetro)}>1 cm por dia</Tt></g> : null}
            {q4 > 0.01 ? <g opacity={q4}><path d="M80 740 H1000" {...LJ} stroke={C.text} strokeWidth={13} />{([[200, 0, A.hex], [440, -5, C.text], [650, 5, C.text], [860, 7, C.text]] as [number, number, string][]).map(([x, a, cr], i) => <g key={x} opacity={i === 0 ? 1 : 0.3 + 0.7 * li(c.v_vizinhos)}><Prt x={x} y={736} s={0.78} ang={a} cor={cr} luz={0.6} /></g>)}<path d="M150 236 L186 272 L252 196" {...LJ} stroke={A.hex} strokeWidth={20} opacity={li(c.v_certo)} />{li(c.v_comprando) > 0.05 ? <g opacity={li(c.v_comprando)}><rect x={530} y={480} width={236} height={104} rx={16} {...LJ} stroke={C.warn} strokeWidth={11} fill={ESC} /><Tt x={648} y={550} s={56} cor={C.text}>vende</Tt></g> : null}</g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={56} cor={C.text}>e o seu</Tt><Tt x={540} y={724} s={56} cor={C.text}>cliente?</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, mol - 0.12, 0.2))} size={58}>SANTOS: <G>PRÉDIO TORTO</G></TituloFolha>
      <TituloFolha p={prog(t, mol + 0.13, 0.3) * (1 - prog(t, est - 0.12, 0.2))} size={58}>AFUNDOU <G>DE UM LADO</G></TituloFolha>
      <TituloFolha p={prog(t, est + 0.13, 0.3) * (1 - prog(t, viz - 0.12, 0.2))} size={58}>DE VOLTA <G>AO PRUMO</G></TituloFolha>
      <TituloFolha p={prog(t, viz + 0.13, 0.3) * (1 - prog(t, X - 1.0, 0.2))} size={58}>E OS <G>VIZINHOS?</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · a resposta ao cliente ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_normal - 2.05, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const per = c.a_sindico - 0.15, lau = c.a_laudo - 0.2, tri = c.a_trinca - 1.4, pr = c.d_torto - 0.6, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, per), q2 = w(per, lau), q3 = w(lau, tri), q4 = w(tri, pr), q5 = prog(t, pr, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_normal, s: 1.0, e: ease.inOut }, { t: c.a_cair, s: 1.02, e: ease.inOut }, { t: c.a_sindico, s: 1.0, e: ease.inOut }, { t: c.a_mede, s: 1.02, e: ease.inOut }, { t: c.a_parou, s: 1.0, e: ease.inOut }, { t: c.a_projeto, s: 1.02, e: ease.inOut }, { t: c.a_pagar, s: 1.0, e: ease.inOut }, { t: c.a_laudo, s: 1.02, e: ease.inOut }, { t: c.a_trinca, s: 1.0, e: ease.inOut }, { t: c.d_torto, s: 1.02, e: ease.inOut }, { t: c.d_resposta, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><path d="M90 760 H990" {...LJ} stroke={C.text} strokeWidth={13} /><Prt x={250} y={756} s={1.0} ang={6} luz={0.6} /><Rsc x={720} y={190} txt="é normal" p={li(c.a_normal)} /><Rsc x={720} y={430} txt="vai cair" p={li(c.a_cair)} /><Gt x={760} y={756} s={1.5} cor={C.text} /></g> : null}
          {q2 > 0.01 ? <g opacity={q2}><Lnq y={140} n={1} x="quem mede?" q={li(c.a_mede)} /><Lnq y={312} n={2} x="parou ou continua?" q={li(c.a_parou)} /><Lnq y={484} n={3} x="já tem projeto?" q={li(c.a_projeto)} /><Lnq y={656} n={4} x="quem vai pagar?" q={li(c.a_pagar)} /></g> : null}
          {q3 > 0.01 ? <g opacity={q3}><path d="M150 80 H560 L630 150 V760 H150 Z M560 80 V150 H630" {...LJ} stroke={C.text} strokeWidth={14} fill={ESC} /><path d="M210 640 H560 M210 700 H460" {...LJ} stroke={C.muted} strokeWidth={10} /><Prt x={390} y={590} s={0.56} ang={6} luz={0.5} /><Fio x={296} y0={270} y1={580} /><Cb2 x={390} y={190} w={330} cor={A.hex} p={li(c.a_laudo)} s={78}>laudo</Cb2><Gt x={740} y={760} s={2.2} cor={C.text} /><Gt x={900} y={760} s={2.2} cor={A.hex} /><Tt x={820} y={330} s={54} cor={A.hex} o={li(c.a_laudo + 1.6)}>leia junto</Tt></g> : null}
          {q4 > 0.01 ? <g opacity={q4}><path d="M100 760 V120 H980 V760 M60 760 H1010" {...LJ} stroke={C.text} strokeWidth={14} /><path d="M300 120 V760 M380 120 V760" {...LJ} stroke={C.muted} strokeWidth={11} /><path d="M700 130 L660 230 L720 310 L670 420 L730 510" {...LJ} stroke={C.warn} strokeWidth={15} strokeDasharray={`${460 * prog(t, tri + 0.2, 0.9, ease.inOut)} 700`} /><path d="M480 760 V680 L540 610 H760 L820 680 V760 Z" {...LJ} stroke={C.text} strokeWidth={12} fill={ESC} /><circle cx={560} cy={752} r={34} {...LJ} stroke={C.text} strokeWidth={11} fill={ESC} /><circle cx={740} cy={752} r={34} {...LJ} stroke={C.text} strokeWidth={11} fill={ESC} /><Tt x={860} y={330} s={54} cor={C.warn} o={li(c.a_trinca)}>e esta?</Tt></g> : null}
          {q5 > 0.01 ? <g opacity={q5}><path d="M90 760 H990" {...LJ} stroke={C.text} strokeWidth={13} /><Prt x={300} y={756} s={0.94} ang={6} cor={A.hex} luz={0.6} /><Fio x={200} y0={230} y1={744} /><path d="M430 200 L470 240 L546 152" {...LJ} stroke={A.hex} strokeWidth={22} opacity={li(c.d_torto + 0.5)} /><Prt x={740} y={756} s={0.94} ang={0} cor={C.muted} luz={0} /><g opacity={li(c.d_resposta)}><circle cx={740} cy={480} r={96} {...LJ} stroke={C.warn} strokeWidth={13} fill={ESC} /><Tt x={740} y={524} s={124} cor={C.warn}>?</Tt></g><Tt x={330} y={120} s={54} cor={A.hex} o={li(c.d_torto + 0.5)}>medido</Tt><Tt x={760} y={160} s={54} cor={C.warn} o={li(c.d_resposta)}>sem resposta</Tt></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, per - 0.12, 0.2))} size={58}>NÃO DIGA <G>NADA DISSO</G></TituloFolha>
      <TituloFolha p={prog(t, per + 0.13, 0.3) * (1 - prog(t, lau - 0.12, 0.2))} size={58}>PERGUNTE <G>AO SÍNDICO</G></TituloFolha>
      <TituloFolha p={prog(t, lau + 0.13, 0.3) * (1 - prog(t, tri - 0.12, 0.2))} size={58}>PEÇA <G>O LAUDO</G></TituloFolha>
      <TituloFolha p={prog(t, tri + 0.13, 0.3) * (1 - prog(t, pr - 0.12, 0.2))} size={58}>VALE PARA <G>A GARAGEM</G></TituloFolha>
      <TituloFolha p={prog(t, pr + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>QUAL ASSUSTA <G>MENOS?</G></TituloFolha>
    </div>
  );
};
