import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0312-18 — "A cidade que vestiu azulejo" (grade 12/03/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: sobrado coberto fileira por fileira, 1840 e a riqueza, parede em corte com chuva e sol, sobrado de frente para o mar.
 * Folha 2 (mergulho): parafuso, dobradiça e trilho, janela que trava, máquina de ar do lado de fora, ficha do que já foi trocado, quem vem de outra cidade, vista e parafuso.
 * Desenhos simplificados.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Sobrado de dois andares em elevação (480 × 440, base em 0): `q` 0–1 cobre de azulejo de baixo para cima. */
export const Sbd: React.FC<{ x: number; y: number; s?: number; q?: number; cor?: string; ca?: string }> = ({ x, y, s = 1, q = 1, cor = C.text, ca = A.hex }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-240} y={-440} width={480} height={440} fill={ESC} />{Array.from({ length: 11 }, (_, r) => { const o = Math.max(0, Math.min(1, q * 11 - r)); return o < 0.03 ? null : <g key={r} opacity={o} {...LJ} stroke={ca} strokeWidth={5}>{Array.from({ length: 12 }, (_, k) => <path key={k} d={`M${-240 + k * 40} ${-20 - r * 40} L${-220 + k * 40} ${-40 - r * 40} L${-200 + k * 40} ${-20 - r * 40} L${-220 + k * 40} ${-r * 40} Z`} />)}</g>; })}<g {...LJ} stroke={cor} strokeWidth={13 / Math.sqrt(s)}><rect x={-240} y={-440} width={480} height={440} /><path d="M-266 -440 H266 M-240 -220 H240" />{[-150, 0, 150].map((k) => <g key={k}><path d={`M${k - 40} 0 V-120 Q${k - 40} -160 ${k} -160 Q${k + 40} -160 ${k + 40} -120 V0 Z`} fill={ESC} /><path d={`M${k - 40} -252 V-344 Q${k - 40} -384 ${k} -384 Q${k + 40} -384 ${k + 40} -344 V-252 Z M${k} -384 V-252`} fill={ESC} strokeWidth={9} /><path d={`M${k - 56} -252 H${k + 56}`} strokeWidth={11} /></g>)}</g></g>;
/** Ondas do mar numa faixa. */
const Ond: React.FC<{ x0: number; x1: number; y: number; t: number; cor?: string }> = ({ x0, x1, y, t, cor = C.text }) => <g {...LJ} stroke={cor} strokeWidth={11}>{[0, 46, 92].map((d, j) => { const n = Math.floor((x1 - x0) / 60); let p = `M${x0} ${y + d}`; for (let i = 0; i < n; i++) p += ` q15 ${-20 * Math.cos(t * 1.8 + j)} 30 0 t30 0`; return <path key={d} d={p} opacity={1 - j * 0.25} />; })}</g>;
/** Chuva inclinada batendo e escorrendo. */
const Chv: React.FC<{ t: number; x0: number; x1: number; y0: number; y1: number; o?: number }> = ({ t, x0, x1, y0, y1, o = 1 }) => o < 0.02 ? null : <g {...LJ} stroke={C.text} strokeWidth={9} opacity={o}>{Array.from({ length: 13 }, (_, i) => { const k = (t * 1.2 + ((i * 5) % 13) / 13) % 1; return <path key={i} d={`M${x0 + ((i + 0.5) / 13) * (x1 - x0)} ${y0 + k * (y1 - y0)} l14 40`} opacity={Math.sin(k * Math.PI)} />; })}</g>;
/** Parafuso de pé (~120 × 300, centro em 0): `f` 0–1 ferrugem. */
export const Prf: React.FC<{ x: number; y: number; s?: number; cor?: string; f?: number }> = ({ x, y, s = 1, cor = C.text, f = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={13 / Math.sqrt(s)}><path d="M-62 -110 Q-62 -152 0 -152 Q62 -152 62 -110 Z M-24 -110 V100 L0 146 L24 100 V-110" fill={ESC} /><path d="M-20 -132 H20" strokeWidth={9 / Math.sqrt(s)} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M-34 ${-66 + i * 36} L34 ${-84 + i * 36}`} strokeWidth={10 / Math.sqrt(s)} />)}{f > 0.02 ? <g stroke="none" fill={C.warn} opacity={f}>{[[-34, -124, 13], [22, -118, 10], [-10, -52, 12], [16, 12, 14], [-14, 74, 11], [40, -134, 8]].map(([a, b, r], i) => <circle key={i} cx={a} cy={b} r={r} />)}</g> : null}</g>;
/** Dobradiça aberta (~230 × 220, centro em 0). */
const Dbr: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = C.text }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={13 / Math.sqrt(s)}><rect x={-116} y={-110} width={94} height={220} rx={12} fill={ESC} /><rect x={22} y={-110} width={94} height={220} rx={12} fill={ESC} /><rect x={-22} y={-126} width={44} height={252} rx={14} fill={ESC} />{[-42, 42].map((k) => <path key={k} d={`M-22 ${k} H22`} />)}{[-68, 68].map((a) => [-66, 0, 66].map((b) => <circle key={`${a}${b}`} cx={a} cy={b} r={12} strokeWidth={8 / Math.sqrt(s)} />))}</g>;
/** Trilho da porta de correr em corte (~230 × 220, centro em 0). */
const Trl: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = C.text }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={13 / Math.sqrt(s)}><path d="M-116 110 V40 H-86 V76 H-16 V40 H16 V76 H86 V40 H116 V110 Z" fill={ESC} /><rect x={-74} y={-126} width={46} height={150} fill={ESC} /><circle cx={-51} cy={48} r={24} fill={ESC} /><rect x={28} y={-126} width={46} height={150} fill={ESC} /><circle cx={51} cy={48} r={24} fill={ESC} /></g>;
/** Máquina de ar do lado de fora (~420 × 300, centro em 0): `f` 0–1 ferrugem. */
const Maq: React.FC<{ x: number; y: number; s?: number; t: number; f: number }> = ({ x, y, s = 1, t, f }) => <g transform={`translate(${x} ${y}) scale(${s})`}><g {...LJ} stroke={C.text} strokeWidth={14 / Math.sqrt(s)}><rect x={-210} y={-150} width={420} height={280} rx={20} fill={ESC} /><circle cx={-66} cy={-10} r={104} />{[0, 1, 2].map((i) => { const a = t * 3 + (i * 2 * Math.PI) / 3; return <path key={i} d={`M-66 -10 L${-66 + 78 * Math.cos(a)} ${-10 + 78 * Math.sin(a)}`} strokeWidth={22} />; })}{[-90, -45, 0, 45, 90].map((k) => <path key={k} d={`M84 ${k - 10} H176`} strokeWidth={9} />)}<path d="M-150 130 V170 M150 130 V170" strokeWidth={18} /></g>{f > 0.02 ? <g fill={C.warn} opacity={f}>{[[-190, 112, 20], [-150, 122, 14], [176, 108, 22], [140, 118, 13], [-150, 164, 16], [150, 160, 17], [188, 66, 12], [-196, 72, 11]].map(([a, b, r], i) => <circle key={i} cx={a} cy={b} r={r} />)}</g> : null}</g>;
/** Pessoa em linha (~100 de altura em s = 1, base em 0). */
const Gt: React.FC<{ x: number; y: number; s?: number; cor: string }> = ({ x, y, s = 1, cor }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={6}><circle cy={-86} r={14} fill={ESC} /><path d="M-22 0 V-40 Q-22 -64 0 -64 Q22 -64 22 -40 V0" fill={ESC} /></g>;

/* ------------------------------------------------ 1 · o sobrado ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0, X = seg("acao") + 0.35;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 1.05, 0.2);
  const mod = seg("moda") - 0.05, cli = seg("clima") - 0.05, vir = seg("virada") - 0.05, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(-0.5, mod), q2 = w(mod, cli), q3 = w(cli, vir), q4 = prog(t, vir, 0.25);
  const cobre = 0.12 + 0.88 * prog(t, c.h_azulejo - 1.5, 1.9, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.04 }, { t: c.h_azulejo, s: 1.0, e: ease.inOut }, { t: c.h_fora, s: 1.02, e: ease.inOut }, { t: c.t_riqueza, s: 1.0, e: ease.inOut }, { t: c.t_motivo, s: 1.02, e: ease.inOut }, { t: c.p_chove, s: 1.0, e: ease.inOut }, { t: c.p_sol, s: 1.02, e: ease.inOut }, { t: c.p_limpar, s: 1.0, e: ease.inOut }, { t: c.v_clima, s: 1.02, e: ease.inOut }, { t: c.v_mar, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q1 > 0.01 ? <g opacity={q1}><path d="M100 712 H980" {...LJ} stroke={C.text} strokeWidth={13} /><Sbd x={540} y={706} s={1.28} q={cobre} /></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><path d="M100 712 H980" {...LJ} stroke={C.text} strokeWidth={13} /><Sbd x={360} y={706} s={0.94} /><Tt x={800} y={260} s={52} cor={C.text}>por volta de</Tt><Tt x={800} y={350} s={96} cor={A.hex}>1840</Tt><g opacity={li(c.t_riqueza)}><rect x={650} y={410} width={300} height={110} rx={22} {...LJ} stroke={C.text} strokeWidth={12} fill={ESC} /><Tt x={800} y={484} s={58} cor={C.text}>riqueza</Tt></g><g opacity={li(c.t_motivo)}><rect x={650} y={560} width={300} height={110} rx={22} {...LJ} stroke={A.hex} strokeWidth={12} fill={ESC} /><Tt x={800} y={634} s={46} cor={A.hex}>e mais uma</Tt></g></g> : null}
            {q3 > 0.01 ? <g opacity={q3}><rect x={590} y={150} width={180} height={560} {...LJ} stroke={C.text} strokeWidth={13} fill={ESC} /><path d="M590 250 L770 150 M590 370 L770 270 M590 490 L770 390 M590 610 L770 510 M610 710 L770 620" {...LJ} stroke={C.muted} strokeWidth={7} />{Array.from({ length: 8 }, (_, i) => <rect key={i} x={546} y={150 + i * 70} width={40} height={66} {...LJ} stroke={A.hex} strokeWidth={9} fill={ESC} />)}<Tt x={860} y={440} s={50} cor={C.text}>casa</Tt><Tt x={440} y={772} s={48} cor={A.hex}>azulejo</Tt><Chv t={t} x0={120} x1={500} y0={150} y1={640} o={li(c.p_chove) * (1 - 0.75 * li(c.p_sol))} /><g opacity={li(c.p_sol)}><circle cx={210} cy={240} r={62} {...LJ} stroke={C.text} strokeWidth={14} fill={ESC} />{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d={`M${210 + 86 * Math.cos((i * Math.PI) / 4)} ${240 + 86 * Math.sin((i * Math.PI) / 4)} L${210 + 112 * Math.cos((i * Math.PI) / 4)} ${240 + 112 * Math.sin((i * Math.PI) / 4)}`} {...LJ} stroke={C.text} strokeWidth={12} />)}<path d="M320 300 L532 420 L330 540 M330 496 L330 540 L374 540" {...LJ} stroke={A.hex} strokeWidth={15} /></g><g opacity={li(c.p_limpar)}><rect x={130} y={596} width={330} height={100} rx={22} {...LJ} stroke={A.hex} strokeWidth={12} fill={ESC} /><Tt x={295} y={664} s={48} cor={C.text}>fácil limpar</Tt></g></g> : null}
            {q4 > 0.01 ? <g opacity={q4}><path d="M100 620 H640" {...LJ} stroke={C.text} strokeWidth={13} /><Sbd x={350} y={614} s={0.92} ca={li(c.v_clima) > 0.5 ? A.hex : C.muted} /><g opacity={0.4 + 0.6 * li(c.v_mar)}><Ond x0={660} x1={960} y={630} t={t} cor={li(c.v_mar) > 0.5 ? A.hex : C.text} /><Tt x={800} y={560} s={62} cor={li(c.v_mar) > 0.5 ? A.hex : C.text}>o mar</Tt></g></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={60} cor={C.text}>e hoje,</Tt><Tt x={540} y={730} s={60} cor={C.text}>na praia?</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, mod - 0.12, 0.2))} size={58}>AZULEJO <G>POR FORA</G></TituloFolha>
      <TituloFolha p={prog(t, mod + 0.13, 0.3) * (1 - prog(t, cli - 0.12, 0.2))} size={58}>DUAS <G>RAZÕES</G></TituloFolha>
      <TituloFolha p={prog(t, cli + 0.13, 0.3) * (1 - prog(t, vir - 0.12, 0.2))} size={58}>CONTRA <G>CHUVA E SOL</G></TituloFolha>
      <TituloFolha p={prog(t, vir + 0.13, 0.3) * (1 - prog(t, X - 1.0, 0.2))} size={58}>VESTIDA PARA <G>O CLIMA</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · a maresia ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const ini = seg("acao") - 0.1, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const tre = c.a_parafuso - 0.75, abr = c.a_travando - 2.1, maq = c.a_maquina - 0.6, per = c.a_trocou - 1.9, fora = c.a_conta - 2.9, des = seg("desfecho") - 0.05, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, tre), q2 = w(tre, abr), q3 = w(abr, maq), q4 = w(maq, per), q5 = w(per, fora), q6 = w(fora, des), q7 = prog(t, des, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  const corre = Math.min(0.55, prog(t, abr + 0.3, 1.1, ease.inOut)) + (t > c.a_travando - 0.2 ? 0.015 * Math.sin(t * 26) : 0);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_parafuso, s: 1.0, e: ease.inOut }, { t: c.a_dobradica, s: 1.02, e: ease.inOut }, { t: c.a_trilho, s: 1.0, e: ease.inOut }, { t: c.a_travando, s: 1.02, e: ease.inOut }, { t: c.a_maquina, s: 1.0, e: ease.inOut }, { t: c.a_trocou, s: 1.02, e: ease.inOut }, { t: c.a_conta, s: 1.0, e: ease.inOut }, { t: c.d_vista, s: 1.02, e: ease.inOut }, { t: c.d_parafuso, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><path d="M90 640 H560" {...LJ} stroke={C.text} strokeWidth={13} /><g {...LJ} stroke={C.text} strokeWidth={13}><rect x={170} y={180} width={300} height={456} fill={ESC} />{[0, 1, 2, 3].map((i) => [0, 1].map((k) => <rect key={`${i}${k}`} x={212 + k * 128} y={222 + i * 102} width={88} height={62} strokeWidth={9} />))}</g><Ond x0={580} x1={970} y={650} t={t} />{Array.from({ length: 16 }, (_, i) => { const k = (t * 0.45 + ((i * 7) % 16) / 16) % 1; return <circle key={i} cx={900 - 400 * k} cy={560 - ((i * 53) % 330) + 24 * Math.sin(t * 2 + i)} r={9} fill={C.warn} opacity={Math.sin(k * Math.PI)} />; })}<Tt x={760} y={180} s={72} cor={C.warn}>sal</Tt></g> : null}
          {q2 > 0.01 ? <g opacity={q2}>{([[212, "parafuso", c.a_parafuso, 0], [522, "dobradiça", c.a_dobradica, 1], [832, "trilho", c.a_trilho, 2]] as [number, string, number, number][]).map(([x, a, k, i]) => { const on = li(k) > 0.5, cor = on ? A.hex : C.muted; return <g key={a} opacity={0.45 + 0.55 * li(k)}><rect x={x - 138} y={190} width={276} height={400} rx={22} {...LJ} stroke={cor} strokeWidth={12} fill={ESC} />{i === 0 ? <Prf x={x} y={392} s={1.08} f={li(k + 0.3)} /> : i === 1 ? <Dbr x={x} y={390} s={0.95} /> : <Trl x={x} y={392} s={0.98} />}{i ? <g fill={C.warn} opacity={li(k + 0.3)}>{[[-60, -66, 15], [54, 10, 12], [-40, 74, 14], [66, 78, 17]].map(([p, q, r], j) => <circle key={j} cx={x + p} cy={392 + q} r={r} />)}</g> : null}<Tt x={x} y={682} s={54} cor={on ? C.text : C.muted}>{a}</Tt></g>; })}</g> : null}
          {q3 > 0.01 ? <g opacity={q3}><g {...LJ} stroke={C.text} strokeWidth={14}><rect x={190} y={150} width={700} height={470} fill={ESC} /><rect x={206} y={168} width={330} height={434} stroke={C.muted} /><rect x={206 + 335 * (1 - corre)} y={168} width={330} height={434} fill={ESC} stroke={t > c.a_travando - 0.2 ? C.warn : A.hex} /><path d={`M${236 + 335 * (1 - corre)} 340 V430`} strokeWidth={20} stroke={t > c.a_travando - 0.2 ? C.warn : A.hex} /></g><Tt x={540} y={724} s={64} cor={t > c.a_travando - 0.2 ? C.warn : C.text}>{t > c.a_travando - 0.2 ? "travou aqui?" : "abra e feche"}</Tt></g> : null}
          {q4 > 0.01 ? <g opacity={q4}><path d="M860 120 V730" {...LJ} stroke={C.text} strokeWidth={22} /><Maq x={500} y={380} s={1.35} t={t} f={li(c.a_maquina + 1.3)} /><path d="M790 330 H850 M790 400 H850" {...LJ} stroke={C.text} strokeWidth={13} /><Tt x={490} y={714} s={62} cor={li(c.a_maquina + 1.3) > 0.5 ? C.warn : C.text}>{li(c.a_maquina + 1.3) > 0.5 ? "tem ferrugem?" : "do lado de fora"}</Tt></g> : null}
          {q5 > 0.01 ? <g opacity={q5}><path d="M210 130 H770 L850 210 V690 H210 Z M770 130 V210 H850" {...LJ} stroke={A.hex} strokeWidth={14} fill={ESC} /><Tt x={490} y={236} s={58} cor={C.text}>o que já trocou?</Tt>{["parafusos", "portão", "máquina de ar"].map((a, i) => <g key={a} opacity={0.3 + 0.7 * li(c.a_trocou + 0.1 + i * 0.3)}><circle cx={290} cy={330 + i * 88} r={20} fill={A.hex} /><path d={`M340 ${362 + i * 88} H780`} {...LJ} stroke={C.muted} strokeWidth={6} /><Tt x={560} y={348 + i * 88} s={50} cor={C.text}>{a}</Tt></g>)}<Tt x={530} y={640} s={50} cor={A.hex} o={li(c.a_trocou + 1.3)}>de quanto em quanto?</Tt></g> : null}
          {q6 > 0.01 ? <g opacity={q6}><path d="M90 640 H990" {...LJ} stroke={C.text} strokeWidth={13} /><Gt x={300} y={628} s={2.0} cor={C.text} /><Tt x={300} y={724} s={48} cor={C.text}>de outra cidade</Tt><Gt x={860} y={628} s={2.0} cor={A.hex} /><Tt x={860} y={724} s={56} cor={A.hex}>você</Tt><path d="M390 190 H700 Q726 190 726 216 V400 Q726 426 700 426 H680 L730 486 L610 426 H390 Q364 426 364 400 V216 Q364 190 390 190 Z" {...LJ} stroke={li(c.a_conta) > 0.5 ? A.hex : C.muted} strokeWidth={13} fill={ESC} /><Tt x={545} y={286} s={52} cor={C.text} o={0.35 + 0.65 * li(c.a_conta)}>aqui tem</Tt><Tt x={545} y={356} s={52} cor={C.text} o={0.35 + 0.65 * li(c.a_conta)}>essa conta</Tt></g> : null}
          {q7 > 0.01 ? <g opacity={q7}><g {...LJ} stroke={li(c.d_vista) > 0.5 ? A.hex : C.text} strokeWidth={14}><rect x={110} y={170} width={460} height={420} fill={ESC} /><path d="M340 170 V590" /><circle cx={450} cy={270} r={42} /></g><Ond x0={140} x1={320} y={440} t={t} cor={li(c.d_vista) > 0.5 ? A.hex : C.text} /><Ond x0={360} x1={550} y={440} t={t} cor={li(c.d_vista) > 0.5 ? A.hex : C.text} /><Tt x={340} y={690} s={62} cor={C.text}>a vista</Tt><g opacity={0.35 + 0.65 * li(c.d_parafuso)}><Prf x={790} y={390} s={1.4} f={li(c.d_parafuso)} cor={C.text} /><Tt x={790} y={690} s={62} cor={li(c.d_parafuso) > 0.5 ? C.warn : C.text}>o parafuso</Tt></g></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, tre - 0.12, 0.2))} size={58}>O QUE O <G>SAL ATACA</G></TituloFolha>
      <TituloFolha p={prog(t, tre + 0.13, 0.3) * (1 - prog(t, abr - 0.12, 0.2))} size={58}>PRIMEIRO, <G>AS PEÇAS</G></TituloFolha>
      <TituloFolha p={prog(t, abr + 0.13, 0.3) * (1 - prog(t, maq - 0.12, 0.2))} size={58}>TESTE <G>TUDO</G></TituloFolha>
      <TituloFolha p={prog(t, maq + 0.13, 0.3) * (1 - prog(t, per - 0.12, 0.2))} size={58}>OLHE <G>LÁ FORA</G></TituloFolha>
      <TituloFolha p={prog(t, per + 0.13, 0.3) * (1 - prog(t, fora - 0.12, 0.2))} size={58}>PERGUNTE <G>AO DONO</G></TituloFolha>
      <TituloFolha p={prog(t, fora + 0.13, 0.3) * (1 - prog(t, des - 0.12, 0.2))} size={58}>CONTE <G>ANTES</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>A VISTA <G>E A CONTA</G></TituloFolha>
    </div>
  );
};
