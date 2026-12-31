import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0409-18 — "A praia que perdeu quinhentas casas" (grade 09/04/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: fileiras de casas e a linha do mar; avenida e quarteirões; cinco metros por ano; distância com prazo.
 * Folha 2 (mergulho): imagem antiga × hoje, quem mora ali, prefeitura, passos na maré alta, conta da distância, onde o mar estava.
 * Desenhos ilustrativos, fora de escala; números de Atafona nas fontes do roteiro.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Casinha (base em 0, ~120 × 110): `t` tracejada. */
export const Csn: React.FC<{ x: number; y: number; s?: number; k: string; t?: boolean }> = ({ x, y, s = 1, k, t }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M-50 0 V-60 L0 -106 L50 -60 V0 Z" {...LJ} stroke={k} strokeWidth={12} strokeDasharray={t ? "15 15" : undefined} fill={ESC} />;
/** Linha do mar (onda em y, de x0 a x1) com riscos embaixo até `b`. */
export const Mar: React.FC<{ x0?: number; x1?: number; y: number; b: number; k: string; t?: number }> = ({ x0 = 80, x1 = 1000, y, b, k, t = 0 }) => { const n = Math.round((x1 - x0) / 92), p = (x1 - x0) / n; const ond = (yy: number, d: number) => `M${x0} ${yy} ` + Array.from({ length: n }, (_, i) => `q${p / 2} ${(i % 2 ? 1 : -1) * d} ${p} 0`).join(" "); return <g {...LJ}><path d={ond(y + 4 * Math.sin(t * 2), 34)} stroke={k} strokeWidth={17} fill="none" />{Array.from({ length: Math.max(0, Math.floor((b - y) / 52)) }, (_, i) => <path key={i} d={ond(y + 52 * (i + 1), 22)} stroke={k} strokeWidth={8} opacity={0.4} fill="none" />)}</g>; };
/** Pessoa (base em 0). */
const Gt: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={15}><circle cy={-226} r={42} fill={ESC} /><path d="M-70 0 V-96 Q-70 -156 0 -156 Q70 -156 70 -96 V0 Z" fill={ESC} /></g>;
/** Cota horizontal (de x0 a x1 em y). */
const Cot: React.FC<{ x0: number; x1: number; y: number; k: string }> = ({ x0, x1, y, k }) => <path d={`M${x0} ${y} H${x1} M${x0} ${y - 24} V${y + 24} M${x1} ${y - 24} V${y + 24}`} {...LJ} stroke={k} strokeWidth={13} />;
/** Corte da praia: casa à esquerda, areia que desce e mar a partir de `m`. */
const Cor: React.FC<{ m: number; k: string; t: number }> = ({ m, k, t }) => <g><path d="M80 520 H330 L1000 660" {...LJ} stroke={C.text} strokeWidth={18} /><Csn x={200} y={510} s={1.7} k={C.text} /><Mar x0={m} x1={1000} y={520 + Math.max(0, m - 330) * 0.209 - 8} b={600} k={k} t={t} /></g>;

/* ------------------------------------------------ 1 · Atafona ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0, X = seg("acao") + 0.75;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 0.95, 0.2);
  const ata = seg("atafona") - 0.05, met = seg("metros") - 0.05, vir = seg("virada") - 0.05, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q0 = w(-0.5, ata), q1 = w(ata, met), q2 = w(met, vir), q3 = prog(t, vir, 0.25);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  const al = (k: number) => (li(k) > 0.5 ? C.warn : C.text);
  const y0 = 690 - 330 * prog(t, c.h_praia - 0.2, Math.max(1.2, c.h_casas - c.h_praia + 0.2), ease.inOut);
  const y1 = 700 - 150 * prog(t, c.t_avenida - 0.5, 0.6, ease.inOut) - 170 * prog(t, c.t_quarteiroes - 0.6, 0.6, ease.inOut);
  const y2 = 640 - 250 * prog(t, c.p_cinco - 1.4, 1.6, ease.inOut);
  const mx = 860 - 330 * prog(t, c.v_prazo - 1.6, 1.6, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.03 }, { t: c.h_praia, s: 1.0, e: ease.inOut }, { t: c.h_casas, s: 1.02, e: ease.inOut }, { t: c.t_atafona, s: 1.0, e: ease.inOut }, { t: c.t_avenida, s: 1.02, e: ease.inOut }, { t: c.t_quarteiroes, s: 1.0, e: ease.inOut }, { t: c.p_cinco, s: 1.02, e: ease.inOut }, { t: c.p_volta, s: 1.0, e: ease.inOut }, { t: c.v_longe, s: 1.02, e: ease.inOut }, { t: c.v_prazo, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q0 > 0.01 ? <g opacity={q0}>{[0, 1, 2, 3].map((r) => [0, 1, 2, 3, 4, 5].map((i) => { const y = 280 + r * 128, foi = y > y0 + 20; return <g key={`${r}${i}`} opacity={foi ? 0.55 : 1}><Csn x={160 + i * 152} y={y} s={0.92} k={foi ? C.warn : C.text} t={foi} /></g>; }))}<Mar y={y0} b={740} k={C.warn} t={t} /><g opacity={li(c.h_casas - 0.5)}><rect x={300} y={480} width={480} height={170} rx={22} {...LJ} stroke={C.warn} strokeWidth={14} fill={ESC} /><Tt x={540} y={600} s={92} cor={C.warn}>500 casas</Tt></g></g> : null}
            {q1 > 0.01 ? <g opacity={q1}><Tt x={540} y={200} s={66} cor={on(c.t_atafona)}>Atafona, RJ</Tt>{[0, 1].map((r) => [0, 1, 2, 3].map((i) => { const y = 250 + r * 150, foi = y + 110 > y1 + 30; return <rect key={`${r}${i}`} x={110 + i * 222} y={y} width={190} height={116} rx={10} {...LJ} stroke={foi ? C.warn : C.text} strokeWidth={14} strokeDasharray={foi ? "20 18" : undefined} fill={ESC} />; }))}<path d="M80 566 H1000 M80 640 H1000" {...LJ} stroke={y1 < 620 ? C.warn : C.text} strokeWidth={13} /><path d="M110 603 H980" {...LJ} stroke={y1 < 620 ? C.warn : C.muted} strokeWidth={8} strokeDasharray="34 28" /><Mar y={y1} b={740} k={C.warn} t={t} /></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><path d="M80 640 H1000" {...LJ} stroke={C.muted} strokeWidth={11} strokeDasharray="26 22" /><Tt x={210} y={700} s={50} cor={C.muted}>antes</Tt><Mar y={y2} b={y2 + 60} k={C.warn} t={t} />{[250, 540, 830].map((x) => <Csn key={x} x={x} y={330} s={1.1} k={C.text} />)}<path d={`M540 640 V${y2 + 50} m-30 34 l30 -34 l30 34`} {...LJ} stroke={al(c.p_cinco)} strokeWidth={16} /><g opacity={li(c.p_cinco)}><Tt x={780} y={580} s={62} cor={C.warn}>5 m por ano</Tt></g></g> : null}
            {q3 > 0.01 ? <g opacity={q3}><Cor m={mx} k={C.warn} t={t} /><Cot x0={300} x1={mx} y={250} k={li(c.v_prazo) > 0.5 ? C.warn : on(c.v_longe)} /><Tt x={(300 + mx) / 2} y={208} s={62} cor={li(c.v_prazo) > 0.5 ? C.warn : on(c.v_longe)}>{li(c.v_prazo) > 0.5 ? "prazo" : "longe"}</Tt></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={58} cor={C.text}>quatro</Tt><Tt x={540} y={730} s={58} cor={C.text}>checagens</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.3) * (1 - prog(t, ata - 0.12, 0.2))} size={56}>A PRAIA <G>QUE ENCOLHE</G></TituloFolha>
      <TituloFolha p={prog(t, ata + 0.13, 0.3) * (1 - prog(t, met - 0.12, 0.2))} size={56}>O MAR <G>COMEU A RUA</G></TituloFolha>
      <TituloFolha p={prog(t, met + 0.13, 0.3) * (1 - prog(t, vir - 0.12, 0.2))} size={56}>DEVAGAR, <G>E NÃO VOLTA</G></TituloFolha>
      <TituloFolha p={prog(t, vir + 0.13, 0.3) * (1 - prog(t, X - 0.95, 0.2))} size={56}>A DISTÂNCIA <G>TINHA PRAZO</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · quatro checagens ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const ini = seg("acao") + 0.35, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const mor = c.a_mora - 0.95, pre = c.a_prefeitura - 1.3, mar = c.a_mare - 1.0, con = c.a_proposta - 1.6, des = seg("desfecho") - 0.05, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, mor), q2 = w(mor, pre), q3 = w(pre, mar), q4 = w(mar, con), q5 = w(con, des), q6 = prog(t, des, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  const al = (k: number) => (li(k) > 0.5 ? C.warn : C.text);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_antiga, s: 1.0, e: ease.inOut }, { t: c.a_encolheu, s: 1.02, e: ease.inOut }, { t: c.a_mora, s: 1.0, e: ease.inOut }, { t: c.a_prefeitura, s: 1.02, e: ease.inOut }, { t: c.a_mare, s: 1.0, e: ease.inOut }, { t: c.a_proposta, s: 1.02, e: ease.inOut }, { t: c.a_dividida, s: 1.0, e: ease.inOut }, { t: c.d_esta, s: 1.02, e: ease.inOut }, { t: c.d_estava, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}>{["antes", "hoje"].map((a, i) => { const x = 90 + i * 470, k = i ? al(c.a_encolheu) : on(c.a_antiga), ym = i ? 400 : 540; return <g key={a} opacity={i ? 0.35 + 0.65 * li(c.a_antiga + 1.2) : 1}><rect x={x} y={170} width={430} height={450} rx={16} {...LJ} stroke={k} strokeWidth={17} fill={ESC} />{[0, 1, 2].map((q) => <Csn key={q} x={x + 90 + q * 126} y={310} s={0.8} k={C.text} />)}<Mar x0={x + 24} x1={x + 406} y={ym} b={600} k={k} t={t} /><path d={`M${x + 215} 334 V${ym - 26} M${x + 193} 334 h44 M${x + 193} ${ym - 26} h44`} {...LJ} stroke={k} strokeWidth={12} /><Tt x={x + 215} y={706} s={64} cor={k}>{a}</Tt></g>; })}</g> : null}
          {q2 > 0.01 ? <g opacity={q2}><Csn x={250} y={690} s={2.3} k={C.text} /><Gt x={530} y={690} s={0.98} k={on(c.a_mora)} /><Mar x0={680} x1={1000} y={640} b={730} k={C.text} t={t} /><g opacity={li(c.a_mora)}><path d="M424 160 H956 Q980 160 980 184 V336 Q980 360 956 360 H640 L566 420 L570 360 H424 Q400 360 400 336 V184 Q400 160 424 160 Z" {...LJ} stroke={A.hex} strokeWidth={15} fill={ESC} /><Tt x={690} y={244} s={56} cor={A.hex}>a água chegava</Tt><Tt x={690} y={318} s={56} cor={A.hex}>lá embaixo</Tt></g></g> : null}
          {q3 > 0.01 ? <g opacity={q3}><g {...LJ} stroke={on(c.a_prefeitura)} strokeWidth={17}><path d="M110 380 L270 260 L430 380 Z" fill={ESC} /><path d="M110 670 H430 M150 400 V640 M230 400 V640 M310 400 V640 M390 400 V640" /></g><Tt x={270} y={744} s={54} cor={on(c.a_prefeitura)}>prefeitura</Tt><rect x={540} y={200} width={430} height={450} rx={16} {...LJ} stroke={C.text} strokeWidth={16} fill={ESC} /><path d="M580 300 H930 M580 400 H930 M700 240 V480 M820 240 V480" {...LJ} stroke={C.muted} strokeWidth={9} /><g opacity={li(c.a_prefeitura + 1.0)}><path d="M566 500 H944 V624 H566 Z M600 620 L716 504 M690 620 L806 504 M780 620 L896 504 M870 620 L940 550" {...LJ} stroke={C.warn} strokeWidth={11} fill="none" /></g><Tt x={755} y={744} s={54} cor={al(c.a_prefeitura + 1.0)}>área de risco</Tt></g> : null}
          {q4 > 0.01 ? <g opacity={q4}><Cor m={730} k={on(c.a_mare)} t={t} />{[0, 1, 2, 3, 4].map((i) => <g key={i} opacity={li(c.a_mare + 0.5 + i * 0.22)}><ellipse cx={356 + i * 78} cy={490 + i * 16} rx={26} ry={12} {...LJ} stroke={A.hex} strokeWidth={11} fill={ESC} /><Tt x={356 + i * 78} y={452 + i * 16} s={46} cor={A.hex}>{String(i + 1)}</Tt></g>)}<Tt x={820} y={300} s={62} cor={on(c.a_mare)}>maré alta</Tt></g> : null}
          {q5 > 0.01 ? <g opacity={q5}><g opacity={0.35 + 0.65 * li(c.a_proposta + 0.6)}><rect x={100} y={170} width={400} height={200} rx={20} {...LJ} stroke={on(c.a_dividida - 0.8)} strokeWidth={16} fill={ESC} /><Tt x={300} y={262} s={80} cor={on(c.a_dividida - 0.8)}>100 m</Tt><Tt x={300} y={334} s={48} cor={C.text}>até o mar</Tt></g><path d="M516 270 H564" {...LJ} stroke={C.text} strokeWidth={17} /><circle cx={540} cy={226} r={11} fill={C.text} /><circle cx={540} cy={314} r={11} fill={C.text} /><g opacity={0.35 + 0.65 * li(c.a_dividida)}><rect x={580} y={170} width={400} height={200} rx={20} {...LJ} stroke={al(c.a_dividida)} strokeWidth={16} fill={ESC} /><Tt x={780} y={262} s={80} cor={al(c.a_dividida)}>5 m</Tt><Tt x={780} y={334} s={48} cor={C.text}>por ano</Tt></g><g opacity={0.25 + 0.75 * li(c.a_dividida + 1.0)}><rect x={200} y={450} width={680} height={230} rx={24} {...LJ} stroke={on(c.a_dividida + 1.0)} strokeWidth={18} fill={ESC} /><Tt x={540} y={606} s={124} cor={on(c.a_dividida + 1.0)}>20 anos</Tt></g></g> : null}
          {q6 > 0.01 ? <g opacity={q6}>{[230, 540, 850].map((x) => <Csn key={x} x={x} y={330} s={1.3} k={C.text} />)}<Mar y={450} b={490} k={on(c.d_esta)} t={t} /><Tt x={200} y={560} s={58} cor={on(c.d_esta)}>está</Tt><g opacity={0.3 + 0.7 * li(c.d_estava)}><Mar y={650} b={690} k={on(c.d_estava)} /><Tt x={860} y={746} s={58} cor={on(c.d_estava)}>estava</Tt></g></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, mor - 0.12, 0.2))} size={56}>COMPARE <G>AS IMAGENS</G></TituloFolha>
      <TituloFolha p={prog(t, mor + 0.13, 0.3) * (1 - prog(t, pre - 0.12, 0.2))} size={56}>PERGUNTE <G>A QUEM MORA ALI</G></TituloFolha>
      <TituloFolha p={prog(t, pre + 0.13, 0.3) * (1 - prog(t, mar - 0.12, 0.2))} size={56}>LIGUE PARA <G>A PREFEITURA</G></TituloFolha>
      <TituloFolha p={prog(t, mar + 0.13, 0.3) * (1 - prog(t, con - 0.12, 0.2))} size={56}>CONTE <G>OS PASSOS</G></TituloFolha>
      <TituloFolha p={prog(t, con + 0.13, 0.3) * (1 - prog(t, des - 0.12, 0.2))} size={56}>FAÇA A CONTA <G>COM ELE</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={56}>ESTÁ, <G>E ESTAVA</G></TituloFolha>
    </div>
  );
};
