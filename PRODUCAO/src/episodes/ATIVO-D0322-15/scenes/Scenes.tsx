import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0322-15 — "O corte no meio da ponte" (grade 22/03/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Ponte com o corte no asfalto → estica no calor e encolhe no frio → folga acesa → sem folga, racha → piso da sala que levanta → piso estufado no caminho → nó do dedo na peça → cinco peças do teste → som cheio × som oco → fita, foto e dono → muitas juntas e alguém de obra → caixa guardada → ponte com folga e piso com folga.
 * Desenho ilustrativo, folgas exageradas. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Ponte de lado (centro em 0, ~860 de largura): `g` folga em px; `k` cor da folga; `r` 0–1 rachadura. */
export const Pnt: React.FC<{ x: number; y: number; s?: number; g: number; k?: string; o?: number; r?: number }> = ({ x, y, s = 1, g, k = NOIR.branco, o = 0, r = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L}>{[-1, 1].map((l) => <g key={l}><path d={`M${l * 430} -34 H${l * (g / 2 + 4)} V34 H${l * 430}`} strokeWidth={14} fill={FUNDO} /><path d={`M${l * 420} -92 H${l * (g / 2 + 14)} M${l * (g / 2 + 14)} -92 V-40 M${l * 170} -92 V-40 M${l * 320} -92 V-40`} strokeWidth={9} stroke={NOIR.cinza} /><path d={`M${l * 150} 40 L${l * 172} 250 M${l * 300} 40 L${l * 278} 250 M${l * 160} 130 H${l * 290}`} strokeWidth={14} /></g>)}{o > 0.02 ? <path d="M0 -150 V84" stroke={k} strokeWidth={Math.max(12, g * 0.45)} opacity={o} /> : null}{r > 0.02 ? <path d="M-6 -36 L18 -10 L-20 12 L10 36 M-6 -10 L-74 -34 M16 6 L78 34 M-20 14 L-60 34" stroke={k} strokeWidth={13} opacity={r} /> : null}</g>;
/** Água embaixo da ponte. */
const Agu: React.FC<{ y: number; t: number }> = ({ y, t }) => <g {...L} stroke={NOIR.linha} strokeWidth={11}>{[0, 1].map((j) => <path key={j} d={`M${130 + 14 * Math.sin(t * 1.4 + j)} ${y + j * 38} ${Array.from({ length: 8 }, (_, i) => `q 50 ${(i % 2 ? 1 : -1) * 24} 100 0`).join(" ")}`} />)}</g>;
/** Seta reta de (a,b) a (c,d). */
const Sta: React.FC<{ a: number; b: number; c: number; d: number; k: string; o?: number }> = ({ a, b, c, d, k, o = 1 }) => { const g = Math.atan2(d - b, c - a), p = (z: number) => `${c - 34 * Math.cos(g + z)} ${d - 34 * Math.sin(g + z)}`; return <path d={`M${a} ${b} L${c} ${d} M${p(0.6)} L${c} ${d} L${p(-0.6)}`} {...L} stroke={k} strokeWidth={15} opacity={o} />; };
/** Piso em corte: fileira de peças sobre a massa; `u` 0–1 levanta as duas do meio; `k` cor delas. */
const Fil: React.FC<{ y: number; u: number; k: string; w?: number }> = ({ y, u, k, w = 140 }) => { const g = 0.62 * u; return <g transform={`translate(540 ${y})`} {...L}><rect x={-430} y={16} width={860} height={70} strokeWidth={10} stroke={NOIR.linha} />{[-3, -2, 1, 2].map((i) => <rect key={i} x={i * w + 4} y={-18} width={w - 8} height={30} rx={4} strokeWidth={11} fill={FUNDO} />)}<rect x={-w} y={-18} width={w - 4} height={30} rx={4} strokeWidth={13} stroke={k} fill={FUNDO} transform={`rotate(${(-g * 180) / Math.PI} ${-w} 12)`} /><rect x={4} y={-18} width={w - 4} height={30} rx={4} strokeWidth={13} stroke={k} fill={FUNDO} transform={`rotate(${(g * 180) / Math.PI} ${w} 12)`} /></g>; };
/** Sofá de lado (base em 0). */
const Sfa: React.FC<{ x: number; y: number }> = ({ x, y }) => <g transform={`translate(${x} ${y})`} {...L} strokeWidth={12}><path d="M-120 -20 V-140 Q-120 -164 -96 -164 H96 Q120 -164 120 -140 V-20 Z M-150 -20 V-86 Q-150 -108 -128 -108 Q-106 -108 -106 -86 V-60 H106 V-86 Q106 -108 128 -108 Q150 -108 150 -86 V-20 Z M-118 -20 V0 M118 -20 V0" fill={FUNDO} /></g>;
/** Piso visto de cima, 5 × 5 (centro em 0, ~540): `f` cor de cada peça ou vazio. */
const Pis: React.FC<{ x: number; y: number; s?: number; f: (i: number, j: number) => string | null }> = ({ x, y, s = 1, f }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L}>{Array.from({ length: 25 }, (_, q) => { const i = q % 5, j = Math.floor(q / 5), k = f(i, j); return <g key={q} transform={`translate(${(i - 2) * 108} ${(j - 2) * 108})`}><rect x={-47} y={-47} width={94} height={94} rx={8} stroke={k ?? NOIR.linha} strokeWidth={k ? 13 : 8} fill={FUNDO} />{k ? <circle r={15} fill={k} stroke="none" /> : null}</g>; })}</g>;
/** Mão fechada batendo com o nó do dedo (ponto de contato em 0). */
const Mao: React.FC<{ x: number; y: number; k: string }> = ({ x, y, k }) => <g transform={`translate(${x} ${y})`} {...L} stroke={k} strokeWidth={13}><path d="M0 -4 L-30 -78 Q-34 -112 0 -118 L150 -150 Q196 -158 206 -112 L216 -52 Q222 -14 182 -6 L84 14 Q50 18 42 -14 L34 -44 L18 -4 Z" fill={FUNDO} /><path d="M212 -106 L300 -140 M218 -30 L322 -56 M52 -34 L150 -56 M60 -78 L150 -98" strokeWidth={11} /></g>;
/** Ondas de som sobre um ponto: `p` 0–1. */
const Ond: React.FC<{ x: number; y: number; k: string; p: number; t: number }> = ({ x, y, k, p, t }) => <g transform={`translate(${x} ${y})`} {...L} stroke={k} strokeWidth={13} opacity={p}>{[50, 92, 134].map((r, i) => <path key={r} d={`M${-r} 0 A${r} ${r} 0 0 1 ${r} 0`} opacity={0.35 + 0.65 * Math.max(0, Math.sin(t * 7 - i * 0.9))} />)}</g>;
/** Peça em corte com massa cheia ou vazia embaixo (centro em x, topo em y). */
const Crt: React.FC<{ x: number; y: number; oco: boolean; k: string }> = ({ x, y, oco, k }) => <g transform={`translate(${x} ${y})`} {...L}><rect x={-190} y={0} width={380} height={44} rx={6} stroke={k} strokeWidth={14} fill={FUNDO} /><rect x={-190} y={66} width={380} height={130} strokeWidth={10} stroke={NOIR.cinza} fill={FUNDO} />{oco ? <path d="M-140 66 Q-120 140 0 140 Q120 140 140 66 Z" stroke={k} strokeWidth={12} strokeDasharray="22 16" fill={FUNDO} /> : Array.from({ length: 18 }, (_, i) => <circle key={i} cx={-160 + (i % 9) * 40} cy={104 + Math.floor(i / 9) * 48} r={7} fill={NOIR.cinza} stroke="none" />)}</g>;
/** Caixa de piso com peças (base em 0). */
const Cxp: React.FC<{ x: number; y: number; k: string }> = ({ x, y, k }) => <g transform={`translate(${x} ${y})`} {...L} stroke={k} strokeWidth={14}>{[-70, -36, -2, 32, 66].map((q) => <rect key={q} x={q - 8} y={-262} width={18} height={150} strokeWidth={9} fill={FUNDO} />)}<path d="M-150 0 V-170 H150 V0 Z M-150 -170 L-190 -206 M150 -170 L190 -206" fill={FUNDO} /></g>;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const cre = seg("cresce") - 0.05, fol = seg("folga") - 0.05, rac = c.p_racha - 1.75, vir = seg("virada") - 0.05, est = seg("acao") - 0.05, ded = c.a_dedo - 4.8, cin = c.a_cinco - 0.1, som = c.a_cheio - 0.75, fit = c.a_fita - 2.6, mui = c.a_muitas - 0.95, cai = c.a_caixa - 2.0, fim = seg("desfecho") - 0.05;
  const s1 = w(-0.5, cre - 0.2), s2 = w(cre, fol - 0.2), s3 = w(fol, rac - 0.2), s4 = w(rac, vir - 0.2), s5 = w(vir, est - 0.2), s6 = w(est, ded - 0.2), s7 = w(ded, cin - 0.2), s8 = w(cin, som - 0.2), s9 = w(som, fit - 0.2), s10 = w(fit, mui - 0.2), s11 = w(mui, cai - 0.2), s12 = w(cai, fim - 0.2), s13 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const ac = (k: number) => (li(k) > 0.5 ? A.hex : NOIR.branco);
  const vv = (k: number) => (li(k) > 0.5 ? VIVA : NOIR.branco);
  const frio = li(c.t_encolhe), bate = Math.abs(Math.sin(t * 5.2));
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_ponte, s: 1.0, e: ease.inOut }, { t: c.h_corte, s: 1.02, e: ease.inOut }, { t: c.t_estica, s: 1.0, e: ease.inOut }, { t: c.t_encolhe, s: 1.02, e: ease.inOut }, { t: c.p_folga, s: 1.0, e: ease.inOut }, { t: c.p_racha, s: 1.02, e: ease.inOut }, { t: c.v_sala, s: 1.0, e: ease.inOut }, { t: c.v_levanta, s: 1.02, e: ease.inOut }, { t: c.a_estufa, s: 1.0, e: ease.inOut }, { t: c.a_dedo, s: 1.02, e: ease.inOut }, { t: c.a_cinco, s: 1.0, e: ease.inOut }, { t: c.a_cheio, s: 1.02, e: ease.inOut }, { t: c.a_oco, s: 1.0, e: ease.inOut }, { t: c.a_fita, s: 1.02, e: ease.inOut }, { t: c.a_muitas, s: 1.0, e: ease.inOut }, { t: c.a_caixa, s: 1.02, e: ease.inOut }, { t: c.d_boa, s: 1.0, e: ease.inOut }, { t: c.d_bom, s: 1.02, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · a ponte com o corte */}
          {s1 > 0.01 ? <g opacity={s1}><Halo x={540} y={820} r={480} p={0.55} cor={A.hex} /><Pnt x={540} y={800} g={26} k={A.hex} o={0.15 + 0.85 * li(c.h_corte)} /><Agu y={1075} t={t} /><circle cx={540} cy={768} r={130} {...L} stroke={A.hex} strokeWidth={13} opacity={li(c.h_corte)} /></g> : null}
          {/* 2 · estica e encolhe */}
          {s2 > 0.01 ? <g opacity={s2}><Halo x={540} y={820} r={480} p={0.5} cor={frio > 0.5 ? A.hex : VIVA} /><Pnt x={540} y={860} g={34 - 28 * li(c.t_estica) + 56 * frio} s={0.96} />{[-1, 1].map((l) => <g key={l}><Sta a={540 + l * 330} b={700} c={540 + l * 130} d={700} k={VIVA} o={li(c.t_estica) * (1 - frio)} /><Sta a={540 + l * 130} b={700} c={540 + l * 330} d={700} k={A.hex} o={frio} /></g>)}<Tx x={540} y={608} s={70} cor={frio > 0.5 ? A.hex : vv(c.t_estica)}>{frio > 0.5 ? "no frio" : "no calor"}</Tx><Agu y={1125} t={t} /></g> : null}
          {/* 3 · a folga */}
          {s3 > 0.01 ? <g opacity={s3}><Halo x={540} y={820} r={480} p={0.6} cor={A.hex} /><Pnt x={540} y={820} g={62} k={A.hex} o={0.3 + 0.7 * li(c.p_folga)} s={1.05} /><Agu y={1105} t={t} /></g> : null}
          {/* 4 · sem folga, racha */}
          {s4 > 0.01 ? <g opacity={s4}><Halo x={540} y={820} r={480} p={0.5} cor={VIVA} /><Pnt x={540} y={820 - 12 * li(c.p_racha)} g={0} s={1.05} k={VIVA} r={li(c.p_racha)} />{[-1, 1].map((l) => <Sta key={l} a={540 + l * 400} b={650} c={540 + l * 130} d={650} k={VIVA} o={li(rac + 0.45)} />)}<Agu y={1105} t={t} /></g> : null}
          {/* 5 · o piso da sala */}
          {s5 > 0.01 ? <g opacity={s5}><Halo x={540} y={860} r={480} p={0.5} cor={li(c.v_levanta) > 0.5 ? VIVA : A.hex} /><path d="M110 560 V1000 M970 560 V1000" {...L} stroke={NOIR.linha} strokeWidth={12} /><Sfa x={270} y={982} /><path d="M760 982 V680 M690 680 L720 590 H800 L830 680 Z M710 982 H810" {...L} strokeWidth={12} /><Fil y={1000} u={prog(t, c.v_levanta - 0.35, 0.4, ease.out)} k={li(c.v_levanta) > 0.5 ? VIVA : ac(c.v_sala)} />{[-1, 1].map((l) => <Sta key={l} a={540 + l * 400} b={1140} c={540 + l * 190} d={1140} k={VIVA} o={li(c.v_levanta - 0.9)} />)}</g> : null}
          {/* 6 · estufou no caminho */}
          {s6 > 0.01 ? <g opacity={s6}><Halo x={540} y={860} r={480} p={0.5} cor={VIVA} /><Fil y={1070} u={0.25 + 0.95 * prog(t, c.a_estufa - 0.35, 0.35, ease.out)} k={vv(c.a_estufa)} />{[-60, 0, 60].map((q) => <path key={q} d={`M${540 + q} ${890 - Math.abs(q) * 0.2} L${540 + q * 1.7} ${820 - 10 * (q === 0 ? 1 : 0)}`} {...L} stroke={VIVA} strokeWidth={14} opacity={li(c.a_estufa)} />)}</g> : null}
          {/* 7 · o nó do dedo */}
          {s7 > 0.01 ? <g opacity={s7}><Halo x={540} y={880} r={480} p={0.5} cor={A.hex} /><rect x={210} y={1000} width={660} height={56} rx={8} {...L} stroke={ac(c.a_dedo - 1.0)} strokeWidth={15} fill={FUNDO} /><rect x={210} y={1078} width={660} height={70} {...L} stroke={NOIR.linha} strokeWidth={10} /><g opacity={0.3 + 0.7 * li(ded + 1.6)}><Mao x={540} y={988 - 46 * bate * li(c.a_dedo - 1.0)} k={ac(c.a_dedo - 1.0)} /></g><Ond x={330} y={960} k={A.hex} p={li(ded + 0.9)} t={t} /></g> : null}
          {/* 8 · cinco peças */}
          {s8 > 0.01 ? <g opacity={s8}><Halo x={540} y={840} r={480} p={0.5} cor={A.hex} /><Pis x={540} y={850} f={(i, j) => { const o = [[0, 0], [4, 0], [4, 4], [0, 4], [2, 2]].findIndex(([a, b]) => a === i && b === j); return o >= 0 && t > c.a_cinco + 0.35 + o * 0.42 ? A.hex : null; }} /></g> : null}
          {/* 9 · cheio × oco */}
          {s9 > 0.01 ? <g opacity={s9}><Halo x={540} y={860} r={480} p={0.5} cor={li(c.a_oco) > 0.5 ? VIVA : A.hex} /><g opacity={1 - 0.45 * li(c.a_oco)}><Ond x={305} y={750} k={A.hex} p={li(c.a_cheio)} t={t} /><Crt x={305} y={780} oco={false} k={ac(c.a_cheio)} /><Tx x={305} y={1080} s={64} cor={ac(c.a_cheio)}>som cheio</Tx></g><g opacity={0.4 + 0.6 * li(c.a_oco)}><Ond x={775} y={750} k={VIVA} p={li(c.a_oco)} t={t} /><Crt x={775} y={780} oco k={vv(c.a_oco)} /><Tx x={775} y={1080} s={64} cor={vv(c.a_oco)}>som oco</Tx></g><Tx x={540} y={1175} s={54} cor={VIVA} o={li(c.a_oco + 1.0)}>pode estar solta</Tx></g> : null}
          {/* 10 · marque e fotografe */}
          {s10 > 0.01 ? <g opacity={s10}><Halo x={540} y={860} r={480} p={0.5} cor={A.hex} /><Pis x={400} y={850} s={0.98} f={(i, j) => (i === 3 && j === 2 ? (li(c.a_fita) > 0.5 ? A.hex : VIVA) : null)} /><path d="M466 812 L546 888 M546 812 L466 888" {...L} stroke={A.hex} strokeWidth={22} opacity={li(c.a_fita)} /><g opacity={0.35 + 0.65 * li(c.a_fita + 0.75)} transform="translate(820 850)"><rect x={-112} y={-220} width={224} height={440} rx={34} {...L} stroke={ac(c.a_fita + 0.75)} strokeWidth={15} fill={FUNDO} /><rect x={-64} y={-90} width={128} height={128} rx={10} {...L} strokeWidth={11} /><path d="M-38 -64 L38 12 M38 -64 L-38 12" {...L} stroke={A.hex} strokeWidth={14} /><circle cy={150} r={32} {...L} strokeWidth={11} /></g></g> : null}
          {/* 11 · muitas juntas */}
          {s11 > 0.01 ? <g opacity={s11}><Halo x={540} y={860} r={480} p={0.5} cor={VIVA} /><Pis x={380} y={850} s={0.94} f={(i, j) => { const o = [[1, 1], [2, 1], [2, 2], [1, 2], [3, 2], [2, 3], [3, 3]].findIndex(([a, b]) => a === i && b === j); return o >= 0 && t > c.a_muitas - 0.35 + o * 0.1 ? VIVA : null; }} /></g> : null}
          {/* 12 · sobrou uma caixa? */}
          {s12 > 0.01 ? <g opacity={s12}><Halo x={540} y={860} r={480} p={0.5} cor={A.hex} /><Cxp x={330} y={1010} k={ac(c.a_caixa)} /><Tx x={330} y={1110} s={58} cor={ac(c.a_caixa)}>sobrou?</Tx><g opacity={0.35 + 0.65 * li(c.a_caixa + 1.1)}>{[0, 1, 2, 3].map((q) => <rect key={q} x={620 + (q % 2) * 160} y={700 + Math.floor(q / 2) * 160} width={146} height={146} rx={8} {...L} stroke={q === 3 ? VIVA : NOIR.branco} strokeWidth={12} fill={FUNDO} />)}{[[693, 773], [853, 773], [693, 933]].map(([a, b]) => <path key={`${a}-${b}`} d={`M${a} ${b - 40} L${a + 40} ${b} L${a} ${b + 40} L${a - 40} ${b} Z`} {...L} strokeWidth={9} />)}<path d="M792 872 L914 994 M792 932 L854 994 M852 872 L914 934" {...L} stroke={VIVA} strokeWidth={9} /><Tx x={773} y={1110} s={58} cor={vv(c.a_caixa + 1.1)}>outro lote</Tx></g></g> : null}
          {/* 13 · duas folgas */}
          {s13 > 0.01 ? <g opacity={s13}><Halo x={540} y={850} r={480} p={0.55} cor={A.hex} /><g opacity={1 - 0.4 * li(c.d_bom)}><Pnt x={540} y={650} s={0.72} g={44} k={A.hex} o={0.3 + 0.7 * li(c.d_boa)} /></g><path d="M200 900 H880" {...L} stroke={NOIR.linha} strokeWidth={8} /><g opacity={0.35 + 0.65 * li(c.d_bom)} transform="translate(540 1030)">{[-2, -1, 0, 1].map((i) => <rect key={i} x={i * 180 + 14} y={-52} width={152} height={52} rx={6} {...L} strokeWidth={13} fill={FUNDO} />)}{[-1, 0, 1].map((i) => <path key={i} d={`M${i * 180} -76 V14`} {...L} stroke={ac(c.d_bom)} strokeWidth={14} />)}<rect x={-370} y={26} width={740} height={60} {...L} stroke={NOIR.linha} strokeWidth={10} /></g></g> : null}
        </svg>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: s6 }}><svg width={1080} height={1920} style={{ overflow: "visible" }}><Figura t={t} x={250} y={1046} s={1.35} pose={t > c.a_estufa - 0.2 ? "bracosAbertos" : "pe"} tom="luz" /></svg></div>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: s11 * (0.35 + 0.65 * li(c.a_muitas + 1.0)) }}><svg width={1080} height={1920} style={{ overflow: "visible" }}><Figura t={t} x={820} y={1130} s={1.55} pose="apontando" flip tom="verde" /></svg></div>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={cre - 0.2} linhas={[{ texto: "POR QUE", size: 100 }, { texto: "UM CORTE?", cor: "verde", size: 100 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={cre + 0.2} ate={fol - 0.2} linhas={[{ texto: "A PONTE", size: 104 }, { texto: "CRESCE", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fol + 0.25} ate={rac - 0.2} linhas={[{ texto: "O CORTE", size: 100 }, { texto: "É A FOLGA", cor: "verde", size: 100 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={rac + 0.25} ate={vir - 0.2} linhas={[{ texto: "SEM FOLGA", size: 98 }, { texto: "RACHA", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vir + 0.25} ate={est - 0.2} linhas={[{ texto: "O PISO", size: 104 }, { texto: "TAMBÉM", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={est + 0.25} ate={ded - 0.2} linhas={[{ texto: "UM DIA,", size: 104 }, { texto: "ESTUFA", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={ded + 0.25} ate={cin - 0.2} linhas={[{ texto: "ANTES,", size: 104 }, { texto: "ELE AVISA", cor: "verde", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={cin + 0.25} ate={som - 0.2} linhas={[{ texto: "BATA EM", size: 100 }, { texto: "5 PEÇAS", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={som + 0.25} ate={fit - 0.2} linhas={[{ texto: "ESCUTE", size: 104 }, { texto: "O SOM", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fit + 0.25} ate={mui - 0.2} linhas={[{ texto: "UMA SÓ?", size: 100 }, { texto: "MARQUE", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={mui + 0.25} ate={cai - 0.2} linhas={[{ texto: "MUITAS?", size: 100 }, { texto: "CHAME ALGUÉM", cor: "verde", size: 80 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={cai + 0.25} ate={fim - 0.2} linhas={[{ texto: "SOBROU", size: 104 }, { texto: "UMA CAIXA?", cor: "verde", size: 94 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "OS DOIS", size: 100 }, { texto: "TÊM FOLGA", cor: "verde", size: 98 }]} top={250} respiro={20} />
    </div>
  );
};
