import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0327-15 — "A parede que sua" (grade 27/03/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Copo e parede com as mesmas gotas → copo sem furo e o ar chegando no vidro → susto com a parede → cano inteiro e gotas do lado do quarto → alumínio colado com fita → dois dias → gota do lado do quarto → gota do lado da parede → foto dos dois lados → rolo de tinta riscado → técnico antes da marreta → pano no copo e lupa na parede.
 * Desenho ilustrativo; é triagem, não laudo. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Gota (ponta em cima, ~36 × 50, centro em 0). */
const Got: React.FC<{ x: number; y: number; s?: number; k: string; o?: number }> = ({ x, y, s = 1, k, o = 1 }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 -28 Q-20 2 -18 12 Q-16 28 0 28 Q16 28 18 12 Q20 2 0 -28 Z" {...L} stroke={k} strokeWidth={9} fill={FUNDO} opacity={o} />;
/** Copo (base em 0, ~190 × 300): `n` gotas de 7; `kg` cor das gotas; `g` gelo. */
export const Cop: React.FC<{ x: number; y: number; s?: number; k: string; n: number; kg: string; t: number; r?: number }> = ({ x, y, s = 1, k, n, kg, t, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} {...L} stroke={k} strokeWidth={14}><path d="M-104 -310 L-80 0 H80 L104 -310" fill={FUNDO} /><path d="M-97 -226 Q-48 -242 0 -226 T97 -226" strokeWidth={9} /><rect x={-54} y={-222} width={50} height={50} rx={8} transform={`rotate(${-12 + 3 * Math.sin(t * 2)} -30 -200)`} strokeWidth={8} /><rect x={10} y={-206} width={46} height={46} rx={8} transform={`rotate(${14 + 3 * Math.sin(t * 2 + 1)} 32 -184)`} strokeWidth={8} />{[[-62, -120], [58, -90], [-18, -66], [26, -134], [-56, -38], [52, -22], [0, -14]].map(([a, b], i) => n > i ? <Got key={i} x={a} y={b + 6 * Math.sin(t * 1.6 + i)} s={0.9} k={kg} /> : null)}</g>;
/** Parede de frente (canto de cima em x, y; w × h) com rodapé e gotas: `n` gotas. */
const Par: React.FC<{ x: number; y: number; w: number; h: number; k: string; n: number; kg: string; t: number; children?: React.ReactNode }> = ({ x, y, w, h, k, n, kg, t, children }) => <g transform={`translate(${x} ${y})`} {...L} stroke={k} strokeWidth={14}><rect width={w} height={h} rx={10} fill={FUNDO} /><path d={`M0 ${h - 40} H${w}`} strokeWidth={9} />{children}{Array.from({ length: n }, (_, i) => <Got key={i} x={w * [0.18, 0.7, 0.44, 0.84, 0.24, 0.58, 0.38][i % 7]} y={h * [0.2, 0.16, 0.4, 0.46, 0.62, 0.72, 0.84][i % 7] * 0.94 + 6 * Math.sin(t * 1.6 + i)} s={1.05} k={kg} />)}</g>;
/** Folha de alumínio amassada (centro em 0, `l` de lado): `f` fitas 0–4 com cor `kf`. */
const Alu: React.FC<{ x: number; y: number; l?: number; f: number; k?: string; kf: string }> = ({ x, y, l = 260, f, k = NOIR.branco, kf }) => { const q = l / 2; return <g transform={`translate(${x} ${y})`} {...L} stroke={k} strokeWidth={13}><rect x={-q} y={-q} width={l} height={l} rx={6} fill="#C9CDD4" fillOpacity={0.22} /><path d={`M${-q * 0.7} ${-q * 0.4} L${-q * 0.1} ${-q * 0.7} L${q * 0.4} ${-q * 0.2} M${-q * 0.5} ${q * 0.5} L${q * 0.1} ${q * 0.1} L${q * 0.7} ${q * 0.5} M${-q * 0.75} ${q * 0.05} L${-q * 0.3} ${-q * 0.1}`} strokeWidth={7} stroke={NOIR.cinza} />{[[0, -q, 0], [q, 0, 90], [0, q, 0], [-q, 0, 90]].map(([a, b, r], i) => f > i ? <rect key={i} x={-q * 0.92} y={-20} width={q * 1.84} height={40} rx={6} transform={`translate(${a} ${b}) rotate(${r})`} stroke={kf} fill={FUNDO} strokeWidth={11} /> : null)}</g>; };
/** Corte: quarto à esquerda, folha, parede à direita. `lado` -1 quarto, 1 parede; `n` gotas. */
const Crt: React.FC<{ lado: number; n: number; k: string; t: number }> = ({ lado, n, k, t }) => <g {...L}><path d="M560 640 H930 V1080 H560 Z" stroke={lado > 0 ? k : NOIR.branco} strokeWidth={14} fill={FUNDO} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M600 ${720 + i * 96} h${i % 2 ? 120 : 170} M${i % 2 ? 770 : 820} ${720 + i * 96} h${i % 2 ? 120 : 70}`} stroke={NOIR.cinza} strokeWidth={8} opacity={0.7} />)}<path d="M470 640 V1080" stroke="#C9CDD4" strokeWidth={22} />{Array.from({ length: n }, (_, i) => <Got key={i} x={lado > 0 ? 515 : 418 - (i % 2) * 62} y={690 + i * 84 + 6 * Math.sin(t * 1.8 + i)} s={1.15} k={k} />)}<path d="M150 1080 H560" stroke={NOIR.cinza} strokeWidth={13} /></g>;
/** Lupa (centro em 0). */
const Lup: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k} strokeWidth={16}><circle r={78} fill={FUNDO} fillOpacity={0.5} /><path d="M56 56 L132 132" strokeWidth={24} /></g>;
/** Marreta (cabeça em 0): gira `r`. */
const Mar: React.FC<{ x: number; y: number; r: number; k: string }> = ({ x, y, r, k }) => <g transform={`translate(${x} ${y}) rotate(${r})`} {...L} stroke={k} strokeWidth={15}><path d="M0 0 V270" strokeWidth={22} /><rect x={-92} y={-52} width={184} height={92} rx={14} fill={FUNDO} /></g>;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const ar = seg("ar") - 0.05, gri = seg("grito") - 0.05, vir = seg("virada") - 0.05, alu = seg("acao") - 0.05, doi = c.a_dois - 0.8, qua = c.a_quarto - 1.7, tra = c.a_tras - 2.7, fot = c.a_fotografe - 0.55, pin = c.a_pinte - 0.7, tec = c.a_tecnico - 1.6, fim = seg("desfecho") - 0.05;
  const s1 = w(-0.5, ar - 0.2), s2 = w(ar, gri - 0.2), s3 = w(gri, vir - 0.2), s4 = w(vir, alu - 0.2), s5 = w(alu, doi - 0.2), s6 = w(doi, qua - 0.2), s7 = w(qua, tra - 0.2), s8 = w(tra, fot - 0.2), s9 = w(fot, pin - 0.2), s10 = w(pin, tec - 0.2), s11 = w(tec, fim - 0.2), s12 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const ac = (k: number) => (li(k) > 0.5 ? A.hex : NOIR.branco);
  const vv = (k: number) => (li(k) > 0.5 ? VIVA : NOIR.branco);
  const dia = prog(t, doi + 0.2, qua - doi - 0.9, ease.linear);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_copo, s: 1.0, e: ease.inOut }, { t: c.h_parede, s: 1.02, e: ease.inOut }, { t: c.t_furou, s: 1.0, e: ease.inOut }, { t: c.t_ar, s: 1.02, e: ease.inOut }, { t: c.p_molhou, s: 1.0, e: ease.inOut }, { t: c.p_quebrar, s: 1.02, e: ease.inOut }, { t: c.v_cano, s: 1.0, e: ease.inOut }, { t: c.v_suando, s: 1.02, e: ease.inOut }, { t: c.a_aluminio, s: 1.0, e: ease.inOut }, { t: c.a_fita, s: 1.02, e: ease.inOut }, { t: c.a_dois, s: 1.0, e: ease.inOut }, { t: c.a_quarto, s: 1.02, e: ease.inOut }, { t: c.a_tras, s: 1.0, e: ease.inOut }, { t: c.a_fotografe, s: 1.02, e: ease.inOut }, { t: c.a_pinte, s: 1.0, e: ease.inOut }, { t: c.a_tecnico, s: 1.02, e: ease.inOut }, { t: c.d_enxuga, s: 1.0, e: ease.inOut }, { t: c.d_investiga, s: 1.02, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · copo e parede */}
          {s1 > 0.01 ? <g opacity={s1}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><Cop x={270} y={1130} s={1.45} k={ac(c.h_copo)} n={7} kg={ac(c.h_copo)} t={t} /><Par x={520} y={620} w={420} h={510} k={ac(c.h_parede)} n={7} kg={ac(c.h_parede)} t={t} /></g> : null}
          {/* 2 · a água estava no ar */}
          {s2 > 0.01 ? <g opacity={s2}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><Cop x={600} y={1140} s={1.7} k={NOIR.branco} n={Math.floor(7.9 * prog(t, c.t_ar - 0.5, 1.6, ease.linear))} kg={A.hex} t={t} />{[0, 1, 2].map((i) => <path key={i} d={`M100 ${720 + i * 150} q 45 -46 90 0 t 90 0 t 90 0`} {...L} stroke={ac(c.t_ar)} strokeWidth={14} strokeDasharray="30 22" strokeDashoffset={-t * 90} opacity={0.35 + 0.65 * li(c.t_ar)} />)}<g opacity={li(c.t_furou) * (1 - li(c.t_ar - 0.1))}><circle cx={880} cy={760} r={74} {...L} stroke={VIVA} strokeWidth={15} fill={FUNDO} /><circle cx={880} cy={760} r={16} fill={NOIR.branco} /><path d="M830 810 L930 710" {...L} stroke={VIVA} strokeWidth={15} /></g></g> : null}
          {/* 3 · vazamento! */}
          {s3 > 0.01 ? <g opacity={s3}><Halo x={540} y={860} r={480} p={0.6} cor={VIVA} /><Par x={560} y={700} w={390} h={450} k={vv(c.p_molhou)} n={6} kg={vv(c.p_molhou)} t={t} /><Figura t={t} x={300} y={1150} s={1.45} pose="bracosAbertos" tom="luz" /><g opacity={li(c.p_quebrar - 1.6)}><path d="M110 550 H530 Q554 550 554 574 V646 Q554 670 530 670 H350 L322 706 L294 670 H110 Q86 670 86 646 V574 Q86 550 110 550 Z" {...L} stroke={VIVA} fill={FUNDO} strokeWidth={13} /><Tx x={320} y={630} s={58} cor={VIVA}>vazamento!</Tx></g><g opacity={li(c.p_quebrar)}><Mar x={650} y={760} r={-50 + 26 * Math.max(0, Math.sin((t - c.p_quebrar) * 6))} k={VIVA} /></g></g> : null}
          {/* 4 · cano inteiro, gota do ar */}
          {s4 > 0.01 ? <g opacity={s4}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><path d="M520 600 H930 V1130 H520 Z" {...L} strokeWidth={15} fill={FUNDO} /><path d="M690 600 V1130 M780 600 V1130" {...L} stroke={ac(c.v_cano)} strokeWidth={14} />{[720, 1010].map((y) => <path key={y} d={`M674 ${y} H796`} {...L} stroke={ac(c.v_cano)} strokeWidth={18} />)}<Tx x={735} y={1200} s={52} cor={ac(c.v_cano)}>cano inteiro</Tx>{[0, 1, 2].map((i) => <path key={i} d={`M110 ${690 + i * 170} q 40 -42 80 0 t 80 0 t 80 0`} {...L} stroke={ac(c.v_suando)} strokeWidth={13} strokeDasharray="28 22" strokeDashoffset={-t * 90} opacity={0.35 + 0.65 * li(c.v_suando)} />)}{[0, 1, 2, 3, 4].map((i) => <Got key={i} x={466} y={650 + i * 105 + 8 * Math.sin(t * 1.8 + i)} s={1.3} k={ac(c.v_suando)} o={0.4 + 0.6 * li(c.v_suando)} />)}</g> : null}
          {/* 5 · alumínio e fita */}
          {s5 > 0.01 ? <g opacity={s5}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><Par x={170} y={590} w={740} h={560} k={NOIR.branco} n={0} kg={A.hex} t={t} /><g opacity={0.25 + 0.75 * li(c.a_aluminio)}><Alu x={540} y={850} l={330} f={Math.floor(4.9 * prog(t, c.a_fita - 0.5, 1.4, ease.linear))} k={ac(c.a_aluminio)} kf={A.hex} /></g></g> : null}
          {/* 6 · dois dias */}
          {s6 > 0.01 ? <g opacity={s6}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><Alu x={320} y={860} l={300} f={4} kf={A.hex} /><g transform="translate(740 830)" {...L} stroke={ac(c.a_dois)} strokeWidth={16}><circle r={160} fill={FUNDO} /><path d="M0 -132 V-112 M132 0 H112 M0 132 V112 M-132 0 H-112" strokeWidth={11} /><path d={`M0 0 L${92 * Math.sin(dia * 25.13)} ${-92 * Math.cos(dia * 25.13)}`} /><path d={`M0 0 L${60 * Math.sin(dia * 2.1 + 0.6)} ${-60 * Math.cos(dia * 2.1 + 0.6)}`} /></g><Tx x={740} y={1100} s={72} cor={ac(c.a_dois)}>{dia > 0.5 ? "2 dias" : "1 dia"}</Tx></g> : null}
          {/* 7 · gota do lado do quarto */}
          {s7 > 0.01 ? <g opacity={s7}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><Crt lado={-1} n={li(c.a_quarto - 0.9) > 0.5 ? 5 : 0} k={ac(c.a_quarto)} t={t} /><Tx x={280} y={1150} s={56} cor={ac(c.a_quarto)}>quarto</Tx><Tx x={745} y={1150} s={56} cor={NOIR.cinza}>parede</Tx><Tx x={290} y={620} s={52} cor={ac(c.a_quarto + 1.0)} o={0.25 + 0.75 * li(c.a_quarto + 1.0)}>é o ar</Tx></g> : null}
          {/* 8 · gota do lado da parede */}
          {s8 > 0.01 ? <g opacity={s8}><Halo x={540} y={860} r={480} p={0.55} cor={VIVA} /><Crt lado={1} n={5} k={vv(c.a_tras - 1.3)} t={t} /><Tx x={280} y={1150} s={56} cor={NOIR.cinza}>quarto</Tx><Tx x={745} y={1150} s={56} cor={vv(c.a_tras)}>parede</Tx><g opacity={li(c.a_tras + 0.4)}><Lup x={280} y={830} s={1.15} k={A.hex} /></g></g> : null}
          {/* 9 · foto dos dois lados */}
          {s9 > 0.01 ? <g opacity={s9}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} />{["frente", "verso"].map((a, i) => { const z = c.a_fotografe + i * 0.75; return <g key={a} opacity={0.45 + 0.55 * li(z)}><rect x={130 + i * 430} y={610} width={390} height={460} rx={22} {...L} stroke={ac(z)} strokeWidth={15} fill={FUNDO} /><Alu x={325 + i * 430} y={800} l={220} f={0} kf={A.hex} />{i ? [0, 1, 2].map((q) => <Got key={q} x={690 + q * 66} y={800 + (q % 2) * 40} s={0.95} k={ac(z)} />) : null}<Tx x={325 + i * 430} y={1022} s={58} cor={ac(z)}>{a}</Tx></g>; })}<Tx x={540} y={1160} s={52} cor={ac(c.a_fotografe + 1.6)} o={0.35 + 0.65 * li(c.a_fotografe + 1.6)}>com a data</Tx></g> : null}
          {/* 10 · não pinte antes */}
          {s10 > 0.01 ? <g opacity={s10}><Halo x={540} y={860} r={480} p={0.6} cor={VIVA} /><Par x={170} y={600} w={740} h={540} k={NOIR.branco} n={0} kg={VIVA} t={t}><rect x={36} y={44} width={Math.max(20, 560 * prog(t, c.a_pinte - 0.3, 1.8, ease.inOut))} height={210} rx={8} fill="#C9CDD4" fillOpacity={0.35} strokeWidth={0} /></Par>{[0, 1, 2, 3].map((i) => <Got key={i} x={290 + i * 150} y={930 + (i % 2) * 70} s={1.3} k={vv(c.a_pinte + 1.4)} />)}<g transform={`translate(${250 + 540 * prog(t, c.a_pinte - 0.3, 1.8, ease.inOut)} 748)`} {...L} stroke={vv(c.a_pinte)} strokeWidth={15}><rect x={-34} y={-104} width={68} height={208} rx={18} fill={FUNDO} /><path d="M34 0 H84 V150" /><path d="M84 150 V250" strokeWidth={28} /></g></g> : null}
          {/* 11 · técnico antes da marreta */}
          {s11 > 0.01 ? <g opacity={s11}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><Figura t={t} x={290} y={1160} s={1.7} pose="apontando" tom={li(c.a_tecnico) > 0.5 ? "verde" : "luz"} /><Par x={600} y={640} w={340} h={510} k={NOIR.branco} n={4} kg={ac(c.a_tecnico)} t={t} /><Lup x={640} y={800} s={1.1} k={ac(c.a_tecnico)} /></g> : null}
          {/* 12 · enxuga ou investiga */}
          {s12 > 0.01 ? <g opacity={s12}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><Cop x={270} y={1130} s={1.45} k={ac(c.d_enxuga)} n={Math.round(7 * (1 - prog(t, c.d_enxuga - 0.2, 0.8, ease.linear)))} kg={A.hex} t={t} /><rect x={150 + 60 * Math.sin(t * 5)} y={860} width={190} height={130} rx={22} {...L} stroke={ac(c.d_enxuga)} strokeWidth={13} fill={FUNDO} opacity={li(c.d_enxuga - 0.3)} /><Par x={520} y={620} w={420} h={510} k={ac(c.d_investiga)} n={5} kg={ac(c.d_investiga)} t={t} /><g opacity={0.3 + 0.7 * li(c.d_investiga)}><Lup x={720 + 30 * Math.sin(t * 1.7)} y={860} s={1.25} k={ac(c.d_investiga)} /></g></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={ar - 0.2} linhas={[{ texto: "PAREDE", size: 104 }, { texto: "TAMBÉM SUA", cor: "verde", size: 92 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={ar + 0.25} ate={gri - 0.2} linhas={[{ texto: "A ÁGUA", size: 104 }, { texto: "ESTAVA NO AR", cor: "verde", size: 82 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={gri + 0.25} ate={vir - 0.2} linhas={[{ texto: "TODO MUNDO", size: 92 }, { texto: "GRITA", cor: "verde", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vir + 0.25} ate={alu - 0.2} linhas={[{ texto: "PODE SER", size: 98 }, { texto: "SÓ SUOR", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={alu + 0.25} ate={doi - 0.2} linhas={[{ texto: "TESTE DO", size: 98 }, { texto: "ALUMÍNIO", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={doi + 0.25} ate={qua - 0.2} linhas={[{ texto: "ESPERE", size: 104 }, { texto: "DOIS DIAS", cor: "verde", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={qua + 0.25} ate={tra - 0.2} linhas={[{ texto: "MOLHOU", size: 104 }, { texto: "POR FORA?", cor: "verde", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={tra + 0.25} ate={fot - 0.2} linhas={[{ texto: "MOLHOU", size: 104 }, { texto: "POR DENTRO?", cor: "verde", size: 86 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fot + 0.25} ate={pin - 0.2} linhas={[{ texto: "FOTO DOS", size: 98 }, { texto: "DOIS LADOS", cor: "verde", size: 92 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={pin + 0.25} ate={tec - 0.2} linhas={[{ texto: "NÃO PINTE", size: 98 }, { texto: "ANTES", cor: "verde", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={tec + 0.25} ate={fim - 0.2} linhas={[{ texto: "NA DÚVIDA,", size: 92 }, { texto: "UM TÉCNICO", cor: "verde", size: 92 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "ENXUGUE OU", size: 90 }, { texto: "INVESTIGUE", cor: "verde", size: 94 }]} top={250} respiro={20} />
    </div>
  );
};
