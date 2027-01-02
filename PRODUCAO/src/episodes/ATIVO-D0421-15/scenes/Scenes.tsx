import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0421-15 — "O cano que pinga do telhado" (grade 21/04/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Casa com o cano pingando → caixa em corte, boia sobe e fecha → boia gasta, água sobe → sai pelo cano → ladrão e vigia → olhar para o alto → há quanto tempo → conserto → conta → mancha → arrumar antes da foto → sem cano → fora × dentro.
 * Desenhos ilustrativos, fora de escala. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
const AG = "rgba(244,244,242,0.26)";
/** Gota (centro em 0). */
const Gta: React.FC<{ x: number; y: number; s?: number; k: string; o?: number }> = ({ x, y, s = 1, k, o = 1 }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 -44 Q34 4 34 20 A34 34 0 0 1 -34 20 Q-34 4 0 -44 Z" fill={k} opacity={o} />;
/** Casa com a caixa no alto e o cano pingando (base em 0, ~520 × 560): `g` gota 0–1, `kc` cor do cano. */
export const Ccx: React.FC<{ x: number; y: number; s?: number; k: string; kc: string; g: number; m?: number }> = ({ x, y, s = 1, k, kc, g, m = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k} strokeWidth={17}><path d="M-190 0 V-240 H190 V0 Z" fill={FUNDO} /><path d="M-230 -240 H230" strokeWidth={24} /><path d="M-130 -262 V-400 H90 V-262 M-150 -404 H110" fill={FUNDO} /><path d="M-130 0 V-120 H-50 V0 M20 -150 H110 V-80 H20 Z" strokeWidth={12} /><path d="M90 -350 H276 V-296" stroke={kc} strokeWidth={24} /><Gta x={276} y={-236 + 220 * g} s={0.74} k={kc} o={g > 0.94 ? 0 : 1} />{m > 0.01 ? <path d="M190 -200 Q130 -170 150 -110 Q120 -60 190 -20 Z" fill={VIVA} stroke="none" opacity={m} /> : null}</g>;
/** Caixa em corte (centro em 0, ~700 × 460): `q` nível 0–1, `f` entrada fechada, `kb` cor da boia, `z` água saindo. */
const Cxa: React.FC<{ x: number; y: number; s?: number; q: number; f: boolean; kb: string; z: number; kz?: string }> = ({ x, y, s = 1, q, f, kb, z, kz = A.hex }) => { const yA = 190 - 330 * q; return <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-232} y={yA} width={464} height={200 - yA} fill={AG} /><path d="M-240 -220 V200 H240 V-220" {...L} stroke={NOIR.branco} strokeWidth={18} /><path d="M-350 -170 H-176 V-126" {...L} stroke={f ? NOIR.cinza : NOIR.branco} strokeWidth={26} />{f ? null : <path d={`M-176 -106 V${yA - 12}`} {...L} stroke={NOIR.branco} strokeWidth={13} strokeDasharray="20 22" />}<path d={`M-170 -170 L20 ${yA - 20}`} {...L} stroke={kb} strokeWidth={13} /><circle cx={40} cy={yA - 14} r={46} fill={FUNDO} stroke={kb} strokeWidth={17} /><path d="M240 -140 H350 V-60" {...L} stroke={z > 0.5 ? kz : NOIR.branco} strokeWidth={28} />{z > 0.02 ? [0, 1, 2].map((i) => <Gta key={i} x={350} y={0 + 84 * i} s={0.66} k={kz} o={z} />) : null}</g>; };
const LE = (a: number, b: number, q: number) => a + (b - a) * q;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const boi = seg("boia") - 0.05, gas = seg("gasta") - 0.05, vir = seg("virada") - 0.05, aca = seg("acao") - 0.05, alt = c.a_alto - 3.1, tem = c.a_tempo - 1.6, con = c.a_conserto - 1.5, cnt = c.a_conta - 2.9, man = c.a_mancha - 1.5, arr = c.a_arrumar - 1.1, nen = c.a_nenhum - 1.2, fim = seg("desfecho") - 0.05;
  const s1 = w(-0.5, boi - 0.2), s2 = w(boi, gas - 0.2), s3 = w(gas, vir - 0.2), s4 = w(vir, aca - 0.2), s5 = w(aca, alt - 0.2), s6 = w(alt, tem - 0.2), s7 = w(tem, con - 0.2), s8 = w(con, cnt - 0.2), s9 = w(cnt, man - 0.2), s10 = w(man, arr - 0.2), s11 = w(arr, nen - 0.2), s12 = w(nen, fim - 0.2), s13 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const ac = (k: number) => (li(k) > 0.5 ? A.hex : NOIR.branco);
  const av = (k: number) => (li(k) > 0.5 ? VIVA : NOIR.branco);
  const H = () => <Halo x={540} y={880} r={480} p={0.55} cor={A.hex} />;
  const g = (t * 1.1) % 1, sobe = prog(t, c.t_sobe - 0.5, 1.8, ease.inOut), enche = 0.72 + 0.22 * prog(t, c.p_gasta, 2.0, ease.inOut), ponteiro = 360 * prog(t, c.a_tempo - 0.9, 1.6, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_cano, s: 1.0, e: ease.inOut }, { t: c.h_aviso, s: 1.02, e: ease.inOut }, { t: c.t_boia, s: 1.0, e: ease.inOut }, { t: c.t_sobe, s: 1.02, e: ease.inOut }, { t: c.t_fecha, s: 1.0, e: ease.inOut }, { t: c.p_gasta, s: 1.02, e: ease.inOut }, { t: c.p_transbordar, s: 1.0, e: ease.inOut }, { t: c.v_sai, s: 1.02, e: ease.inOut }, { t: c.v_ver, s: 1.0, e: ease.inOut }, { t: c.a_ladrao, s: 1.02, e: ease.inOut }, { t: c.a_vigia, s: 1.0, e: ease.inOut }, { t: c.a_alto, s: 1.02, e: ease.inOut }, { t: c.a_tempo, s: 1.0, e: ease.inOut }, { t: c.a_conserto, s: 1.02, e: ease.inOut }, { t: c.a_conta, s: 1.0, e: ease.inOut }, { t: c.a_mancha, s: 1.02, e: ease.inOut }, { t: c.a_arrumar, s: 1.0, e: ease.inOut }, { t: c.a_nenhum, s: 1.02, e: ease.inOut }, { t: c.a_falhar, s: 1.0, e: ease.inOut }, { t: c.d_fora, s: 1.02, e: ease.inOut }, { t: c.d_dentro, s: 1.0, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · o cano pingando */}
          {s1 > 0.01 ? <g opacity={s1}><H /><Ccx x={500} y={1160} s={1.26} k={NOIR.branco} kc={ac(c.h_cano)} g={g} /></g> : null}
          {/* 2 · a boia sobe e fecha */}
          {s2 > 0.01 ? <g opacity={s2}><H /><Cxa x={540} y={910} q={LE(0.25, 0.72, sobe)} f={li(c.t_fecha) > 0.5} kb={ac(c.t_boia)} z={0} /></g> : null}
          {/* 3 · a boia gasta */}
          {s3 > 0.01 ? <g opacity={s3}><Cxa x={540} y={910} q={enche} f={false} kb={av(c.p_gasta)} z={0} /></g> : null}
          {/* 4 · sai pelo cano */}
          {s4 > 0.01 ? <g opacity={s4}><H /><Cxa x={500} y={910} q={0.94} f={false} kb={NOIR.cinza} z={li(c.v_sai)} /></g> : null}
          {/* 5 · ladrão, não: vigia */}
          {s5 > 0.01 ? <g opacity={s5}><H /><g opacity={1 - 0.65 * li(c.a_vigia)}><rect x={210} y={660} width={660} height={190} rx={26} {...L} stroke={NOIR.branco} strokeWidth={16} fill={FUNDO} /><Tx x={540} y={790} s={110} cor={NOIR.branco}>ladrão</Tx></g><path d="M230 760 H850" {...L} stroke={VIVA} strokeWidth={22} opacity={li(c.a_vigia)} /><g opacity={0.25 + 0.75 * li(c.a_vigia)}><rect x={210} y={940} width={660} height={190} rx={26} {...L} stroke={ac(c.a_vigia)} strokeWidth={16} fill={FUNDO} /><Tx x={540} y={1070} s={110} cor={ac(c.a_vigia)}>vigia</Tx></g></g> : null}
          {/* 6 · pare na calçada e olhe para o alto */}
          {s6 > 0.01 ? <g opacity={s6}><H /><Figura t={t} x={900} y={1150} s={1.15} pose="pe" tom={li(c.a_alto) > 0.5 ? "verde" : "luz"} /><path d="M846 862 L690 836" {...L} stroke={A.hex} strokeWidth={15} strokeDasharray="26 22" opacity={li(c.a_alto)} /><Ccx x={390} y={1150} s={0.94} k={NOIR.branco} kc={ac(c.a_alto)} g={g} /></g> : null}
          {/* 7 · há quanto tempo? */}
          {s7 > 0.01 ? <g opacity={s7}><H /><circle cx={540} cy={890} r={230} {...L} stroke={NOIR.branco} strokeWidth={19} fill={FUNDO} /><path d="M540 890 V740" {...L} stroke={ac(c.a_tempo)} strokeWidth={22} transform={`rotate(${ponteiro} 540 890)`} /><path d="M540 890 H636" {...L} stroke={NOIR.branco} strokeWidth={22} transform={`rotate(${ponteiro / 12} 540 890)`} /><circle cx={540} cy={890} r={18} fill={NOIR.branco} /></g> : null}
          {/* 8 · em geral, é conserto simples */}
          {s8 > 0.01 ? <g opacity={s8}><H /><path d="M230 820 L520 940" {...L} stroke={NOIR.branco} strokeWidth={22} /><circle cx={590} cy={970} r={92} fill={FUNDO} stroke={ac(c.a_conserto)} strokeWidth={19} /><path d="M700 700 a76 76 0 1 0 84 84 l-46 12 l-40 -42 Z M728 812 L640 900" {...L} stroke={ac(c.a_conserto)} strokeWidth={19} fill={FUNDO} /><path d="M190 760 V880" {...L} stroke={NOIR.branco} strokeWidth={34} /></g> : null}
          {/* 9 · aparece na conta */}
          {s9 > 0.01 ? <g opacity={s9}><H /><path d="M330 640 H750 V1150 L680 1110 L610 1150 L540 1110 L470 1150 L400 1110 L330 1150 Z" {...L} stroke={NOIR.branco} strokeWidth={17} fill={FUNDO} /><Gta x={540} y={744} s={1.1} k={NOIR.branco} />{[0, 1, 2, 3].map((i) => { const q = prog(t, c.a_conta - 1.6 + i * 0.4, 0.3); return <path key={i} d={`M${420 + i * 80} 1050 V${1050 - (50 + i * 46) * q}`} {...L} stroke={li(c.a_conta) > 0.5 ? VIVA : NOIR.branco} strokeWidth={40} opacity={q} />; })}</g> : null}
          {/* 10 · mancha na parede */}
          {s10 > 0.01 ? <g opacity={s10}><Ccx x={500} y={1160} s={1.26} k={NOIR.branco} kc={NOIR.branco} g={g} m={li(c.a_mancha)} /></g> : null}
          {/* 11 · arrumar antes da foto */}
          {s11 > 0.01 ? <g opacity={s11}><H /><rect x={230} y={740} width={620} height={400} rx={44} {...L} stroke={NOIR.branco} strokeWidth={18} fill={FUNDO} /><path d="M400 740 L440 670 H640 L680 740" {...L} stroke={NOIR.branco} strokeWidth={18} /><circle cx={540} cy={940} r={140} {...L} stroke={ac(c.a_arrumar)} strokeWidth={19} /><path d="M474 944 l48 50 l90 -106" {...L} stroke={A.hex} strokeWidth={26} opacity={li(c.a_arrumar)} /></g> : null}
          {/* 12 · não achou cano nenhum */}
          {s12 > 0.01 ? <g opacity={s12}><g transform="translate(540 930)"><rect x={-232} y={-150} width={464} height={340} fill={AG} /><path d="M-240 -220 V200 H240 V-220" {...L} stroke={NOIR.branco} strokeWidth={18} /><path d="M240 -140 H350 V-60" {...L} stroke={NOIR.cinza} strokeWidth={20} strokeDasharray="6 34" /><Tx x={0} y={96} s={220} cor={av(c.a_falhar)}>?</Tx></g></g> : null}
          {/* 13 · fora × dentro */}
          {s13 > 0.01 ? <g opacity={s13}><H />{([["fora", c.d_fora, A.hex], ["dentro", c.d_dentro, VIVA]] as [string, number, string][]).map(([a, k, q], i) => <g key={a} transform={`translate(${330 + i * 420} 0)`} opacity={0.3 + 0.7 * li(k)}><rect x={-180} y={640} width={360} height={510} rx={28} {...L} stroke={li(k) > 0.5 ? q : NOIR.branco} strokeWidth={17} fill={FUNDO} /><Gta x={0} y={850} s={2.4} k={li(k) > 0.5 ? q : NOIR.branco} /><Tx x={0} y={1090} s={80} cor={li(k) > 0.5 ? q : NOIR.branco}>{a}</Tx></g>)}</g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={boi - 0.2} linhas={[{ texto: "O CANO", size: 130 }, { texto: "QUE PINGA", cor: "verde", size: 124 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={boi + 0.2} ate={gas - 0.2} linhas={[{ texto: "A BOIA SOBE", size: 104 }, { texto: "E FECHA", cor: "verde", size: 130 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={gas + 0.2} ate={vir - 0.2} linhas={[{ texto: "UM DIA,", size: 124 }, { texto: "ELA GASTA", cor: "verde", size: 124 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vir + 0.2} ate={aca - 0.2} linhas={[{ texto: "A ÁGUA SAI", size: 112 }, { texto: "À VISTA", cor: "verde", size: 130 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={aca + 0.2} ate={alt - 0.2} linhas={[{ texto: "CHAMAM DE", size: 108 }, { texto: "LADRÃO", cor: "verde", size: 130 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={alt + 0.2} ate={tem - 0.2} linhas={[{ texto: "PARE E OLHE", size: 104 }, { texto: "PARA O ALTO", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={tem + 0.2} ate={con - 0.2} linhas={[{ texto: "PERGUNTE:", size: 114 }, { texto: "HÁ QUANTO TEMPO?", cor: "verde", size: 80 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={con + 0.2} ate={cnt - 0.2} linhas={[{ texto: "EM GERAL,", size: 118 }, { texto: "É A BOIA", cor: "verde", size: 126 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={cnt + 0.2} ate={man - 0.2} linhas={[{ texto: "CADA DIA", size: 124 }, { texto: "VAI PARA A CONTA", cor: "verde", size: 82 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={man + 0.2} ate={arr - 0.2} linhas={[{ texto: "TEM MANCHA?", size: 104 }, { texto: "FAZ TEMPO", cor: "verde", size: 122 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={arr + 0.2} ate={nen - 0.2} linhas={[{ texto: "ARRUME ANTES", size: 94 }, { texto: "DA FOTO", cor: "verde", size: 130 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={nen + 0.2} ate={fim - 0.2} linhas={[{ texto: "SEM CANO?", size: 120 }, { texto: "PERGUNTE", cor: "verde", size: 126 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.2} ate={c.cta_quer - 0.2} linhas={[{ texto: "AVISO", size: 130 }, { texto: "OU PREJUÍZO", cor: "verde", size: 106 }]} top={250} respiro={20} />
    </div>
  );
};
