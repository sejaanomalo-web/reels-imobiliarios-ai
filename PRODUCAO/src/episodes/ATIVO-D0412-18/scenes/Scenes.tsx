import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0412-18 — "O gancho no alto da casa" (grade 12/04/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: fachadas com gancho; casas estreitas e escada apertada; corda, armário e janela; escada × janela.
 * Folha 2 (mergulho): içamento; sofá na calçada; síndico; janela, rede e fio; empresa e data; conta; trocar o sofá; duas entradas.
 * Desenhos ilustrativos, fora de escala. Fontes na Parte A do roteiro.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Casa de Amsterdã de frente (base em 0, 200 × 540): `g` cor do gancho, `j` cor da janela de cima. */
export const Hol: React.FC<{ x: number; y: number; s?: number; k: string; g: string; j?: string }> = ({ x, y, s = 1, k, g, j }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k}><path d="M-100 0 V-400 H-72 V-440 H-44 V-480 H-18 V-514 H18 V-480 H44 V-440 H72 V-400 H100 V0 Z" strokeWidth={14} fill={ESC} />{[0, 1, 2].map((r) => <g key={r}>{[-44, 44].map((q) => <rect key={q} x={q - 25} y={-376 + r * 102} width={50} height={72} strokeWidth={9} stroke={r === 0 && j ? j : k} />)}</g>)}<rect x={-28} y={-64} width={56} height={64} strokeWidth={10} /><path d="M0 -496 V-450 a17 17 0 1 1 -17 17" stroke={g} strokeWidth={12} /></g>;
/** Pessoa (base em 0). */
const Gt: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={15}><circle cy={-226} r={42} fill={ESC} /><path d="M-70 0 V-96 Q-70 -156 0 -156 Q70 -156 70 -96 V0 Z" fill={ESC} /></g>;
/** Armário (base em 0, 120 × 180). */
const Arm: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={13}><rect x={-60} y={-180} width={120} height={170} rx={6} fill={ESC} /><path d="M0 -180 V-10 M-16 -100 V-74 M16 -100 V-74 M-46 -10 V0 M46 -10 V0" /></g>;
/** Sofá (base em 0, 320 × 160). */
const Sof: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={14}><rect x={-120} y={-160} width={240} height={90} rx={22} fill={ESC} /><rect x={-160} y={-110} width={60} height={94} rx={22} fill={ESC} /><rect x={100} y={-110} width={60} height={94} rx={22} fill={ESC} /><rect x={-100} y={-80} width={200} height={60} rx={12} fill={ESC} /><path d="M0 -80 V-20 M-124 -14 V0 M124 -14 V0" /></g>;
/** Prédio (base em 0, 260 × 470): `j` cor da janela de cima, `p` cor da porta. */
const Prd: React.FC<{ x: number; y: number; s?: number; k: string; j?: string; p?: string }> = ({ x, y, s = 1, k, j, p }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k}><rect x={-130} y={-470} width={260} height={470} rx={6} strokeWidth={15} fill={ESC} />{[0, 1, 2, 3].map((r) => <g key={r}>{[-64, 64].map((q) => <rect key={q} x={q - 36} y={-440 + r * 94} width={72} height={60} strokeWidth={10} stroke={r === 0 && q > 0 && j ? j : k} fill={r === 0 && q > 0 && j ? aa(0.3) : "none"} />)}</g>)}<rect x={-34} y={-72} width={68} height={72} strokeWidth={12} stroke={p ?? k} fill={p ? aa(0.3) : "none"} /></g>;
/** Balão (centro em 0, `w` × 110). */
const Bla: React.FC<{ x: number; y: number; w: number; k: string; b: number }> = ({ x, y, w, k, b }) => <path transform={`translate(${x} ${y})`} d={`M${-w / 2} -55 H${w / 2} V55 H${b + 30} L${b} 104 L${b - 16} 55 H${-w / 2} Z`} {...LJ} stroke={k} strokeWidth={13} fill={ESC} />;

/* ------------------------------------------------ 1 · o gancho ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0, X = seg("acao") + 0.75;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 0.95, 0.2);
  const esc = seg("escada") - 0.05, cur = c.t_curva - 2.3, cor = seg("corda") - 0.05, vir = seg("virada") - 0.05, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q0 = w(-0.5, esc), q1 = w(esc, cur), q2 = w(cur, cor), q3 = w(cor, vir), q4 = prog(t, vir, 0.25);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  const al = (k: number) => (li(k) > 0.5 ? C.warn : C.text);
  const sb = prog(t, c.p_corda, Math.max(0.8, c.p_janela - c.p_corda), ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.03 }, { t: c.h_amsterda, s: 1.0, e: ease.inOut }, { t: c.h_gancho, s: 1.02, e: ease.inOut }, { t: c.t_estreitas, s: 1.0, e: ease.inOut }, { t: c.t_curva, s: 1.02, e: ease.inOut }, { t: c.p_fora, s: 1.0, e: ease.inOut }, { t: c.p_corda, s: 1.02, e: ease.inOut }, { t: c.p_janela, s: 1.0, e: ease.inOut }, { t: c.v_escada, s: 1.02, e: ease.inOut }, { t: c.v_outra, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q0 > 0.01 ? <g opacity={q0}>{[250, 540, 830].map((x, i) => <Hol key={x} x={x} y={730} s={i === 1 ? 1.06 : 0.96} k={i === 1 ? C.text : C.muted} g={on(c.h_gancho)} />)}<path d="M110 734 H970" {...LJ} stroke={C.muted} strokeWidth={12} /><g opacity={li(c.h_gancho)}><circle cx={536} cy={250} r={58} {...LJ} stroke={A.hex} strokeWidth={13} /></g></g> : null}
            {q1 > 0.01 ? <g opacity={q1}><Hol x={540} y={720} s={1.0} k={C.text} g={A.hex} /><Hol x={332} y={720} s={0.94} k={C.muted} g={C.muted} /><Hol x={748} y={720} s={0.94} k={C.muted} g={C.muted} /><g {...LJ} stroke={on(c.t_estreitas)} strokeWidth={13}><path d="M440 772 H640 M440 750 V794 M640 750 V794" /><path d="M900 206 V720 M878 206 H922 M878 720 H922" /></g></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><g {...LJ} stroke={C.text} strokeWidth={16}><path d="M250 200 V730 H830 V200" /><path d="M250 730 H350 V660 H430 V590 H510 V520 H590 V450 H670" strokeWidth={14} /><path d="M830 380 H700 V310 H620 V240 H540" strokeWidth={14} /></g><g transform={`translate(${640 + 6 * Math.sin(t * 9) * li(c.t_curva)} 450) rotate(${-14 + 3 * Math.sin(t * 7) * li(c.t_curva)})`}><Arm x={0} y={0} s={1.12} k={al(c.t_curva)} /></g><g opacity={li(c.t_curva)}><Tt x={408} y={330} s={48} cor={C.warn}>não passa</Tt></g></g> : null}
            {q3 > 0.01 ? <g opacity={q3}><g {...LJ} stroke={C.text} strokeWidth={16}><path d="M620 740 V230 L760 170 H940 V740 Z" fill={ESC} /><rect x={620} y={300} width={64} height={150} stroke={on(c.p_janela)} strokeWidth={13} fill={li(c.p_janela) > 0.5 ? aa(0.3) : "none"} /><path d="M620 560 h60 v110 h-60" strokeWidth={11} stroke={C.muted} /><path d="M700 200 H430" strokeWidth={20} stroke={on(c.p_corda)} /><path d="M120 740 H940" stroke={C.muted} strokeWidth={12} /></g><circle cx={440} cy={222} r={20} {...LJ} stroke={on(c.p_corda)} strokeWidth={11} /><path d={`M440 242 V${560 - 230 * sb}`} {...LJ} stroke={on(c.p_corda)} strokeWidth={10} /><path d="M422 226 L250 640" {...LJ} stroke={on(c.p_corda)} strokeWidth={8} /><Arm x={440} y={736 - 230 * sb} s={1.0} k={on(c.p_janela)} /><Gt x={236} y={740} s={0.78} k={C.text} /></g> : null}
            {q4 > 0.01 ? <g opacity={q4}><g opacity={0.3 + 0.7 * li(c.v_escada)}><rect x={120} y={220} width={390} height={410} rx={14} {...LJ} stroke={al(c.v_escada)} strokeWidth={15} fill={ESC} /><path d="M170 580 H240 V510 H310 V440 H380 V370 H450" {...LJ} stroke={C.text} strokeWidth={16} /><path d="M400 520 L470 590 M470 520 L400 590" {...LJ} stroke={C.warn} strokeWidth={17} /><Tt x={315} y={716} s={66} cor={al(c.v_escada)}>escada</Tt></g><g opacity={0.3 + 0.7 * li(c.v_outra)}><rect x={570} y={220} width={390} height={410} rx={14} {...LJ} stroke={on(c.v_outra)} strokeWidth={15} fill={ESC} /><path d="M670 290 H860 V550 H670 Z M765 290 V550 M670 420 H860" {...LJ} stroke={on(c.v_outra)} strokeWidth={15} /><Tt x={765} y={716} s={66} cor={on(c.v_outra)}>janela</Tt></g></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={58} cor={C.text}>e o sofá</Tt><Tt x={540} y={730} s={58} cor={C.text}>do cliente?</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.3) * (1 - prog(t, esc - 0.12, 0.2))} size={56}>PARA QUE SERVE <G>O GANCHO?</G></TituloFolha>
      <TituloFolha p={prog(t, esc + 0.13, 0.3) * (1 - prog(t, cur - 0.12, 0.2))} size={56}>CASA ALTA <G>E ESTREITA</G></TituloFolha>
      <TituloFolha p={prog(t, cur + 0.13, 0.3) * (1 - prog(t, cor - 0.12, 0.2))} size={56}>O ARMÁRIO <G>FICA PRESO</G></TituloFolha>
      <TituloFolha p={prog(t, cor + 0.13, 0.3) * (1 - prog(t, vir - 0.12, 0.2))} size={56}>ENTÃO, SOBE <G>POR FORA</G></TituloFolha>
      <TituloFolha p={prog(t, vir + 0.13, 0.3) * (1 - prog(t, X - 0.95, 0.2))} size={56}>CRIARAM <G>OUTRA ENTRADA</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · o sofá por fora ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const ini = seg("acao") + 0.35, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const cal = c.a_calcada - 2.0, sin = c.a_sindico - 1.8, jan = c.a_desmonta - 1.3, sgr = c.a_seguro - 1.4, con = c.a_conta - 0.9, tro = c.a_trocar - 1.2, des = seg("desfecho") - 0.05, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, cal), q2 = w(cal, sin), q3 = w(sin, jan), q4 = w(jan, sgr), q5 = w(sgr, con), q6 = w(con, tro), q7 = w(tro, des), q8 = prog(t, des, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  const al = (k: number) => (li(k) > 0.5 ? C.warn : C.text);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_icamento, s: 1.0, e: ease.inOut }, { t: c.a_calcada, s: 1.02, e: ease.inOut }, { t: c.a_sindico, s: 1.0, e: ease.inOut }, { t: c.a_desmonta, s: 1.02, e: ease.inOut }, { t: c.a_rede, s: 1.0, e: ease.inOut }, { t: c.a_fio, s: 1.02, e: ease.inOut }, { t: c.a_seguro, s: 1.0, e: ease.inOut }, { t: c.a_marque, s: 1.02, e: ease.inOut }, { t: c.a_conta, s: 1.0, e: ease.inOut }, { t: c.a_trocar, s: 1.02, e: ease.inOut }, { t: c.d_duas, s: 1.0, e: ease.inOut }, { t: c.d_sofa, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><Prd x={740} y={740} s={1.1} k={C.text} j={on(c.a_icamento)} /><path d="M620 200 H330 M350 200 V360" {...LJ} stroke={on(c.a_icamento)} strokeWidth={14} /><path d={`M350 360 L230 ${470 - 40 * prog(t, ini, 2)} M350 360 L470 ${470 - 40 * prog(t, ini, 2)}`} {...LJ} stroke={on(c.a_icamento)} strokeWidth={10} /><Sof x={350} y={600 - 40 * prog(t, ini, 2)} s={0.98} k={on(c.a_icamento)} /><Tt x={350} y={754} s={62} cor={on(c.a_icamento)}>içamento</Tt></g> : null}
          {q2 > 0.01 ? <g opacity={q2}><path d="M110 720 H970" {...LJ} stroke={C.muted} strokeWidth={14} /><g {...LJ} stroke={C.text} strokeWidth={16}><rect x={680} y={250} width={270} height={470} fill={ESC} /><rect x={750} y={430} width={130} height={290} strokeWidth={14} fill={ESC} /></g><Sof x={400} y={716} s={1.42} k={al(c.a_calcada)} /><g opacity={li(c.a_calcada)}><Tt x={400} y={400} s={62} cor={C.warn}>e agora?</Tt></g></g> : null}
          {q3 > 0.01 ? <g opacity={q3}><Prd x={250} y={740} s={1.0} k={C.text} j={on(c.a_sindico)} /><Gt x={740} y={740} s={1.16} k={on(c.a_sindico)} /><g opacity={0.3 + 0.7 * li(c.a_sindico)}><Bla x={690} y={270} w={520} k={on(c.a_sindico)} b={50} /><Tt x={690} y={290} s={56} cor={on(c.a_sindico)}>pode por fora?</Tt></g></g> : null}
          {q4 > 0.01 ? <g opacity={q4}>{([["desmonta?", c.a_desmonta], ["tem rede?", c.a_rede], ["tem fio?", c.a_fio]] as [string, number][]).map(([a, k], i) => <g key={a} transform={`translate(${240 + i * 300} 0)`} opacity={0.3 + 0.7 * li(k)}><rect x={-128} y={230} width={256} height={360} rx={14} {...LJ} stroke={on(k)} strokeWidth={14} fill={ESC} />{i === 0 ? <g {...LJ} stroke={on(k)} strokeWidth={13}><rect x={-80} y={290} width={160} height={200} /><path d="M0 290 V490" /><path d="M-40 520 V556 M40 520 V556 m-16 -18 l16 18 l16 -18" strokeWidth={11} /></g> : i === 1 ? <g {...LJ} stroke={on(k)} strokeWidth={8}>{[0, 1, 2, 3, 4].map((q) => <path key={q} d={`M${-88 + q * 44} 280 V540 M-88 ${280 + q * 65} H88`} />)}</g> : <g {...LJ} stroke={on(k)} strokeWidth={12}><path d="M-70 560 V300 M-104 330 H-36 M70 560 V300 M36 330 H104" /><path d="M-96 330 Q0 396 96 330 M-96 356 Q0 430 96 356" strokeWidth={8} /></g>}<Tt x={0} y={668} s={50} cor={on(k)}>{a}</Tt></g>)}</g> : null}
          {q5 > 0.01 ? <g opacity={q5}><g opacity={0.3 + 0.7 * li(c.a_seguro)}><path d="M300 210 L450 266 V410 Q450 560 300 640 Q150 560 150 410 V266 Z" {...LJ} stroke={on(c.a_seguro)} strokeWidth={17} fill={ESC} /><path d="M230 420 l50 54 l96 -112" {...LJ} stroke={on(c.a_seguro)} strokeWidth={20} /><Tt x={300} y={736} s={60} cor={on(c.a_seguro)}>seguro</Tt></g><g opacity={0.3 + 0.7 * li(c.a_marque)}><rect x={590} y={230} width={360} height={390} rx={14} {...LJ} stroke={on(c.a_marque)} strokeWidth={15} fill={ESC} /><path d="M590 316 H950" {...LJ} stroke={on(c.a_marque)} strokeWidth={13} />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={620 + (i % 4) * 78} y={346 + Math.floor(i / 4) * 86} width={58} height={58} rx={6} {...LJ} stroke={i === 6 ? A.hex : C.muted} strokeWidth={8} fill={i === 6 && li(c.a_marque) > 0.5 ? A.hex : "none"} />)}<Tt x={770} y={736} s={60} cor={on(c.a_marque)}>dia marcado</Tt></g></g> : null}
          {q6 > 0.01 ? <g opacity={q6}><rect x={170} y={210} width={740} height={470} rx={16} {...LJ} stroke={C.text} strokeWidth={15} fill={ESC} /><Tt x={540} y={320} s={64} cor={C.text}>mudança</Tt><Tt x={540} y={440} s={64} cor={on(c.a_conta)}>+ içamento</Tt><path d="M240 494 H840" {...LJ} stroke={C.muted} strokeWidth={11} /><Tt x={540} y={612} s={92} cor={on(c.a_conta)}>R$ ?</Tt></g> : null}
          {q7 > 0.01 ? <g opacity={q7}><g opacity={1 - 0.6 * li(c.a_trocar)}><Sof x={310} y={600} s={1.2} k={C.text} /></g><path d="M512 500 H600 m-32 -32 l32 32 l-32 32" {...LJ} stroke={on(c.a_trocar)} strokeWidth={16} /><g opacity={0.3 + 0.7 * li(c.a_trocar)}><Sof x={780} y={600} s={0.86} k={on(c.a_trocar)} /><Tt x={780} y={704} s={58} cor={on(c.a_trocar)}>este passa</Tt></g></g> : null}
          {q8 > 0.01 ? <g opacity={q8}><Prd x={540} y={740} s={1.12} k={C.text} j={on(c.d_sofa)} p={on(c.d_duas)} /><g opacity={0.3 + 0.7 * li(c.d_duas)}><Gt x={250} y={740} s={0.92} k={on(c.d_duas)} /><path d="M340 690 H460 m-30 -30 l30 30 l-30 30" {...LJ} stroke={on(c.d_duas)} strokeWidth={14} /></g><g opacity={0.3 + 0.7 * li(c.d_sofa)}><Sof x={850} y={350} s={0.72} k={on(c.d_sofa)} /><path d="M740 420 Q710 380 676 330 m-2 40 l2 -40 l38 12" {...LJ} stroke={on(c.d_sofa)} strokeWidth={14} /></g></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, cal - 0.12, 0.2))} size={56}>HOJE, CHAMA <G>IÇAMENTO</G></TituloFolha>
      <TituloFolha p={prog(t, cal + 0.13, 0.3) * (1 - prog(t, sin - 0.12, 0.2))} size={56}>SÓ DESCOBRE <G>NA MUDANÇA</G></TituloFolha>
      <TituloFolha p={prog(t, sin + 0.13, 0.3) * (1 - prog(t, jan - 0.12, 0.2))} size={56}>PERGUNTE <G>AO SÍNDICO</G></TituloFolha>
      <TituloFolha p={prog(t, jan + 0.13, 0.3) * (1 - prog(t, sgr - 0.12, 0.2))} size={56}>OLHE <G>A JANELA</G></TituloFolha>
      <TituloFolha p={prog(t, sgr + 0.13, 0.3) * (1 - prog(t, con - 0.12, 0.2))} size={56}>EMPRESA <G>E DATA</G></TituloFolha>
      <TituloFolha p={prog(t, con + 0.13, 0.3) * (1 - prog(t, tro - 0.12, 0.2))} size={56}>SOME <G>NA CONTA</G></TituloFolha>
      <TituloFolha p={prog(t, tro + 0.13, 0.3) * (1 - prog(t, des - 0.12, 0.2))} size={56}>TROCAR PODE <G>CUSTAR MENOS</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={56}>SÃO <G>DUAS ENTRADAS</G></TituloFolha>
    </div>
  );
};
