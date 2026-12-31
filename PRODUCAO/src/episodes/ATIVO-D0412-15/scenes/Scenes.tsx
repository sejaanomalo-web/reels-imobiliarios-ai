import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0412-15 — "Por que o pneu é preto" (grade 12/04/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Pneu preto × borracha clara → gastava rápido → pó de carvão → dura mais, até no sol → a feia protege → camada da laje e chuva → gasta → três perguntas → cantos do teto → antes da proposta → fora da foto.
 * Desenhos ilustrativos. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Pneu de lado (centro em 0, raio 250): `c` 0–1 claro, `g` 0–1 gasto, `r` giro, `k` contorno. */
export const Pne: React.FC<{ x: number; y: number; s?: number; c?: number; g?: number; r?: number; k?: string }> = ({ x, y, s = 1, c = 0, g = 0, r = 0, k = NOIR.branco }) => { const R = 250 - 44 * g; return <g transform={`translate(${x} ${y}) scale(${s})`}><circle r={(R + 128) / 2} fill="none" stroke={FUNDO} strokeWidth={R - 128} /><circle r={(R + 128) / 2} fill="none" stroke={NOIR.branco} strokeWidth={R - 128} opacity={0.92 * c} /><g transform={`rotate(${r})`} {...L} stroke={c > 0.5 ? NOIR.cinza : k} strokeWidth={13}>{Array.from({ length: 18 }, (_, i) => <path key={i} d={`M0 ${-R} V${-R + 34 * (1 - g) + 3}`} transform={`rotate(${i * 20})`} />)}</g><g {...L} stroke={k}><circle r={R} strokeWidth={17} /><circle r={128} strokeWidth={15} fill={FUNDO} /></g><g transform={`rotate(${r})`} {...L} stroke={k} strokeWidth={14}>{[0, 1, 2, 3, 4].map((i) => <path key={i} d="M0 -36 V-112" transform={`rotate(${i * 72})`} />)}<circle r={36} /></g></g>; };
/** Prédio com a camada sobre a laje (base em 0, 420 × 470): `c` cor da camada, `u` último andar aceso. */
const Pre: React.FC<{ x: number; y: number; s?: number; k: string; c: string; u?: boolean }> = ({ x, y, s = 1, k, c, u }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k}><rect x={-190} y={-430} width={380} height={430} rx={8} strokeWidth={16} fill={FUNDO} />{[0, 1, 2].map((r) => <g key={r} stroke={u && r === 0 ? A.hex : k}>{[-110, 0, 110].map((q) => <rect key={q} x={q - 34} y={-380 + r * 126} width={68} height={70} rx={5} strokeWidth={11} />)}</g>)}<path d="M-206 -456 H206" strokeWidth={34} stroke={c} /></g>;
/** Sol (centro em 0). */
const Sol: React.FC<{ x: number; y: number; s?: number; k: string; r?: number }> = ({ x, y, s = 1, k, r = 0 }) => <g transform={`translate(${x} ${y}) scale(${s}) rotate(${r})`} {...L} stroke={k} strokeWidth={14}><circle r={48} />{Array.from({ length: 8 }, (_, i) => <path key={i} d="M0 -76 V-108" transform={`rotate(${i * 45})`} />)}</g>;
/** Câmera (centro em 0, 220 × 150). */
const Cam: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k} strokeWidth={14}><rect x={-110} y={-62} width={220} height={140} rx={18} fill={FUNDO} /><path d="M-50 -62 L-32 -94 H32 L50 -62" fill={FUNDO} /><circle cy={8} r={42} /></g>;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const cla = seg("claro") - 0.05, car = seg("carvao") - 0.05, dur = c.p_durar - 0.65, vir = seg("virada") - 0.05, aca = seg("acao") - 0.05, gas = c.a_gasta - 0.4, ven = c.a_tres - 3.6, per = c.a_quando - 0.75, can = c.a_cantos - 2.4, pro = c.a_proposta - 2.3, fim = seg("desfecho") - 0.05;
  const s1 = w(-0.5, cla - 0.2), s2 = w(cla, car - 0.2), s3 = w(car, dur - 0.2), s4 = w(dur, vir - 0.2), s5 = w(vir, aca - 0.2), s6 = w(aca, gas - 0.2), s7 = w(gas, ven - 0.2), s8 = w(ven, per - 0.2), s9 = w(per, can - 0.2), s10 = w(can, pro - 0.2), s11 = w(pro, fim - 0.2), s12 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const ac = (k: number) => (li(k) > 0.5 ? A.hex : NOIR.branco);
  const vv = (k: number) => (li(k) > 0.5 ? VIVA : NOIR.branco);
  const H = (p: { v?: boolean }) => <Halo x={540} y={870} r={480} p={0.55} cor={p.v ? VIVA : A.hex} />;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_pneu, s: 1.0, e: ease.inOut }, { t: c.h_branca, s: 1.02, e: ease.inOut }, { t: c.t_claros, s: 1.0, e: ease.inOut }, { t: c.t_gastavam, s: 1.02, e: ease.inOut }, { t: c.p_carvao, s: 1.0, e: ease.inOut }, { t: c.p_preta, s: 1.02, e: ease.inOut }, { t: c.p_durar, s: 1.0, e: ease.inOut }, { t: c.p_sol, s: 1.02, e: ease.inOut }, { t: c.v_protecao, s: 1.0, e: ease.inOut }, { t: c.a_laje, s: 1.02, e: ease.inOut }, { t: c.a_chuva, s: 1.0, e: ease.inOut }, { t: c.a_gasta, s: 1.02, e: ease.inOut }, { t: c.a_tres, s: 1.0, e: ease.inOut }, { t: c.a_quando, s: 1.02, e: ease.inOut }, { t: c.a_quem, s: 1.0, e: ease.inOut }, { t: c.a_paga, s: 1.02, e: ease.inOut }, { t: c.a_cantos, s: 1.0, e: ease.inOut }, { t: c.a_amarela, s: 1.02, e: ease.inOut }, { t: c.a_proposta, s: 1.0, e: ease.inOut }, { t: c.d_protege, s: 1.02, e: ease.inOut }, { t: c.d_foto, s: 1.0, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · preto por fora, branca de origem */}
          {s1 > 0.01 ? <g opacity={s1}><H /><Pne x={540} y={905} s={1.04} r={t * 26} c={prog(t, c.h_branca - 0.3, 0.6)} k={ac(c.h_pneu)} /></g> : null}
          {/* 2 · claro e gasto */}
          {s2 > 0.01 ? <g opacity={s2}><H v /><path d="M130 1176 H950" {...L} stroke={NOIR.cinza} strokeWidth={14} strokeDasharray="60 40" strokeDashoffset={-t * 160} /><Pne x={540} y={908} s={1.02} c={1} g={prog(t, c.t_gastavam - 0.2, 0.7)} r={t * 90} k={vv(c.t_gastavam)} /><g opacity={li(c.t_gastavam)}>{[[250, 1120], [200, 1080], [290, 1060], [170, 1136]].map(([x, y], i) => <circle key={i} cx={x - 12 * Math.sin(t * 6 + i)} cy={y} r={10 + (i % 3) * 4} fill={VIVA} />)}</g></g> : null}
          {/* 3 · pó de carvão */}
          {s3 > 0.01 ? <g opacity={s3}><H /><g {...L} stroke={ac(c.p_carvao)} strokeWidth={15} transform="translate(540 670) rotate(158)"><path d="M-90 66 H90 L70 -56 H-70 Z" fill={FUNDO} /><path d="M-70 -56 H70" strokeWidth={22} /></g>{Array.from({ length: 14 }, (_, i) => { const p = (t * 0.9 + i * 0.31) % 1; return <circle key={i} cx={500 + ((i * 37) % 90)} cy={740 + p * 130} r={5 + (i % 3) * 3} fill={NOIR.branco} opacity={li(c.p_carvao) * (1 - p * 0.6)} />; })}<Pne x={540} y={1020} s={0.62} c={1 - prog(t, c.p_preta - 0.5, 0.8)} k={ac(c.p_preta)} /></g> : null}
          {/* 4 · dura mais, até no sol */}
          {s4 > 0.01 ? <g opacity={s4}><H /><Pne x={246} y={760} s={0.42} c={1} g={1} k={NOIR.cinza} /><path d="M400 760 H520" {...L} stroke={VIVA} strokeWidth={34} /><Pne x={246} y={1040} s={0.42} k={ac(c.p_durar)} /><path d={`M400 1040 H${420 + 480 * prog(t, c.p_durar - 0.2, 0.9)}`} {...L} stroke={ac(c.p_durar)} strokeWidth={34} /><g opacity={li(c.p_sol)}><Sol x={790} y={840} s={1.0} k={NOIR.branco} r={t * 14} /></g></g> : null}
          {/* 5 · a parte feia protegia */}
          {s5 > 0.01 ? <g opacity={s5}><H /><path d="M540 610 L800 706 V900 Q800 1090 540 1190 Q280 1090 280 900 V706 Z" {...L} stroke={ac(c.v_protecao)} strokeWidth={20} fill={FUNDO} /><Pne x={540} y={890} s={0.72} k={NOIR.branco} /></g> : null}
          {/* 6 · a camada da laje */}
          {s6 > 0.01 ? <g opacity={s6}><H /><Pre x={540} y={1180} s={0.98} k={NOIR.branco} c={ac(c.a_laje)} />{Array.from({ length: 12 }, (_, i) => { const p = (t * 1.3 + i * 0.27) % 1; return <path key={i} d={`M${350 + i * 35} ${612 + p * 74} v26`} {...L} stroke={NOIR.branco} strokeWidth={9} opacity={li(c.a_chuva) * (1 - p)} />; })}<g opacity={li(c.a_fotografa - 0.6)}><Cam x={900} y={960} s={0.7} k={NOIR.cinza} /><path d="M830 1020 L970 896" {...L} stroke={VIVA} strokeWidth={17} /></g></g> : null}
          {/* 7 · ela gasta */}
          {s7 > 0.01 ? <g opacity={s7}><H v /><Sol x={270} y={700} s={0.96} k={ac(c.a_gasta)} r={t * 14} />{Array.from({ length: 6 }, (_, i) => { const p = (t * 1.2 + i * 0.29) % 1; return <path key={i} d={`M${640 + i * 52} ${640 + p * 150} v30`} {...L} stroke={NOIR.branco} strokeWidth={10} opacity={1 - p} />; })}<g {...L}><rect x={150} y={990} width={780} height={150} rx={8} stroke={NOIR.branco} strokeWidth={16} fill={FUNDO} /><path d="M140 950 H330 l26 22 l30 -26 l22 14 H620 l20 20 l34 -30 l20 16 H940" stroke={vv(c.a_gasta)} strokeWidth={34} strokeDasharray={li(c.a_gasta) > 0.5 ? "190 26" : undefined} /><path d="M364 990 l-18 54 l26 30 M646 990 l22 60 l-20 34" stroke={VIVA} strokeWidth={11} opacity={li(c.a_gasta + 0.6)} /></g></g> : null}
          {/* 8 · último andar ou casa com laje */}
          {s8 > 0.01 ? <g opacity={s8}><H /><Pre x={330} y={1176} s={0.92} k={NOIR.branco} c={A.hex} u /><g transform="translate(766 1176)" {...L} stroke={NOIR.branco} strokeWidth={16}><rect x={-150} y={-230} width={300} height={230} rx={6} fill={FUNDO} /><rect x={-110} y={-176} width={90} height={80} rx={5} strokeWidth={12} /><path d="M30 0 V-140 H104 V0" strokeWidth={12} /><path d="M-170 -254 H170" stroke={A.hex} strokeWidth={32} /></g></g> : null}
          {/* 9 · três perguntas */}
          {s9 > 0.01 ? <g opacity={s9}><H />{([["quando foi feita?", c.a_quando], ["quem fez? tem nota?", c.a_quem], ["quem paga a próxima?", c.a_paga]] as [string, number][]).map(([a, k], i) => <g key={a} opacity={0.3 + 0.7 * li(k)}><rect x={140} y={640 + i * 184} width={800} height={148} rx={26} {...L} stroke={ac(k)} strokeWidth={16} fill={FUNDO} /><Tx x={540} y={734 + i * 184} s={64} cor={ac(k)}>{a}</Tx></g>)}</g> : null}
          {/* 10 · canto do teto */}
          {s10 > 0.01 ? <g opacity={s10}><H v={li(c.a_amarela) > 0.5} /><g {...L} stroke={NOIR.branco} strokeWidth={16}><path d="M150 640 L540 780 L930 640 M540 780 V1180" /></g><g opacity={li(c.a_amarela)}><path d="M452 752 Q470 838 520 850 Q532 930 572 902 Q600 850 640 826 Q660 770 636 750 L540 784 Z" {...L} stroke={VIVA} strokeWidth={13} fill={VIVA} fillOpacity={0.4} /></g><g transform={`translate(${620 - 60 * li(c.a_cantos)} ${900 - 70 * li(c.a_cantos)})`} {...L} stroke={ac(c.a_cantos)} strokeWidth={18}><circle r={132} /><path d="M94 94 L206 206" strokeWidth={30} /></g></g> : null}
          {/* 11 · diga antes da proposta */}
          {s11 > 0.01 ? <g opacity={s11}><H /><Figura t={t} x={290} y={1172} s={1.08} pose="apontando" tom="verde" /><Figura t={t} x={800} y={1172} s={1.08} pose="pe" tom="luz" flip /><g transform="translate(545 800)" {...L} stroke={ac(c.a_proposta - 1.2)} strokeWidth={15}><rect x={-110} y={-150} width={220} height={290} rx={14} fill={FUNDO} /><path d="M-66 -90 H66 M-66 -40 H66 M-66 10 H20" strokeWidth={13} stroke={NOIR.cinza} /><path d="M-60 82 l30 30 l70 -76" strokeWidth={17} opacity={li(c.a_proposta)} /></g></g> : null}
          {/* 12 · fora da foto */}
          {s12 > 0.01 ? <g opacity={s12}><H /><Pre x={540} y={1180} s={1.0} k={NOIR.branco} c={ac(c.d_protege)} /><path d="M270 860 V776 H354 M810 860 V776 H726 M270 1110 V1190 H354 M810 1110 V1190 H726" {...L} stroke={NOIR.cinza} strokeWidth={15} opacity={li(c.d_foto - 0.5)} /><g opacity={li(c.d_foto - 0.5)}><Tx x={890} y={1000} s={56} cor={NOIR.cinza}>foto</Tx></g></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={cla - 0.2} linhas={[{ texto: "POR QUE", size: 120 }, { texto: "ELE É PRETO?", cor: "verde", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={cla + 0.25} ate={car - 0.2} linhas={[{ texto: "ERA CLARO,", size: 112 }, { texto: "E GASTAVA", cor: "verde", size: 112 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={car + 0.25} ate={dur - 0.2} linhas={[{ texto: "ENTROU O", size: 112 }, { texto: "PÓ DE CARVÃO", cor: "verde", size: 100 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={dur + 0.25} ate={vir - 0.2} linhas={[{ texto: "PASSOU A", size: 116 }, { texto: "DURAR MAIS", cor: "verde", size: 112 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vir + 0.25} ate={aca - 0.2} linhas={[{ texto: "A PARTE FEIA", size: 100 }, { texto: "PROTEGE", cor: "verde", size: 128 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={aca + 0.25} ate={gas - 0.2} linhas={[{ texto: "A DO PRÉDIO", size: 100 }, { texto: "FICA NA LAJE", cor: "verde", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={gas + 0.25} ate={ven - 0.2} linhas={[{ texto: "SOL E CHUVA", size: 104 }, { texto: "GASTAM", cor: "verde", size: 132 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={ven + 0.25} ate={per - 0.2} linhas={[{ texto: "ÚLTIMO ANDAR", size: 96 }, { texto: "OU LAJE?", cor: "verde", size: 124 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={per + 0.25} ate={can - 0.2} linhas={[{ texto: "FAÇA TRÊS", size: 112 }, { texto: "PERGUNTAS", cor: "verde", size: 116 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={can + 0.25} ate={pro - 0.2} linhas={[{ texto: "OLHE", size: 130 }, { texto: "OS CANTOS", cor: "verde", size: 116 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={pro + 0.25} ate={fim - 0.2} linhas={[{ texto: "CONTE ANTES", size: 100 }, { texto: "DA PROPOSTA", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "QUASE NUNCA", size: 100 }, { texto: "SAI NA FOTO", cor: "verde", size: 108 }]} top={250} respiro={20} />
    </div>
  );
};
