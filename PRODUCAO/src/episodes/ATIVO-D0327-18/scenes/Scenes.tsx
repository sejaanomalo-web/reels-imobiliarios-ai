import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0327-18 — "A padaria que queimou Londres" (grade 27/03/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: padaria com a chama e as casas ao lado, fogo passando de telhado em telhado em 1666, casas novas de tijolo com parede no meio, duas casas em corte com a parede dividida acesa.
 * Folha 2 (mergulho): geminada de hoje, parede até o telhado × parada no forro, alçapão, som e fumaça por cima, um minuto encostado, cano e tomada, calha única, conversa com o vizinho e engenheiro, casa comprada e parede dividida.
 * Pessoas em pictograma, sem retrato; desenhos ilustrativos, fora de escala.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Pessoa (~44 × 100, base em 0): `b` braço apontado (-1 esquerda, 1 direita). */
const Gt: React.FC<{ x: number; y: number; s?: number; cor: string; b?: number; c?: boolean }> = ({ x, y, s = 1, cor, b = 0, c }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={5}><circle cy={-86} r={14} fill={ESC} />{c ? <path d="M-18 -90 Q-18 -108 0 -108 Q18 -108 18 -90 Z M-23 -90 H23" fill={ESC} strokeWidth={4} /> : null}<path d="M-22 0 V-40 Q-22 -64 0 -64 Q22 -64 22 -40 V0 Z" fill={ESC} />{b ? <path d={`M${b * 14} -52 L${b * 48} -64`} strokeWidth={8} /> : null}</g>;
/** Chama (base em 0, ~90 × 130). */
export const Cha: React.FC<{ x: number; y: number; s?: number; k: string; t: number; o?: number }> = ({ x, y, s = 1, k, t, o = 1 }) => <g transform={`translate(${x} ${y}) scale(${s * (1 + 0.05 * Math.sin(t * 9 + x))} ${s * (1 + 0.09 * Math.sin(t * 7 + x))})`} {...LJ} stroke={k} strokeWidth={12} opacity={o}><path d="M0 0 Q-50 -6 -46 -54 Q-42 -84 -20 -104 Q-18 -78 -4 -74 Q-10 -112 16 -138 Q16 -104 36 -80 Q56 -50 40 -20 Q28 0 0 0 Z" fill={ESC} /><path d="M0 -8 Q-20 -14 -16 -36 Q-10 -48 2 -58 Q6 -42 16 -34 Q20 -12 0 -8" strokeWidth={8} /></g>;
/** Casa de Londres (base em 0, 170 × 300): `k` traço; `pd` porta de padaria com pão. */
export const Cld: React.FC<{ x: number; y: number; k: string; pd?: boolean; tj?: boolean }> = ({ x, y, k, pd, tj }) => <g transform={`translate(${x} ${y})`} {...LJ} stroke={k} strokeWidth={13}><path d="M-85 0 V-200 L0 -300 L85 -200 V0 Z" fill={ESC} />{tj ? [0, 1, 2, 3, 4].map((i) => <path key={i} d={`M-66 ${-24 - i * 36} h${i % 2 ? 44 : 62} m18 0 h${i % 2 ? 62 : 44}`} strokeWidth={7} opacity={0.75} />) : <><path d="M-85 -110 H85" strokeWidth={9} />{pd ? <><path d="M-58 -36 Q-58 -76 0 -76 Q58 -76 58 -36 Z M-24 -72 L-14 -44 M10 -74 L20 -44" strokeWidth={9} /></> : <><rect x={-24} y={-70} width={48} height={70} strokeWidth={9} /></>}<rect x={-26} y={-180} width={52} height={46} strokeWidth={9} /></>}</g>;
/** Duas casas geminadas em corte (base em 0, 720 × 420): `kp` parede dividida; `ate` 0 forro, 1 telhado; `k` contorno. */
export const Gem: React.FC<{ x: number; y: number; s?: number; k: string; kp: string; ate: number; kf?: string; alc?: string }> = ({ x, y, s = 1, k, kp, ate, kf = C.muted, alc }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={14}><path d="M-340 0 V-240 M340 0 V-240 M-385 -222 L0 -420 L385 -222" /><path d={alc ? "M-340 -240 H-230 M-120 -240 H340" : "M-340 -240 H340"} stroke={kf} strokeWidth={9} />{alc ? <path d="M-230 -240 L-150 -186" stroke={alc} strokeWidth={14} /> : null}<path d={`M0 0 V${-240 - 172 * ate}`} stroke={kp} strokeWidth={26} />{[-1, 1].map((q) => <g key={q} strokeWidth={9}><rect x={q * 270 - 28} y={-108} width={56} height={108} /></g>)}</g>;
/** Onda de som ou fumaça: de (x, y), `n` ondas para a direita. */
const Ond: React.FC<{ x: number; y: number; k: string; t: number; d?: number; o?: number; w?: number }> = ({ x, y, k, t, d = 1, o = 1, w = 3 }) => <g {...LJ} stroke={k} strokeWidth={13} opacity={o}>{Array.from({ length: w }, (_, i) => <path key={i} d={`M${x + d * i * 40} ${y - 30 - i * 16} Q${x + d * (i * 40 + 34 + i * 6)} ${y} ${x + d * i * 40} ${y + 30 + i * 16}`} opacity={0.35 + 0.65 * Math.abs(Math.sin(t * 4 - i * 0.8))} />)}</g>;
/** Chão: linha em `y`. */
const Cho: React.FC<{ y: number; a?: number; b?: number }> = ({ y, a = 90, b = 970 }) => <path d={`M${a} ${y} H${b}`} {...LJ} stroke={C.muted} strokeWidth={14} />;

/* ------------------------------------------------ 1 · o fogo e a parede ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0, X = seg("acao") + 0.7;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 1.05, 0.2);
  const fog = seg("fogo") - 0.05, lei = seg("lei") - 0.05, vir = seg("virada") - 0.05, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(-0.5, fog), q2 = w(fog, lei), q3 = w(lei, vir), q4 = prog(t, vir, 0.25);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  const XS = [186, 356, 526, 696, 866], anda = prog(t, c.t_fogo - 0.4, 1.7, ease.linear) * 5;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.03 }, { t: c.h_padaria, s: 1.0, e: ease.inOut }, { t: c.h_casas, s: 1.02, e: ease.inOut }, { t: c.t_londres, s: 1.0, e: ease.inOut }, { t: c.t_coladas, s: 1.02, e: ease.inOut }, { t: c.t_fogo, s: 1.0, e: ease.inOut }, { t: c.p_tijolo, s: 1.02, e: ease.inOut }, { t: c.p_parede, s: 1.0, e: ease.inOut }, { t: c.v_divide, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q1 > 0.01 ? <g opacity={q1}>{XS.map((x, i) => <Cld key={x} x={x} y={620} k={i === 0 ? on(c.h_padaria) : li(c.h_casas) > 0.5 ? C.warn : C.text} pd={i === 0} />)}<Cho y={628} /><Cha x={186} y={330} s={1.05} k={C.warn} t={t} o={0.4 + 0.6 * li(c.h_padaria)} /><Tt x={610} y={250} s={92} cor={C.warn} o={li(c.h_casas)}>13 mil casas</Tt></g> : null}
            {q2 > 0.01 ? <g opacity={q2}>{XS.map((x, i) => <g key={x}><Cld x={x} y={640} k={anda > i ? C.warn : on(c.t_coladas)} pd={i === 0} /><Cha x={x} y={350} s={0.85} k={C.warn} t={t} o={i === 0 ? 1 : Math.min(1, Math.max(0, anda - i))} /></g>)}<Cho y={648} /><Tt x={526} y={740} s={56} cor={on(c.t_londres)} o={0.4 + 0.6 * li(c.t_londres)}>casas coladas</Tt></g> : null}
            {q3 > 0.01 ? <g opacity={q3}><Cld x={280} y={640} k={on(c.p_tijolo)} tj /><Cld x={450} y={640} k={on(c.p_tijolo)} tj /><path d={`M365 640 V${640 - 400 * prog(t, c.p_parede - 0.6, 0.6, ease.out)}`} {...LJ} stroke={A.hex} strokeWidth={30} opacity={li(c.p_parede - 0.4)} /><Cho y={648} a={150} b={590} />{["tijolo ou pedra", "parede no meio"].map((a, i) => { const z = i ? c.p_parede : c.p_tijolo; return <g key={a} opacity={0.35 + 0.65 * li(z)}><rect x={600} y={290 + i * 170} width={370} height={120} rx={16} {...LJ} stroke={on(z)} strokeWidth={13} fill={ESC} /><Tt x={785} y={367 + i * 170} s={43} cor={on(z)}>{a}</Tt></g>; })}</g> : null}
            {q4 > 0.01 ? <g opacity={q4}><Gem x={530} y={650} k={C.text} kp={on(c.v_divide)} ate={1} /><Cho y={660} /><Gt x={330} y={650} s={1.5} cor={C.text} /><Gt x={730} y={650} s={1.5} cor={C.text} /></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={58} cor={C.text}>comece</Tt><Tt x={540} y={730} s={58} cor={C.text}>por ela</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, fog - 0.12, 0.2))} size={58}>FOGO <G>NA PADARIA</G></TituloFolha>
      <TituloFolha p={prog(t, fog + 0.13, 0.3) * (1 - prog(t, lei - 0.12, 0.2))} size={58}>LONDRES, <G>1666</G></TituloFolha>
      <TituloFolha p={prog(t, lei + 0.13, 0.3) * (1 - prog(t, vir - 0.12, 0.2))} size={58}>A LEI <G>DEPOIS DO FOGO</G></TituloFolha>
      <TituloFolha p={prog(t, vir + 0.13, 0.3) * (1 - prog(t, X - 1.05, 0.2))} size={58}>A PAREDE <G>QUE VOCÊ DIVIDE</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · a geminada ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const ini = seg("acao") + 0.3, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const tel = c.a_telhado - 1.7, alc = c.a_alcapao - 1.0, fum = c.a_fumaca - 1.45, esc = c.a_escute - 0.95, can = c.a_cano - 0.55, cal = c.a_calha - 0.65, viz = c.a_vizinho - 2.0, des = seg("desfecho") - 0.05, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, tel), q2 = w(tel, alc), q3 = w(alc, fum), q4 = w(fum, esc), q5 = w(esc, can), q6 = w(can, cal), q7 = w(cal, viz), q8 = w(viz, des), q9 = prog(t, des, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  const al = (k: number) => (li(k) > 0.5 ? C.warn : C.text);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_geminada, s: 1.0, e: ease.inOut }, { t: c.a_telhado, s: 1.02, e: ease.inOut }, { t: c.a_alcapao, s: 1.0, e: ease.inOut }, { t: c.a_fumaca, s: 1.02, e: ease.inOut }, { t: c.a_escute, s: 1.0, e: ease.inOut }, { t: c.a_cano, s: 1.02, e: ease.inOut }, { t: c.a_calha, s: 1.0, e: ease.inOut }, { t: c.a_vizinho, s: 1.02, e: ease.inOut }, { t: c.d_compra, s: 1.0, e: ease.inOut }, { t: c.d_divide, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><Gem x={530} y={660} k={on(c.a_geminada)} kp={A.hex} ate={1} /><Cho y={670} /></g> : null}
          {q2 > 0.01 ? <g opacity={q2}>{[0, 1].map((i) => { const z = c.a_telhado + i * 0.95; return <g key={i} opacity={0.4 + 0.6 * li(z)}><Gem x={300 + i * 460} y={560} s={0.52} k={C.text} kp={i ? al(z) : on(z)} ate={1 - i} /><Tt x={300 + i * 460} y={660} s={54} cor={i ? al(z) : on(z)}>{i ? "só até o forro" : "até o telhado"}</Tt></g>; })}</g> : null}
          {q3 > 0.01 ? <g opacity={q3}><Gem x={530} y={660} k={C.text} kp={C.text} ate={0} alc={on(c.a_alcapao)} /><Cho y={670} /><g {...LJ} stroke={on(c.a_alcapao)} strokeWidth={12}><path d="M320 660 L346 430 M396 660 L372 430" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${326 + i * 5} ${612 - i * 50} H${390 - i * 5}`} />)}</g><path d="M356 408 L470 300 L560 380 Z" {...LJ} stroke={A.hex} strokeWidth={9} fill={aa(0.18)} opacity={li(c.a_alcapao + 0.2)} /></g> : null}
          {q4 > 0.01 ? <g opacity={q4}><Gem x={530} y={660} k={C.text} kp={al(c.a_fumaca)} ate={0} /><Cho y={670} /><Gt x={330} y={660} s={1.5} cor={C.text} /><Gt x={730} y={660} s={1.5} cor={al(c.a_fumaca)} /><path d={`M400 390 q 40 -40 80 0 t 80 0 t 80 0`} {...LJ} stroke={C.warn} strokeWidth={17} strokeDasharray="34 22" strokeDashoffset={-t * 130} opacity={0.35 + 0.65 * li(c.a_fumaca - 0.5)} /><path d="M640 390 m-28 -24 l30 24 l-30 24" {...LJ} stroke={C.warn} strokeWidth={15} opacity={li(c.a_fumaca - 0.3)} /></g> : null}
          {q5 > 0.01 ? <g opacity={q5}><path d="M560 200 V660" {...LJ} stroke={A.hex} strokeWidth={34} /><Gt x={480} y={660} s={3.0} cor={on(c.a_escute)} /><Ond x={620} y={410} k={on(c.a_escute)} t={t} w={4} o={0.4 + 0.6 * li(c.a_escute)} /><Cho y={670} /><Tt x={240} y={360} s={72} cor={on(c.a_escute + 0.3)}>1 min</Tt></g> : null}
          {q6 > 0.01 ? <g opacity={q6}><path d="M440 200 H620 V660 H440 Z" {...LJ} stroke={C.text} strokeWidth={15} fill={ESC} /><path d="M530 200 V660" {...LJ} stroke={on(c.a_cano)} strokeWidth={24} strokeDasharray="52 26" /><Tt x={530} y={745} s={56} cor={on(c.a_cano)}>cano</Tt>{[0, 1].map((i) => <g key={i} opacity={0.35 + 0.65 * li(c.a_cano + 0.7)} {...LJ} stroke={on(c.a_cano + 0.7)} strokeWidth={13}><rect x={i ? 640 : 310} y={390} width={110} height={130} rx={16} fill={ESC} /><path d={`M${i ? 676 : 346} 455 v1 M${i ? 714 : 384} 455 v1`} strokeWidth={22} /></g>)}<g transform="translate(196 300)" {...LJ} stroke={al(c.a_cano + 2.2)} strokeWidth={13} opacity={0.35 + 0.65 * li(c.a_cano + 2.2)}><path d="M-90 -40 H50 V30 H-20 V110 H-70 V30 H-90 Z M50 -6 H150" fill={ESC} /></g><Tt x={200} y={745} s={52} cor={al(c.a_cano + 2.2)} o={0.35 + 0.65 * li(c.a_cano + 2.2)}>pergunte</Tt></g> : null}
          {q7 > 0.01 ? <g opacity={q7}><g {...LJ} strokeWidth={15}><path d="M110 250 L500 390 M950 250 L560 390" stroke={C.text} /><path d="M480 380 V430 H580 V380" stroke={on(c.a_calha)} strokeWidth={22} /><path d="M530 440 V660" stroke={on(c.a_calha)} strokeWidth={18} strokeDasharray="30 22" strokeDashoffset={-t * 110} /></g><Gt x={280} y={660} s={2.0} cor={on(c.a_calha + 1.6)} b={1} /><Gt x={780} y={660} s={2.0} cor={on(c.a_calha + 1.6)} b={-1} /><Cho y={670} /><Tt x={280} y={750} s={52} cor={on(c.a_calha + 1.6)}>quem limpa?</Tt><Tt x={780} y={750} s={52} cor={on(c.a_calha + 2.4)}>quem paga?</Tt></g> : null}
          {q8 > 0.01 ? <g opacity={q8}><path d="M530 260 V660" {...LJ} stroke={A.hex} strokeWidth={30} /><Gt x={330} y={660} s={2.5} cor={C.text} b={1} /><Gt x={690} y={660} s={2.5} cor={on(c.a_vizinho)} b={-1} /><Gt x={880} y={660} s={2.5} cor={on(c.a_vizinho + 1.0)} c /><Cho y={670} /><Tt x={690} y={750} s={50} cor={on(c.a_vizinho)}>vizinho</Tt><Tt x={885} y={750} s={42} cor={on(c.a_vizinho + 1.0)}>engenheiro</Tt></g> : null}
          {q9 > 0.01 ? <g opacity={q9}><Gem x={530} y={660} k={C.text} kp={on(c.d_divide)} ate={1} />{li(c.d_compra) > 0.5 ? <path d="M190 660 V420 H530 M190 660 H530 M145 438 L530 240" {...LJ} stroke={A.hex} strokeWidth={15} /> : null}<Cho y={676} /><Gt x={370} y={660} s={1.6} cor={on(c.d_compra)} /><Gt x={700} y={660} s={1.6} cor={C.text} /></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, tel - 0.12, 0.2))} size={58}>CASA <G>GEMINADA</G></TituloFolha>
      <TituloFolha p={prog(t, tel + 0.13, 0.3) * (1 - prog(t, alc - 0.12, 0.2))} size={58}>ATÉ ONDE <G>ELA SOBE?</G></TituloFolha>
      <TituloFolha p={prog(t, alc + 0.13, 0.3) * (1 - prog(t, fum - 0.12, 0.2))} size={58}>OLHE <G>PELO ALÇAPÃO</G></TituloFolha>
      <TituloFolha p={prog(t, fum + 0.13, 0.3) * (1 - prog(t, esc - 0.12, 0.2))} size={58}>PASSA <G>POR CIMA</G></TituloFolha>
      <TituloFolha p={prog(t, esc + 0.13, 0.3) * (1 - prog(t, can - 0.12, 0.2))} size={58}>ENCOSTE <G>E ESCUTE</G></TituloFolha>
      <TituloFolha p={prog(t, can + 0.13, 0.3) * (1 - prog(t, cal - 0.12, 0.2))} size={58}>ANTES <G>DE FURAR</G></TituloFolha>
      <TituloFolha p={prog(t, cal + 0.13, 0.3) * (1 - prog(t, viz - 0.12, 0.2))} size={58}>UMA <G>CALHA SÓ?</G></TituloFolha>
      <TituloFolha p={prog(t, viz + 0.13, 0.3) * (1 - prog(t, des - 0.12, 0.2))} size={58}>CONVERSE <G>ANTES DA OBRA</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>DUAS CASAS, <G>UMA PAREDE</G></TituloFolha>
    </div>
  );
};
