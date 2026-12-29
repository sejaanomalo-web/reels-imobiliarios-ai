import React from "react";
import { C, DS, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0216-18 — "Por que o orelhão parece um ovo" (grade 16/02/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: a concha e o ovo, a calçada de 1971, a cabine que virava forno, o telefone aberto ao barulho e a curva que joga o som para fora.
 * Folha 2 (mergulho): a pergunta da entrada no portão e na sala, a conversa no carro e a concha sobre os dois. Desenho simplificado.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Orelhão de frente (~360 × 560, pé em 0): `cor` da concha, `p` 0–1 desenho, `tel` aparelho. */
export const Ore: React.FC<{ cor?: string; f?: string; tel?: boolean }> = ({ cor = C.text, f = ESC, tel = true }) => <g {...LJ}><path d="M-14 0 V-300 H14 V0 M-60 0 H60" stroke={C.muted} strokeWidth={9} fill={ESC} /><path d="M-150 -236 C-214 -400 -122 -560 0 -560 C122 -560 214 -400 150 -236 Q0 -196 -150 -236 Z" stroke={cor} strokeWidth={13} fill={f} /><path d="M-108 -248 C-148 -370 -84 -478 0 -478 C84 -478 148 -370 108 -248 Q0 -222 -108 -248 Z" stroke={cor} strokeWidth={9} fill={ESC} />{tel ? <g><rect x={-46} y={-400} width={92} height={128} rx={12} stroke={C.text} strokeWidth={8} fill={ESC} /><path d="M-22 -376 H22 M-22 -346 H22 M-22 -316 H22" stroke={C.muted} strokeWidth={8} /></g> : null}</g>;
/** Pessoa em linha (~100 de altura, pés em 0): `fone` na mão. */
const Gt: React.FC<{ x: number; y: number; s?: number; cor?: string; fone?: boolean }> = ({ x, y, s = 1, cor = C.text, fone = false }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={9}><circle cy={-86} r={14} fill={ESC} /><path d={fone ? "M0 -70 V-34 L-16 0 M0 -34 L16 0 M-20 -46 L0 -60 L22 -76" : "M0 -70 V-34 L-16 0 M0 -34 L16 0 M-20 -46 L0 -60 L20 -46"} /></g>;
/** Ondas de barulho apontando para a direita (d=1) ou esquerda (d=-1). */
const Ond: React.FC<{ x: number; y: number; d: number; cor: string; t: number; r?: number }> = ({ x, y, d, cor, t, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r})`}>{[0, 1, 2].map((i) => { const k = (t * 0.9 + i / 3) % 1; return <path key={i} d={`M${d * 90 * k} -34 q${d * 22} 34 0 68`} {...LJ} stroke={cor} strokeWidth={9} opacity={Math.sin(Math.PI * k)} />; })}</g>;
/** Balão de fala com duas linhas (~470 × 170, ponta embaixo em `px`). */
const Bal: React.FC<{ x: number; y: number; a: string; b: string; cor: string; px?: number }> = ({ x, y, a, b, cor, px = -150 }) => <g transform={`translate(${x} ${y})`}><path d={`M-250 -90 H250 V80 H${px + 60} L${px} 128 V80 H-250 Z`} {...LJ} stroke={cor} strokeWidth={10} fill={ESC} /><Tt x={0} y={-20} s={50} cor={C.text}>{a}</Tt><Tt x={0} y={44} s={50} cor={cor}>{b}</Tt></g>;

/* ------------------------------------------------ 1 · o orelhão ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, X = c.a_entrada - 2.4;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 1.05, 0.2);
  const te = c.t_brasil - 0.4, fo = c.p_forno - 1.1, cu = c.p_curva - 1.0, co = c.v_conversa - 1.1, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const s1 = w(-0.4, te), s2 = w(te, fo), s3 = w(fo, cu), s4 = w(cu, co), s5 = prog(t, co, 0.25);
  const ovo = prog(t, c.h_ovo - 0.4, 0.5);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.04 }, { t: c.h_orelhao, s: 1.0, e: ease.inOut }, { t: c.h_ovo, s: 1.02, e: ease.inOut }, { t: c.t_brasil, s: 1.0, e: ease.inOut }, { t: c.t_arquiteta, s: 1.02, e: ease.inOut }, { t: c.t_calcada, s: 1.0, e: ease.inOut }, { t: c.p_forno, s: 1.02, e: ease.inOut }, { t: c.p_barulho, s: 1.0, e: ease.inOut }, { t: c.p_curva, s: 1.02, e: ease.inOut }, { t: c.p_fora, s: 1.0, e: ease.inOut }, { t: c.v_conversa, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {s1 > 0.01 ? <g opacity={s1}><path d="M90 760 H990" {...LJ} stroke={C.muted} strokeWidth={8} /><g transform={`translate(${540 - 190 * ovo} 760)`}><Ore /></g><g opacity={ovo} transform="translate(750 400)"><path d="M0 -190 C100 -190 158 -40 158 40 C158 130 90 184 0 184 C-90 184 -158 130 -158 40 C-158 -40 -100 -190 0 -190 Z" {...LJ} stroke={A.hex} strokeWidth={13} fill={DS.cor.acento.deep} /></g></g> : null}
            {s2 > 0.01 ? <g opacity={s2}><path d="M90 760 H990" {...LJ} stroke={C.text} strokeWidth={9} /><path d="M90 790 H990" {...LJ} stroke={C.muted} strokeWidth={7} strokeDasharray="40 26" /><Tt x={250} y={300} s={92} cor={A.hex}>1971</Tt><Tt x={250} y={364} s={46} cor={C.text}>Brasil</Tt><Gt x={540} y={756} s={2.5} fone /><g opacity={prog(t, c.t_calcada - 1.6, 0.3)}><Ond x={300} y={560} d={1} cor={C.warn} t={t} /><Ond x={780} y={560} d={-1} cor={C.warn} t={t} /></g><path d="M400 440 Q540 300 680 440" {...LJ} stroke={A.hex} strokeWidth={11} strokeDasharray="22 18" opacity={prog(t, c.t_arquiteta - 0.2, 0.4)} /></g> : null}
            {s3 > 0.01 ? <g opacity={s3}><path d="M90 700 H990" {...LJ} stroke={C.muted} strokeWidth={8} /><rect x={180} y={330} width={220} height={370} rx={12} {...LJ} stroke={C.warn} strokeWidth={11} fill={ESC} /><path d="M180 390 H400" {...LJ} stroke={C.warn} strokeWidth={8} /><Gt x={290} y={694} s={2.2} fone />{[0, 1, 2].map((i) => <path key={i} d={`M${226 + i * 64} 306 q-16 -20 0 -38 q16 -18 0 -38`} {...LJ} stroke={C.warn} strokeWidth={9} opacity={0.5 + 0.5 * Math.sin(t * 5 + i)} />)}<Tt x={290} y={764} s={52} cor={C.warn}>forno</Tt><g opacity={0.25 + 0.75 * prog(t, c.p_barulho - 1.4, 0.25)}><path d="M770 700 V430" {...LJ} stroke={C.text} strokeWidth={11} /><rect x={728} y={350} width={84} height={120} rx={12} {...LJ} stroke={C.text} strokeWidth={10} fill={ESC} /><Gt x={690} y={694} s={2.2} fone /><Ond x={530} y={520} d={1} cor={C.warn} t={t} /><Ond x={960} y={520} d={-1} cor={C.warn} t={t} /><Tt x={760} y={764} s={52} cor={C.warn}>barulho</Tt></g></g> : null}
            {s4 > 0.01 ? <g opacity={s4}><path d="M90 760 H990" {...LJ} stroke={C.muted} strokeWidth={8} /><g transform="translate(540 760)"><Ore cor={A.hex} f={DS.cor.acento.deep} /></g>{[-1, 1].map((d) => <g key={d}><Ond x={540 + d * 400} y={330} d={-d} cor={C.warn} t={t} /><g opacity={prog(t, c.p_curva - 0.1, 0.3)}><path d={`M${540 + d * 214} 360 Q${540 + d * 300} 420 ${540 + d * 330} 560 M${540 + d * 296} 536 L${540 + d * 332} 566 L${540 + d * 356} 526`} {...LJ} stroke={A.hex} strokeWidth={11} strokeDashoffset={0} /></g></g>)}<Tt x={210} y={660} s={48} cor={A.hex} o={prog(t, c.p_fora - 0.5, 0.25)}>para fora</Tt><Tt x={870} y={660} s={48} cor={A.hex} o={prog(t, c.p_fora - 0.5, 0.25)}>para fora</Tt></g> : null}
            {s5 > 0.01 ? <g opacity={s5}><path d="M90 760 H990" {...LJ} stroke={C.muted} strokeWidth={8} /><g transform="translate(540 760)"><Ore cor={A.hex} tel={false} /></g><Gt x={540} y={756} s={3.6} fone />{[150, 250, 830, 930].map((x, i) => <Gt key={x} x={x + 14 * Math.sin(t * 0.8 + i)} y={756} s={2.0} cor={C.muted} />)}</g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={688} s={56} cor={C.text}>a entrada</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, te - 0.12, 0.2))} size={58}>PARECE <G>UM OVO</G></TituloFolha>
      <TituloFolha p={prog(t, te + 0.13, 0.3) * (1 - prog(t, fo - 0.12, 0.2))} size={58}>TELEFONE <G>NA CALÇADA</G></TituloFolha>
      <TituloFolha p={prog(t, fo + 0.13, 0.3) * (1 - prog(t, cu - 0.12, 0.2))} size={58}>FECHADA <G>OU ABERTA?</G></TituloFolha>
      <TituloFolha p={prog(t, cu + 0.13, 0.3) * (1 - prog(t, co - 0.12, 0.2))} size={58}>A CURVA <G>DO OVO</G></TituloFolha>
      <TituloFolha p={prog(t, co + 0.13, 0.3) * (1 - prog(t, X - 1.0, 0.2))} size={58}>UMA CONVERSA <G>SUA</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · a pergunta ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_entrada - 2.85, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const sa = c.a_dono - 0.9, ca = c.a_lugar - 1.4, des = c.d_dinheiro - 0.9, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, sa), q2 = w(sa, ca), q3 = w(ca, des), q4 = prog(t, des, 0.25), por = t > c.a_porteiro - 0.4, chu = prog(t, c.a_chuta - 0.4, 0.25), con = prog(t, c.a_carro - 0.6, 0.5);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_entrada, s: 1.0, e: ease.inOut }, { t: c.a_porteiro, s: 1.02, e: ease.inOut }, { t: c.a_dono, s: 1.0, e: ease.inOut }, { t: c.a_chuta, s: 1.02, e: ease.inOut }, { t: c.a_lugar, s: 1.0, e: ease.inOut }, { t: c.a_carro, s: 1.02, e: ease.inOut }, { t: c.a_antes, s: 1.0, e: ease.inOut }, { t: c.d_dinheiro, s: 1.02, e: ease.inOut }, { t: c.d_cabine, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 || q2 > 0.01 ? <g opacity={Math.max(q1, q2)}><path d="M90 760 H990" {...LJ} stroke={C.text} strokeWidth={9} /><Bal x={390} y={330} a="quanto você tem" b="de entrada?" cor={A.hex} px={-120} /><Gt x={270} y={756} s={2.6} cor={A.hex} /><Gt x={480} y={756} s={2.6} /></g> : null}
          {q1 > 0.01 ? <g opacity={q1}><rect x={740} y={380} width={210} height={380} rx={8} {...LJ} stroke={por ? C.warn : C.muted} strokeWidth={10} fill={ESC} /><path d="M716 380 H974" {...LJ} stroke={por ? C.warn : C.muted} strokeWidth={14} /><path d="M740 610 H950" {...LJ} stroke={por ? C.warn : C.muted} strokeWidth={9} /><g transform="translate(845 606)" {...LJ} stroke={por ? C.warn : C.muted} strokeWidth={12}><circle cy={-112} r={38} fill={ESC} /><path d="M-62 0 Q-62 -62 0 -62 Q62 -62 62 0" /></g>{por ? <Ond x={620} y={520} d={1} cor={C.warn} t={t} /> : null}<Tt x={845} y={708} s={44} cor={por ? C.warn : C.muted}>porteiro</Tt></g> : null}
          {q2 > 0.01 ? <g opacity={q2}><path d="M690 760 V620 H950 V760 M690 680 H950" {...LJ} stroke={C.muted} strokeWidth={10} fill={ESC} /><g transform="translate(820 620)" {...LJ} stroke={C.warn} strokeWidth={12}><circle cy={-120} r={38} fill={ESC} /><path d="M-62 0 Q-62 -70 0 -70 Q62 -70 62 0" /></g><Tt x={820} y={734} s={44} cor={C.warn}>dono</Tt><g opacity={chu}><path d="M662 226 H950 V350 H760 L716 392 V350 H662 Z" {...LJ} stroke={C.warn} strokeWidth={10} fill={ESC} /><Tt x={806} y={306} s={46} cor={C.warn}>uns 50…?</Tt></g></g> : null}
          {q3 > 0.01 ? <g opacity={q3}><path d="M90 720 H990" {...LJ} stroke={C.text} strokeWidth={9} /><g transform="translate(540 716) scale(1.9)" {...LJ} strokeWidth={7} stroke={C.text}><path d="M-200 -30 V-92 Q-200 -110 -176 -114 L-128 -122 L-78 -206 H66 L130 -122 L184 -108 Q204 -102 204 -84 V-30 Z" fill={ESC} /><path d="M-104 -122 L-64 -190 H-8 V-122 Z M12 -122 V-190 H56 L104 -122 Z" stroke={C.muted} strokeWidth={5} /><g stroke={A.hex} strokeWidth={7}><circle cx={-42} cy={-156} r={14} fill={ESC} /><path d="M-66 -122 Q-64 -138 -42 -138 Q-20 -138 -18 -122" /><circle cx={42} cy={-156} r={14} fill={ESC} /><path d="M20 -122 Q22 -138 42 -138 Q62 -138 66 -122" /></g><circle cx={-112} cy={-28} r={34} fill={ESC} /><circle cx={118} cy={-28} r={34} fill={ESC} /></g><path d="M110 520 C110 200 300 130 540 130 C780 130 970 200 970 520" {...LJ} stroke={A.hex} strokeWidth={13} strokeDasharray={1500} strokeDashoffset={1500 * (1 - con)} /><Tt x={540} y={262} s={52} cor={A.hex} o={prog(t, c.a_antes - 0.6, 0.25)}>diga o motivo antes</Tt></g> : null}
          {q4 > 0.01 ? <g opacity={q4}><path d="M90 760 H990" {...LJ} stroke={C.muted} strokeWidth={8} /><g transform="translate(540 760) scale(1.12)"><Ore cor={A.hex} f={DS.cor.acento.deep} tel={false} /></g><Gt x={446} y={756} s={3.1} cor={A.hex} /><Gt x={640} y={756} s={3.1} />{[190, 890].map((x) => <g key={x} opacity={prog(t, c.d_cabine - 0.6, 0.25)}><circle cx={x} cy={420} r={62} {...LJ} stroke={A.hex} strokeWidth={10} fill={ESC} /><Tt x={x} y={438} s={54} cor={A.hex}>R$</Tt></g>)}</g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, sa - 0.12, 0.2))} size={58}>A PERGUNTA <G>NO PORTÃO</G></TituloFolha>
      <TituloFolha p={prog(t, sa + 0.13, 0.3) * (1 - prog(t, ca - 0.12, 0.2))} size={58}>COM O DONO <G>DO LADO</G></TituloFolha>
      <TituloFolha p={prog(t, ca + 0.13, 0.3) * (1 - prog(t, des - 0.12, 0.2))} size={58}>UM LUGAR <G>SÓ DE VOCÊS</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>DINHEIRO <G>PEDE CABINE</G></TituloFolha>
    </div>
  );
};
