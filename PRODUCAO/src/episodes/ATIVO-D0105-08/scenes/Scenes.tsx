import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0105-08 — "A entrada que paga imposto" (grade 05/01/2027 · 08h · AGORA · Planta técnica v2).
 * Folha 1: a entrada e a mordida do imposto, papel antigo e papel novo, a fatia de 50 em 1.000, a porta com data.
 * Folha 2 (mergulho): casa em março e entrada em agosto, duas perguntas, prazo na proposta, banco, pedaço e casa.
 * Fonte: Lei 15.588/2026 (5% sobre o rendimento da LCI emitida a partir de 1º/01/2027). Datas e valores ilustrativos.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Pilha de notas da entrada (300 × 230; base em 0): `m` 0–1 morde o canto da nota de cima. */
export const Pil: React.FC<{ x: number; y: number; s?: number; m?: number; cor?: string; txt?: string }> = ({ x, y, s = 1, m = 0, cor = A.hex, txt = "entrada" }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={12}>{[0, 1, 2].map((i) => <path key={i} d={`M-160 ${-28 - i * 34} L-130 ${-60 - i * 34} M-160 ${-28 - i * 34} V${-10 - i * 34} H160 V${-28 - i * 34}`} strokeWidth={9} />)}<rect x={-170} y={-262} width={340} height={156} rx={14} fill={ESC} /><g stroke="none"><Tt x={0} y={-164} s={66} cor={C.text}>{txt}</Tt></g>{m > 0.02 ? <g opacity={m}><path d="M96 -262 H170 V-190 Q118 -190 96 -262 Z" fill={C.warn} stroke={C.warn} /></g> : null}</g>;
/** Folha com título em cima (300 × 380, centro em 0). */
const Fol: React.FC<{ x: number; y: number; l?: number; h?: number; cor: string; tit: string; children?: React.ReactNode }> = ({ x, y, l = 390, h = 440, cor, tit, children }) => <g transform={`translate(${x} ${y})`}><path d={`M${-l / 2} ${-h / 2} H${l / 2 - 50} L${l / 2} ${-h / 2 + 50} V${h / 2} H${-l / 2} Z`} {...LJ} stroke={cor} strokeWidth={13} fill={ESC} /><Tt x={-8} y={-h / 2 + 86} s={60} cor={C.text}>{tit}</Tt>{children}</g>;
/** Cadeado (90 × 120). */
const Cad: React.FC<{ x: number; y: number; s?: number; cor: string }> = ({ x, y, s = 1, cor }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={12}><path d="M-28 0 V-30 Q-28 -62 0 -62 Q28 -62 28 -30 V0" /><rect x={-46} y={0} width={92} height={72} rx={10} fill={ESC} /><path d="M0 26 V46" /></g>;
/** Banco de frente (300 × 270; base em 0). */
const Bnc: React.FC<{ x: number; y: number; s?: number; cor: string }> = ({ x, y, s = 1, cor }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={12}><path d="M-160 -180 L0 -274 L160 -180 Z M-160 0 H160 M-140 -34 H140" fill={ESC} />{[-100, -34, 34, 100].map((k) => <path key={k} d={`M${k} -176 V-38`} />)}</g>;
/** Casa de frente em linha, com a obra pela metade: `n` 0–1 completa. */
const Cob: React.FC<{ x: number; y: number; s?: number; n: number }> = ({ x, y, s = 1, n }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={C.text} strokeWidth={13}><path d="M-130 0 V-170 H130 V0 Z" fill={ESC} /><path d="M-166 -160 L0 -296 L166 -160" stroke={n > 0.5 ? C.text : C.warn} strokeDasharray={n > 0.5 ? "none" : "24 20"} /><path d="M-32 0 V-96 H32 V0" strokeWidth={10} /></g>;
/** Pessoa em linha (~100 de altura em s = 1, base em 0). */
const Gt: React.FC<{ x: number; y: number; s?: number; cor: string }> = ({ x, y, s = 1, cor }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={6}><circle cy={-86} r={14} fill={ESC} /><path d="M-22 0 V-40 Q-22 -64 0 -64 Q22 -64 22 -40 V0" fill={ESC} /></g>;

/* ------------------------------------------------ 1 · a notícia ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, X = c.v_data + 2.0;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 1.05, 0.2), seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const reg = seg("regra") - 0.05, con = seg("conta") - 0.05, vir = seg("virada") - 0.05, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(-0.5, reg), q2 = w(reg, con), q3 = w(con, vir), q4 = prog(t, vir, 0.25);
  const cn = li(c.t_novas), ca = li(c.t_antiga);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.04 }, { t: c.h_janeiro, s: 1.0, e: ease.inOut }, { t: c.h_imposto, s: 1.02, e: ease.inOut }, { t: c.t_lci, s: 1.0, e: ease.inOut }, { t: c.t_novas, s: 1.02, e: ease.inOut }, { t: c.t_cinco, s: 1.0, e: ease.inOut }, { t: c.t_antiga, s: 1.02, e: ease.inOut }, { t: c.p_mil, s: 1.0, e: ease.inOut }, { t: c.p_cinquenta, s: 1.02, e: ease.inOut }, { t: c.v_risco, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q1 > 0.01 ? <g opacity={q1}><path d="M90 650 H990" {...LJ} stroke={C.text} strokeWidth={12} /><g transform="translate(260 440)"><rect x={-140} y={-150} width={280} height={300} rx={22} {...LJ} stroke={li(c.h_janeiro) > 0.5 ? A.hex : C.text} strokeWidth={13} fill={ESC} /><path d="M-140 -66 H140 M-70 -180 V-124 M70 -180 V-124" {...LJ} stroke={C.text} strokeWidth={11} /><Tt x={0} y={-84} s={44} cor={C.text}>JAN</Tt><Tt x={0} y={92} s={150} cor={A.hex}>1º</Tt></g><Pil x={700} y={640} s={1.35} m={li(c.h_imposto)} /><Tt x={700} y={236} s={74} cor={C.warn} o={li(c.h_imposto)}>imposto?</Tt></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><g opacity={0.4 + 0.6 * Math.max(ca, 1 - prog(t, c.t_novas - 0.5, 0.3))}><Fol x={300} y={400} cor={ca > 0.5 ? A.hex : C.text} tit="LCI antiga"><Tt x={0} y={24} s={50} cor={C.text}>emitida</Tt><Tt x={0} y={82} s={50} cor={C.text}>até 2026</Tt><Tt x={0} y={176} s={72} cor={A.hex} o={ca}>isenta</Tt></Fol></g><g opacity={0.35 + 0.65 * cn}><Fol x={760} y={400} cor={cn > 0.5 ? C.warn : C.muted} tit="LCI nova"><Tt x={0} y={24} s={50} cor={C.text}>emitida</Tt><Tt x={0} y={82} s={50} cor={C.text}>em 2027</Tt><Tt x={0} y={190} s={104} cor={C.warn} o={li(c.t_cinco)}>5%</Tt></Fol></g><Tt x={540} y={730} s={56} cor={C.text} o={li(c.t_cinco + 0.6)}>só sobre o que rendeu</Tt></g> : null}
            {q3 > 0.01 ? <g opacity={q3}><Tt x={540} y={210} s={66} cor={C.text}>rendeu</Tt><Tt x={540} y={330} s={130} cor={A.hex} o={li(c.p_mil)}>R$ 1.000</Tt><rect x={110} y={410} width={860 * prog(t, con, 0.7, ease.inOut)} height={120} rx={14} {...LJ} stroke={A.hex} strokeWidth={13} fill={aa(0.18)} /><g opacity={li(c.p_cinquenta)}><rect x={927} y={410} width={43} height={120} rx={8} fill={C.warn} stroke={C.warn} strokeWidth={8} /><path d="M948 556 V610 H860" {...LJ} stroke={C.warn} strokeWidth={11} /><Tt x={640} y={654} s={92} cor={C.warn}>R$ 50</Tt><Tt x={640} y={734} s={56} cor={C.text}>de imposto</Tt></g></g> : null}
            {q4 > 0.01 ? <g opacity={q4}><path d="M90 650 H990" {...LJ} stroke={C.text} strokeWidth={12} /><Pil x={320} y={640} s={1.25} /><path d="M540 644 V150 H930 V644" {...LJ} stroke={C.text} strokeWidth={14} fill={ESC} /><Cad x={735} y={420} s={1.6} cor={C.warn} /><Tt x={735} y={270} s={54} cor={C.warn} o={li(c.v_data)}>até quando?</Tt></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={60} cor={C.text}>e se a casa</Tt><Tt x={540} y={730} s={60} cor={C.text}>vier antes?</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, reg - 0.12, 0.2))} size={58}>MEXERAM <G>NA ENTRADA</G></TituloFolha>
      <TituloFolha p={prog(t, reg + 0.13, 0.3) * (1 - prog(t, con - 0.12, 0.2))} size={58}>A APLICAÇÃO <G>É A LCI</G></TituloFolha>
      <TituloFolha p={prog(t, con + 0.13, 0.3) * (1 - prog(t, vir - 0.12, 0.2))} size={58}>QUANTO <G>PESA?</G></TituloFolha>
      <TituloFolha p={prog(t, vir + 0.13, 0.3) * (1 - prog(t, X - 1.0, 0.2))} size={58}>O RISCO <G>É A DATA</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · as duas perguntas ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_data + 1.55, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const per = c.a_perguntas - 1.15, pro = c.a_proposta - 1.8, ban = c.a_banco - 1.9, des = c.d_pedaco - 1.15, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, per), q2 = w(per, pro), q3 = w(pro, ban), q4 = w(ban, des), q5 = prog(t, des, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  const mx = (i: number) => 120 + i * 76.4;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_marco, s: 1.0, e: ease.inOut }, { t: c.a_agosto, s: 1.02, e: ease.inOut }, { t: c.a_perguntas, s: 1.0, e: ease.inOut }, { t: c.a_livre, s: 1.02, e: ease.inOut }, { t: c.a_proposta, s: 1.0, e: ease.inOut }, { t: c.a_banco, s: 1.02, e: ease.inOut }, { t: c.d_pedaco, s: 1.0, e: ease.inOut }, { t: c.d_casa, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><path d="M100 610 H980" {...LJ} stroke={C.text} strokeWidth={13} />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${mx(i)} 590 V630`} {...LJ} stroke={C.muted} strokeWidth={9} />)}<g opacity={0.3 + 0.7 * li(c.a_marco)}><Cob x={mx(2)} y={580} s={0.85} n={1} /><Tt x={mx(2)} y={708} s={62} cor={C.text}>março</Tt></g><g opacity={0.3 + 0.7 * li(c.a_entrada)}><Pil x={mx(7) + 60} y={570} s={0.98} cor={li(c.a_entrada) > 0.5 ? C.warn : C.muted} /><Cad x={mx(7) + 60} y={230} s={1.0} cor={C.warn} /></g><Tt x={mx(7) + 60} y={708} s={62} cor={C.warn} o={li(c.a_agosto)}>agosto</Tt></g> : null}
          {q2 > 0.01 ? <g opacity={q2}>{([["onde está?", "na LCI", c.a_perguntas], ["que dia fica livre?", "20 de agosto", c.a_livre - 1.0]] as [string, string, number][]).map(([a, b, k], i) => { const r = li(i ? c.a_anote + 0.2 : c.a_anote - 0.1); return <g key={a} transform={`translate(540 ${250 + i * 320})`} opacity={0.35 + 0.65 * li(k)}><rect x={-420} y={-140} width={840} height={280} rx={26} {...LJ} stroke={li(k) > 0.5 ? A.hex : C.muted} strokeWidth={13} fill={ESC} /><Tt x={0} y={-36} s={74} cor={C.text}>{a}</Tt><path d="M-300 86 H300" {...LJ} stroke={C.muted} strokeWidth={8} /><Tt x={0} y={66} s={70} cor={A.hex} o={r}>{b}</Tt></g>; })}</g> : null}
          {q3 > 0.01 ? <g opacity={q3}><Fol x={350} y={400} l={500} h={600} cor={li(c.a_proposta) > 0.5 ? A.hex : C.text} tit="proposta"><path d="M-190 -150 H190 M-190 -96 H110" {...LJ} stroke={C.muted} strokeWidth={10} /><g opacity={li(c.a_proposta)}><rect x={-205} y={-40} width={410} height={190} rx={18} {...LJ} stroke={A.hex} strokeWidth={11} fill={aa(0.14)} /><Tt x={0} y={34} s={54} cor={C.text}>entrada livre</Tt><Tt x={0} y={110} s={60} cor={A.hex}>em 20/08</Tt></g><path d="M-190 226 H40" {...LJ} stroke={C.muted} strokeWidth={10} /></Fol><Gt x={810} y={620} s={3.0} cor={li(c.a_proposta + 1.2) > 0.5 ? A.hex : C.text} /><Tt x={810} y={720} s={58} cor={C.text}>vendedor</Tt><Tt x={810} y={260} s={58} cor={A.hex} o={li(c.a_proposta + 1.6)}>já sabe</Tt></g> : null}
          {q4 > 0.01 ? <g opacity={q4}><path d="M90 650 H990" {...LJ} stroke={C.text} strokeWidth={12} /><Gt x={270} y={644} s={3.0} cor={C.text} /><rect x={110} y={140} width={420} height={150} rx={30} {...LJ} stroke={C.text} strokeWidth={12} fill={ESC} /><path d="M270 292 V326" {...LJ} stroke={C.text} strokeWidth={12} /><Tt x={320} y={238} s={62} cor={C.text}>vale trocar?</Tt><Bnc x={750} y={644} s={1.3} cor={li(c.a_banco) > 0.5 ? A.hex : C.text} /><Tt x={750} y={740} s={58} cor={A.hex} o={li(c.a_banco)}>o banco responde</Tt></g> : null}
          {q5 > 0.01 ? <g opacity={q5}><path d="M90 640 H990" {...LJ} stroke={C.text} strokeWidth={12} /><g opacity={0.35 + 0.65 * li(c.d_pedaco)}><rect x={196} y={480} width={90} height={150} rx={12} {...LJ} stroke={A.hex} strokeWidth={13} fill={aa(0.2)} /><Tt x={241} y={740} s={60} cor={A.hex}>imposto</Tt></g><g opacity={0.35 + 0.65 * li(c.d_casa)}><Cob x={690} y={632} s={1.6} n={li(c.d_casa) > 0.5 ? 0 : 1} /><Tt x={690} y={740} s={60} cor={C.warn}>prazo errado</Tt></g></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, per - 0.12, 0.2))} size={58}>A CASA <G>VEIO ANTES</G></TituloFolha>
      <TituloFolha p={prog(t, per + 0.13, 0.3) * (1 - prog(t, pro - 0.12, 0.2))} size={58}>DUAS <G>PERGUNTAS</G></TituloFolha>
      <TituloFolha p={prog(t, pro + 0.13, 0.3) * (1 - prog(t, ban - 0.12, 0.2))} size={58}>PRAZO <G>POR ESCRITO</G></TituloFolha>
      <TituloFolha p={prog(t, ban + 0.13, 0.3) * (1 - prog(t, des - 0.12, 0.2))} size={58}>TROCAR? <G>COM O BANCO</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>O QUE <G>PESA MAIS</G></TituloFolha>
    </div>
  );
};
