import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0418-18 — "As cabeças falsas de Alcatraz" (grade 18/04/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: três camas vistas de cima; cabeça falsa; fuga da ilha; contagem; cabeça que rola; faltou o nome.
 * Folha 2 (mergulho): duzentos nomes; vinte por dia; uma pergunta; sim com data; quem comprou sai; segunda tentativa; segunda lista; trinta que levantam; nome no travesseiro.
 * Desenhos ilustrativos, fora de escala. Fontes na Parte A do roteiro.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Cama vista de cima (centro em 0, 220 × 440): `b` boneco, `v` vazia. */
const Cma: React.FC<{ x: number; y: number; s?: number; k: string; b?: boolean; v?: boolean }> = ({ x, y, s = 1, k, b = false, v = false }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={15}><rect x={-110} y={-220} width={220} height={440} rx={16} fill={ESC} /><rect x={-80} y={-194} width={160} height={104} rx={26} stroke={C.muted} strokeWidth={11} />{v ? null : <circle cy={-136} r={46} fill={ESC} strokeDasharray={b ? "20 16" : undefined} />}<path d="M-110 -56 Q0 -84 110 -56 M-50 20 Q-60 110 -40 190 M50 20 Q60 110 40 190" stroke={C.muted} strokeWidth={11} /></g>;
/** Três camas da contagem. */
export const Trs: React.FC<{ b: boolean }> = ({ b }) => <g>{[0, 1, 2].map((i) => <Cma key={i} x={260 + i * 280} y={470} s={1.06} k={b ? C.warn : C.text} b={b} />)}</g>;
/** Cabeça falsa no travesseiro, de lado (travesseiro em 0): `h` cabelo 0–1, `n` nome. */
const Cbf: React.FC<{ x: number; y: number; s?: number; k: string; h?: number }> = ({ x, y, s = 1, k, h = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={15}><path d="M-250 30 Q-270 -40 -190 -40 H190 Q270 -40 250 30 Q262 90 190 90 H-190 Q-262 90 -250 30 Z" stroke={C.muted} fill={ESC} /><path d="M-96 -50 Q-130 -230 0 -236 Q130 -230 96 -50 Q70 10 0 12 Q-70 10 -96 -50 Z" fill={ESC} /><path d="M-52 -110 H-20 M20 -110 H52 M0 -104 V-66 M-28 -30 H28" strokeWidth={11} /><g opacity={h} strokeWidth={12}><path d="M-104 -130 Q-120 -250 0 -262 Q120 -250 104 -130 M-70 -170 Q-60 -226 -20 -250 M0 -176 Q0 -220 16 -254 M60 -170 Q66 -214 50 -240" /></g></g>;
/** Pessoa (base em 0). */
const Gt: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={15}><circle cy={-226} r={42} fill={ESC} /><path d="M-70 0 V-96 Q-70 -156 0 -156 Q70 -156 70 -96 V0 Z" fill={ESC} /></g>;
/** Lista (canto em 0, 300 × 480): `n` linhas de 6 acesas. */
const Lst: React.FC<{ x: number; y: number; s?: number; k: string; n?: number }> = ({ x, y, s = 1, k, n = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={15}><rect width={300} height={480} rx={14} fill={ESC} />{[0, 1, 2, 3, 4, 5].map((i) => <g key={i} stroke={n > i ? A.hex : C.muted} strokeWidth={12}><circle cx={56} cy={66 + i * 70} r={17} /><path d={`M100 ${66 + i * 70} H${i % 2 ? 210 : 250}`} /></g>)}</g>;
/** Balão (canto em 0). */
const Bal: React.FC<{ x: number; y: number; w: number; h: number; k: string }> = ({ x, y, w, h, k }) => <path transform={`translate(${x} ${y})`} d={`M0 0 H${w} V${h} H150 L100 ${h + 56} L84 ${h} H0 Z`} {...LJ} stroke={k} strokeWidth={15} fill={ESC} />;

/* ------------------------------------------------ 1 · a contagem ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0, X = seg("acao") + 0.55;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 0.95, 0.2);
  const fal = seg("falsas") - 0.05, ilh = c.t_ilha - 0.75, man = seg("manha") - 0.05, tra = c.p_travesseiro - 1.2, vir = seg("virada") - 0.05, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q0 = w(-0.5, fal), q1 = w(fal, ilh), q2 = w(ilh, man), q3 = w(man, tra), q4 = w(tra, vir), q5 = prog(t, vir, 0.25);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text), rol = prog(t, c.p_chao - 0.7, 0.9, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.03 }, { t: c.h_alcatraz, s: 1.0, e: ease.inOut }, { t: c.h_bonecos, s: 1.02, e: ease.inOut }, { t: c.t_falsas, s: 1.0, e: ease.inOut }, { t: c.t_cama, s: 1.02, e: ease.inOut }, { t: c.t_ilha, s: 1.0, e: ease.inOut }, { t: c.p_contagem, s: 1.02, e: ease.inOut }, { t: c.p_travesseiro, s: 1.0, e: ease.inOut }, { t: c.p_chao, s: 1.02, e: ease.inOut }, { t: c.v_longe, s: 1.0, e: ease.inOut }, { t: c.v_nome, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q0 > 0.01 ? <g opacity={q0}><Trs b={li(c.h_bonecos) > 0.5} /></g> : null}
            {q1 > 0.01 ? <g opacity={q1}><Cbf x={540} y={640} s={1.5} k={on(c.t_falsas)} h={prog(t, c.t_falsas + 0.3, 0.8)} /></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><path d="M150 430 Q160 300 300 290 Q420 220 500 320 Q590 380 520 480 Q440 570 300 540 Q160 540 150 430 Z" {...LJ} stroke={C.text} strokeWidth={16} fill={ESC} /><path d="M250 470 V370 H410 V470 Z M310 370 V310 H350 V370" {...LJ} stroke={C.muted} strokeWidth={12} /><path d="M540 480 Q680 520 860 690" {...LJ} stroke={A.hex} strokeWidth={17} strokeDasharray="30 24" strokeDashoffset={-t * 40} />{[0, 1, 2].map((i) => <circle key={i} cx={560 + 90 * i + 130 * prog(t, c.t_ilha - 0.5, 1.6, ease.linear)} cy={484 + 40 * i + 80 * prog(t, c.t_ilha - 0.5, 1.6, ease.linear)} r={24} fill={A.hex} />)}{[0, 1, 2].map((i) => <path key={i} d={`M${180 + i * 210} ${660 + (i % 2) * 50} q28 -26 56 0 t56 0`} {...LJ} stroke={C.muted} strokeWidth={11} />)}</g> : null}
            {q3 > 0.01 ? <g opacity={q3}>{[0, 1, 2].map((i) => <g key={i} transform={`translate(${160 + i * 260} 240)`} {...LJ}><rect width={240} height={480} stroke={i === 2 ? (li(c.p_contagem + 0.8) > 0.5 ? C.warn : C.text) : C.text} strokeWidth={14} fill={ESC} />{i < 2 ? <Gt x={120} y={450} s={1.1} k={on(c.p_contagem + 0.25 * i)} /> : <g><path d="M30 420 H210 M30 360 V450 M210 400 V450 M60 400 H180" stroke={C.text} strokeWidth={14} /><circle cx={72} cy={366} r={30} stroke={C.warn} strokeWidth={13} /></g>}<path d="M60 0 V480 M120 0 V480 M180 0 V480" stroke={C.muted} strokeWidth={7} /></g>)}</g> : null}
            {q4 > 0.01 ? <g opacity={q4}><path d="M150 480 H620 V700 M190 480 V700" {...LJ} stroke={C.text} strokeWidth={17} /><path d="M190 470 Q190 410 250 410 H420 Q470 410 470 470 Z" {...LJ} stroke={C.muted} strokeWidth={13} fill={ESC} /><path d="M130 740 H940" {...LJ} stroke={C.muted} strokeWidth={13} /><g transform={`translate(${330 + 470 * rol} ${350 + 320 * Math.pow(rol, 2)}) rotate(${300 * rol})`} {...LJ} stroke={rol > 0.5 ? C.warn : C.text} strokeWidth={15}><circle r={66} fill={ESC} /><path d="M-26 -10 H-10 M10 -10 H26 M-16 24 H16 M-58 -32 Q-30 -90 0 -74 Q36 -92 58 -32" strokeWidth={11} /></g></g> : null}
            {q5 > 0.01 ? <g opacity={q5}>{[0, 1, 2].map((i) => <Gt key={i} x={260 + i * 280} y={740} s={1.16} k={C.text} />)}{[0, 1, 2].map((i) => <g key={i} opacity={li(c.v_nome - 0.3 + 0.12 * i)}><rect x={150 + i * 280} y={260} width={220} height={120} rx={14} {...LJ} stroke={A.hex} strokeWidth={14} fill={ESC} /><Tt x={260 + i * 280} y={338} s={50} cor={A.hex}>nome?</Tt></g>)}</g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={54} cor={C.text}>e na sua</Tt><Tt x={540} y={730} s={62} cor={C.text}>lista?</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.3) * (1 - prog(t, fal - 0.12, 0.2))} size={56}>TRÊS PRESOS, <G>TRÊS BONECOS</G></TituloFolha>
      <TituloFolha p={prog(t, fal + 0.13, 0.3) * (1 - prog(t, ilh - 0.12, 0.2))} size={56}>EM 1962, <G>CABEÇAS FALSAS</G></TituloFolha>
      <TituloFolha p={prog(t, ilh + 0.13, 0.3) * (1 - prog(t, man - 0.12, 0.2))} size={56}>E FUGIRAM <G>DA ILHA</G></TituloFolha>
      <TituloFolha p={prog(t, man + 0.13, 0.3) * (1 - prog(t, tra - 0.12, 0.2))} size={56}>NA CONTAGEM, <G>UM DEITADO</G></TituloFolha>
      <TituloFolha p={prog(t, tra + 0.13, 0.3) * (1 - prog(t, vir - 0.12, 0.2))} size={56}>A CABEÇA <G>ROLOU</G></TituloFolha>
      <TituloFolha p={prog(t, vir + 0.13, 0.3) * (1 - prog(t, X - 0.95, 0.2))} size={56}>FALTOU <G>CHAMAR O NOME</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · a sua contagem ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const ini = seg("acao") + 0.15, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const vin = c.a_vinte - 1.6, per = c.a_pergunta - 1.9, sim = c.a_sim - 0.7, com = c.a_comprou - 0.3, sil = c.a_silencio - 0.8, seu = c.a_segunda - 1.3, tri = c.a_trinta - 0.9, end = seg("desfecho") - 0.05, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, vin), q2 = w(vin, per), q3 = w(per, sim), q4 = w(sim, com), q5 = w(com, sil), q6 = w(sil, seu), q7 = w(seu, tri), q8 = w(tri, end), q0 = prog(t, end, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_lista, s: 1.0, e: ease.inOut }, { t: c.a_vinte, s: 1.02, e: ease.inOut }, { t: c.a_pergunta, s: 1.0, e: ease.inOut }, { t: c.a_sim, s: 1.02, e: ease.inOut }, { t: c.a_comprou, s: 1.0, e: ease.inOut }, { t: c.a_silencio, s: 1.02, e: ease.inOut }, { t: c.a_vez, s: 1.0, e: ease.inOut }, { t: c.a_segunda, s: 1.02, e: ease.inOut }, { t: c.a_trinta, s: 1.0, e: ease.inOut }, { t: c.a_levantam, s: 1.02, e: ease.inOut }, { t: c.d_nome, s: 1.0, e: ease.inOut }, { t: c.d_travesseiro, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><Lst x={170} y={230} k={on(c.a_lista)} /><Tt x={700} y={470} s={170} cor={on(c.a_lista + 1.0)}>200</Tt><Tt x={700} y={560} s={64} cor={C.text}>nomes</Tt><Tt x={700} y={700} s={38} cor={C.muted}>exemplo</Tt></g> : null}
          {q2 > 0.01 ? <g opacity={q2}>{Array.from({ length: 200 }, (_, i) => { const col = i % 20, lin = Math.floor(i / 20); return <circle key={i} cx={178 + col * 38} cy={250 + lin * 42} r={lin === 0 && li(c.a_vinte) > 0.5 ? 15 : 11} fill={lin === 0 && prog(t, c.a_vinte - 0.5, 0.9, ease.linear) * 20 > col ? A.hex : C.muted} />; })}<Tt x={540} y={740} s={60} cor={on(c.a_vinte)}>20 por dia</Tt></g> : null}
          {q3 > 0.01 ? <g opacity={q3}><Bal x={190} y={250} w={700} h={270} k={on(c.a_pergunta)} /><Tt x={540} y={364} s={62} cor={C.text}>ainda quer mudar</Tt><Tt x={540} y={456} s={74} cor={on(c.a_pergunta + 1.0)}>este ano?</Tt><Gt x={280} y={800} s={0.72} k={A.hex} /></g> : null}
          {q4 > 0.01 ? <g opacity={q4}><rect x={180} y={260} width={720} height={200} rx={18} {...LJ} stroke={on(c.a_sim)} strokeWidth={16} fill={aa(0.16)} /><path d="M250 360 l50 54 l96 -112" {...LJ} stroke={A.hex} strokeWidth={28} /><Tt x={650} y={392} s={96} cor={C.text}>sim</Tt><rect x={180} y={520} width={340} height={190} rx={18} {...LJ} stroke={on(c.a_sim + 0.9)} strokeWidth={14} fill={ESC} /><Tt x={350} y={638} s={62} cor={on(c.a_sim + 0.9)}>data</Tt><rect x={560} y={520} width={340} height={190} rx={18} {...LJ} stroke={on(c.a_sim + 1.5)} strokeWidth={14} fill={ESC} /><Tt x={730} y={638} s={44} cor={on(c.a_sim + 1.5)}>o que mudou</Tt></g> : null}
          {q5 > 0.01 ? <g opacity={q5}><path d="M130 720 H940" {...LJ} stroke={C.muted} strokeWidth={13} />{[0, 1].map((i) => <Gt key={i} x={220 + i * 150} y={716} s={0.94} k={C.text} />)}<Gt x={520 + 130 * prog(t, c.a_comprou + 0.9, 1.0)} y={716} s={0.94} k={on(c.a_comprou)} /><path d="M720 716 V500 H920 V716 M700 510 L820 400 L940 510" {...LJ} stroke={on(c.a_comprou)} strokeWidth={16} /><path d="M540 340 H780 m-40 -36 l40 36 l-40 36" {...LJ} stroke={A.hex} strokeWidth={18} opacity={li(c.a_comprou + 1.2)} /></g> : null}
          {q6 > 0.01 ? <g opacity={q6}><Bal x={170} y={250} w={480} h={170} k={C.text} /><Tt x={410} y={360} s={72} cor={C.text}>1ª vez</Tt><g opacity={li(c.a_silencio)}>{[0, 1, 2].map((i) => <circle key={i} cx={740 + i * 62} cy={340} r={19} fill={C.warn} />)}</g><g opacity={0.25 + 0.75 * li(c.a_vez)}><Bal x={350} y={510} w={540} h={170} k={on(c.a_vez)} /><Tt x={620} y={620} s={64} cor={on(c.a_vez)}>outra semana</Tt></g></g> : null}
          {q7 > 0.01 ? <g opacity={q7}><Lst x={150} y={290} s={0.94} k={A.hex} n={3} /><Lst x={640} y={290} s={0.94} k={on(c.a_segunda)} /><path d="M468 510 H600 m-34 -32 l34 32 l-34 32" {...LJ} stroke={on(c.a_segunda)} strokeWidth={18} /><Tt x={292} y={240} s={56} cor={A.hex}>ativa</Tt><Tt x={782} y={240} s={56} cor={on(c.a_segunda)}>espera</Tt></g> : null}
          {q8 > 0.01 ? <g opacity={q8}>{[0, 1, 2, 3, 4].map((i) => <Gt key={i} x={200 + i * 170} y={724} s={0.96} k={on(c.a_levantam - 0.3 + 0.1 * i)} />)}<Tt x={540} y={380} s={170} cor={on(c.a_trinta)}>30</Tt></g> : null}
          {q0 > 0.01 ? <g opacity={q0}><Cbf x={540} y={600} s={1.34} k={li(c.d_travesseiro) > 0.5 ? C.warn : C.text} /><g opacity={li(c.d_nome)}><rect x={400} y={628} width={280} height={96} rx={12} {...LJ} stroke={li(c.d_travesseiro) > 0.5 ? C.warn : A.hex} strokeWidth={13} fill={ESC} /><Tt x={540} y={698} s={56} cor={C.text}>nome</Tt></g></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, vin - 0.12, 0.2))} size={56}>200 NOMES, <G>E ATIVOS?</G></TituloFolha>
      <TituloFolha p={prog(t, vin + 0.13, 0.3) * (1 - prog(t, per - 0.12, 0.2))} size={56}>CONTE <G>VINTE POR DIA</G></TituloFolha>
      <TituloFolha p={prog(t, per + 0.13, 0.3) * (1 - prog(t, sim - 0.12, 0.2))} size={56}>UMA PERGUNTA <G>SÓ</G></TituloFolha>
      <TituloFolha p={prog(t, sim + 0.13, 0.3) * (1 - prog(t, com - 0.12, 0.2))} size={56}>DISSE SIM? <G>ANOTE</G></TituloFolha>
      <TituloFolha p={prog(t, com + 0.13, 0.3) * (1 - prog(t, sil - 0.12, 0.2))} size={56}>JÁ COMPROU? <G>TIRE DA FILA</G></TituloFolha>
      <TituloFolha p={prog(t, sil + 0.13, 0.3) * (1 - prog(t, seu - 0.12, 0.2))} size={56}>SILÊNCIO? <G>MAIS UMA VEZ</G></TituloFolha>
      <TituloFolha p={prog(t, seu + 0.13, 0.3) * (1 - prog(t, tri - 0.12, 0.2))} size={56}>DEPOIS, <G>SEGUNDA LISTA</G></TituloFolha>
      <TituloFolha p={prog(t, tri + 0.13, 0.3) * (1 - prog(t, end - 0.12, 0.2))} size={56}>SOBRAM <G>OS DE PÉ</G></TituloFolha>
      <TituloFolha p={prog(t, end + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={56}>NOME PARADO <G>NÃO É CLIENTE</G></TituloFolha>
    </div>
  );
};
