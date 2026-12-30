import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0310-18 — "O que segura a montanha" (grade 10/03/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: metade à vista e metade enterrada (estimativa do engenheiro Kenneth Wright), a cidade no alto da montanha com chuva, as camadas de areia, cascalho e pedra, as saídas de água.
 * Folha 2 (mergulho): casa na ladeira, furinhos do muro, muro visto de lado (barriga, trinca, mancha), projeto, engenheiro, de quem é o muro, vista e muro. Desenhos simplificados.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Casas de pedra no alto (~560 × 150; base em 0). */
export const Cid: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = C.text }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={12 / Math.sqrt(s)}>{[[-200, 0, 1], [-60, -26, 1.15], [90, -8, 0.95], [215, 0, 0.8]].map(([a, b, e]) => <g key={a} transform={`translate(${a} 0)`}><path d={`M${-52 * e} 0 V${b - 62 * e} L0 ${b - 128 * e} L${52 * e} ${b - 62 * e} V0`} fill={ESC} /><path d={`M${-13 * e} 0 V${-38 * e} H${13 * e} V0`} strokeWidth={8 / Math.sqrt(s)} /></g>)}<path d="M-290 0 H290" /></g>;
/** Blocos de pedra em fileiras: `p` 0–1 aparecem de cima para baixo. */
export const Pdr: React.FC<{ x: number; y: number; l: number; n: number; p?: number; cor?: string; h?: number }> = ({ x, y, l, n, p = 1, cor = A.hex, h = 62 }) => <g transform={`translate(${x} ${y})`} {...LJ} stroke={cor} strokeWidth={9}>{Array.from({ length: n }, (_, i) => { const q = Math.max(0, Math.min(1, p * n - i)), k = i % 2 ? [0.2, 0.52, 0.8] : [0.33, 0.66]; return q < 0.02 ? null : <g key={i} opacity={q}><rect x={-l / 2} y={i * h} width={l} height={h} />{k.map((v) => <path key={v} d={`M${-l / 2 + l * v} ${i * h} v${h}`} />)}</g>; })}</g>;
/** Gota em linha (~50 × 70). */
const Got: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = C.text }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 -40 Q30 0 30 18 A30 30 0 0 1 -30 18 Q-30 0 0 -40 Z" {...LJ} stroke={cor} strokeWidth={12} fill={ESC} />;
/** Chuva em riscos numa faixa. */
const Chv: React.FC<{ t: number; x0: number; x1: number; y0: number; y1: number; o?: number }> = ({ t, x0, x1, y0, y1, o = 1 }) => <g {...LJ} stroke={C.text} strokeWidth={8} opacity={0.85 * o}>{Array.from({ length: 14 }, (_, i) => { const k = (t * 1.5 + ((i * 5) % 14) / 14) % 1, x = x0 + ((i + 0.5) / 14) * (x1 - x0), y = y0 + k * (y1 - y0); return <path key={i} d={`M${x} ${y} l-9 34`} opacity={Math.sin(k * Math.PI)} />; })}</g>;
/** Muro em corte, terra atrás à direita (base em 0, 420 de altura): `b` barriga, `tr` trinca, `ma` mancha, `fu` cano de saída, `ag` água saindo. */
const Mur: React.FC<{ x: number; y: number; b?: number; tr?: number; ma?: number; fu?: number; ag?: number; t?: number; cor?: string }> = ({ x, y, b = 0, tr = 0, ma = 0, fu = 0, ag = 0, t = 0, cor = C.text }) => <g transform={`translate(${x} ${y})`} {...LJ}><path d="M90 -420 H480 M90 -330 H440 M90 -230 H440 M90 -130 H440" stroke={C.muted} strokeWidth={8} strokeDasharray="22 26" /><path d={`M0 0 Q${-150 * b} -200 20 -430 H90 V0 Z`} stroke={cor} strokeWidth={15} fill={ESC} /><path d="M-330 0 H480" stroke={C.text} strokeWidth={13} />{fu > 0.02 ? <path d="M-34 -70 H190" stroke={A.hex} strokeWidth={26} opacity={fu} /> : null}{ag > 0.02 ? [0, 1, 2].map((i) => { const k = (t * 1.1 + i / 3) % 1; return <Got key={i} x={-62 - 70 * k} y={-66 + 50 * k * k} s={0.42} cor={A.hex} />; }) : null}{ma > 0.02 ? <ellipse cx={-26 - 30 * b} cy={-120} rx={46} ry={70} stroke={C.warn} strokeWidth={10} strokeDasharray="16 14" opacity={ma} /> : null}{tr > 0.02 ? <path d={`M${-46 * b} -330 l30 26 l-22 30 l40 24`} stroke={C.warn} strokeWidth={14} opacity={tr} /> : null}</g>;
/** Casa em linha (~200 × 200; base em 0). */
const Hse: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = C.text }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={13 / Math.sqrt(s)}><path d="M-90 0 V-110 H90 V0 Z" fill={ESC} /><path d="M-118 -100 L0 -196 L118 -100" /><path d="M-60 0 V-60 H-16 V0 M20 -76 H62 V-36 H20 Z" /></g>;
/** Pessoa em linha (~100 de altura em s = 1, base em 0). */
const Gt: React.FC<{ x: number; y: number; s?: number; cor: string }> = ({ x, y, s = 1, cor }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={6}><circle cy={-86} r={14} fill={ESC} /><path d="M-22 0 V-40 Q-22 -64 0 -64 Q22 -64 22 -40 V0" fill={ESC} /></g>;

/* ------------------------------------------------ 1 · a montanha ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, X = c.v_ladeira + 0.55;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 1.05, 0.2), seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const cid = seg("cidade") - 0.05, cam = seg("agua") - 0.05, sai = c.p_saidas - 0.95, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(-0.5, cid), q2 = w(cid, cam), q3 = w(cam, sai), q4 = prog(t, sai, 0.25);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.04 }, { t: c.h_metade, s: 1.0, e: ease.inOut }, { t: c.h_ve, s: 1.02, e: ease.inOut }, { t: c.t_montanha, s: 1.0, e: ease.inOut }, { t: c.t_chove, s: 1.02, e: ease.inOut }, { t: c.t_quinhentos, s: 1.0, e: ease.inOut }, { t: c.p_embaixo, s: 1.02, e: ease.inOut }, { t: c.p_cascalho, s: 1.0, e: ease.inOut }, { t: c.p_saidas, s: 1.02, e: ease.inOut }, { t: c.p_embora, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q1 > 0.01 ? <g opacity={q1}><Cid x={480} y={330} s={1.2} /><path d="M110 336 H970" {...LJ} stroke={C.text} strokeWidth={13} /><Pdr x={470} y={346} l={640} n={4} p={prog(t, c.h_metade, Math.max(0.8, c.h_ve - c.h_metade), ease.linear)} cor={li(c.h_ve) > 0.5 ? A.hex : C.text} h={66} /><Tt x={902} y={260} s={44} cor={C.text}>à vista</Tt><Tt x={900} y={480} s={42} cor={A.hex} o={li(c.h_ve - 0.6)}>embaixo</Tt><Tt x={540} y={690} s={38} cor={C.muted}>estimativa do engenheiro</Tt><Tt x={540} y={740} s={38} cor={C.muted}>Kenneth Wright</Tt></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><path d="M100 720 L250 540 L330 590 L430 330 H690 L800 560 L870 500 L980 720" {...LJ} stroke={C.text} strokeWidth={14} fill={ESC} /><Cid x={560} y={326} s={0.44} cor={A.hex} /><path d="M414 400 H718 M392 460 H748 M368 520 H776" {...LJ} stroke={C.muted} strokeWidth={9} /><g opacity={li(c.t_chove)}><Chv t={t} x0={170} x1={930} y0={90} y1={500} /></g><g opacity={li(c.t_quinhentos)}><rect x={350} y={560} width={400} height={150} rx={22} {...LJ} stroke={A.hex} strokeWidth={13} fill={ESC} /><Tt x={550} y={632} s={74} cor={A.hex}>500 anos</Tt><Tt x={550} y={686} s={42} cor={C.text}>de pé</Tt></g></g> : null}
            {q3 > 0.01 ? <g opacity={q3}>{([["areia", 180, c.p_cascalho + 0.75], ["cascalho", 370, c.p_cascalho], ["pedra", 560, c.p_embaixo + 0.45]] as [string, number, number][]).map(([a, y, k], i) => { const on = li(k) > 0.5, cor = on ? A.hex : C.text; return <g key={a} opacity={0.45 + 0.55 * li(k)}><rect x={120} y={y} width={560} height={180} rx={10} {...LJ} stroke={cor} strokeWidth={13} fill={ESC} />{i === 0 ? Array.from({ length: 48 }, (_, n) => <circle key={n} cx={155 + (n % 16) * 33} cy={y + 45 + Math.floor(n / 16) * 45 + (n % 2) * 12} r={5} fill={cor} />) : i === 1 ? Array.from({ length: 18 }, (_, n) => <ellipse key={n} cx={175 + (n % 9) * 57} cy={y + 55 + Math.floor(n / 9) * 68} rx={21} ry={16} {...LJ} stroke={cor} strokeWidth={8} />) : <path d={`M150 ${y + 150} V${y + 50} L230 ${y + 30} L300 ${y + 60} V${y + 150} Z M320 ${y + 150} V${y + 40} H470 V${y + 150} Z M490 ${y + 150} V${y + 60} L560 ${y + 28} L650 ${y + 56} V${y + 150} Z`} {...LJ} stroke={cor} strokeWidth={9} />}<Tt x={822} y={y + 108} s={52} cor={cor}>{a}</Tt></g>; })}</g> : null}
            {q4 > 0.01 ? <g opacity={q4}><Chv t={t} x0={420} x1={930} y0={100} y1={250} /><g opacity={0.95}><Pdr x={650} y={270} l={560} n={6} cor={C.text} h={72} /></g>{[0, 1, 2].map((i) => { const p = (t * 0.55 + i / 3) % 1; return <Got key={i} x={p < 0.65 ? 470 + i * 120 : 470 + i * 120 - (p - 0.65) * 900} y={p < 0.65 ? 290 + p * 500 : 612} s={0.55} cor={A.hex} />; })}{[0, 1, 2].map((i) => <rect key={i} x={334} y={400 + i * 118} width={66} height={34} rx={8} {...LJ} stroke={li(c.p_saidas) > 0.5 ? A.hex : C.muted} strokeWidth={11} fill={ESC} />)}<path d="M100 706 H970" {...LJ} stroke={C.text} strokeWidth={13} /><Tt x={215} y={440} s={84} cor={A.hex} o={li(c.p_saidas - 0.4)}>+100</Tt><Tt x={215} y={500} s={44} cor={C.text} o={li(c.p_saidas - 0.4)}>saídas</Tt><Tt x={215} y={550} s={44} cor={C.text} o={li(c.p_saidas)}>de água</Tt><Tt x={540} y={770} s={54} cor={A.hex} o={li(c.p_embora)}>entra, desce e vai embora</Tt></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={60} cor={C.text}>e a casa</Tt><Tt x={540} y={730} s={60} cor={C.text}>na ladeira?</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, cid - 0.12, 0.2))} size={58}>METADE <G>ESCONDIDA</G></TituloFolha>
      <TituloFolha p={prog(t, cid + 0.13, 0.3) * (1 - prog(t, cam - 0.12, 0.2))} size={58}>NO ALTO, <G>COM CHUVA</G></TituloFolha>
      <TituloFolha p={prog(t, cam + 0.13, 0.3) * (1 - prog(t, sai - 0.12, 0.2))} size={58}>O QUE TEM <G>EMBAIXO</G></TituloFolha>
      <TituloFolha p={prog(t, sai + 0.13, 0.3) * (1 - prog(t, X - 1.0, 0.2))} size={58}>A ÁGUA <G>TEM SAÍDA</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · a casa na ladeira ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_ladeira + 0.1, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const fur = seg("acao") - 0.05, lad = c.a_barriga - 1.5, prj = c.a_projeto - 1.75, eng = c.a_engenheiro - 1.75, don = c.a_vizinho - 3.1, des = seg("desfecho") - 0.05, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, fur), q2 = w(fur, lad), q3 = w(lad, prj), q4 = w(prj, eng), q5 = w(eng, don), q6 = w(don, des), q7 = prog(t, des, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  const lade = (cm: string, cc: string) => <><path d="M100 720 H430 V440 H980" {...LJ} stroke={C.text} strokeWidth={13} /><path d="M400 720 L412 430 H452 V720 Z" {...LJ} stroke={cm} strokeWidth={14} fill={ESC} /><Hse x={690} y={434} s={1.35} cor={cc} /></>;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.v_muro, s: 1.0, e: ease.inOut }, { t: c.a_sair, s: 1.02, e: ease.inOut }, { t: c.a_furinhos, s: 1.0, e: ease.inOut }, { t: c.a_barriga, s: 1.02, e: ease.inOut }, { t: c.a_trinca, s: 1.0, e: ease.inOut }, { t: c.a_mancha, s: 1.02, e: ease.inOut }, { t: c.a_projeto, s: 1.0, e: ease.inOut }, { t: c.a_engenheiro, s: 1.02, e: ease.inOut }, { t: c.a_vizinho, s: 1.0, e: ease.inOut }, { t: c.d_vista, s: 1.02, e: ease.inOut }, { t: c.d_segura, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}>{lade(li(c.v_muro) > 0.5 ? A.hex : C.text, C.text)}<Gt x={905} y={434} s={1.5} cor={C.text} /><path d="M860 250 H960 M932 224 L962 250 L932 276" {...LJ} stroke={C.muted} strokeWidth={11} opacity={1 - li(c.v_muro)} /><Tt x={236} y={400} s={54} cor={C.text} o={1 - li(c.v_muro)}>a vista</Tt><g opacity={li(c.v_muro)}><Tt x={236} y={560} s={62} cor={A.hex}>o muro</Tt><path d="M330 580 H384 M362 558 L386 580 L362 602" {...LJ} stroke={A.hex} strokeWidth={12} /></g></g> : null}
          {q2 > 0.01 ? <g opacity={q2}><Pdr x={540} y={170} l={820} n={6} cor={C.text} h={84} /><path d="M100 682 H980" {...LJ} stroke={C.text} strokeWidth={13} />{[0, 1, 2, 3].map((i) => { const x = 240 + i * 200, q = li(c.a_furinhos - 0.2 + i * 0.12); return <g key={i} opacity={0.3 + 0.7 * q}><circle cx={x} cy={600} r={34} {...LJ} stroke={q > 0.5 ? A.hex : C.text} strokeWidth={14} fill={ESC} />{li(c.a_sair) > 0.5 ? <Got x={x} y={620 + 46 * ((t * 1.1 + i * 0.27) % 1)} s={0.42} cor={A.hex} /> : null}</g>; })}<Tt x={540} y={766} s={56} cor={A.hex} o={li(c.a_furinhos)}>furinhos limpos?</Tt></g> : null}
          {q3 > 0.01 ? <g opacity={q3}><Mur x={440} y={620} b={prog(t, c.a_barriga - 0.3, 0.4)} tr={li(c.a_trinca)} ma={li(c.a_mancha)} />{([["barriga", c.a_barriga, 200], ["trinca", c.a_trinca, 540], ["mancha", c.a_mancha, 870]] as [string, number, number][]).map(([a, k, x]) => <Tt key={a} x={x} y={752} s={62} cor={li(k) > 0.5 ? C.warn : C.muted}>{a}</Tt>)}</g> : null}
          {q4 > 0.01 ? <g opacity={q4}><g {...LJ} stroke={li(c.a_projeto) > 0.5 ? A.hex : C.text} strokeWidth={14}><rect x={190} y={150} width={700} height={480} rx={18} fill={ESC} /><path d="M190 540 H890 M640 540 V630" strokeWidth={9} /><path d="M330 480 L350 230 H410 V480 Z M410 240 H700 M410 330 H660 M410 420 H660" strokeWidth={10} /><path d="M330 480 H760" strokeWidth={10} /></g><Tt x={415} y={606} s={46} cor={C.text}>projeto do muro</Tt><Tt x={765} y={606} s={46} cor={C.text}>quem?</Tt><Tt x={540} y={736} s={58} cor={C.text}>quem construiu?</Tt></g> : null}
          {q5 > 0.01 ? <g opacity={q5}><g transform="translate(570 640) scale(0.84)"><Mur x={0} y={0} b={1} tr={1} ma={1} cor={C.warn} /></g><Gt x={260} y={640} s={3.0} cor={li(c.a_engenheiro) > 0.5 ? A.hex : C.text} /><path d="M205 362 Q205 306 260 306 Q315 306 315 362 M190 362 H330" {...LJ} stroke={li(c.a_engenheiro) > 0.5 ? A.hex : C.text} strokeWidth={13} fill={ESC} /><Tt x={270} y={752} s={56} cor={A.hex} o={li(c.a_engenheiro)}>engenheiro</Tt><Tt x={730} y={752} s={50} cor={C.text}>antes da proposta</Tt></g> : null}
          {q6 > 0.01 ? <g opacity={q6}><path d="M100 690 H470 V360 H980" {...LJ} stroke={C.text} strokeWidth={13} /><Hse x={250} y={684} s={1.15} cor={C.text} /><Hse x={740} y={354} s={1.15} cor={li(c.a_vizinho) > 0.5 ? A.hex : C.text} /><path d="M440 690 L452 350 H492 V690 Z" {...LJ} stroke={A.hex} strokeWidth={15} fill={ESC} /><Tt x={250} y={400} s={54} cor={C.text}>da casa?</Tt><Tt x={740} y={440} s={54} cor={A.hex} o={li(c.a_vizinho)}>do vizinho?</Tt><Tt x={740} y={600} s={96} cor={A.hex}>?</Tt></g> : null}
          {q7 > 0.01 ? <g opacity={q7}>{lade(li(c.d_segura) > 0.5 ? A.hex : C.text, li(c.d_vista) > 0.5 && li(c.d_segura) < 0.5 ? A.hex : C.text)}<Tt x={690} y={530} s={54} cor={C.text}>vende</Tt><Tt x={236} y={590} s={64} cor={A.hex} o={li(c.d_segura)}>segura</Tt></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, fur - 0.12, 0.2))} size={58}>A CASA <G>NA LADEIRA</G></TituloFolha>
      <TituloFolha p={prog(t, fur + 0.13, 0.3) * (1 - prog(t, lad - 0.12, 0.2))} size={58}>A ÁGUA <G>PRECISA SAIR</G></TituloFolha>
      <TituloFolha p={prog(t, lad + 0.13, 0.3) * (1 - prog(t, prj - 0.12, 0.2))} size={58}>OLHE <G>DE LADO</G></TituloFolha>
      <TituloFolha p={prog(t, prj + 0.13, 0.3) * (1 - prog(t, eng - 0.12, 0.2))} size={58}>TEM <G>PROJETO?</G></TituloFolha>
      <TituloFolha p={prog(t, eng + 0.13, 0.3) * (1 - prog(t, don - 0.12, 0.2))} size={58}>APARECEU <G>UM SINAL?</G></TituloFolha>
      <TituloFolha p={prog(t, don + 0.13, 0.3) * (1 - prog(t, des - 0.12, 0.2))} size={58}>DE QUEM <G>É O MURO?</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>A VISTA <G>E O MURO</G></TituloFolha>
    </div>
  );
};
