import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0419-18 — "O bebê que foi pelo correio" (grade 19/04/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: bebê com selo; casa em Ohio; etiqueta com oito meses e quinze centavos; rota até a avó; carteiro conhecido; estranho não.
 * Folha 2 (mergulho): a chave; a casa da mãe; guardada, quem pega, aviso; três linhas na saída; colega apresentado; sem falhar; silêncio no telefone; chave de mão em mão.
 * Desenhos ilustrativos, fora de escala. Fontes na Parte A do roteiro.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Pessoa (base em 0). */
const Gt: React.FC<{ x: number; y: number; s?: number; k: string; d?: boolean }> = ({ x, y, s = 1, k, d = false }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={15} strokeDasharray={d ? "22 18" : undefined}><circle cy={-226} r={42} fill={ESC} /><path d="M-70 0 V-96 Q-70 -156 0 -156 Q70 -156 70 -96 V0 Z" fill={ESC} /></g>;
/** Bebê enrolado com etiqueta e selo (centro em 0, ~620 × 420): `n` 0–2. */
export const Bbe: React.FC<{ n: number; x?: number; y?: number; s?: number }> = ({ n, x = 540, y = 490, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={C.text} strokeWidth={16}><path d="M-120 -150 Q150 -200 250 -60 Q310 60 190 140 Q20 210 -130 150 Q-40 0 -120 -150 Z" fill={ESC} /><circle cx={-170} cy={0} r={142} fill={ESC} /><path d="M-216 -14 q16 18 32 0 M-152 -14 q16 18 32 0 M-196 52 q28 26 56 0 M-190 -140 q20 -36 48 -18" strokeWidth={12} /><path d="M10 -172 Q80 0 20 174 M130 -158 Q190 0 130 160" stroke={C.muted} strokeWidth={11} /><g opacity={n > 0 ? 1 : 0.25}><path d="M70 -20 L150 40" strokeWidth={11} /><g transform="translate(220 100) rotate(8)"><rect x={-110} y={-76} width={220} height={152} rx={10} stroke={n > 1 ? A.hex : C.text} strokeWidth={14} fill={ESC} /><rect x={16} y={-52} width={72} height={84} stroke={n > 1 ? A.hex : C.text} strokeWidth={10} strokeDasharray="12 9" fill={n > 1 ? aa(0.25) : ESC} /><path d="M-82 -36 H-14 M-82 -2 H-14 M-82 32 H-34" stroke={C.muted} strokeWidth={10} /></g></g></g>;
/** Casa em linha (base em 0, ~340 × 320). */
const Cz: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={16}><path d="M-130 0 V-170 H130 V0 Z" fill={ESC} /><path d="M-170 -160 L0 -300 L170 -160" /><path d="M-32 0 V-96 H32 V0 M-96 -128 H-54 V-84 H-96 Z M54 -128 H96 V-84 H54 Z" strokeWidth={11} /></g>;
/** Chave (centro em 0, ~420 × 150). */
const Chv: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={17}><circle cx={-130} r={76} fill={ESC} /><circle cx={-146} r={24} /><path d="M-54 -20 H210 V20 H180 V60 H146 V20 H112 V48 H78 V20 H-54 Z" fill={ESC} /></g>;
/** Cadeado fechado (centro em 0). */
const Cdd: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={15}><path d="M-44 -10 V-50 Q-44 -98 0 -98 Q44 -98 44 -50 V-10" /><rect x={-70} y={-10} width={140} height={108} rx={14} fill={ESC} /><path d="M0 30 V60" /></g>;

/* ------------------------------------------------ 1 · o bebê ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0, X = seg("acao") + 0.55;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 0.95, 0.2);
  const ohi = seg("ohio") - 0.05, mes = c.t_meses - 1.4, avo = c.t_avo - 1.7, por = c.p_carteiro - 1.0, vir = seg("virada") - 0.05, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q0 = w(-0.5, ohi), q1 = w(ohi, mes), q2 = w(mes, avo), q3 = w(avo, por), q4 = w(por, vir), q5 = prog(t, vir, 0.25);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text), anda = prog(t, avo + 0.1, 1.9, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.03 }, { t: c.h_treze, s: 1.0, e: ease.inOut }, { t: c.h_correio, s: 1.02, e: ease.inOut }, { t: c.t_ohio, s: 1.0, e: ease.inOut }, { t: c.t_meses, s: 1.02, e: ease.inOut }, { t: c.t_selo, s: 1.0, e: ease.inOut }, { t: c.t_avo, s: 1.02, e: ease.inOut }, { t: c.p_loucura, s: 1.0, e: ease.inOut }, { t: c.p_carteiro, s: 1.02, e: ease.inOut }, { t: c.v_ama, s: 1.0, e: ease.inOut }, { t: c.v_estranho, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q0 > 0.01 ? <g opacity={q0}><Bbe n={(li(c.h_treze) > 0.5 ? 1 : 0) + (li(c.h_correio) > 0.5 ? 1 : 0)} y={480} s={1.14} /></g> : null}
            {q1 > 0.01 ? <g opacity={q1}><Cz x={540} y={720} s={1.1} k={C.text} /><Gt x={230} y={720} s={0.9} k={C.text} /><Gt x={850} y={720} s={0.9} k={C.text} /><Tt x={540} y={320} s={110} cor={on(c.t_ohio)}>Ohio</Tt></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><rect x={170} y={260} width={740} height={460} rx={22} {...LJ} stroke={C.text} strokeWidth={17} fill={ESC} /><circle cx={232} cy={490} r={26} {...LJ} stroke={C.muted} strokeWidth={12} /><Tt x={560} y={410} s={92} cor={on(c.t_meses - 0.2)}>8 meses</Tt><path d="M320 480 H850" {...LJ} stroke={C.muted} strokeWidth={10} strokeDasharray="22 18" /><Tt x={560} y={606} s={80} cor={on(c.t_selo - 0.6)}>15 centavos</Tt><Tt x={560} y={674} s={44} cor={C.muted}>de selo</Tt></g> : null}
            {q3 > 0.01 ? <g opacity={q3}><Cz x={250} y={470} s={0.8} k={C.text} /><Cz x={830} y={760} s={0.8} k={on(c.t_avo)} /><path d="M250 510 V650 H600" {...LJ} stroke={A.hex} strokeWidth={17} strokeDasharray="30 24" strokeDashoffset={-t * 40} /><path d="M600 650 m-34 -32 l34 32 l-34 32" {...LJ} stroke={A.hex} strokeWidth={17} /><g transform={`translate(${250 + 250 * Math.max(0, anda * 2 - 1)} ${530 + 110 * Math.min(1, anda * 2)})`}><circle r={30} fill={A.hex} /></g><Tt x={250} y={200} s={48} cor={C.text}>os pais</Tt><Tt x={830} y={490} s={48} cor={on(c.t_avo)}>a avó</Tt></g> : null}
            {q4 > 0.01 ? <g opacity={q4}><path d="M150 740 H940" {...LJ} stroke={C.muted} strokeWidth={13} /><path d="M640 736 V330 H900 V736" {...LJ} stroke={C.text} strokeWidth={17} fill={ESC} /><Gt x={770} y={736} s={1.16} k={C.text} /><Gt x={350} y={736} s={1.28} k={on(c.p_carteiro)} /><path d="M276 444 Q350 380 424 444 M262 448 H446" {...LJ} stroke={on(c.p_carteiro)} strokeWidth={14} /><rect x={392} y={596} width={116} height={96} rx={10} {...LJ} stroke={on(c.p_carteiro)} strokeWidth={14} fill={ESC} /><path d="M392 620 L450 656 L508 620" {...LJ} stroke={on(c.p_carteiro)} strokeWidth={11} /><Tt x={350} y={340} s={56} cor={on(c.p_carteiro + 0.6)}>conhecido</Tt></g> : null}
            {q5 > 0.01 ? <g opacity={q5}><g opacity={li(c.v_estranho) > 0.5 ? 0.45 : 1}><Gt x={300} y={740} s={1.3} k={A.hex} /><Tt x={300} y={330} s={56} cor={A.hex}>conhecido</Tt></g><g opacity={0.3 + 0.7 * li(c.v_estranho)}><Gt x={760} y={740} s={1.3} k={li(c.v_estranho) > 0.5 ? C.warn : C.text} d /><Tt x={760} y={330} s={56} cor={li(c.v_estranho) > 0.5 ? C.warn : C.text}>estranho</Tt></g></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={54} cor={C.text}>e a chave</Tt><Tt x={540} y={730} s={62} cor={C.text}>do dono?</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.3) * (1 - prog(t, ohi - 0.12, 0.2))} size={56}>EM 1913, <G>PELO CORREIO</G></TituloFolha>
      <TituloFolha p={prog(t, ohi + 0.13, 0.3) * (1 - prog(t, mes - 0.12, 0.2))} size={56}>ESTADOS UNIDOS, <G>OHIO</G></TituloFolha>
      <TituloFolha p={prog(t, mes + 0.13, 0.3) * (1 - prog(t, avo - 0.12, 0.2))} size={56}>NA ETIQUETA, <G>UM BEBÊ</G></TituloFolha>
      <TituloFolha p={prog(t, avo + 0.13, 0.3) * (1 - prog(t, por - 0.12, 0.2))} size={56}>CHEGOU BEM <G>NA AVÓ</G></TituloFolha>
      <TituloFolha p={prog(t, por + 0.13, 0.3) * (1 - prog(t, vir - 0.12, 0.2))} size={56}>O CARTEIRO ERA <G>CONHECIDO</G></TituloFolha>
      <TituloFolha p={prog(t, vir + 0.13, 0.3) * (1 - prog(t, X - 0.95, 0.2))} size={56}>A UM ESTRANHO, <G>NINGUÉM</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · a chave do dono ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const ini = seg("acao") + 0.15, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const mae = c.a_mae - 0.95, tre = c.a_guardada - 1.3, lin = c.a_linhas - 1.1, col = c.a_colega - 0.6, fal = c.a_falhar - 2.6, per = c.a_perguntando - 1.5, end = seg("desfecho") - 0.05, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, mae), q2 = w(mae, tre), q3 = w(tre, lin), q4 = w(lin, col), q5 = w(col, fal), q6 = w(fal, per), q7 = w(per, end), q0 = prog(t, end, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text), pas = prog(t, c.d_chave - 0.6, 0.9, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_chave, s: 1.0, e: ease.inOut }, { t: c.a_metal, s: 1.02, e: ease.inOut }, { t: c.a_mae, s: 1.0, e: ease.inOut }, { t: c.a_guardada, s: 1.02, e: ease.inOut }, { t: c.a_pegar, s: 1.0, e: ease.inOut }, { t: c.a_avisado, s: 1.02, e: ease.inOut }, { t: c.a_linhas, s: 1.0, e: ease.inOut }, { t: c.a_trancada, s: 1.02, e: ease.inOut }, { t: c.a_colega, s: 1.0, e: ease.inOut }, { t: c.a_falhar, s: 1.02, e: ease.inOut }, { t: c.a_perguntando, s: 1.0, e: ease.inOut }, { t: c.d_confia, s: 1.02, e: ease.inOut }, { t: c.d_chave, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><Chv x={520} y={440} s={1.7} k={li(c.a_metal) > 0.5 ? C.muted : on(c.a_chave)} /><Tt x={540} y={700} s={64} cor={C.text}>para você: metal</Tt></g> : null}
          {q2 > 0.01 ? <g opacity={q2}><Cz x={540} y={630} s={1.26} k={on(c.a_mae)} /><Chv x={200} y={360} s={0.5} k={C.muted} /><Tt x={540} y={740} s={64} cor={on(c.a_mae)}>a casa da mãe</Tt></g> : null}
          {q3 > 0.01 ? <g opacity={q3}>{([["onde fica", c.a_guardada], ["quem pega", c.a_pegar], ["aviso antes", c.a_avisado]] as [string, number][]).map(([a, k], i) => <g key={a} transform={`translate(160 ${220 + i * 186})`}><rect width={760} height={156} rx={18} {...LJ} stroke={on(k)} strokeWidth={15} fill={li(k) > 0.5 ? aa(0.14) : ESC} />{i === 0 ? <Cdd x={96} y={74} s={0.56} k={on(k)} /> : i === 1 ? <Gt x={96} y={130} s={0.42} k={on(k)} /> : <path d="M54 104 H138 L124 84 V60 Q124 30 96 30 Q68 30 68 60 V84 Z M86 120 H106" {...LJ} stroke={on(k)} strokeWidth={12} />}<Tt x={460} y={102} s={72} cor={on(k)}>{a}</Tt></g>)}</g> : null}
          {q4 > 0.01 ? <g opacity={q4}><rect x={170} y={220} width={740} height={530} rx={26} {...LJ} stroke={C.text} strokeWidth={16} fill={ESC} />{([["entrou: Ana", c.a_linhas + 0.7], ["saiu: 10h40", c.a_linhas + 1.6], ["porta trancada", c.a_trancada]] as [string, number][]).map(([a, k], i) => <g key={a} opacity={0.15 + 0.85 * li(k)}><circle cx={246} cy={316 + i * 160} r={24} fill={li(k) > 0.5 ? A.hex : C.muted} /><Tt x={570} y={336 + i * 160} s={66} cor={on(k)}>{a}</Tt></g>)}</g> : null}
          {q5 > 0.01 ? <g opacity={q5}><rect x={240} y={220} width={600} height={530} rx={26} {...LJ} stroke={on(c.a_colega)} strokeWidth={16} fill={ESC} /><path d="M470 260 H610" {...LJ} stroke={C.muted} strokeWidth={15} /><Gt x={540} y={580} s={1.0} k={on(c.a_colega)} /><path d="M330 590 H750" {...LJ} stroke={C.muted} strokeWidth={12} /><Tt x={540} y={690} s={74} cor={on(c.a_colega + 1.6)}>nome e rosto</Tt></g> : null}
          {q6 > 0.01 ? <g opacity={q6}>{[0, 1, 2, 3].map((i) => { const k = fal + 0.6 + i * 0.5; return <g key={i} transform={`translate(${222 + i * 212} 440)`}><rect x={-86} y={-110} width={172} height={220} rx={16} {...LJ} stroke={on(k)} strokeWidth={15} fill={ESC} /><path d="M-40 4 l28 32 l56 -68" {...LJ} stroke={A.hex} strokeWidth={22} opacity={li(k)} /></g>; })}<Tt x={540} y={690} s={64} cor={on(c.a_falhar)}>todas as visitas</Tt></g> : null}
          {q7 > 0.01 ? <g opacity={q7}><rect x={390} y={230} width={300} height={520} rx={36} {...LJ} stroke={C.text} strokeWidth={17} fill={ESC} /><path d="M500 700 H580" {...LJ} stroke={C.muted} strokeWidth={13} /><path d="M460 470 l56 62 l112 -130" {...LJ} stroke={A.hex} strokeWidth={28} opacity={li(c.a_perguntando)} />{[[230, 360], [850, 400], [250, 620]].map(([a, b], i) => <g key={i} opacity={1 - 0.85 * li(c.a_perguntando)}><Tt x={a} y={b} s={150} cor={C.muted}>?</Tt></g>)}</g> : null}
          {q0 > 0.01 ? <g opacity={q0}><path d="M150 740 H940" {...LJ} stroke={C.muted} strokeWidth={13} /><Gt x={270} y={736} s={1.24} k={on(c.d_confia - 0.6)} /><Gt x={810} y={736} s={1.24} k={C.text} /><Chv x={330 + 440 * pas} y={290} s={0.72} k={on(c.d_chave)} /></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, mae - 0.12, 0.2))} size={56}>VOCÊ PEDE <G>A CHAVE</G></TituloFolha>
      <TituloFolha p={prog(t, mae + 0.13, 0.3) * (1 - prog(t, tre - 0.12, 0.2))} size={56}>PARA ELE, <G>É A MÃE</G></TituloFolha>
      <TituloFolha p={prog(t, tre + 0.13, 0.3) * (1 - prog(t, lin - 0.12, 0.2))} size={56}>ANTES DE PEDIR, <G>EXPLIQUE</G></TituloFolha>
      <TituloFolha p={prog(t, lin + 0.13, 0.3) * (1 - prog(t, col - 0.12, 0.2))} size={56}>NA SAÍDA, <G>TRÊS LINHAS</G></TituloFolha>
      <TituloFolha p={prog(t, col + 0.13, 0.3) * (1 - prog(t, fal - 0.12, 0.2))} size={56}>VAI UM COLEGA? <G>APRESENTE</G></TituloFolha>
      <TituloFolha p={prog(t, fal + 0.13, 0.3) * (1 - prog(t, per - 0.12, 0.2))} size={56}>CUMPRA <G>SEM FALHAR</G></TituloFolha>
      <TituloFolha p={prog(t, per + 0.13, 0.3) * (1 - prog(t, end - 0.12, 0.2))} size={56}>ELE PARA DE <G>PERGUNTAR</G></TituloFolha>
      <TituloFolha p={prog(t, end + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={56}>CONFIA, E DEPOIS <G>ENTREGA</G></TituloFolha>
    </div>
  );
};
