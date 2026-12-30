import React from "react";
import { DS, C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0319-18 — "A biblioteca que afunda" (grade 19/03/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: prédio cheio de livros descendo no chão, aluno que conta para aluno, a mesma história em vários campi, carimbo de lenda, corte do solo com o prédio firme, repetição × fato, o metrô do corretor.
 * Folha 2 (mergulho): vai valorizar, três perguntas, página com data, ouvi dizer, preço da rua de hoje, estação que vem ou não vem, boato que volta para cobrar.
 * Prédio simplificado; desenho ilustrativo.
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
/** Biblioteca em elevação (w 440, chão em 0): `a` 0–1 quanto afundou; `lv` 0–1 livros acesos; `solo` desenha o corte do chão. */
export const Bib: React.FC<{ x: number; y: number; s?: number; a: number; lv?: number; cor?: string; solo?: boolean }> = ({ x, y, s = 1, a, lv = 0, cor = C.text, solo = true }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ}><g transform={`translate(0 ${96 * a})`}><path d="M-250 -430 L0 -520 L250 -430 Z" stroke={cor} strokeWidth={14} fill={ESC} /><rect x={-220} y={-430} width={440} height={430} stroke={cor} strokeWidth={14} fill={ESC} />{[0, 1, 2, 3].map((r) => <g key={r}><path d={`M-196 ${-334 + r * 100} H196`} stroke={C.muted} strokeWidth={8} />{Array.from({ length: 13 }, (_, i) => { const h = 44 + ((i * 17 + r * 11) % 26), on = lv > 0.5 && (i + r) % 3 === 0; return <rect key={i} x={-184 + i * 29} y={-340 + r * 100 - h} width={18} height={h} rx={2} stroke={on ? A.hex : C.muted} strokeWidth={5} fill={on ? aa(0.45) : "none"} />; })}</g>)}</g>{solo ? <g><rect x={-380} y={0} width={760} height={130} fill={DS.cor.fundo.superficie} stroke="none" /><path d="M-380 0 H380" stroke={C.text} strokeWidth={13} />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-352 + i * 62} 62 l24 -26`} stroke={C.muted} strokeWidth={8} />)}</g> : null}</g>;
/** Balão (centro em 0): `l` lado do bico. */
const Fal: React.FC<{ x: number; y: number; w: number; h: number; k: string; l?: number; children?: React.ReactNode }> = ({ x, y, w, h, k, l = -1, children }) => <g transform={`translate(${x} ${y})`}><path d={`M${-w / 2 + 28} ${-h / 2} H${w / 2 - 28} Q${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + 28} V${h / 2 - 28} Q${w / 2} ${h / 2} ${w / 2 - 28} ${h / 2} H${l * w * 0.2 + 30} L${l * w * 0.2 + l * 14} ${h / 2 + 52} L${l * w * 0.2 - 30} ${h / 2} H${-w / 2 + 28} Q${-w / 2} ${h / 2} ${-w / 2} ${h / 2 - 28} V${-h / 2 + 28} Q${-w / 2} ${-h / 2} ${-w / 2 + 28} ${-h / 2} Z`} {...LJ} stroke={k} strokeWidth={13} fill={ESC} />{children}</g>;
/** Biblioteca afundando em miniatura, para dentro de balão. */
const Mini: React.FC<{ y?: number; k: string }> = ({ y = 0, k }) => <g transform={`translate(0 ${y})`} {...LJ} stroke={k} strokeWidth={10}><path d="M-64 -20 L0 -52 L64 -20 V34 H-64 Z M-26 -8 V34 M26 -8 V34 M-100 34 H100" /></g>;
/** Trem de frente e trilho (~200 × 220, centro em 0). */
const Trm: React.FC<{ x: number; y: number; s?: number; k: string; tr?: boolean }> = ({ x, y, s = 1, k, tr }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={14} strokeDasharray={tr ? "26 18" : undefined}><path d="M-90 -60 Q-90 -120 -30 -120 H30 Q90 -120 90 -60 V70 H-90 Z M-60 -64 H60 V0 H-60 Z M-60 70 L-96 118 M60 70 L96 118" fill={ESC} /><circle cx={-50} cy={36} r={11} /><circle cx={50} cy={36} r={11} /></g>;
/** Casa da rua com etiqueta (base em 0). */
const Lar: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={13}><path d="M-104 0 V-140 L0 -226 L104 -140 V0 Z M-26 0 V-76 H26 V0" fill={ESC} /></g>;

/* ------------------------------------------------ 1 · a lenda ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0, X = seg("acao") + 0.3;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 1.05, 0.2);
  const alu = seg("aluno") - 0.05, var_ = c.t_varias - 0.85, len = seg("lenda") - 0.05, geo = c.p_geologos - 1.4, vir = seg("virada") - 0.05, met = c.v_metro - 1.45, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(-0.5, alu), q2 = w(alu, var_), q3 = w(var_, len), q4 = w(len, geo), q5 = w(geo, vir), q6 = w(vir, met), q7 = prog(t, met, 0.25);
  const af = prog(t, 0.5, 3.4, ease.inOut), at = (i: number) => (i === 0 ? c.t_aluno : i === 1 ? c.t_outro : c.t_outro + 0.7);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.03 }, { t: c.h_biblioteca, s: 1.0, e: ease.inOut }, { t: c.h_livros, s: 1.02, e: ease.inOut }, { t: c.t_aluno, s: 1.0, e: ease.inOut }, { t: c.t_outro, s: 1.02, e: ease.inOut }, { t: c.t_varias, s: 1.0, e: ease.inOut }, { t: c.p_lenda, s: 1.02, e: ease.inOut }, { t: c.p_geologos, s: 1.0, e: ease.inOut }, { t: c.p_firme, s: 1.02, e: ease.inOut }, { t: c.v_fato, s: 1.0, e: ease.inOut }, { t: c.v_metro, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q1 > 0.01 ? <g opacity={q1}><Bib x={510} y={610} a={af} lv={li(c.h_livros)} cor={li(c.h_livros) > 0.5 ? C.warn : C.text} /><path d="M880 300 V520 M846 482 L880 520 L914 482" {...LJ} stroke={C.warn} strokeWidth={18} opacity={0.35 + 0.65 * af} /></g> : null}
            {q2 > 0.01 ? <g opacity={q2}>{[0, 1, 2].map((i) => { const on = li(at(i)), k = on > 0.5 ? A.hex : C.text; return <g key={i} opacity={0.35 + 0.65 * on}><Gt x={215 + i * 318} y={690} s={2.5} cor={k} /><Fal x={215 + i * 318} y={245} w={272} h={200} k={k}><Mini y={8} k={k} /></Fal>{i < 2 ? <path d={`M${318 + i * 318} 580 h112 m-34 -30 l34 30 l-34 30`} {...LJ} stroke={li(at(i + 1)) > 0.5 ? A.hex : C.muted} strokeWidth={14} /> : null}</g>; })}</g> : null}
            {q3 > 0.01 ? <g opacity={q3}>{([[230, 330], [540, 330], [850, 330], [385, 640], [695, 640]] as [number, number][]).map(([a, b], i) => <g key={i} opacity={0.35 + 0.65 * li(c.t_varias - 0.35 + i * 0.16)}><Bib x={a} y={b} s={0.42} a={0.9} cor={li(c.t_varias - 0.35 + i * 0.16) > 0.5 ? A.hex : C.text} solo={false} /><path d={`M${a - 134} ${b + 4} H${a + 134}`} {...LJ} stroke={C.text} strokeWidth={11} /></g>)}<Tt x={540} y={760} s={58} cor={C.text}>a mesma história</Tt></g> : null}
            {q4 > 0.01 ? <g opacity={q4}><Bib x={540} y={650} a={0.6} cor={C.muted} />{li(c.p_lenda) > 0.03 ? <g transform={`translate(540 380) rotate(-8) scale(${1.4 - 0.4 * li(c.p_lenda)})`} opacity={li(c.p_lenda)}><rect x={-270} y={-105} width={540} height={210} rx={26} {...LJ} stroke={C.warn} strokeWidth={18} fill={DS.cor.fundo.preto} /><Tt x={0} y={52} s={150} cor={C.warn}>LENDA</Tt></g> : null}</g> : null}
            {q5 > 0.01 ? <g opacity={q5}><Bib x={420} y={510} s={0.86} a={0} cor={li(c.p_firme) > 0.5 ? A.hex : C.text} solo={false} /><path d="M100 516 H960 M100 610 H960 M100 696 H960" {...LJ} stroke={C.muted} strokeWidth={10} /><path d="M100 514 H960" {...LJ} stroke={li(c.p_firme) > 0.5 ? A.hex : C.text} strokeWidth={18} />{[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={150 + i * 104} cy={564} r={9} fill={C.muted} />)}<g opacity={0.4 + 0.6 * li(c.p_geologos)}><Gt x={800} y={502} s={2.3} cor={li(c.p_geologos) > 0.5 ? A.hex : C.text} /><path d="M900 330 V676 M868 330 H932 M886 590 l28 24 M886 640 l28 24" {...LJ} stroke={li(c.p_geologos) > 0.5 ? A.hex : C.text} strokeWidth={14} /></g><Tt x={420} y={772} s={62} cor={A.hex} o={li(c.p_firme)}>o prédio está firme</Tt></g> : null}
            {q6 > 0.01 ? <g opacity={q6}>{[0, 1, 2].map((i) => <Fal key={i} x={255} y={165 + i * 212} w={330} h={146} k={li(vir + 0.4 + i * 0.25) > 0.5 ? C.text : C.muted}><Mini y={6} k={li(vir + 0.4 + i * 0.25) > 0.5 ? C.text : C.muted} /></Fal>)}<g {...LJ} stroke={li(c.v_fato) > 0.5 ? C.warn : C.text} strokeWidth={18}><path d="M490 330 H610 M490 400 H610" /><path d="M592 268 L508 462" opacity={li(c.v_fato)} /></g><g opacity={0.4 + 0.6 * li(c.v_fato)}><rect x={680} y={170} width={270} height={390} rx={22} {...LJ} stroke={li(c.v_fato) > 0.5 ? A.hex : C.text} strokeWidth={14} fill={ESC} /><Tt x={815} y={296} s={84} cor={li(c.v_fato) > 0.5 ? A.hex : C.text}>fato</Tt><path d="M730 370 H900 M730 430 H900 M730 490 H840" {...LJ} stroke={C.muted} strokeWidth={13} /></g></g> : null}
            {q7 > 0.01 ? <g opacity={q7}><Gt x={250} y={700} s={2.7} cor={A.hex} /><Fal x={420} y={245} w={640} h={230} k={li(c.v_metro) > 0.5 ? C.warn : C.text} l={-1}><Tt x={0} y={-14} s={62} cor={C.text}>vai sair um</Tt><Tt x={0} y={72} s={76} cor={li(c.v_metro) > 0.5 ? C.warn : C.text}>metrô aqui</Tt></Fal><g opacity={0.35 + 0.65 * li(c.v_metro)}><Trm x={740} y={570} s={1.15} k={li(c.v_metro) > 0.5 ? C.warn : C.muted} tr /></g></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={60} cor={C.text}>e a sua</Tt><Tt x={540} y={730} s={60} cor={C.text}>lenda?</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, alu - 0.12, 0.2))} size={58}>ELA ESTÁ <G>AFUNDANDO?</G></TituloFolha>
      <TituloFolha p={prog(t, alu + 0.13, 0.3) * (1 - prog(t, var_ - 0.12, 0.2))} size={58}>UM CONTA <G>PARA O OUTRO</G></TituloFolha>
      <TituloFolha p={prog(t, var_ + 0.13, 0.3) * (1 - prog(t, len - 0.12, 0.2))} size={58}>EM VÁRIAS <G>UNIVERSIDADES</G></TituloFolha>
      <TituloFolha p={prog(t, len + 0.13, 0.3) * (1 - prog(t, geo - 0.12, 0.2))} size={58}>SÓ QUE <G>É LENDA</G></TituloFolha>
      <TituloFolha p={prog(t, geo + 0.13, 0.3) * (1 - prog(t, vir - 0.12, 0.2))} size={58}>INDIANA, <G>ESTADOS UNIDOS</G></TituloFolha>
      <TituloFolha p={prog(t, vir + 0.13, 0.3) * (1 - prog(t, met - 0.12, 0.2))} size={58}>REPETIR <G>NÃO PROVA</G></TituloFolha>
      <TituloFolha p={prog(t, met + 0.13, 0.3) * (1 - prog(t, X - 1.05, 0.2))} size={58}>A LENDA <G>DO CORRETOR</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · o bairro ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const ini = seg("acao") - 0.1, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const tre = c.a_anunciou - 0.75, pag = c.a_pagina - 0.6, ouv = c.a_confirmei - 2.9, pre = c.a_preco - 0.55, est = c.a_estacao - 0.95, des = seg("desfecho") - 0.05, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, tre), q2 = w(tre, pag), q3 = w(pag, ouv), q4 = w(ouv, pre), q5 = w(pre, est), q6 = w(est, des), q7 = prog(t, des, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  const vol = prog(t, c.d_cobrar - 1.9, 0.9, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_valorizar, s: 1.0, e: ease.inOut }, { t: c.a_anunciou, s: 1.02, e: ease.inOut }, { t: c.a_projeto, s: 1.0, e: ease.inOut }, { t: c.a_contrato, s: 1.02, e: ease.inOut }, { t: c.a_pagina, s: 1.0, e: ease.inOut }, { t: c.a_confirmei, s: 1.02, e: ease.inOut }, { t: c.a_preco, s: 1.0, e: ease.inOut }, { t: c.a_estacao, s: 1.02, e: ease.inOut }, { t: c.a_enganado, s: 1.0, e: ease.inOut }, { t: c.d_boato, s: 1.02, e: ease.inOut }, { t: c.d_cobrar, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><Lar x={230} y={650} s={1.1} k={C.text} /><Lar x={470} y={650} s={1.1} k={C.text} /><path d="M130 650 H950" {...LJ} stroke={C.text} strokeWidth={13} /><path d={`M150 330 L${150 + 700 * prog(t, c.a_valorizar - 0.9, 0.9)} ${330 - 210 * prog(t, c.a_valorizar - 0.9, 0.9)}`} {...LJ} stroke={li(c.a_valorizar) > 0.5 ? C.warn : C.text} strokeWidth={18} strokeDasharray="34 24" /><circle cx={800} cy={420} r={110} {...LJ} stroke={li(c.a_valorizar) > 0.5 ? C.warn : C.text} strokeWidth={15} fill={ESC} /><Tt x={800} y={472} s={150} cor={li(c.a_valorizar) > 0.5 ? C.warn : C.text}>?</Tt><Tt x={540} y={752} s={62} cor={li(c.a_valorizar) > 0.5 ? C.warn : C.text}>vai valorizar</Tt></g> : null}
          {q2 > 0.01 ? <g opacity={q2}>{([["quem", "anunciou?", c.a_anunciou], ["projeto", "com data?", c.a_projeto], ["obra", "com contrato?", c.a_contrato]] as [string, string, number][]).map(([a, b, k], i) => { const on = li(k) > 0.5, z = on ? A.hex : C.text; return <g key={b} transform={`translate(110 ${90 + i * 232})`} opacity={0.4 + 0.6 * li(k)}><rect width={850} height={200} rx={26} {...LJ} stroke={z} strokeWidth={14} fill={ESC} /><circle cx={125} cy={100} r={58} {...LJ} stroke={z} strokeWidth={12} /><Tt x={125} y={126} s={74} cor={z}>{String(i + 1)}</Tt><Tt x={530} y={86} s={54} cor={C.text}>{a}</Tt><Tt x={530} y={158} s={68} cor={z}>{b}</Tt></g>; })}</g> : null}
          {q3 > 0.01 ? <g opacity={q3}><rect x={150} y={100} width={600} height={600} rx={26} {...LJ} stroke={li(c.a_pagina) > 0.5 ? A.hex : C.text} strokeWidth={15} fill={ESC} /><path d="M150 200 H750" {...LJ} stroke={li(c.a_pagina) > 0.5 ? A.hex : C.text} strokeWidth={12} />{[0, 1, 2].map((i) => <circle key={i} cx={200 + i * 44} cy={150} r={13} fill={C.muted} />)}<Trm x={450} y={370} s={0.95} k={li(c.a_pagina) > 0.5 ? A.hex : C.text} /><path d="M220 560 H680 M220 620 H520" {...LJ} stroke={C.muted} strokeWidth={14} /><g opacity={0.3 + 0.7 * li(c.a_pagina + 1.3)}><rect x={620} y={500} width={330} height={210} rx={22} {...LJ} stroke={li(c.a_pagina + 1.3) > 0.5 ? A.hex : C.text} strokeWidth={14} fill={DS.cor.fundo.preto} /><Tt x={785} y={578} s={46} cor={C.text}>visto em</Tt><Tt x={785} y={664} s={76} cor={A.hex}>19/03</Tt></g></g> : null}
          {q4 > 0.01 ? <g opacity={q4}><Gt x={270} y={740} s={2.7} cor={A.hex} /><Gt x={810} y={740} s={2.7} cor={C.muted} /><Fal x={530} y={240} w={820} h={270} k={li(c.a_confirmei - 0.9) > 0.5 ? A.hex : C.text}><Tt x={0} y={-20} s={78} cor={C.text}>ouvi dizer,</Tt><Tt x={0} y={82} s={78} cor={li(c.a_confirmei) > 0.5 ? A.hex : C.text}>não confirmei</Tt></Fal></g> : null}
          {q5 > 0.01 ? <g opacity={q5}>{[215, 535, 855].map((x, i) => <g key={x}><Lar x={x} y={600} s={1.22} k={i === 1 && li(c.a_preco) > 0.5 ? A.hex : C.text} /></g>)}<path d="M90 600 H965" {...LJ} stroke={C.text} strokeWidth={13} /><g transform="translate(535 215)" opacity={0.4 + 0.6 * li(c.a_preco)}><path d="M-150 -78 H110 L176 0 L110 78 H-150 Z" {...LJ} stroke={li(c.a_preco) > 0.5 ? A.hex : C.text} strokeWidth={15} fill={ESC} /><circle cx={112} cy={0} r={12} fill={C.text} /><Tt x={-26} y={26} s={78} cor={li(c.a_preco) > 0.5 ? A.hex : C.text}>hoje</Tt></g><Tt x={535} y={725} s={60} cor={C.text} o={li(c.a_preco + 0.6)}>o que já existe na rua</Tt></g> : null}
          {q6 > 0.01 ? <g opacity={q6}><path d="M540 110 V740" {...LJ} stroke={C.muted} strokeWidth={9} /><Trm x={300} y={330} s={1.35} k={li(c.a_estacao) > 0.5 ? A.hex : C.text} /><Tt x={300} y={600} s={64} cor={C.text}>veio?</Tt><Tt x={300} y={690} s={62} cor={A.hex} o={li(c.a_estacao + 0.9)}>lucro dele</Tt><g opacity={0.35 + 0.65 * li(c.a_enganado - 1.2)}><Trm x={780} y={330} s={1.35} k={C.muted} tr /><Tt x={780} y={600} s={64} cor={C.text}>não veio?</Tt><Tt x={780} y={690} s={62} cor={A.hex} o={li(c.a_enganado)}>tudo certo</Tt></g></g> : null}
          {q7 > 0.01 ? <g opacity={q7}>{([[250, 170], [560, 130], [840, 215], [360, 390], [700, 420]] as [number, number][]).map(([x, y], i) => { const k = vol > 0.5 ? C.warn : li(c.d_boato + 0.1 + i * 0.12) > 0.5 ? A.hex : C.text, z = 1 - vol; return <g key={i} transform={`translate(${540 + (x - 540) * (0.72 + 0.28 * z)} ${330 + (y - 330) * (0.72 + 0.28 * z)}) scale(${0.9 - 0.14 * vol})`}><Fal x={0} y={0} w={250} h={150} k={k}><Tt x={0} y={24} s={50} cor={k}>{["metrô", "dizem", "vai subir", "escola", "parque"][i]}</Tt></Fal></g>; })}<Gt x={540} y={740} s={1.9} cor={vol > 0.5 ? C.warn : C.text} /><g opacity={li(c.d_cobrar)}><path d="M200 700 Q120 560 220 470 M220 470 l-52 14 M220 470 l8 54" {...LJ} stroke={C.warn} strokeWidth={16} /><Tt x={770} y={700} s={52} cor={C.warn}>1 ano depois</Tt></g></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, tre - 0.12, 0.2))} size={58}>ANTES <G>DE DIZER ISTO</G></TituloFolha>
      <TituloFolha p={prog(t, tre + 0.13, 0.3) * (1 - prog(t, pag - 0.12, 0.2))} size={58}>TRÊS <G>PERGUNTAS</G></TituloFolha>
      <TituloFolha p={prog(t, pag + 0.13, 0.3) * (1 - prog(t, ouv - 0.12, 0.2))} size={58}>ACHOU? <G>MANDE A PÁGINA</G></TituloFolha>
      <TituloFolha p={prog(t, ouv + 0.13, 0.3) * (1 - prog(t, pre - 0.12, 0.2))} size={58}>NÃO ACHOU? <G>CONTE</G></TituloFolha>
      <TituloFolha p={prog(t, pre + 0.13, 0.3) * (1 - prog(t, est - 0.12, 0.2))} size={58}>O PREÇO <G>É DE HOJE</G></TituloFolha>
      <TituloFolha p={prog(t, est + 0.13, 0.3) * (1 - prog(t, des - 0.12, 0.2))} size={58}>E A <G>ESTAÇÃO?</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>BOATO <G>VOLTA</G></TituloFolha>
    </div>
  );
};
