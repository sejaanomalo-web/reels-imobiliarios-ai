import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0423-18 — "O poço de duas rampas" (grade 23/04/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: poço em corte com as duas rampas; cidade no alto e a escavação; mulas travadas numa rampa só; a segunda rampa se desenha.
 * Folha 2 (mergulho): desce vazio, sobe cheio; contrato × bom dia; manhã sobe; tarde desce; uma linha às nove; mula que não dá ré; buscar e entregar.
 * Corte e animais ilustrativos, fora de escala. Fontes na Parte A do roteiro.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Rampa em espiral vista de lado: caminho entre y0 e y1 com fase. */
const esp = (f: number, r: number, y0: number, y1: number, q: number) => Array.from({ length: 61 }, (_, i) => { const u = (i / 60) * q; return `${i ? "L" : "M"}${(r * Math.sin(u * Math.PI * 5 + f)).toFixed(1)} ${(y0 + (y1 - y0) * u).toFixed(1)}`; }).join(" ");
/** Poço em corte (centro em 0, ~400 × 600): `a` e `b` rampas desenhadas 0–1. */
export const Poc: React.FC<{ a: number; b: number; x?: number; y?: number; s?: number }> = ({ a, b, x = 540, y = 480, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-340 -270 H-190 V280 H190 V-270 H340" {...LJ} stroke={C.text} strokeWidth={19} fill={ESC} /><path d="M-170 236 q28 -22 56 0 t56 0 t56 0 t56 0 t56 0 t56 0" {...LJ} stroke={C.muted} strokeWidth={14} />{a > 0.01 ? <path d={esp(0, 138, -262, 196, a)} {...LJ} stroke={C.text} strokeWidth={22} /> : null}{b > 0.01 ? <path d={esp(Math.PI, 138, -262, 196, b)} {...LJ} stroke={A.hex} strokeWidth={22} /> : null}</g>;
/** Seta vertical (centro em 0, 260 de altura): `d` 1 desce, −1 sobe. */
const Sta: React.FC<{ x: number; y: number; s?: number; d: number; k: string }> = ({ x, y, s = 1, d, k }) => <path transform={`translate(${x} ${y}) scale(${s} ${s * d})`} d="M0 -130 V120 M-66 54 L0 124 L66 54" {...LJ} stroke={k} strokeWidth={30} />;
/** Mula de lado (base em 0, ~260 × 230): `c` com cântaro, `f` lado. */
const Mla: React.FC<{ x: number; y: number; s?: number; r?: number; f?: number; k: string; c?: boolean }> = ({ x, y, s = 1, r = 0, f = 1, k, c = false }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * f} ${s})`} {...LJ} stroke={k} strokeWidth={15}><path d="M-100 -130 H50 L86 -200 L96 -236 L112 -204 L150 -176 L136 -150 L104 -156 L78 -74 H-100 Z" fill={ESC} /><path d="M-82 -74 V0 M-46 -74 V0 M28 -74 V0 M62 -74 V0 M-100 -124 Q-130 -110 -126 -70" />{c ? <path d="M-58 -160 H4 Q20 -110 0 -76 H-54 Q-74 -110 -58 -160 Z" fill={ESC} stroke={A.hex} /> : null}</g>;

/* ------------------------------------------------ 1 · o poço ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0, X = seg("acao") + 0.55;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 0.95, 0.2);
  const pap = seg("papa") - 0.05, mul = seg("mulas") - 0.05, vir = seg("virada") - 0.05, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q0 = w(-0.5, pap), q1 = w(pap, mul), q2 = w(mul, vir), q3 = prog(t, vir, 0.25);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text), ruim = (k: number) => (li(k) > 0.5 ? C.warn : C.text), cav = prog(t, c.t_cavar - 0.5, 1.2, ease.inOut), anda = prog(t, mul + 0.4, 2.2, ease.out);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.03 }, { t: c.h_poco, s: 1.0, e: ease.inOut }, { t: c.h_cruzava, s: 1.02, e: ease.inOut }, { t: c.t_italia, s: 1.0, e: ease.inOut }, { t: c.t_papa, s: 1.02, e: ease.inOut }, { t: c.t_cavar, s: 1.0, e: ease.inOut }, { t: c.p_metros, s: 1.02, e: ease.inOut }, { t: c.p_mulas, s: 1.0, e: ease.inOut }, { t: c.p_travar, s: 1.02, e: ease.inOut }, { t: c.v_duas, s: 1.0, e: ease.inOut }, { t: c.v_desce, s: 1.02, e: ease.inOut }, { t: c.v_sobe, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q0 > 0.01 ? <g opacity={q0}><Poc a={1} b={1} /><Sta x={250} y={460} s={0.9} d={1} k={C.text} /><Sta x={830} y={460} s={0.9} d={-1} k={on(c.h_cruzava)} /></g> : null}
            {q1 > 0.01 ? <g opacity={q1}><path d="M60 740 L300 420 H780 L1020 740" {...LJ} stroke={C.text} strokeWidth={19} fill={ESC} /><path d="M330 420 V330 H420 V420 M470 420 V250 L520 190 L570 250 V420 M620 420 V320 H750 V420" {...LJ} stroke={on(c.t_papa)} strokeWidth={16} fill={ESC} /><path d="M520 190 V140 M500 158 H540" {...LJ} stroke={on(c.t_papa)} strokeWidth={13} />{cav > 0.02 ? <path d={`M440 440 V${440 + 290 * cav} M600 440 V${440 + 290 * cav}`} {...LJ} stroke={A.hex} strokeWidth={19} strokeDasharray="30 24" /> : null}<Tt x={200} y={270} s={64} cor={on(c.t_italia)}>1527</Tt></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><path d="M90 330 L990 710" {...LJ} stroke={C.text} strokeWidth={24} /><path d="M90 180 V330 M990 710 V770" {...LJ} stroke={C.muted} strokeWidth={13} /><Mla x={180 + 230 * anda} y={366 + 97 * anda} s={0.9} r={23} k={ruim(c.p_travar)} /><Mla x={900 - 190 * anda} y={672 - 80 * anda} s={0.9} r={23} f={-1} k={ruim(c.p_travar)} c /><rect x={640} y={190} width={300} height={124} rx={18} {...LJ} stroke={on(c.p_metros)} strokeWidth={15} fill={ESC} /><Tt x={790} y={278} s={74} cor={on(c.p_metros)}>~50 m</Tt></g> : null}
            {q3 > 0.01 ? <g opacity={q3}><Poc a={prog(t, c.v_duas - 0.6, 0.8, ease.inOut)} b={prog(t, c.v_sobe - 0.7, 0.9, ease.inOut)} /><g opacity={li(c.v_desce)}><Sta x={230} y={470} s={0.84} d={1} k={C.text} /><Tt x={214} y={668} s={58} cor={C.text}>desce</Tt></g><g opacity={li(c.v_sobe)}><Sta x={850} y={470} s={0.84} d={-1} k={A.hex} /><Tt x={866} y={668} s={58} cor={A.hex}>sobe</Tt></g></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={54} cor={C.text}>e no seu</Tt><Tt x={540} y={730} s={72} cor={C.text}>dia?</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.3) * (1 - prog(t, pap - 0.12, 0.2))} size={56}>NINGUÉM SE <G>CRUZAVA</G></TituloFolha>
      <TituloFolha p={prog(t, pap + 0.13, 0.3) * (1 - prog(t, mul - 0.12, 0.2))} size={56}>O PAPA MANDA <G>CAVAR</G></TituloFolha>
      <TituloFolha p={prog(t, mul + 0.13, 0.3) * (1 - prog(t, vir - 0.12, 0.2))} size={56}>UMA RAMPA SÓ <G>TRAVA</G></TituloFolha>
      <TituloFolha p={prog(t, vir + 0.13, 0.3) * (1 - prog(t, X - 0.95, 0.2))} size={56}>O ARQUITETO <G>FEZ DUAS</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · o dia ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const ini = seg("acao") + 0.15, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const mis = c.a_contrato - 1.6, sep = c.a_separe - 0.5, tar = c.a_tarde - 0.5, nov = c.a_nove - 1.3, mu = c.a_re - 1.9, end = seg("desfecho") - 0.05, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, mis), q2 = w(mis, sep), q3 = w(sep, tar), q4 = w(tar, nov), q5 = w(nov, mu), q6 = w(mu, end), q0 = prog(t, end, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text), ruim = (k: number) => (li(k) > 0.5 ? C.warn : C.text), bate = prog(t, c.a_contrato - 0.9, 0.6, ease.in);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_rampas, s: 1.0, e: ease.inOut }, { t: c.a_vazio, s: 1.02, e: ease.inOut }, { t: c.a_cheio, s: 1.0, e: ease.inOut }, { t: c.a_contrato, s: 1.02, e: ease.inOut }, { t: c.a_separe, s: 1.0, e: ease.inOut }, { t: c.a_manha, s: 1.02, e: ease.inOut }, { t: c.a_cartorio, s: 1.0, e: ease.inOut }, { t: c.a_tarde, s: 1.02, e: ease.inOut }, { t: c.a_nove, s: 1.0, e: ease.inOut }, { t: c.a_linha, s: 1.02, e: ease.inOut }, { t: c.a_ligue, s: 1.0, e: ease.inOut }, { t: c.a_re, s: 1.02, e: ease.inOut }, { t: c.d_buscar, s: 1.0, e: ease.inOut }, { t: c.d_entregar, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}>{([["cliente", "novo", "vazio", c.a_vazio, 1], ["venda", "quase", "cheio", c.a_cheio, -1]] as [string, string, string, number, number][]).map(([a, b, d, k, v], i) => <g key={a} transform={`translate(${310 + i * 460} 0)`} opacity={0.35 + 0.65 * li(k)}><rect x={-200} y={180} width={400} height={590} rx={24} {...LJ} stroke={on(k)} strokeWidth={17} fill={ESC} /><Tt x={0} y={276} s={66} cor={C.text}>{a}</Tt><Tt x={0} y={350} s={66} cor={C.text}>{b}</Tt><Sta x={0} y={520} s={0.9} d={v} k={on(k)} /><Tt x={0} y={728} s={60} cor={on(k)}>{d}</Tt></g>)}</g> : null}
          {q2 > 0.01 ? <g opacity={q2}><Sta x={540} y={330 - 40 * (1 - bate)} s={0.94} d={1} k={ruim(c.a_contrato)} /><Sta x={540} y={640 + 40 * (1 - bate)} s={0.94} d={-1} k={ruim(c.a_contrato)} />{bate > 0.95 ? <path d="M420 486 H350 M660 486 H730 M440 420 L396 380 M640 420 L684 380 M440 550 L396 590 M640 550 L684 590" {...LJ} stroke={C.warn} strokeWidth={17} /> : null}<Tt x={260} y={270} s={64} cor={C.text}>bom dia!</Tt><Tt x={830} y={720} s={64} cor={C.text}>contrato</Tt></g> : null}
          {q3 > 0.01 ? <g opacity={q3}><rect x={130} y={180} width={820} height={140} rx={20} {...LJ} stroke={on(c.a_manha)} strokeWidth={17} fill={ESC} /><Tt x={540} y={276} s={80} cor={on(c.a_manha)}>manhã</Tt><Sta x={250} y={560} s={1.3} d={-1} k={on(c.a_manha)} />{([["espera papel", c.a_manha + 1.6], ["vai assinar", c.a_manha + 2.6], ["banco e cartório", c.a_cartorio - 0.3]] as [string, number][]).map(([a, k], i) => <g key={a} opacity={0.3 + 0.7 * li(k)}><rect x={400} y={370 + i * 136} width={550} height={112} rx={18} {...LJ} stroke={on(k)} strokeWidth={14} fill={ESC} /><Tt x={675} y={445 + i * 136} s={56} cor={on(k)}>{a}</Tt></g>)}</g> : null}
          {q4 > 0.01 ? <g opacity={q4}><rect x={130} y={180} width={820} height={140} rx={20} {...LJ} stroke={on(c.a_tarde)} strokeWidth={17} fill={ESC} /><Tt x={540} y={276} s={80} cor={on(c.a_tarde)}>tarde</Tt><Sta x={250} y={560} s={1.3} d={1} k={on(c.a_tarde)} /><rect x={400} y={440} width={550} height={220} rx={22} {...LJ} stroke={on(c.a_tarde + 1.2)} strokeWidth={16} fill={ESC} /><Tt x={675} y={536} s={66} cor={on(c.a_tarde + 1.2)}>quem chegou</Tt><Tt x={675} y={614} s={66} cor={on(c.a_tarde + 1.2)}>hoje</Tt></g> : null}
          {q5 > 0.01 ? <g opacity={q5}><path d="M130 190 H640 Q670 190 670 220 V320 Q670 350 640 350 H250 L170 404 L184 350 H130 Q100 350 100 320 V220 Q100 190 130 190 Z" {...LJ} stroke={C.text} strokeWidth={16} fill={ESC} /><Tt x={385} y={296} s={66} cor={C.text}>9h: oi, tudo?</Tt><g opacity={0.25 + 0.75 * li(c.a_linha)}><path d="M330 480 H950 Q980 480 980 510 V700 Q980 730 950 730 H900 L916 784 L830 730 H330 Q300 730 300 700 V510 Q300 480 330 480 Z" {...LJ} stroke={on(c.a_linha)} strokeWidth={18} fill={ESC} /><Tt x={640} y={580} s={72} cor={on(c.a_linha)}>recebi!</Tt><Tt x={640} y={676} s={66} cor={on(c.a_ligue - 0.8)}>te ligo às duas</Tt></g></g> : null}
          {q6 > 0.01 ? <g opacity={q6}><path d="M90 740 L990 430" {...LJ} stroke={C.text} strokeWidth={24} /><Mla x={500} y={580} s={1.4} r={-19} k={C.text} c /><path d="M300 250 H130 m44 -42 l-44 42 l44 42" {...LJ} stroke={ruim(c.a_re)} strokeWidth={24} /><path d="M140 160 L300 340" {...LJ} stroke={C.warn} strokeWidth={22} opacity={li(c.a_re)} /></g> : null}
          {q0 > 0.01 ? <g opacity={q0}>{([["buscar", c.d_buscar, 1], ["entregar", c.d_entregar, -1]] as [string, number, number][]).map(([a, k, v], i) => <g key={a} transform={`translate(${310 + i * 460} 0)`} opacity={0.35 + 0.65 * li(k)}><rect x={-200} y={180} width={400} height={590} rx={24} {...LJ} stroke={on(k)} strokeWidth={17} fill={ESC} /><Sta x={0} y={420} s={1.2} d={v} k={on(k)} /><Tt x={0} y={700} s={74} cor={on(k)}>{a}</Tt></g>)}</g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, mis - 0.12, 0.2))} size={56}>O SEU DIA TEM <G>DUAS RAMPAS</G></TituloFolha>
      <TituloFolha p={prog(t, mis + 0.13, 0.3) * (1 - prog(t, sep - 0.12, 0.2))} size={56}>MISTUROU? <G>BATEU</G></TituloFolha>
      <TituloFolha p={prog(t, sep + 0.13, 0.3) * (1 - prog(t, tar - 0.12, 0.2))} size={56}>DE MANHÃ, <G>SÓ O QUE SOBE</G></TituloFolha>
      <TituloFolha p={prog(t, tar + 0.13, 0.3) * (1 - prog(t, nov - 0.12, 0.2))} size={56}>À TARDE, <G>O QUE DESCE</G></TituloFolha>
      <TituloFolha p={prog(t, nov + 0.13, 0.3) * (1 - prog(t, mu - 0.12, 0.2))} size={56}>CHEGOU ALGUÉM? <G>UMA LINHA</G></TituloFolha>
      <TituloFolha p={prog(t, mu + 0.13, 0.3) * (1 - prog(t, end - 0.12, 0.2))} size={56}>CARREGADA, <G>NÃO DÁ RÉ</G></TituloFolha>
      <TituloFolha p={prog(t, end + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={56}>DOIS CAMINHOS, <G>SEM BATIDA</G></TituloFolha>
    </div>
  );
};
