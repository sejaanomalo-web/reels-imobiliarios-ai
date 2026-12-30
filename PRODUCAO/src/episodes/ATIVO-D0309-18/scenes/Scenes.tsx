import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0309-18 — "A ponte irmã" (grade 09/03/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: duas pontes parecidas, a barra com trinca (1967), a mesma barra na Hercílio Luz, fechada em 1982 e reaberta em 2019.
 * Folha 2 (mergulho): prédio e vizinho, mesmo cano, pergunta ao síndico, quinto e quarto andar, foto e aviso, um ano e cinco anos, aviso que chegou antes. Desenhos simplificados.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Ponte suspensa com treliça no meio (900 × 330; tabuleiro em 0): `caiu` 0–1 parte o vão central. */
export const Pte: React.FC<{ x: number; y: number; s?: number; cor?: string; caiu?: number }> = ({ x, y, s = 1, cor = C.text, caiu = 0 }) => { const q = 70 * caiu, r = 12 * caiu; return <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={12}>{[-235, 235].map((k) => <g key={k}><path d={`M${k - 40} 100 L${k - 20} -230 H${k + 20} L${k + 40} 100`} fill={ESC} /><path d={`M${k - 25} -150 L${k + 30} -70 M${k + 25} -150 L${k - 30} -70 M${k - 34} -20 H${k + 34}`} strokeWidth={7} /></g>)}<path d="M-450 0 H-215 M215 0 H450" strokeWidth={16} /><path d="M-450 -6 L-235 -226 M235 -226 L450 -6" strokeWidth={9} />{[-1, 1].map((k) => <g key={k} transform={`translate(${k * 215} 0) rotate(${k * -r})`}><path d={`M0 0 H${-k * (caiu > 0.05 ? 180 : 215)}`} strokeWidth={16} /><path d={`M${k * 20} -226 Q${-k * 70} -100 ${-k * 120} -72 L${-k * (caiu > 0.05 ? 180 : 215)} -72`} strokeWidth={9} />{[60, 110, 160].map((d) => <path key={d} d={`M${-k * d} 0 V${-190 + d}`} strokeWidth={6} />)}</g>)}{q > 1 ? <path d="M-24 20 L-6 60 L10 20 M20 70 L30 100" stroke={C.warn} strokeWidth={9} /> : null}</g>; };
/** Barra de olhal (760 × 170): `tr` 0–1 mostra a trinca no olho da direita. */
export const Olh: React.FC<{ x: number; y: number; s?: number; tr?: number; cor?: string }> = ({ x, y, s = 1, tr = 0, cor = C.text }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={14}><path d="M-245 -38 H245 M-245 38 H245" /><circle cx={-300} r={84} fill={ESC} /><circle cx={300} r={84} fill={ESC} /><path d="M-236 -36 H236 V36 H-236 Z" fill={ESC} stroke="none" /><circle cx={-300} r={34} /><circle cx={300} r={34} />{tr > 0.02 ? <path d="M300 34 L312 50 L298 62 L310 84" stroke={C.warn} strokeWidth={15} opacity={tr} /> : null}{tr > 0.5 ? <circle cx={305} cy={58} r={54} stroke={C.warn} strokeWidth={10} strokeDasharray="18 14" /> : null}</g>;
/** Água em ondas numa largura. */
const Agu: React.FC<{ y: number; x0?: number; x1?: number }> = ({ y, x0 = 110, x1 = 970 }) => <path d={`M${x0} ${y} ${Array.from({ length: Math.round((x1 - x0) / 86) }, () => "q21.5 -20 43 0 t43 0").join(" ")}`} {...LJ} stroke={C.muted} strokeWidth={9} />;
/** Prédio em corte: 3 colunas × `na` andares (cada apto 190 × 130); `cel` cor por apto. */
const Prd: React.FC<{ x: number; y: number; na?: number; cel: (col: number, and: number) => string | null }> = ({ x, y, na = 4, cel }) => <g transform={`translate(${x} ${y})`}><path d={`M-300 0 V${-na * 134 - 14} H300 V0`} {...LJ} stroke={C.text} strokeWidth={13} fill={ESC} />{Array.from({ length: na }, (_, a) => [0, 1, 2].map((k) => { const q = cel(k, a); return <rect key={`${a}${k}`} x={-280 + k * 190} y={-a * 134 - 130} width={180} height={118} rx={10} {...LJ} stroke={q ?? C.muted} strokeWidth={q ? 12 : 8} fill={q ? ESC : "none"} />; }))}</g>;
/** Gota em linha (~50 × 70). */
const Got: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = C.warn }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 -40 Q30 0 30 18 A30 30 0 0 1 -30 18 Q-30 0 0 -40 Z" {...LJ} stroke={cor} strokeWidth={12} fill={ESC} />;
/** Pessoa em linha (~100 de altura em s = 1, base em 0). */
const Gt: React.FC<{ x: number; y: number; s?: number; cor: string }> = ({ x, y, s = 1, cor }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={6}><circle cy={-86} r={14} fill={ESC} /><path d="M-22 0 V-40 Q-22 -64 0 -64 Q22 -64 22 -40 V0" fill={ESC} /></g>;

/* ------------------------------------------------ 1 · as duas pontes ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, X = c.v_predio + 0.55;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 1.05, 0.2), seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const bar = seg("barra") - 0.05, her = c.t_hercilio - 0.75, fec = seg("fechada") - 0.05, abr = c.p_reabriu - 0.75, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(-0.5, bar), q2 = w(bar, her), q3 = w(her, fec), q4 = w(fec, abr), q5 = prog(t, abr, 0.25);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.04 }, { t: c.h_caiu, s: 1.0, e: ease.inOut }, { t: c.h_florianopoli, s: 1.02, e: ease.inOut }, { t: c.t_sessenta, s: 1.0, e: ease.inOut }, { t: c.t_trinca, s: 1.02, e: ease.inOut }, { t: c.t_hercilio, s: 1.0, e: ease.inOut }, { t: c.p_dois, s: 1.02, e: ease.inOut }, { t: c.p_fecharam, s: 1.0, e: ease.inOut }, { t: c.p_reabriu, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q1 > 0.01 ? <g opacity={q1}><Pte x={540} y={280} s={0.78} cor={li(c.h_caiu) > 0.5 ? C.warn : C.text} caiu={prog(t, c.h_caiu - 0.2, 0.5, ease.in)} /><Tt x={540} y={424} s={52} cor={C.text}>Estados Unidos</Tt><g opacity={0.3 + 0.7 * li(c.h_florianopoli)}><Pte x={540} y={640} s={0.78} cor={li(c.h_florianopoli) > 0.5 ? A.hex : C.text} /><Tt x={540} y={772} s={52} cor={C.text}>Florianópolis</Tt></g></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><Tt x={540} y={220} s={130} cor={C.text} o={li(c.t_sessenta)}>1967</Tt><Olh x={540} y={440} s={1.05} tr={li(c.t_trinca - 0.4)} /><Tt x={540} y={690} s={62} cor={C.warn} o={li(c.t_trinca)}>uma trinca pequena</Tt></g> : null}
            {q3 > 0.01 ? <g opacity={q3}><Pte x={540} y={340} s={0.95} cor={C.text} /><Agu y={460} /><circle cx={318} cy={125} r={46} {...LJ} stroke={A.hex} strokeWidth={12} /><path d="M318 172 V530" {...LJ} stroke={A.hex} strokeWidth={9} strokeDasharray="20 16" /><Olh x={540} y={610} s={0.86} cor={A.hex} /><Tt x={540} y={762} s={58} cor={A.hex} o={li(c.t_hercilio + 0.9)}>o mesmo tipo de barra</Tt></g> : null}
            {q4 > 0.01 ? <g opacity={q4}><Pte x={540} y={420} s={0.98} cor={li(c.p_fecharam) > 0.5 ? C.warn : C.text} /><Agu y={545} /><Tt x={540} y={722} s={120} cor={C.text} o={li(c.p_dois)}>1982</Tt><g opacity={li(c.p_fecharam)}><rect x={350} y={350} width={380} height={112} rx={18} {...LJ} stroke={C.warn} strokeWidth={14} fill={ESC} /><Tt x={540} y={430} s={68} cor={C.warn}>FECHADA</Tt></g></g> : null}
            {q5 > 0.01 ? <g opacity={q5}><Pte x={540} y={420} s={0.98} cor={li(c.p_reabriu) > 0.5 ? A.hex : C.text} /><Agu y={545} /><Tt x={540} y={722} s={120} cor={A.hex}>{String(Math.round(1982 + 37 * prog(t, c.p_reabriu - 0.2, 1.8, ease.inOut)))}</Tt></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={60} cor={C.text}>e no seu</Tt><Tt x={540} y={730} s={60} cor={C.text}>prédio?</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, bar - 0.12, 0.2))} size={58}>DUAS PONTES <G>PARECIDAS</G></TituloFolha>
      <TituloFolha p={prog(t, bar + 0.13, 0.3) * (1 - prog(t, her - 0.12, 0.2))} size={58}>POR UMA <G>BARRA DE AÇO</G></TituloFolha>
      <TituloFolha p={prog(t, her + 0.13, 0.3) * (1 - prog(t, fec - 0.12, 0.2))} size={58}>A <G>HERCÍLIO LUZ</G></TituloFolha>
      <TituloFolha p={prog(t, fec + 0.13, 0.3) * (1 - prog(t, abr - 0.12, 0.2))} size={58}>ACHARAM <G>UM PROBLEMA</G></TituloFolha>
      <TituloFolha p={prog(t, abr + 0.13, 0.3) * (1 - prog(t, X - 1.0, 0.2))} size={58}>E SÓ <G>REABRIU EM</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · o prédio do cliente ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_predio + 0.1, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const can = c.a_cano - 1.05, sin = c.a_sindico - 1.0, qui = c.a_quinto - 1.0, dep = c.a_foto - 2.9, pra = c.a_ano - 2.6, des = c.d_defeito - 0.4, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, can), q2 = w(can, sin), q3 = w(sin, qui), q4 = w(qui, dep), q5 = w(dep, pra), q6 = w(pra, des), q7 = prog(t, des, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  const viz = li(c.v_vizinho) > 0.5, pinga = 26 * ((t * 1.1) % 1);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.v_vizinho, s: 1.0, e: ease.inOut }, { t: c.a_cano, s: 1.02, e: ease.inOut }, { t: c.a_sindico, s: 1.0, e: ease.inOut }, { t: c.a_quinto, s: 1.02, e: ease.inOut }, { t: c.a_parede, s: 1.0, e: ease.inOut }, { t: c.a_foto, s: 1.02, e: ease.inOut }, { t: c.a_ano, s: 1.0, e: ease.inOut }, { t: c.a_construtora, s: 1.02, e: ease.inOut }, { t: c.d_defeito, s: 1.0, e: ease.inOut }, { t: c.d_antes, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><Prd x={400} y={720} cel={(k, a) => (k === 1 && a === 1 ? A.hex : k === 1 && a === 2 && viz ? C.warn : null)} /><path d="M90 726 H990" {...LJ} stroke={C.text} strokeWidth={12} /><Tt x={842} y={545} s={54} cor={A.hex}>cliente</Tt><g opacity={li(c.v_vizinho)}><Tt x={842} y={410} s={54} cor={C.warn}>vizinho</Tt><Got x={400} y={400 + pinga * 0.4} s={0.8} /></g></g> : null}
          {q2 > 0.01 ? <g opacity={q2}><Prd x={400} y={720} cel={(k) => (k === 1 ? C.text : null)} /><path d="M90 726 H990" {...LJ} stroke={C.text} strokeWidth={12} /><path d={`M400 716 V${716 - 520 * prog(t, c.a_cano - 0.6, 0.6)}`} {...LJ} stroke={C.warn} strokeWidth={26} /><Tt x={842} y={330} s={52} cor={C.text}>coluna</Tt><Tt x={842} y={440} s={52} cor={C.warn} o={li(c.a_cano)}>cano</Tt><Tt x={842} y={550} s={52} cor={C.text} o={li(c.a_cano + 0.9)}>idade</Tt></g> : null}
          {q3 > 0.01 ? <g opacity={q3}><Gt x={220} y={740} s={2.7} cor={A.hex} /><Gt x={860} y={740} s={2.7} cor={C.text} /><path d="M200 130 H880 Q910 130 910 160 V370 Q910 400 880 400 H370 L290 462 L300 400 H200 Q170 400 170 370 V160 Q170 130 200 130 Z" {...LJ} stroke={li(c.a_sindico) > 0.5 ? A.hex : C.text} strokeWidth={14} fill={ESC} /><Tt x={540} y={244} s={64} cor={C.text}>que conserto já</Tt><Tt x={540} y={332} s={64} cor={A.hex}>se repetiu aqui?</Tt><Tt x={620} y={690} s={54} cor={C.text}>síndico</Tt></g> : null}
          {q4 > 0.01 ? <g opacity={q4}>{[["5º", 130, C.warn], ["4º", 430, A.hex]].map(([k, y, cor], i) => <g key={String(k)} opacity={i ? 0.35 + 0.65 * li(c.a_parede) : 1}><rect x={280} y={Number(y)} width={640} height={270} rx={14} {...LJ} stroke={C.text} strokeWidth={13} fill={ESC} /><path d={`M900 ${Number(y) + 24} V${Number(y) + 246}`} {...LJ} stroke={String(cor)} strokeWidth={26} opacity={i ? li(c.a_parede) : li(c.a_quinto - 0.5)} /><Tt x={180} y={Number(y) + 170} s={92} cor={String(cor)}>{String(k)}</Tt></g>)}<g opacity={li(c.a_quinto - 0.5)}><Got x={830} y={190 + pinga} /><Got x={780} y={280 + pinga} s={0.8} /><Tt x={530} y={285} s={64} cor={C.warn}>vazou</Tt></g><Tt x={565} y={585} s={60} cor={A.hex} o={li(c.a_parede)}>olhe aqui</Tt><Tt x={600} y={766} s={52} cor={C.text} o={li(c.a_parede)}>a mesma parede</Tt></g> : null}
          {q5 > 0.01 ? <g opacity={q5}><g opacity={0.4 + 0.6 * li(c.a_foto)}><rect x={120} y={200} width={390} height={440} rx={24} {...LJ} stroke={li(c.a_foto) > 0.5 ? A.hex : C.text} strokeWidth={14} fill={ESC} /><rect x={156} y={238} width={318} height={240} rx={12} {...LJ} stroke={C.text} strokeWidth={10} /><Got x={315} y={360} s={1.5} /><Tt x={315} y={578} s={60} cor={A.hex}>09/03/27</Tt></g><Tt x={315} y={740} s={56} cor={C.text}>foto com data</Tt><g opacity={0.35 + 0.65 * li(c.a_foto + 1.9)}><path d="M600 260 H950 Q974 260 974 284 V500 Q974 524 950 524 H740 L680 584 L690 524 H600 Q576 524 576 500 V284 Q576 260 600 260 Z" {...LJ} stroke={li(c.a_foto + 1.9) > 0.5 ? A.hex : C.text} strokeWidth={14} fill={ESC} /><Tt x={775} y={372} s={56} cor={C.text}>apareceu um</Tt><Tt x={775} y={452} s={56} cor={C.warn}>defeito</Tt><Tt x={775} y={740} s={56} cor={C.text}>aviso escrito</Tt></g></g> : null}
          {q6 > 0.01 ? <g opacity={q6}>{[["1 ano", "defeito escondido", 210, c.a_ano], ["5 anos", "prédio novo: estrutura", 530, c.a_construtora + 0.6]].map(([a, b, y, k]) => { const q = li(Number(k)); return <g key={String(a)} opacity={0.35 + 0.65 * q}><rect x={130} y={Number(y) - 90} width={820} height={270} rx={26} {...LJ} stroke={q > 0.5 ? A.hex : C.muted} strokeWidth={14} fill={ESC} /><Tt x={540} y={Number(y) + 40} s={120} cor={q > 0.5 ? A.hex : C.text}>{String(a)}</Tt><Tt x={540} y={Number(y) + 132} s={56} cor={C.text}>{String(b)}</Tt></g>; })}</g> : null}
          {q7 > 0.01 ? <g opacity={q7}><Prd x={540} y={700} cel={(k, a) => (k === 1 && a === 2 ? C.warn : k === 1 && a === 1 ? (li(c.d_antes) > 0.5 ? A.hex : C.text) : null)} /><path d="M90 706 H990" {...LJ} stroke={C.text} strokeWidth={12} /><Got x={540} y={375 + pinga * 0.4} s={0.8} /><path d="M514 510 L534 530 L572 486" {...LJ} stroke={A.hex} strokeWidth={15} opacity={li(c.d_antes)} /></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, can - 0.12, 0.2))} size={58}>A PONTE IRMÃ <G>DELE</G></TituloFolha>
      <TituloFolha p={prog(t, can + 0.13, 0.3) * (1 - prog(t, sin - 0.12, 0.2))} size={58}>TUDO <G>IGUAL</G></TituloFolha>
      <TituloFolha p={prog(t, sin + 0.13, 0.3) * (1 - prog(t, qui - 0.12, 0.2))} size={58}>PERGUNTE <G>AO SÍNDICO</G></TituloFolha>
      <TituloFolha p={prog(t, qui + 0.13, 0.3) * (1 - prog(t, dep - 0.12, 0.2))} size={58}>VAZOU <G>EM CIMA?</G></TituloFolha>
      <TituloFolha p={prog(t, dep + 0.13, 0.3) * (1 - prog(t, pra - 0.12, 0.2))} size={58}>APARECEU <G>DEPOIS?</G></TituloFolha>
      <TituloFolha p={prog(t, pra + 0.13, 0.3) * (1 - prog(t, des - 0.12, 0.2))} size={58}>EXISTE <G>PRAZO</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>CHEGOU <G>ANTES</G></TituloFolha>
    </div>
  );
};
