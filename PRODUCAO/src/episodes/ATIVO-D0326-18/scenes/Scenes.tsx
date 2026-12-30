import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0326-18 — "A flor que valia uma casa" (grade 26/03/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: tulipa e casa holandesa na mesma balança, dois bulbos no pregão de 1637, fila em que cada um vende para o próximo, etiqueta de preço presa à pessoa de trás.
 * Folha 2 (mergulho): casa para revender com três contas, linha de dois anos, prédio com aluguel contra parcela, moraria ali, três vezes não, promessa riscada, folha com as três contas, casa acesa e tulipa murcha.
 * Pessoas em pictograma, sem retrato; desenhos ilustrativos, fora de escala.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Pessoa (~44 × 100, base em 0): `d` tracejada (sumiu). */
const Gt: React.FC<{ x: number; y: number; s?: number; cor: string; d?: boolean; o?: number }> = ({ x, y, s = 1, cor, d, o = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={5} strokeDasharray={d ? "9 9" : undefined} opacity={o}><circle cy={-86} r={14} fill={d ? "none" : ESC} /><path d="M-22 0 V-40 Q-22 -64 0 -64 Q22 -64 22 -40 V0 Z" fill={d ? "none" : ESC} /></g>;
/** Tulipa (base do caule em 0, ~120 × 270): `m` 0–1 murcha. */
export const Tul: React.FC<{ x: number; y: number; s?: number; k: string; m?: number }> = ({ x, y, s = 1, k, m = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={13}><path d={`M0 0 Q${4 + 10 * m} -90 ${60 * m} -160`} /><path d="M0 -20 Q-62 -50 -66 -122 Q-16 -96 0 -20 M0 -20 Q52 -46 62 -96 Q14 -84 0 -20" fill={ESC} strokeWidth={11} /><g transform={`translate(${60 * m} -160) rotate(${118 * m})`}><path d="M-52 -22 V-104 L-24 -66 L0 -116 L24 -66 L52 -104 V-22 Q48 6 0 6 Q-48 6 -52 -22 Z" fill={ESC} /></g></g>;
/** Bulbo (base em 0, ~120 × 150). */
const Blb: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={13}><path d="M0 -150 Q-10 -112 -44 -88 Q-68 -60 -52 -26 Q-36 0 0 0 Q36 0 52 -26 Q68 -60 44 -88 Q10 -112 0 -150 Z" fill={ESC} /><path d="M-8 -98 Q-28 -58 -14 -8 M8 -98 Q28 -58 14 -8 M-18 4 l-8 20 M0 6 V28 M18 4 l8 20" strokeWidth={8} /></g>;
/** Casa holandesa com empena em degraus (base em 0, 200 × 300). */
export const Csh: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={13}><path d="M-100 0 V-190 H-72 V-228 H-44 V-264 H-18 V-300 H18 V-264 H44 V-228 H72 V-190 H100 V0 Z" fill={ESC} /><path d="M-26 0 V-74 H26 V0" strokeWidth={11} />{[-54, 54].map((q) => <rect key={q} x={q - 22} y={-164} width={44} height={54} strokeWidth={10} />)}<rect x={-20} y={-238} width={40} height={38} strokeWidth={9} /></g>;
/** Balança: haste em x, base em `y`; pratos a ±260. */
export const Blz: React.FC<{ x: number; y: number; k: string; kb: string }> = ({ x, y, k, kb }) => <g transform={`translate(${x} ${y})`} {...LJ} stroke={k} strokeWidth={15}><path d="M0 0 V-500 M-110 0 H110 M-260 -484 H260" /><circle cy={-500} r={20} fill={ESC} stroke={kb} />{[-260, 260].map((q) => <g key={q} strokeWidth={9}><path d={`M${q} -484 L${q - 120} -130 M${q} -484 L${q + 120} -130`} stroke={C.muted} /><path d={`M${q - 140} -130 H${q + 140} Q${q + 100} -84 ${q} -84 Q${q - 100} -84 ${q - 140} -130 Z`} fill={ESC} strokeWidth={14} stroke={kb} /></g>)}</g>;
/** Prédio (base em 0, 260 × 420): `n` janelas acesas. */
const Prd: React.FC<{ x: number; y: number; k: string; n: number }> = ({ x, y, k, n }) => <g transform={`translate(${x} ${y})`} {...LJ} stroke={k} strokeWidth={14}><rect x={-130} y={-420} width={260} height={420} fill={ESC} />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-94 + (i % 3) * 70} y={-380 + Math.floor(i / 3) * 86} width={48} height={52} strokeWidth={9} stroke={n > i ? A.hex : C.muted} />)}</g>;
/** Etiqueta de preço (centro em 0, 300 × 130). */
const Etq: React.FC<{ x: number; y: number; k: string; a: string; sz: number }> = ({ x, y, k, a, sz }) => <g transform={`translate(${x} ${y})`}><path d="M-150 0 L-104 -65 H150 V65 H-104 Z" {...LJ} stroke={k} strokeWidth={14} fill={ESC} /><circle cx={-98} r={13} {...LJ} stroke={k} strokeWidth={9} /><Tt x={32} y={sz * 0.35} s={sz} cor={k}>{a}</Tt></g>;
/** Círculo numerado ou com X. */
const Nmr: React.FC<{ x: number; y: number; r?: number; k: string; a?: string }> = ({ x, y, r = 58, k, a }) => <g><circle cx={x} cy={y} r={r} {...LJ} stroke={k} strokeWidth={14} fill={ESC} />{a ? <Tt x={x} y={y + r * 0.4} s={r * 1.15} cor={k}>{a}</Tt> : <path d={`M${x - r * 0.4} ${y - r * 0.4} L${x + r * 0.4} ${y + r * 0.4} M${x + r * 0.4} ${y - r * 0.4} L${x - r * 0.4} ${y + r * 0.4}`} {...LJ} stroke={k} strokeWidth={16} />}</g>;
/** Chão: linha em `y`. */
const Cho: React.FC<{ y: number; a?: number; b?: number }> = ({ y, a = 90, b = 970 }) => <path d={`M${a} ${y} H${b}`} {...LJ} stroke={C.muted} strokeWidth={14} />;

/* ------------------------------------------------ 1 · o próximo da fila ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0, X = seg("acao") + 0.7;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 1.05, 0.2);
  const blb = seg("bulbos") - 0.05, prx = seg("proximo") - 0.05, vir = seg("virada") - 0.05, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(-0.5, blb), q2 = w(blb, prx), q3 = w(prx, vir), q4 = prog(t, vir, 0.25);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  const FX = [150, 340, 530, 720, 910], bu = Math.min(3, Math.max(0, (t - prx - 0.3) * 0.72)), bx = 150 + 190 * bu, sum = li(c.p_sumiu);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.03 }, { t: c.h_flor, s: 1.0, e: ease.inOut }, { t: c.h_casa, s: 1.02, e: ease.inOut }, { t: c.t_holanda, s: 1.0, e: ease.inOut }, { t: c.t_bulbos, s: 1.02, e: ease.inOut }, { t: c.t_florins, s: 1.0, e: ease.inOut }, { t: c.p_vender, s: 1.02, e: ease.inOut }, { t: c.p_sumiu, s: 1.0, e: ease.inOut }, { t: c.v_dependia, s: 1.02, e: ease.inOut }, { t: c.v_fila, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q1 > 0.01 ? <g opacity={q1}><Blz x={530} y={720} k={C.text} kb={on(c.h_casa)} /><Tul x={270} y={582} s={0.98} k={on(c.h_flor)} /><Csh x={790} y={582} s={0.78} k={on(c.h_casa)} /></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><Blb x={215} y={500} s={1.45} k={on(c.t_bulbos)} /><Blb x={415} y={500} s={1.45} k={on(c.t_bulbos)} /><path d="M100 560 H530" {...LJ} stroke={C.muted} strokeWidth={14} /><Tt x={315} y={650} s={56} cor={on(c.t_florins)} o={0.3 + 0.7 * li(c.t_florins)}>1.100 florins</Tt><path d="M575 380 H645 M575 430 H645" {...LJ} stroke={C.text} strokeWidth={17} opacity={0.35 + 0.65 * li(c.t_florins + 0.6)} /><g opacity={0.35 + 0.65 * li(c.t_florins + 0.6)}><Csh x={810} y={560} s={1.25} k={on(c.t_florins + 0.6)} /></g><Tt x={810} y={650} s={56} cor={on(c.t_florins + 0.6)} o={0.35 + 0.65 * li(c.t_florins + 0.6)}>uma casa</Tt></g> : null}
            {q3 > 0.01 ? <g opacity={q3}>{FX.map((x, i) => <g key={x}><Gt x={x} y={660} s={2.1} cor={i === 4 && sum > 0.5 ? C.warn : Math.abs(bx - x) < 60 ? A.hex : C.text} d={i === 4 && sum > 0.5} />{i < 4 ? <rect x={x - 42} y={360 - 34 - i * 40} width={84} height={34 + i * 40} rx={8} {...LJ} stroke={bu > i - 0.4 ? A.hex : C.muted} strokeWidth={11} opacity={bu > i - 0.4 ? 1 : 0.35} /> : null}</g>)}<Cho y={668} /><Blb x={bx} y={446 - 26 * Math.abs(Math.sin(bu * Math.PI))} s={0.36} k={A.hex} /><Tt x={910} y={360} s={150} cor={C.warn} o={sum}>?</Tt></g> : null}
            {q4 > 0.01 ? <g opacity={q4}><Tul x={230} y={640} s={1.35} k={C.muted} /><path d="M310 330 Q380 260 430 270" {...LJ} stroke={C.muted} strokeWidth={11} strokeDasharray="20 18" /><path d="M326 236 L406 316 M406 236 L326 316" {...LJ} stroke={C.warn} strokeWidth={17} opacity={li(c.v_dependia)} /><Etq x={600} y={270} k={C.text} a="preço" sz={70} /><path d="M700 344 Q760 400 830 404" {...LJ} stroke={on(c.v_fila)} strokeWidth={15} opacity={0.3 + 0.7 * li(c.v_fila - 0.6)} /><Gt x={850} y={640} s={2.3} cor={on(c.v_fila - 0.6)} /><Cho y={648} /><Tt x={230} y={740} s={56} cor={C.muted}>a tulipa</Tt><Tt x={820} y={740} s={56} cor={on(c.v_fila - 0.6)}>o próximo</Tt></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={58} cor={C.text}>e o seu</Tt><Tt x={540} y={730} s={58} cor={C.text}>cliente?</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, blb - 0.12, 0.2))} size={58}>UMA FLOR, <G>UMA CASA</G></TituloFolha>
      <TituloFolha p={prog(t, blb + 0.13, 0.3) * (1 - prog(t, prx - 0.12, 0.2))} size={58}>HOLANDA, <G>1637</G></TituloFolha>
      <TituloFolha p={prog(t, prx + 0.13, 0.3) * (1 - prog(t, vir - 0.12, 0.2))} size={58}>VENDER <G>PARA O PRÓXIMO</G></TituloFolha>
      <TituloFolha p={prog(t, vir + 0.13, 0.3) * (1 - prog(t, X - 1.05, 0.2))} size={58}>PRESO <G>NA FILA</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · três contas ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const ini = seg("acao") + 0.3, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const ano = c.a_anos - 1.5, alu = c.a_alugar - 1.5, mor = c.a_moraria - 2.6, nao = c.a_moraria + 0.95, pro = c.a_fila + 0.7, fol = c.a_folha - 1.4, des = seg("desfecho") - 0.05, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, ano), q2 = w(ano, alu), q3 = w(alu, mor), q4 = w(mor, nao), q5 = w(nao, pro), q6 = w(pro, fol), q7 = w(fol, des), q8 = prog(t, des, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  const al = (k: number) => (li(k) > 0.5 ? C.warn : C.text);
  const an = prog(t, ano + 0.2, 1.6, ease.linear);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_revender, s: 1.0, e: ease.inOut }, { t: c.a_anos, s: 1.02, e: ease.inOut }, { t: c.a_alugar, s: 1.0, e: ease.inOut }, { t: c.a_predio, s: 1.02, e: ease.inOut }, { t: c.a_moraria, s: 1.0, e: ease.inOut }, { t: c.a_fila, s: 1.02, e: ease.inOut }, { t: c.a_folha, s: 1.0, e: ease.inOut }, { t: c.d_tulipa, s: 1.02, e: ease.inOut }, { t: c.d_morar, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><Csh x={270} y={640} s={1.35} k={C.text} /><Cho y={648} a={90} b={450} /><Etq x={720} y={300} k={on(c.a_revender)} a="revender" sz={43} />{[0, 1, 2].map((i) => <Nmr key={i} x={580 + i * 145} y={540} k={on(c.a_revender + 0.9 + i * 0.2)} a={`${i + 1}`} />)}</g> : null}
          {q2 > 0.01 ? <g opacity={q2}><path d="M130 640 H930" {...LJ} stroke={C.muted} strokeWidth={14} /><path d={`M130 640 H${130 + 800 * an}`} {...LJ} stroke={on(c.a_anos)} strokeWidth={22} />{[130, 530, 930].map((x) => <path key={x} d={`M${x} 612 V668`} {...LJ} stroke={C.text} strokeWidth={13} />)}<Tt x={165} y={745} s={54} cor={C.text}>hoje</Tt><Tt x={870} y={745} s={54} cor={on(c.a_anos)}>2 anos</Tt>{["parcela", "condomínio", "imposto"].map((a, i) => { const z = li(c.a_anos + 1.0 + i * 0.6); return <g key={a} opacity={0.35 + 0.65 * z}><Tt x={285} y={248 + i * 118} s={56} cor={z > 0.5 ? A.hex : C.text}>{a}</Tt><rect x={470} y={200 + i * 118} width={Math.max(20, (460 - i * 110) * (0.15 + 0.85 * z))} height={62} rx={10} {...LJ} stroke={z > 0.5 ? A.hex : C.muted} strokeWidth={13} fill={ESC} /></g>; })}</g> : null}
          {q3 > 0.01 ? <g opacity={q3}><Prd x={270} y={660} k={on(c.a_alugar)} n={li(c.a_predio) * 12} /><Cho y={668} a={90} b={450} /><g><rect x={520} y={470} width={180} height={190} rx={10} {...LJ} stroke={on(c.a_predio)} strokeWidth={15} fill={ESC} opacity={0.35 + 0.65 * li(c.a_predio)} /><rect x={770} y={300} width={180} height={360} rx={10} {...LJ} stroke={al(c.a_predio + 1.2)} strokeWidth={15} fill={ESC} opacity={0.35 + 0.65 * li(c.a_predio + 1.2)} /><path d="M500 668 H970" {...LJ} stroke={C.muted} strokeWidth={14} /><Tt x={610} y={745} s={52} cor={on(c.a_predio)}>aluguel</Tt><Tt x={860} y={745} s={52} cor={al(c.a_predio + 1.2)}>parcela</Tt></g></g> : null}
          {q4 > 0.01 ? <g opacity={q4}><Csh x={360} y={660} s={1.6} k={on(c.a_moraria)} /><Gt x={690} y={660} s={2.6} cor={C.text} /><Cho y={668} /><Tt x={850} y={330} s={210} cor={on(c.a_moraria)}>?</Tt></g> : null}
          {q5 > 0.01 ? <g opacity={q5}>{["esperar", "alugar", "morar"].map((a, i) => { const z = li(nao + 0.45 + i * 0.22); return <g key={a} opacity={0.4 + 0.6 * z}><Nmr x={230 + i * 300} y={230} r={66} k={z > 0.5 ? C.warn : C.text} /><Tt x={230 + i * 300} y={370} s={52} cor={C.text}>{a}</Tt></g>; })}{[230, 430, 630, 830].map((x, i) => <Gt key={x} x={x} y={690} s={2.0} cor={i === 3 ? C.warn : i === 2 ? A.hex : C.muted} d={i === 3} o={i === 3 ? li(c.a_fila) : 0.4 + 0.6 * li(c.a_fila - 1.2)} />)}<Cho y={698} /></g> : null}
          {q6 > 0.01 ? <g opacity={q6}><rect x={180} y={300} width={700} height={230} rx={30} {...LJ} stroke={C.text} strokeWidth={15} fill={ESC} /><Tt x={530} y={442} s={82} cor={C.text}>vai valorizar</Tt><path d={`M150 540 L${150 + 760 * prog(t, pro + 1.0, 0.3)} ${540 - 250 * prog(t, pro + 1.0, 0.3)}`} {...LJ} stroke={C.warn} strokeWidth={24} opacity={li(pro + 1.2)} /><Tt x={530} y={690} s={62} cor={al(pro + 1.3)} o={0.3 + 0.7 * li(pro + 1.3)}>não prometa</Tt></g> : null}
          {q7 > 0.01 ? <g opacity={q7}><rect x={230} y={130} width={600} height={600} rx={22} {...LJ} stroke={on(c.a_folha)} strokeWidth={16} fill={ESC} />{["2 anos", "aluguel", "morar"].map((a, i) => { const z = li(fol + 0.5 + i * 0.4); return <g key={a} opacity={0.35 + 0.65 * z}><Nmr x={330} y={250 + i * 180} r={50} k={z > 0.5 ? A.hex : C.text} a={`${i + 1}`} /><Tt x={590} y={272 + i * 180} s={66} cor={C.text}>{a}</Tt></g>; })}</g> : null}
          {q8 > 0.01 ? <g opacity={q8}><Tul x={240} y={650} s={1.5} k={on(c.d_tulipa) === A.hex ? C.warn : C.text} m={prog(t, c.d_tulipa - 0.3, 0.8, ease.inOut)} /><Csh x={690} y={650} s={1.65} k={on(c.d_morar)} /><Gt x={690} y={648} s={1.05} cor={on(c.d_morar)} /><Cho y={658} /></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, ano - 0.12, 0.2))} size={58}>COMPRAR <G>PARA REVENDER</G></TituloFolha>
      <TituloFolha p={prog(t, ano + 0.13, 0.3) * (1 - prog(t, alu - 0.12, 0.2))} size={58}>E SE <G>DEMORAR?</G></TituloFolha>
      <TituloFolha p={prog(t, alu + 0.13, 0.3) * (1 - prog(t, mor - 0.12, 0.2))} size={58}>E SE <G>ALUGAR?</G></TituloFolha>
      <TituloFolha p={prog(t, mor + 0.13, 0.3) * (1 - prog(t, nao - 0.12, 0.2))} size={58}>ELE <G>MORARIA ALI?</G></TituloFolha>
      <TituloFolha p={prog(t, nao + 0.13, 0.3) * (1 - prog(t, pro - 0.12, 0.2))} size={58}>TRÊS <G>VEZES NÃO?</G></TituloFolha>
      <TituloFolha p={prog(t, pro + 0.13, 0.3) * (1 - prog(t, fol - 0.12, 0.2))} size={58}>FALE <G>COM CALMA</G></TituloFolha>
      <TituloFolha p={prog(t, fol + 0.13, 0.3) * (1 - prog(t, des - 0.12, 0.2))} size={58}>ELE <G>DECIDE</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>CASA <G>NÃO É TULIPA</G></TituloFolha>
    </div>
  );
};
