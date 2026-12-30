import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0319-15 — "A altura da pia" (grade 19/03/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Pessoa curvada no vazio e a pia baixa → noventa centímetros e a pessoa média → cotovelo menos dez a quinze → casal na pedra, ninguém na torneira → convite → coluna e ombro → trena → anotação → quanto custa → armário ou cozinha inteira → antes × depois → pedra bonita × toda noite.
 * Corpo e cozinha simplificados. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Pessoa de lado lavando (pés em 0, ~510 de altura): `c` 0–1 curvatura; `m` altura das mãos; `d` 0–1 acende a dor nas costas. */
export const Lav: React.FC<{ x: number; y: number; s?: number; c: number; m: number; d?: number; t: number; k?: string; bt?: boolean }> = ({ x, y, s = 1, c, m, d = 0, t, k = NOIR.branco, bt = true }) => {
  const a = 0.06 + 0.78 * c, hx = -14 * c, hy = -236, sx = hx + Math.sin(a) * 176, sy = hy - Math.cos(a) * 176, b = a + 0.3 * c, qx = sx + Math.sin(b) * 88, qy = sy - Math.cos(b) * 88;
  const wx = 158 + 10 * Math.sin(t * 5), wy = -m - 26, ex = (sx + wx) / 2 - 26 + 18 * c, ey = Math.max(sy + 96 - 50 * c, wy - 40);
  return <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k}><path d={`M${hx} ${hy} L-16 -118 L-20 -14 H22`} strokeWidth={42} /><path d={`M${hx} ${hy} L22 -116 L30 -14 H72`} strokeWidth={42} /><path d={`M${hx} ${hy} Q${(hx + sx) / 2 - 34 * c} ${(hy + sy) / 2 - 12 * c} ${sx} ${sy + 14}`} strokeWidth={76} />{bt ? <path d={`M${sx} ${sy + 10} L${ex} ${ey} L${wx} ${wy}`} strokeWidth={28} stroke={NOIR.cinza} /> : null}<circle cx={qx} cy={qy} r={47} fill={k} stroke="none" />{d > 0.03 ? <g opacity={d} stroke={VIVA} strokeWidth={15}><path d={`M${hx - 60} ${hy + 6} q-26 -30 -8 -66 M${hx - 98} ${hy + 20} q-40 -52 -10 -112`} /></g> : null}</g>;
};
/** Bancada de lado (240 de largura, piso em 0, tampo em `h`): `k` cor do tampo; `o` opacidade. */
export const Pia: React.FC<{ x: number; y: number; s?: number; h: number; k?: string; o?: number; ag?: boolean }> = ({ x, y, s = 1, h, k = NOIR.branco, o = 1, ag }) => <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} {...L}><path d={`M16 ${-h + 16} V0 H230 V${-h + 16} M124 ${-h + 60} V-20`} stroke={NOIR.cinza} strokeWidth={11} fill={FUNDO} /><path d={`M0 ${-h} H246`} stroke={k} strokeWidth={24} /><path d={`M206 ${-h - 12} V${-h - 120} Q206 ${-h - 160} 162 ${-h - 160} Q124 ${-h - 160} 124 ${-h - 122}`} stroke={k} strokeWidth={17} />{ag ? <path d={`M124 ${-h - 96} V${-h - 22}`} stroke={A.hex} strokeWidth={12} strokeDasharray="22 16" /> : null}</g>;
/** Bancada de frente (`w` de largura, piso em 0). */
const Bcd: React.FC<{ x: number; y: number; s?: number; w?: number; h?: number; k?: string; cb?: string }> = ({ x, y, s = 1, w = 420, h = 270, k = NOIR.branco, cb = NOIR.cinza }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L}><path d={`M${-w / 2 + 14} ${-h + 16} V0 H${w / 2 - 14} V${-h + 16} M${-w / 6} ${-h + 40} V-18 M${w / 6} ${-h + 40} V-18`} stroke={cb} strokeWidth={12} fill={FUNDO} /><path d={`M${-w / 2 - 10} ${-h} H${w / 2 + 10}`} stroke={k} strokeWidth={28} /><path d={`M0 ${-h - 14} V${-h - 100} Q0 ${-h - 134} 36 ${-h - 134} Q66 ${-h - 134} 66 ${-h - 100}`} stroke={k} strokeWidth={15} /></g>;
/** Brilho de quatro pontas. */
const Bri: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 -46 Q6 -6 46 0 Q6 6 0 46 Q-6 6 -46 0 Q-6 -6 0 -46 Z" fill={k} />;
/** Balão com até duas linhas (centro em 0, `w` × `h`). */
const Fal: React.FC<{ x: number; y: number; w: number; h: number; k: string; bx?: number; children: React.ReactNode }> = ({ x, y, w, h, k, bx = -120, children }) => <g transform={`translate(${x} ${y})`}><path d={`M${-w / 2 + 34} ${-h / 2} H${w / 2 - 34} Q${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + 34} V${h / 2 - 34} Q${w / 2} ${h / 2} ${w / 2 - 34} ${h / 2} H${bx + 66} L${bx} ${h / 2 + 66} L${bx + 4} ${h / 2} H${-w / 2 + 34} Q${-w / 2} ${h / 2} ${-w / 2} ${h / 2 - 34} V${-h / 2 + 34} Q${-w / 2} ${-h / 2} ${-w / 2 + 34} ${-h / 2} Z`} {...L} stroke={k} strokeWidth={14} fill={FUNDO} />{children}</g>;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const med = seg("media") - 0.05, con = seg("conta") - 0.05, vir = seg("virada") - 0.05, cvt = seg("acao") - 0.05, cur = c.a_prato - 1.2, tre = c.a_trena - 0.95, ano = c.a_anote - 0.7, qto = c.a_mudar - 2.4, opc = c.a_marceneiro - 0.6, neg = c.a_negocia - 0.85, fim = seg("desfecho") - 0.05;
  const s1 = w(-0.5, med - 0.2), s2 = w(med, con - 0.2), s3 = w(con, vir - 0.2), s4 = w(vir, cvt - 0.2), s5 = w(cvt, cur - 0.2), s6 = w(cur, tre - 0.2), s7 = w(tre, ano - 0.2), s8 = w(ano, qto - 0.2), s9 = w(qto, opc - 0.2), s10 = w(opc, neg - 0.2), s11 = w(neg, fim - 0.2), s12 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const ac = (k: number) => (li(k) > 0.5 ? A.hex : NOIR.branco);
  const vv = (k: number) => (li(k) > 0.5 ? VIVA : NOIR.branco);
  const CH = 1150, fita = prog(t, c.a_trena - 0.35, 0.9, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_louca, s: 1.0, e: ease.inOut }, { t: c.h_pia, s: 1.02, e: ease.inOut }, { t: c.h_costas, s: 1.0, e: ease.inOut }, { t: c.t_noventa, s: 1.02, e: ease.inOut }, { t: c.t_media, s: 1.0, e: ease.inOut }, { t: c.p_cotovelo, s: 1.02, e: ease.inOut }, { t: c.p_quinze, s: 1.0, e: ease.inOut }, { t: c.v_cor, s: 1.02, e: ease.inOut }, { t: c.v_torneira, s: 1.0, e: ease.inOut }, { t: c.a_cozinha, s: 1.02, e: ease.inOut }, { t: c.a_prato, s: 1.0, e: ease.inOut }, { t: c.a_coluna, s: 1.02, e: ease.inOut }, { t: c.a_trena, s: 1.0, e: ease.inOut }, { t: c.a_anote, s: 1.02, e: ease.inOut }, { t: c.a_mudar, s: 1.0, e: ease.inOut }, { t: c.a_marceneiro, s: 1.02, e: ease.inOut }, { t: c.a_inteira, s: 1.0, e: ease.inOut }, { t: c.a_negocia, s: 1.02, e: ease.inOut }, { t: c.d_bonita, s: 1.0, e: ease.inOut }, { t: c.d_noite, s: 1.02, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · finja que lava */}
          {s1 > 0.01 ? <g opacity={s1}><Halo x={480} y={860} r={460} p={0.55} cor={li(c.h_costas) > 0.5 ? VIVA : A.hex} /><path d={`M150 ${CH} H930`} {...L} stroke={NOIR.linha} strokeWidth={10} /><Pia x={500} y={CH} s={1.08} h={186} k={vv(c.h_pia)} o={0.16 + 0.84 * li(c.h_pia)} ag={li(c.h_pia) > 0.5} /><Lav x={390} y={CH} s={1.08} c={0.12 + 0.85 * prog(t, c.h_louca - 0.4, 1.4, ease.inOut)} m={186} d={li(c.h_costas - 0.3)} t={t} /></g> : null}
          {/* 2 · noventa centímetros */}
          {s2 > 0.01 ? <g opacity={s2}><Halo x={540} y={880} r={480} p={0.5} cor={A.hex} /><path d={`M110 ${CH} H960`} {...L} stroke={NOIR.linha} strokeWidth={10} /><path d={`M130 880 H${130 + 830 * prog(t, c.t_noventa - 0.5, 0.6, ease.inOut)}`} {...L} stroke={A.hex} strokeWidth={13} strokeDasharray="30 20" /><path d={`M150 890 V${CH - 12} M126 914 L150 888 L174 914 M126 ${CH - 38} L150 ${CH - 12} L174 ${CH - 38}`} {...L} stroke={ac(c.t_noventa)} strokeWidth={12} /><Tx x={285} y={1046} s={70} cor={ac(c.t_noventa)}>90 cm</Tx></g> : null}
          {/* 3 · conta do cotovelo */}
          {s3 > 0.01 ? <g opacity={s3}><Halo x={420} y={860} r={460} p={0.5} cor={A.hex} /><path d={`M110 ${CH} H960`} {...L} stroke={NOIR.linha} strokeWidth={10} /><Lav x={300} y={CH} s={1.08} c={0} m={300} t={0} /><g opacity={0.35 + 0.65 * li(c.p_cotovelo)}><circle cx={378} cy={CH - 322} r={34} {...L} stroke={ac(c.p_cotovelo)} strokeWidth={14} /><path d={`M590 ${CH - 318} V${CH - 10} M566 ${CH - 292} L590 ${CH - 320} L614 ${CH - 292} M430 ${CH - 320} H640`} {...L} stroke={ac(c.p_cotovelo)} strokeWidth={13} /><Tx x={790} y={CH - 352} s={58} cor={ac(c.p_cotovelo)}>cotovelo</Tx></g><g opacity={li(c.p_quinze - 0.3)}><path d={`M560 ${CH - 262} H940`} {...L} stroke={A.hex} strokeWidth={22} /><Tx x={790} y={CH - 190} s={56}>menos</Tx><Tx x={790} y={CH - 116} s={56} cor={A.hex}>10 a 15 cm</Tx></g></g> : null}
          {/* 4 · a cor da pedra */}
          {s4 > 0.01 ? <g opacity={s4}><Halo x={640} y={880} r={460} p={0.5} cor={A.hex} /><Bcd x={700} y={CH} w={440} h={250} k={ac(c.v_cor)} />{[[540, 830], [640, 790], [900, 836]].map(([a, b], i) => <Bri key={i} x={a} y={b} s={(0.7 + 0.25 * Math.sin(t * 4 + i)) * li(c.v_cor)} k={A.hex} />)}<g opacity={li(c.v_torneira - 0.2)}><circle cx={735} cy={690} r={66} {...L} stroke={VIVA} strokeWidth={14} fill={FUNDO} /><Tx x={735} y={724} s={92} cor={VIVA}>?</Tx><Tx x={735} y={600} s={52} cor={VIVA}>ninguém</Tx></g></g> : null}
          {/* 5 · convite */}
          {s5 > 0.01 ? <g opacity={s5}><Halo x={540} y={860} r={480} p={0.5} cor={A.hex} /><Fal x={420} y={680} w={560} h={210} k={ac(c.a_cozinha)} bx={-170}><Tx x={0} y={-14} s={58}>finja que lava</Tx><Tx x={0} y={62} s={58} cor={A.hex}>um prato</Tx></Fal><Pia x={720} y={CH} s={0.82} h={230} k={ac(c.a_cozinha)} /></g> : null}
          {/* 6 · coluna e ombro */}
          {s6 > 0.01 ? <g opacity={s6}><Halo x={420} y={860} r={460} p={0.55} cor={li(c.a_coluna) > 0.5 ? VIVA : A.hex} /><path d={`M110 ${CH} H960`} {...L} stroke={NOIR.linha} strokeWidth={10} /><Pia x={350} y={CH} s={1.02} h={190} ag /><Lav x={240} y={CH} s={1.02} c={0.1 + 0.8 * prog(t, c.a_prato - 0.6, 1.0, ease.inOut)} m={190} d={li(c.a_coluna - 0.2)} t={t} />{([["coluna?", c.a_coluna - 0.1], ["ombro?", c.a_coluna + 0.75]] as [string, number][]).map(([a, k], i) => <g key={a} transform={`translate(640 ${600 + i * 150})`} opacity={0.45 + 0.55 * li(k)}><rect width={320} height={122} rx={24} {...L} stroke={vv(k)} strokeWidth={13} fill={FUNDO} /><Tx x={160} y={82} s={62} cor={vv(k)}>{a}</Tx></g>)}</g> : null}
          {/* 7 · trena */}
          {s7 > 0.01 ? <g opacity={s7}><Halo x={560} y={880} r={480} p={0.55} cor={A.hex} /><path d={`M110 ${CH} H960`} {...L} stroke={NOIR.linha} strokeWidth={10} /><Bcd x={660} y={CH} w={520} h={400} k={ac(c.a_trena)} /><g {...L} stroke={A.hex} strokeWidth={13}><path d={`M300 ${CH - 6} V${CH - 6 - 400 * fita}`} strokeWidth={34} /><rect x={226} y={CH - 74 - 400 * fita} width={148} height={96} rx={20} fill={FUNDO} /></g>{[1, 2, 3, 4, 5, 6, 7].map((n) => fita > n / 8 ? <path key={n} d={`M288 ${CH - 6 - n * 50} H312`} stroke={FUNDO} strokeWidth={8} /> : null)}<Tx x={300} y={CH - 10 - 400 * fita} s={56} cor={A.hex}>{String(Math.round(84 * fita))}</Tx><Tx x={660} y={CH - 170} s={104} cor={A.hex} o={li(c.a_trena + 0.5)}>84 cm</Tx></g> : null}
          {/* 8 · anote com as fotos */}
          {s8 > 0.01 ? <g opacity={s8}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><rect x={290} y={540} width={500} height={640} rx={54} {...L} stroke={NOIR.branco} strokeWidth={17} fill={FUNDO} /><rect x={336} y={600} width={408} height={330} rx={24} {...L} stroke={NOIR.cinza} strokeWidth={12} /><Bcd x={530} y={900} s={0.62} w={420} h={260} /><g opacity={0.3 + 0.7 * li(c.a_anote)}><rect x={336} y={970} width={408} height={140} rx={24} {...L} stroke={ac(c.a_anote)} strokeWidth={14} /><Tx x={540} y={1062} s={62} cor={ac(c.a_anote)}>pia: 84 cm</Tx></g></g> : null}
          {/* 9 · quanto custa mudar */}
          {s9 > 0.01 ? <g opacity={s9}><Halo x={540} y={820} r={480} p={0.55} cor={A.hex} /><Fal x={540} y={690} w={840} h={250} k={ac(c.a_mudar)} bx={-190}><Tx x={0} y={-14} s={76}>quanto custa</Tx><Tx x={0} y={78} s={76} cor={A.hex}>mudar a pia?</Tx></Fal></g> : null}
          {/* 10 · armário × cozinha inteira */}
          {s10 > 0.01 ? <g opacity={s10}><Halo x={540} y={880} r={480} p={0.5} cor={A.hex} /><g opacity={0.45 + 0.55 * li(c.a_marceneiro)}><Bcd x={285} y={1060} w={340} h={260} k={NOIR.branco} cb={ac(c.a_marceneiro)} /><Tx x={285} y={1165} s={54} cor={ac(c.a_marceneiro)}>só o armário</Tx></g><g opacity={0.35 + 0.65 * li(c.a_inteira)}><g {...L} stroke={vv(c.a_inteira)} strokeWidth={12}><path d="M590 600 H950 V730 H590 Z M710 600 V730 M830 600 V730" fill={FUNDO} /></g><Bcd x={770} y={1060} w={350} h={240} k={vv(c.a_inteira)} cb={vv(c.a_inteira)} /><Tx x={770} y={1165} s={54} cor={vv(c.a_inteira)}>cozinha toda</Tx></g></g> : null}
          {/* 11 · antes × depois */}
          {s11 > 0.01 ? <g opacity={s11}><Halo x={300} y={860} r={420} p={0.5} cor={A.hex} /><path d="M540 590 V1130" {...L} stroke={NOIR.linha} strokeWidth={10} /><Tx x={290} y={640} s={76} cor={ac(c.a_negocia)}>antes</Tx><Tx x={290} y={1172} s={56} cor={ac(c.a_negocia)}>negocia</Tx><g opacity={0.35 + 0.65 * li(c.a_negocia + 0.8)}><Tx x={780} y={640} s={76} cor={vv(c.a_negocia + 0.8)}>depois</Tx><Tx x={780} y={1172} s={56} cor={vv(c.a_negocia + 0.8)}>sente</Tx><Pia x={800} y={1085} s={0.7} h={186} /><Lav x={720} y={1085} s={0.7} c={0.9} m={186} d={li(c.a_negocia + 1.0)} t={t} /></g></g> : null}
          {/* 12 · toda noite */}
          {s12 > 0.01 ? <g opacity={s12}><Halo x={720} y={820} r={460} p={0.55} cor={A.hex} /><g opacity={1 - 0.45 * li(c.d_noite - 1.6)}><Bcd x={270} y={1070} w={330} h={260} k={ac(c.d_bonita)} />{[[160, 740], [270, 640], [390, 720]].map(([a, b], i) => <Bri key={i} x={a} y={b} s={(0.75 + 0.25 * Math.sin(t * 4 + i)) * li(c.d_bonita)} k={A.hex} />)}<Tx x={270} y={1170} s={54}>na visita</Tx></g><g opacity={0.35 + 0.65 * li(c.d_noite - 1.6)}><path d="M900 590 A70 70 0 1 0 940 700 A56 56 0 0 1 900 590 Z" fill={NOIR.branco} /><Pia x={740} y={1070} s={0.8} h={276} k={ac(c.d_noite - 1.2)} ag /><Lav x={640} y={1070} s={0.8} c={0.04} m={276} t={t} k={ac(c.d_noite - 1.2)} /><Tx x={740} y={1170} s={54} cor={A.hex}>toda noite</Tx></g></g> : null}
        </svg>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: s2 }}><svg width={1080} height={1920} style={{ overflow: "visible" }}>{([[470, 0.84], [670, 1.06], [870, 1.28]] as [number, number][]).map(([x, z], i) => <Figura key={x} t={t} x={x} y={1146} s={z} pose="pe" tom={i === 1 && li(c.t_media) > 0.5 ? "verde" : "cinza"} />)}</svg></div>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: s4 }}><svg width={1080} height={1920} style={{ overflow: "visible" }}><Figura t={t} x={190} y={1150} s={1.05} pose="apontando" tom="luz" /><Figura t={t} x={370} y={1150} s={0.98} pose={t > c.v_cor - 0.4 ? "bracosAbertos" : "pe"} tom="cinza" /></svg></div>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: s5 }}><svg width={1080} height={1920} style={{ overflow: "visible" }}><Figura t={t} x={230} y={1160} s={0.95} pose="apontando" tom="verde" /><Figura t={t} x={600} y={1160} s={0.95} pose="pe" tom="luz" /></svg></div>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: s9 }}><svg width={1080} height={1920} style={{ overflow: "visible" }}><Figura t={t} x={330} y={1185} s={0.92} pose="apontando" tom="verde" /><Figura t={t} x={740} y={1185} s={0.92} pose="pe" tom="cinza" /></svg></div>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: s11 }}><svg width={1080} height={1920} style={{ overflow: "visible" }}><Figura t={t} x={290} y={1085} s={1.05} pose={t > c.a_negocia - 0.4 ? "bracosAbertos" : "pe"} tom="verde" /></svg></div>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={med - 0.2} linhas={[{ texto: "FINJA QUE", size: 100 }, { texto: "LAVA A LOUÇA", cor: "verde", size: 88 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={med + 0.25} ate={con - 0.2} linhas={[{ texto: "MEDIDA PARA", size: 90 }, { texto: "A PESSOA MÉDIA", cor: "verde", size: 80 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={con + 0.25} ate={vir - 0.2} linhas={[{ texto: "A CONTA", size: 104 }, { texto: "DO COTOVELO", cor: "verde", size: 90 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vir + 0.25} ate={cvt - 0.2} linhas={[{ texto: "SÓ OLHAM", size: 96 }, { texto: "A COR DA PEDRA", cor: "verde", size: 78 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={cvt + 0.25} ate={cur - 0.2} linhas={[{ texto: "CONVIDE", size: 104 }, { texto: "QUEM COZINHA", cor: "verde", size: 86 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={cur + 0.25} ate={tre - 0.2} linhas={[{ texto: "OLHE", size: 104 }, { texto: "O CORPO", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={tre + 0.25} ate={ano - 0.2} linhas={[{ texto: "DO PISO", size: 104 }, { texto: "ATÉ A PEDRA", cor: "verde", size: 90 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={ano + 0.25} ate={qto - 0.2} linhas={[{ texto: "JUNTO", size: 104 }, { texto: "COM AS FOTOS", cor: "verde", size: 84 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={qto + 0.25} ate={opc - 0.2} linhas={[{ texto: "FICOU RUIM?", size: 92 }, { texto: "NÃO ESCONDA", cor: "verde", size: 88 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={opc + 0.25} ate={neg - 0.2} linhas={[{ texto: "PODE SER", size: 100 }, { texto: "POUCO OU MUITO", cor: "verde", size: 78 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={neg + 0.25} ate={fim - 0.2} linhas={[{ texto: "QUANDO ELE", size: 92 }, { texto: "DESCOBRE?", cor: "verde", size: 100 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "A ALTURA", size: 104 }, { texto: "CERTA FICA", cor: "verde", size: 98 }]} top={250} respiro={20} />
    </div>
  );
};
