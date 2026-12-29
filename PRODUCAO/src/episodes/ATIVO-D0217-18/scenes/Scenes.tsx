import React from "react";
import { C, DS, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0217-18 — "Cobogó é o nome de três homens" (grade 17/02/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: a parede vazada, os três sobrenomes que viram CO-BO-GÓ, o bloco que deixa passar vento e luz e segura o olhar, e a parede entre dono e comprador.
 * Folha 2 (mergulho): o que passa e o que para, a pergunta da captação e a parede acesa com o cadeado. Desenho simplificado.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Parede de cobogó: `nx` × `ny` blocos de lado `b`, centro em 0; `on` luz verde. */
export const Cob: React.FC<{ nx: number; ny: number; b: number; cor?: string; on?: boolean }> = ({ nx, ny, b, cor = C.text, on = false }) => <g {...LJ}>{Array.from({ length: nx * ny }, (_, i) => { const x = ((i % nx) - nx / 2 + 0.5) * b, y = (Math.floor(i / nx) - ny / 2 + 0.5) * b; return <g key={i} transform={`translate(${x} ${y})`}><rect x={-b / 2} y={-b / 2} width={b} height={b} stroke={cor} strokeWidth={8} fill={ESC} /><path d={`M0 ${-b * 0.34} Q${b * 0.08} ${-b * 0.08} ${b * 0.34} 0 Q${b * 0.08} ${b * 0.08} 0 ${b * 0.34} Q${-b * 0.08} ${b * 0.08} ${-b * 0.34} 0 Q${-b * 0.08} ${-b * 0.08} 0 ${-b * 0.34} Z`} stroke={cor} strokeWidth={7} fill={on ? A.hex : DS.cor.fundo.superficie3} /></g>; })}</g>;
/** Pessoa em linha (~100 de altura, pés em 0). */
const Gt: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = C.text }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={9}><circle cy={-86} r={14} fill={ESC} /><path d="M0 -70 V-34 L-16 0 M0 -34 L16 0 M-20 -46 L0 -60 L20 -46" /></g>;
/** Seta horizontal de `x` a `x2`. */
const St: React.FC<{ x: number; x2: number; y: number; cor: string; p?: number }> = ({ x, x2, y, cor, p = 1 }) => { const e = x + (x2 - x) * p; return p < 0.02 ? null : <path d={`M${x} ${y} H${e} M${e - 28} ${y - 24} L${e} ${y} L${e - 28} ${y + 24}`} {...LJ} stroke={cor} strokeWidth={12} />; };
/** Etiqueta (~`w` × 84) com texto. */
const Et: React.FC<{ x: number; y: number; w: number; cor: string; o?: number; s?: number; children: string }> = ({ x, y, w, cor, o = 1, s = 48, children }) => o < 0.02 ? null : <g opacity={o}><rect x={x - w / 2} y={y - 42} width={w} height={84} rx={16} {...LJ} stroke={cor} strokeWidth={9} fill={ESC} /><Tt x={x} y={y + 17} s={s} cor={cor}>{children}</Tt></g>;
/** Cadeado em linha. */
const Kd: React.FC<{ x: number; y: number; s?: number; cor: string }> = ({ x, y, s = 1, cor }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={11}><path d="M-34 0 V-34 Q-34 -70 0 -70 Q34 -70 34 -34 V0" /><rect x={-54} y={0} width={108} height={84} rx={14} fill={ESC} /><path d="M0 32 V52" /></g>;

/* ------------------------------------------------ 1 · o cobogó ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, X = c.a_separando - 1.2;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 1.05, 0.2);
  const te = c.t_recife - 0.45, bl = c.p_bloco - 1.05, pa = c.v_parede - 1.9, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const s1 = w(-0.4, te), s2 = w(te, bl), s3 = w(bl, pa), s4 = prog(t, pa, 0.25);
  const co = t > c.t_co - 0.45, nm = (i: number) => prog(t, c.t_coimbra - 0.25 + i * 0.45, 0.25), rua = prog(t, c.p_rua - 1.2, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.04 }, { t: c.h_palavra, s: 1.0, e: ease.inOut }, { t: c.h_tres, s: 1.02, e: ease.inOut }, { t: c.t_recife, s: 1.0, e: ease.inOut }, { t: c.t_coimbra, s: 1.02, e: ease.inOut }, { t: c.t_co, s: 1.0, e: ease.inOut }, { t: c.p_bloco, s: 1.02, e: ease.inOut }, { t: c.p_vento, s: 1.0, e: ease.inOut }, { t: c.p_luz, s: 1.02, e: ease.inOut }, { t: c.p_rua, s: 1.0, e: ease.inOut }, { t: c.v_parede, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {s1 > 0.01 ? <g opacity={s1}><g transform="translate(540 380)"><Cob nx={5} ny={3} b={150} cor={C.text} /></g>{[-270, 0, 270].map((x, i) => <g key={x} opacity={prog(t, c.h_tres - 0.35 + i * 0.12, 0.25)}><rect x={540 + x - 110} y={660} width={220} height={84} rx={16} {...LJ} stroke={A.hex} strokeWidth={10} fill={DS.cor.acento.deep} /><path d={`M${540 + x - 62} 702 H${540 + x + 62}`} {...LJ} stroke={A.hex} strokeWidth={12} strokeDasharray="22 20" /></g>)}</g> : null}
            {s2 > 0.01 ? <g opacity={s2}><Tt x={300} y={256} s={88} cor={A.hex}>1929</Tt><Tt x={690} y={250} s={56} cor={C.text}>Recife</Tt>{[["Co", "imbra"], ["Bo", "eckmann"], ["Gó", "is"]].map(([a, b], i) => <g key={a} opacity={nm(i)} transform={`translate(0 ${380 + i * 128})`}><rect x={250} y={-54} width={580} height={108} rx={18} {...LJ} stroke={co ? A.hex : C.text} strokeWidth={10} fill={co ? DS.cor.acento.deep : ESC} /><text x={co ? 540 : 300} y={24} textAnchor={co ? "middle" : "start"} fontSize={co ? 84 : 68} fontWeight={800} fill={A.hex}>{co ? a.toUpperCase() : a}<tspan fill={C.text}>{co ? "" : b}</tspan></text></g>)}</g> : null}
            {s3 > 0.01 ? <g opacity={s3}><g transform="translate(540 460)"><Cob nx={2} ny={4} b={140} cor={C.text} on={t > c.p_luz - 0.2} /></g><St x={110} x2={370} y={300} cor={A.hex} p={prog(t, c.p_vento - 0.4, 0.35)} /><St x={710} x2={970} y={300} cor={A.hex} p={prog(t, c.p_vento - 0.1, 0.35)} /><Tt x={236} y={256} s={50} cor={A.hex} o={prog(t, c.p_vento - 0.3, 0.25)}>vento</Tt><St x={110} x2={370} y={460} cor={A.hex} p={prog(t, c.p_luz - 0.4, 0.35)} /><St x={710} x2={970} y={460} cor={A.hex} p={prog(t, c.p_luz - 0.1, 0.35)} /><Tt x={236} y={416} s={50} cor={A.hex} o={prog(t, c.p_luz - 0.3, 0.25)}>luz</Tt><g opacity={rua}><St x={110} x2={350} y={640} cor={C.warn} /><path d="M376 600 V680" {...LJ} stroke={C.warn} strokeWidth={14} /><Tt x={236} y={596} s={50} cor={C.warn}>olhar</Tt></g></g> : null}
            {s4 > 0.01 ? <g opacity={s4}><path d="M90 744 H990" {...LJ} stroke={C.muted} strokeWidth={8} /><g transform="translate(540 480)"><Cob nx={2} ny={4} b={130} cor={A.hex} on /></g><Gt x={220} y={740} s={3.4} /><Gt x={860} y={740} s={3.4} /><Tt x={220} y={346} s={54} cor={C.text}>dono</Tt><Tt x={850} y={346} s={54} cor={C.text}>comprador</Tt></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={688} s={56} cor={C.text}>o motivo</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, te - 0.12, 0.2))} size={58}>TRÊS HOMENS, <G>UM NOME</G></TituloFolha>
      <TituloFolha p={prog(t, te + 0.13, 0.3) * (1 - prog(t, bl - 0.12, 0.2))} size={58}>CO, BO, <G>GÓ</G></TituloFolha>
      <TituloFolha p={prog(t, bl + 0.13, 0.3) * (1 - prog(t, pa - 0.12, 0.2))} size={58}>O QUE PASSA <G>PELO BLOCO</G></TituloFolha>
      <TituloFolha p={prog(t, pa + 0.13, 0.3) * (1 - prog(t, X - 1.0, 0.2))} size={58}>A PAREDE <G>É VOCÊ</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · o que passa ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_separando - 1.65, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const ps = c.a_imovel - 1.0, fi = c.a_contar - 2.6, des = c.d_luz - 0.9, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, ps), q2 = w(ps, fi), q3 = w(fi, des), q4 = prog(t, des, 0.25), per = prog(t, c.a_vender - 1.5, 0.25), vid = prog(t, c.a_vida - 0.6, 0.35);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_separando, s: 1.0, e: ease.inOut }, { t: c.a_pressa, s: 1.02, e: ease.inOut }, { t: c.a_vender, s: 1.0, e: ease.inOut }, { t: c.a_imovel, s: 1.02, e: ease.inOut }, { t: c.a_reforma, s: 1.0, e: ease.inOut }, { t: c.a_vida, s: 1.02, e: ease.inOut }, { t: c.a_contar, s: 1.0, e: ease.inOut }, { t: c.a_anote, s: 1.02, e: ease.inOut }, { t: c.d_luz, s: 1.0, e: ease.inOut }, { t: c.d_segredo, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><path d="M90 744 H990" {...LJ} stroke={C.muted} strokeWidth={8} /><g transform="translate(540 480)"><Cob nx={2} ny={4} b={130} cor={C.text} /></g><Gt x={220} y={740} s={3.0} /><Gt x={860} y={740} s={3.0} /><Et x={236} y={270} w={300} cor={C.warn} o={prog(t, c.a_separando - 0.4, 0.25)}>separação</Et><Et x={236} y={376} w={300} cor={C.warn} o={prog(t, c.a_pressa - 0.3, 0.25)}>pressa</Et><g opacity={per}><path d="M690 226 H990 V396 H900 L866 440 L840 396 H690 Z" {...LJ} stroke={C.text} strokeWidth={9} fill={ESC} /><Tt x={840} y={296} s={42} cor={C.text}>por que ele</Tt><Tt x={840} y={356} s={42} cor={C.text}>quer vender?</Tt></g></g> : null}
          {q2 > 0.01 ? <g opacity={q2}><g transform="translate(540 480)"><Cob nx={2} ny={4} b={140} cor={A.hex} on={vid < 0.5} /></g>{["reforma", "dívida", "vazamento"].map((x, i) => { const p = prog(t, c.a_reforma - 0.4 + i * 0.55, 0.55, ease.inOut), y = 262 + i * 116; return <g key={x}><Et x={236 + 608 * p} y={y} w={280} cor={p > 0.5 ? A.hex : C.text} s={46}>{x}</Et></g>; })}<g opacity={vid}><Et x={236} y={648} w={280} cor={C.warn} s={46}>vida dele</Et><path d="M392 604 V692" {...LJ} stroke={C.warn} strokeWidth={15} /><Kd x={844} y={626} s={0.9} cor={C.warn} /></g></g> : null}
          {q3 > 0.01 ? <g opacity={q3}><rect x={150} y={220} width={780} height={540} rx={26} {...LJ} stroke={C.text} strokeWidth={10} fill={ESC} /><Tt x={540} y={302} s={50} cor={C.muted}>na captação</Tt><rect x={200} y={340} width={680} height={130} rx={22} {...LJ} stroke={A.hex} strokeWidth={10} fill={DS.cor.acento.deep} /><Tt x={540} y={422} s={52} cor={A.hex}>o que eu posso contar?</Tt>{[0, 1, 2].map((i) => { const p = prog(t, c.a_anote - 0.2 + i * 0.3, 0.35); return <g key={i}><circle cx={236} cy={544 + i * 76} r={18} {...LJ} stroke={i === 2 ? C.warn : A.hex} strokeWidth={9} /><path d={`M290 ${544 + i * 76} H${290 + (i === 1 ? 420 : 540) * Math.max(0.04, p)}`} {...LJ} stroke={i === 2 ? C.warn : C.text} strokeWidth={14} opacity={0.3 + 0.7 * p} /></g>; })}</g> : null}
          {q4 > 0.01 ? <g opacity={q4}><path d="M90 744 H990" {...LJ} stroke={C.muted} strokeWidth={8} /><g transform="translate(540 480)"><Cob nx={2} ny={4} b={130} cor={A.hex} on /></g><Gt x={220} y={740} s={3.2} /><Gt x={860} y={740} s={3.2} cor={A.hex} />{[260, 350].map((y) => <St key={y} x={700} x2={900} y={y} cor={A.hex} p={prog(t, c.d_luz - 0.3, 0.4)} />)}<g opacity={prog(t, c.d_segredo - 0.35, 0.25)}><Kd x={220} y={300} s={1.1} cor={C.text} /></g></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, ps - 0.12, 0.2))} size={58}>POR QUE ELE <G>QUER VENDER?</G></TituloFolha>
      <TituloFolha p={prog(t, ps + 0.13, 0.3) * (1 - prog(t, fi - 0.12, 0.2))} size={58}>O QUE É <G>DO IMÓVEL, PASSA</G></TituloFolha>
      <TituloFolha p={prog(t, fi + 0.13, 0.3) * (1 - prog(t, des - 0.12, 0.2))} size={58}>PERGUNTE <G>AO DONO</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>LUZ SIM, <G>SEGREDO NÃO</G></TituloFolha>
    </div>
  );
};
