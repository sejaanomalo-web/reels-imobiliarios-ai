import React from "react";
import { DS, C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0317-18 — "O buraco no meio do prédio" (grade 17/03/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: prédio com vão, montanha e mar com o dragão passando, folha da empresa e pessoas escolhendo a casa, planta com a porta de frente para a escada.
 * Folha 2 (mergulho): pergunta à família, ficha com as palavras e conferência, quem dorme na casa, vão livre.
 * Prédio, montanha e dragão simplificados; desenho ilustrativo.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Pessoa (~44 × 100, base em 0). */
const Gt: React.FC<{ x: number; y: number; s?: number; cor: string }> = ({ x, y, s = 1, cor }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={5}><circle cy={-86} r={14} fill={ESC} /><path d="M-22 0 V-40 Q-22 -64 0 -64 Q22 -64 22 -40 V0 Z" fill={ESC} /></g>;
/** Dragão de linha: cabeça em `h` (x), corpo de `l` px seguindo `fy(x)`. */
const Drg: React.FC<{ h: number; l: number; fy: (x: number) => number; s?: number; t: number; cor?: string }> = ({ h, l, fy, s = 1, t, cor = A.hex }) => { const y = (x: number) => fy(x) + 22 * s * Math.sin(x / (38 * s) + t * 2.2), n = 40, pts = Array.from({ length: n + 1 }, (_, i) => { const x = h - (l * i) / n; return [x, y(x)] as [number, number]; }), hy = y(h); return <g {...LJ} stroke={cor}><path d={`M${pts.map(([a, b]) => `${a.toFixed(1)} ${b.toFixed(1)}`).join(" L")}`} strokeWidth={24 * s} />{pts.filter((_, i) => i > 3 && i % 4 === 0 && i < n - 2).map(([a, b], i) => <path key={i} d={`M${a - 9 * s} ${b - 12 * s} l${9 * s} ${-20 * s} l${9 * s} ${20 * s} Z`} fill={cor} strokeWidth={4} />)}<g transform={`translate(${h} ${hy}) scale(${s})`}><path d="M-30 -28 H20 Q52 -24 58 2 Q50 22 14 24 H-30 Z" fill={cor} strokeWidth={6} /><path d="M-14 -28 L-34 -62 M8 -28 L0 -64" strokeWidth={10} /><circle cx={12} cy={-8} r={6} fill={DS.cor.acento.ink} stroke="none" /></g></g>; };
/** Prédio de frente com vão (w 400 × h 600, topo em 0, centro em x): `g` 0–1 acende o vão. */
export const Vao: React.FC<{ x: number; y: number; s?: number; g: number; t: number; d?: number; id: string }> = ({ x, y, s = 1, g, t, d = 0, id }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-210} y={0} width={420} height={600} {...LJ} stroke={C.text} strokeWidth={14} fill={ESC} /><g {...LJ} stroke={C.muted} strokeWidth={8}>{Array.from({ length: 9 }, (_, r) => Array.from({ length: 6 }, (_, q) => (r > 2 && r < 6 && q > 0 && q < 5) ? null : <rect key={`${r}${q}`} x={-184 + q * 64} y={28 + r * 62} width={48} height={38} rx={4} />))}</g><clipPath id={id}><rect x={-114} y={208} width={228} height={186} /></clipPath><rect x={-114} y={208} width={228} height={186} {...LJ} stroke={g > 0.5 ? A.hex : C.text} strokeWidth={14} fill={DS.cor.fundo.preto} />{d > 0.01 ? <g clipPath={`url(#${id})`}><Drg h={-190 + 520 * d} l={330} fy={() => 306} s={0.95} t={t} /></g> : null}</g>;
/** Corte lateral: prédio com passagem no meio (x centro), base em 690. */
const Lat: React.FC<{ x: number; g: number }> = ({ x, g }) => <g {...LJ} stroke={C.text} strokeWidth={14}><rect x={x - 62} y={130} width={124} height={180} fill={ESC} /><rect x={x - 62} y={470} width={124} height={220} fill={ESC} /><path d={`M${x - 62} 310 V470 M${x + 62} 310 V470`} stroke={g > 0.5 ? A.hex : C.muted} strokeWidth={9} strokeDasharray="18 16" /><path d={`M${x - 36} 176 H${x + 36} M${x - 36} 222 H${x + 36} M${x - 36} 268 H${x + 36} M${x - 36} 522 H${x + 36} M${x - 36} 576 H${x + 36} M${x - 36} 630 H${x + 36}`} stroke={C.muted} strokeWidth={9} /></g>;
/** Documento (w × h, canto em 0) com título. */
const Doc: React.FC<{ x: number; y: number; w?: number; h?: number; tit: string; cor?: string; children?: React.ReactNode }> = ({ x, y, w = 370, h = 500, tit, cor = C.text, children }) => <g transform={`translate(${x} ${y})`}><path d={`M0 0 H${w - 60} L${w} 60 V${h} H0 Z`} {...LJ} stroke={cor} strokeWidth={14} fill={ESC} /><Tt x={w / 2 - 14} y={84} s={52} cor={C.text}>{tit}</Tt>{children}</g>;
/** Planta do apartamento (600 × 480, canto em 0) com porta embaixo e escada fora: `e` 0–1 acende porta e escada. */
const Apt: React.FC<{ x: number; y: number; ok: number; e: number }> = ({ x, y, ok, e }) => { const k = e > 0.5 ? C.warn : C.text; return <g transform={`translate(${x} ${y})`} {...LJ} stroke={C.text} strokeWidth={15}><path d="M250 400 H0 V0 H620 V400 H370" fill={ESC} /><path d="M300 0 V150 M300 230 V260 H0 M620 240 H430" strokeWidth={11} /><g strokeWidth={9} stroke={ok > 0.5 ? A.hex : C.muted}><path d="M50 50 H180 V170 H50 Z M50 90 H180" /><path d="M400 50 H570 V120 H400 Z M400 160 H480" /><path d="M50 310 H170 V360 H50 Z M480 290 H570 V350 H480 Z" /></g><path d="M250 400 A120 120 0 0 1 370 280 V400" stroke={k} strokeWidth={11} /><g stroke={k} opacity={0.35 + 0.65 * e}><path d="M210 480 H410 M210 520 H410 M210 560 H410 M210 600 H410 M210 480 V600 M410 480 V600" strokeWidth={11} /></g>{e > 0.05 ? <path d="M310 460 V350 m-26 26 l26 -26 l26 26" stroke={C.warn} strokeWidth={14} opacity={e} /> : null}</g>; };
/** Casa em corte com cama e pessoa deitada: `on` 0–1. */
const Cam: React.FC<{ x: number; y: number; on: number }> = ({ x, y, on }) => { const k = on > 0.5 ? A.hex : C.text; return <g transform={`translate(${x} ${y})`} {...LJ} stroke={C.text} strokeWidth={15}><path d="M-230 -210 L0 -380 L230 -210 M-190 -230 V0 H190 V-230" fill={ESC} /><g stroke={k} strokeWidth={12}><path d="M-140 -30 V-130 M-140 -60 H140 V-30 M140 -60 V-96 H-40" /><circle cx={-92} cy={-92} r={24} /></g><g stroke="none"><Tt x={86} y={-150} s={64} cor={k}>z z</Tt></g></g>; };

/* ------------------------------------------------ 1 · o vão ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0, X = seg("acao") + 0.35;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 1.05, 0.2);
  const len = seg("lenda") - 0.05, emp = seg("empresa") - 0.05, his = c.p_desenho + 1.7, vir = seg("virada") - 0.05, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(-0.5, len), q2 = w(len, emp), q3 = w(emp, his), q4 = w(his, vir), q5 = prog(t, vir, 0.25);
  const desce = prog(t, c.t_mar + 0.3, c.t_agua - c.t_mar + 0.1, ease.inOut);
  const rota = (x: number) => (x < 440 ? 230 + ((x - 60) / 380) * 160 : x < 660 ? 390 : 390 + ((x - 660) / 300) * 270);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.03 }, { t: c.h_buraco, s: 1.0, e: ease.inOut }, { t: c.h_dragoes, s: 1.02, e: ease.inOut }, { t: c.t_montanha, s: 1.0, e: ease.inOut }, { t: c.t_mar, s: 1.02, e: ease.inOut }, { t: c.t_agua, s: 1.0, e: ease.inOut }, { t: c.p_dona, s: 1.02, e: ease.inOut }, { t: c.p_desenho, s: 1.0, e: ease.inOut }, { t: c.p_serio, s: 1.02, e: ease.inOut }, { t: c.v_perfeito, s: 1.0, e: ease.inOut }, { t: c.v_nao, s: 1.02, e: ease.inOut }, { t: c.v_escada, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q1 > 0.01 ? <g opacity={q1}><Vao id="vaoA" x={540} y={90} g={li(c.h_buraco)} t={t} d={prog(t, c.h_dragoes - 0.7, 2.6, ease.linear)} /><Tt x={540} y={762} s={58} cor={A.hex} o={li(c.h_dragoes)}>para os dragões passarem</Tt></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><path d="M60 690 L150 330 L215 250 L275 340 L330 300 L430 690 Z" {...LJ} stroke={li(c.t_montanha) > 0.5 ? A.hex : C.text} strokeWidth={14} fill={ESC} /><path d="M150 330 L190 370 L215 336 L245 372 L275 340" {...LJ} stroke={C.muted} strokeWidth={9} /><Lat x={550} g={li(c.t_agua - 1.6)} /><path d="M660 690 Q700 660 740 690 T820 690 T900 690 T980 690 M700 736 Q735 712 770 736 T840 736 T910 736 T980 736" {...LJ} stroke={li(c.t_mar) > 0.5 ? A.hex : C.text} strokeWidth={13} />{desce > 0.01 ? <Drg h={230 + 650 * desce} l={60 + 210 * Math.min(1, desce * 2)} fy={rota} s={0.92} t={t} /> : null}<Tt x={245} y={762} s={52} cor={C.text} o={li(c.t_montanha)}>montanha</Tt><Tt x={550} y={762} s={52} cor={C.text}>prédio</Tt><Tt x={830} y={640} s={52} cor={C.text} o={li(c.t_mar) * (1 - li(c.t_mar + 1.6))}>mar</Tt></g> : null}
            {q3 > 0.01 ? <g opacity={q3}><Doc x={110} y={110} w={420} h={520} tit="a empresa" cor={li(c.p_dona) > 0.5 ? A.hex : C.text}><path d="M46 140 H374 M46 190 H374" {...LJ} stroke={C.muted} strokeWidth={12} /><Tt x={210} y={330} s={78} cor={li(c.p_desenho) > 0.5 ? A.hex : C.text} o={0.25 + 0.75 * li(c.p_desenho - 0.3)}>desenho</Tt><path d="M46 400 H374 M46 450 H300" {...LJ} stroke={C.muted} strokeWidth={12} /></Doc><g opacity={1 - 0.5 * li(c.p_dona + 1.2)}><Vao id="vaoB" x={780} y={130} s={0.8} g={li(c.p_desenho)} t={t} /></g><Tt x={320} y={748} s={56} cor={C.text} o={li(c.p_dona + 1.2)}>não foi por isso</Tt></g> : null}
            {q4 > 0.01 ? <g opacity={q4}><Drg h={300 + 500 * prog(t, his, 2.4, ease.inOut)} l={300} fy={() => 190} s={1.1} t={t} />{[0, 1, 2].map((i) => { const on = li(c.p_serio - 0.4 + i * 0.35), k = on > 0.5 ? A.hex : C.text; return <g key={i} transform={`translate(${200 + i * 310} 0)`}><Gt x={-58} y={650} s={2.1} cor={C.text} /><path d="M10 500 L85 430 L160 500 M30 486 V640 H140 V486" {...LJ} stroke={k} strokeWidth={12} fill={ESC} /><path d="M58 640 V570 H112 V640" {...LJ} stroke={k} strokeWidth={10} /></g>; })}<Tt x={540} y={750} s={56} cor={li(c.p_serio) > 0.5 ? A.hex : C.text}>na hora de escolher</Tt></g> : null}
            {q5 > 0.01 ? <g opacity={q5}><Apt x={110} y={90} ok={li(c.v_perfeito) * (1 - li(c.v_nao))} e={li(c.v_escada - 1.0)} /><Tt x={872} y={200} s={50} cor={A.hex} o={li(c.v_perfeito) * (1 - 0.6 * li(c.v_nao))}>perfeito</Tt>{li(c.v_nao) > 0.03 ? <g opacity={li(c.v_nao)}><path d="M770 280 H950 V420 H880 L850 462 L845 420 H770 Z" {...LJ} stroke={C.warn} strokeWidth={13} fill={ESC} /><Tt x={860} y={374} s={74} cor={C.warn}>não</Tt></g> : null}<Tt x={760} y={600} s={54} cor={C.warn} o={li(c.v_escada - 0.6)}>porta e escada</Tt></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={60} cor={C.text}>e o que</Tt><Tt x={540} y={730} s={60} cor={C.text}>mais?</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, len - 0.12, 0.2))} size={58}>PARA QUE <G>O BURACO?</G></TituloFolha>
      <TituloFolha p={prog(t, len + 0.13, 0.3) * (1 - prog(t, emp - 0.12, 0.2))} size={58}>A LENDA, EM <G>HONG KONG</G></TituloFolha>
      <TituloFolha p={prog(t, emp + 0.13, 0.3) * (1 - prog(t, his - 0.12, 0.2))} size={58}>A EMPRESA <G>DIZ QUE NÃO</G></TituloFolha>
      <TituloFolha p={prog(t, his + 0.13, 0.3) * (1 - prog(t, vir - 0.12, 0.2))} size={58}>A HISTÓRIA <G>PEGOU</G></TituloFolha>
      <TituloFolha p={prog(t, vir + 0.13, 0.3) * (1 - prog(t, X - 1.05, 0.2))} size={58}>AQUI TAMBÉM <G>TEM</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · a passagem ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const ini = seg("acao") - 0.1, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const ano = c.a_anote - 0.7, con = c.a_convencer - 0.95, des = seg("desfecho") - 0.05, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, ano), q2 = w(ano, con), q3 = w(con, des), q4 = prog(t, des, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3), per = li(c.a_familia - 1.0);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_vergonha, s: 1.0, e: ease.inOut }, { t: c.a_familia, s: 1.02, e: ease.inOut }, { t: c.a_anote, s: 1.0, e: ease.inOut }, { t: c.a_confira, s: 1.02, e: ease.inOut }, { t: c.a_convencer, s: 1.0, e: ease.inOut }, { t: c.a_dormir, s: 1.02, e: ease.inOut }, { t: c.d_dragao, s: 1.0, e: ease.inOut }, { t: c.d_passagem, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><Gt x={250} y={760} s={3.2} cor={per > 0.5 ? A.hex : C.text} /><Gt x={830} y={760} s={3.2} cor={C.text} /><g opacity={1 - per}><path d="M680 180 H960 V340 H870 L830 396 L822 340 H680 Z" {...LJ} stroke={C.muted} strokeWidth={13} fill={ESC} strokeDasharray="24 18" /><Tt x={820} y={284} s={80} cor={C.text}>. . .</Tt></g>{per > 0.02 ? <g opacity={per}><path d="M110 110 H760 Q790 110 790 140 V350 Q790 380 760 380 H330 L268 440 L262 380 H110 Q80 380 80 350 V140 Q80 110 110 110 Z" {...LJ} stroke={A.hex} strokeWidth={14} fill={ESC} /><Tt x={435} y={228} s={60} cor={C.text}>o que a casa</Tt><Tt x={435} y={314} s={60} cor={A.hex}>não pode ter?</Tt></g> : null}</g> : null}
          {q2 > 0.01 ? <g opacity={q2}><Doc x={110} y={110} w={430} h={560} tit="a cliente" cor={li(c.a_anote) > 0.5 ? A.hex : C.text}><path d="M46 140 H384" {...LJ} stroke={C.muted} strokeWidth={9} /><Tt x={215} y={242} s={56} cor={A.hex} o={li(c.a_anote - 0.1)}>porta de</Tt><Tt x={215} y={314} s={56} cor={A.hex} o={li(c.a_anote + 0.1)}>frente para</Tt><Tt x={215} y={386} s={56} cor={A.hex} o={li(c.a_anote + 0.3)}>a escada</Tt><path d="M46 440 H384 M46 492 H280" {...LJ} stroke={C.muted} strokeWidth={11} /></Doc><g opacity={0.35 + 0.65 * li(c.a_confira)}><path d="M610 350 L780 210 L950 350 M640 330 V600 H920 V330" {...LJ} stroke={li(c.a_confira) > 0.5 ? A.hex : C.text} strokeWidth={14} fill={ESC} /><path d="M730 600 V470 H830 V600" {...LJ} stroke={C.text} strokeWidth={12} /><path d="M738 390 L770 424 L832 350" {...LJ} stroke={A.hex} strokeWidth={18} opacity={li(c.a_confira)} /><Tt x={780} y={690} s={54} cor={li(c.a_confira) > 0.5 ? A.hex : C.text}>confira antes</Tt></g></g> : null}
          {q3 > 0.01 ? <g opacity={q3}><g opacity={1 - 0.5 * li(c.a_dormir - 0.8)}><Gt x={210} y={740} s={2.7} cor={C.text} /><path d="M90 180 H440 V350 H280 L232 406 L226 350 H90 Z" {...LJ} stroke={C.muted} strokeWidth={13} fill={ESC} /><Tt x={265} y={288} s={58} cor={C.text}>é bobagem</Tt><path d="M96 366 L434 164" {...LJ} stroke={C.warn} strokeWidth={18} opacity={li(c.a_convencer)} /></g><Cam x={710} y={680} on={li(c.a_dormir)} /><Tt x={710} y={762} s={56} cor={li(c.a_dormir) > 0.5 ? A.hex : C.text}>quem dorme é ela</Tt></g> : null}
          {q4 > 0.01 ? <g opacity={q4}><Lat x={540} g={1} />{li(c.d_dragao) > 0.02 ? <g opacity={li(c.d_dragao - 0.3)}><Drg h={400 + 520 * prog(t, c.d_dragao - 0.4, 2.2, ease.inOut)} l={290} fy={() => 392} s={1.12} t={t} /></g> : <Drg h={400} l={290} fy={() => 392} s={1.12} t={t} cor={C.muted} />}<Tt x={540} y={766} s={60} cor={A.hex} o={li(c.d_passagem - 0.6)}>deixe a passagem livre</Tt></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, ano - 0.12, 0.2))} size={58}>PERGUNTE, <G>SEM RIR</G></TituloFolha>
      <TituloFolha p={prog(t, ano + 0.13, 0.3) * (1 - prog(t, con - 0.12, 0.2))} size={58}>COM AS <G>PALAVRAS DELA</G></TituloFolha>
      <TituloFolha p={prog(t, con + 0.13, 0.3) * (1 - prog(t, des - 0.12, 0.2))} size={58}>NÃO TENTE <G>CONVENCER</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>NÃO FECHE <G>A PASSAGEM</G></TituloFolha>
    </div>
  );
};
