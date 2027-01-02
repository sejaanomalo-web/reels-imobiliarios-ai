import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0418-15 — "O risco que falta na janela" (grade 18/04/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Mancha embaixo da janela → gota gruda e volta → risco corta o caminho → cai ou entra → olhar por baixo → dedo e tinta → pedra, água parada → marca e mão no canto → não pinte, chame → calçada → gota × mancha.
 * Desenhos ilustrativos. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Janela de frente (centro do peitoril em 0): `m` mancha 0–1, `r` risco aceso. */
export const Jnl: React.FC<{ x: number; y: number; s?: number; k: string; m: number; km: string; r?: number }> = ({ x, y, s = 1, k, m, km, r = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k} strokeWidth={15}><path d="M-190 -30 V-340 H190 V-30 Z M0 -340 V-30 M-190 -190 H190" /><path d="M-236 -30 H236 V16 H-236 Z" fill={FUNDO} />{r > 0.01 ? <path d={`M${-206} 36 H${-206 + 412 * r}`} stroke={A.hex} strokeWidth={13} /> : null}{[[-170, 210], [-96, 150], [-20, 260], [70, 180], [150, 240]].map(([a, h], i) => <path key={i} d={`M${a} 56 V${56 + h * m}`} stroke={km} strokeWidth={i % 2 ? 16 : 24} opacity={m > 0.02 ? 0.9 : 0} />)}</g>;
/** Peitoril em corte (encontro com a parede em 0): `r` risco, `kr` cor do risco, `c` curto (não passa da parede). */
const Crt: React.FC<{ x: number; y: number; s?: number; k: string; r?: boolean; kr?: string; c?: boolean }> = ({ x, y, s = 1, k, r = false, kr, c = false }) => { const e = c ? 30 : 330; return <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k} strokeWidth={16}><path d="M0 60 V400 M-190 60 V400" /><path d="M-190 150 L0 90 M-190 250 L0 190 M-190 350 L0 290" stroke={NOIR.cinza} strokeWidth={9} /><path d={r ? `M-190 -60 L${e} -14 V60 H${e - 52} V26 H${e - 92} V60 H-190 Z` : `M-190 -60 L${e} -14 V60 H-190 Z`} fill={FUNDO} />{r ? <path d={`M${e - 52} 60 V26 H${e - 92} V60`} stroke={kr ?? k} strokeWidth={19} /> : null}<path d="M-190 -60 V-190 M-130 -66 V-190" /></g>; };
/** Gota (centro em 0). */
const Gta: React.FC<{ x: number; y: number; s?: number; k: string; o?: number }> = ({ x, y, s = 1, k, o = 1 }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 -62 Q-48 4 -40 28 Q-30 54 0 54 Q30 54 40 28 Q48 4 0 -62 Z" {...L} stroke={k} strokeWidth={14} fill={FUNDO} opacity={o} />;
/** Mão com o indicador para cima (ponta do dedo em 0). */
const Mao: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k} strokeWidth={15}><path d="M-24 150 V22 Q-24 -2 0 -2 Q24 -2 24 22 V130 Q24 112 48 112 Q72 112 72 136 Q74 122 96 124 Q116 126 116 148 V214 Q116 290 50 296 H6 Q-40 292 -66 236 L-94 184 Q-98 158 -74 158 Q-58 160 -46 180 L-24 206 Z" fill={FUNDO} /></g>;
const LE = (a: number, b: number, q: number) => a + (b - a) * q;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const gru = seg("gruda") - 0.05, pin = seg("pinga") - 0.05, vir = seg("virada") - 0.05, aca = seg("acao") - 0.05, ded = c.a_dedo - 0.3, ped = c.a_pedra + 0.05, esc = c.a_escura - 1.3, pit = c.a_pinte - 1.1, obr = c.a_obra - 2.4, pen = c.a_pendure - 1.0, fim = seg("desfecho") - 0.05;
  const s1 = w(-0.5, gru - 0.2), s2 = w(gru, pin - 0.2), s3 = w(pin, vir - 0.2), s4 = w(vir, aca - 0.2), s5 = w(aca, ded - 0.2), s6 = w(ded, ped - 0.2), s7 = w(ped, esc - 0.2), s8 = w(esc, pit - 0.2), s9 = w(pit, obr - 0.2), s10 = w(obr, pen - 0.2), s11 = w(pen, fim - 0.2), s12 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const ac = (k: number) => (li(k) > 0.5 ? A.hex : NOIR.branco);
  const av = (k: number) => (li(k) > 0.5 ? VIVA : NOIR.branco);
  const H = (p: { v?: boolean }) => <Halo x={540} y={880} r={480} p={0.55} cor={p.v ? VIVA : A.hex} />;
  const g1 = prog(t, c.t_chuva - 0.3, 0.9, ease.inOut), g2 = prog(t, c.t_gruda + 0.1, 1.1, ease.inOut), g3 = prog(t, c.t_volta + 0.1, 0.8, ease.inOut);
  const h1 = prog(t, c.p_risco + 0.6, 1.4, ease.inOut), h2 = prog(t, c.p_longe - 0.6, 0.8, ease.soft);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_mancha, s: 1.0, e: ease.inOut }, { t: c.h_risco, s: 1.02, e: ease.inOut }, { t: c.t_chuva, s: 1.0, e: ease.inOut }, { t: c.t_gruda, s: 1.02, e: ease.inOut }, { t: c.t_volta, s: 1.0, e: ease.inOut }, { t: c.p_risco, s: 1.02, e: ease.inOut }, { t: c.p_longe, s: 1.0, e: ease.inOut }, { t: c.v_corte, s: 1.02, e: ease.inOut }, { t: c.v_entra, s: 1.0, e: ease.inOut }, { t: c.a_baixo, s: 1.02, e: ease.inOut }, { t: c.a_dedo, s: 1.0, e: ease.inOut }, { t: c.a_tapou, s: 1.02, e: ease.inOut }, { t: c.a_pedra, s: 1.0, e: ease.inOut }, { t: c.a_parada, s: 1.02, e: ease.inOut }, { t: c.a_escura, s: 1.0, e: ease.inOut }, { t: c.a_mao, s: 1.02, e: ease.inOut }, { t: c.a_pinte, s: 1.0, e: ease.inOut }, { t: c.a_obra, s: 1.02, e: ease.inOut }, { t: c.a_pendure, s: 1.0, e: ease.inOut }, { t: c.a_calcada, s: 1.02, e: ease.inOut }, { t: c.d_gota, s: 1.0, e: ease.inOut }, { t: c.d_aparece, s: 1.02, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · a mancha embaixo da janela */}
          {s1 > 0.01 ? <g opacity={s1}><H v /><Jnl x={540} y={900} s={0.96} k={NOIR.branco} m={prog(t, c.h_mancha - 0.3, 1.4)} km={VIVA} r={li(c.h_risco)} /></g> : null}
          {/* 2 · a gota gruda e volta */}
          {s2 > 0.01 ? <g opacity={s2} transform="translate(80 0)"><H v /><Crt x={380} y={800} k={NOIR.branco} /><path d={`M${710} ${790} V880 H${LE(710, 400, g2)} ${g3 > 0.01 ? `V${LE(880, 1170, g3)}` : ""}`} {...L} stroke={VIVA} strokeWidth={13} opacity={g2 > 0.01 ? 0.8 : 0} /><Gta x={g2 > 0.01 ? LE(728, 418, g2) : LE(480, 728, g1)} y={g3 > 0.01 ? LE(910, 1130, g3) : g2 > 0.01 ? 918 : LE(724, 770, g1)} s={0.72} k={g2 > 0.5 ? VIVA : "#6E86B0"} /></g> : null}
          {/* 3 · o risco corta o caminho */}
          {s3 > 0.01 ? <g opacity={s3} transform="translate(80 0)"><H /><Crt x={380} y={800} k={NOIR.branco} r kr={ac(c.p_risco)} /><Gta x={h2 > 0.01 ? 680 : LE(728, 680, h1)} y={h2 > 0.01 ? LE(918, 1130, h2) : LE(780, 918, h1)} s={0.72} k={h2 > 0.3 ? A.hex : "#6E86B0"} />{h2 > 0.01 ? <path d="M440 1000 H620 m-34 -30 l34 30 l-34 30" {...L} stroke={A.hex} strokeWidth={15} opacity={h2} /> : null}</g> : null}
          {/* 4 · cai ou entra */}
          {s4 > 0.01 ? <g opacity={s4}><H /><path d="M540 620 V1160" {...L} stroke={NOIR.cinza} strokeWidth={17} /><path d="M490 620 V1160 M590 620 V1160" {...L} stroke={NOIR.branco} strokeWidth={13} /><g opacity={0.35 + 0.65 * li(c.v_corte + 1.4)}>{[0, 1, 2].map((i) => <Gta key={i} x={220 + i * 90} y={700 + ((t * 260 + i * 130) % 360)} s={0.66} k={ac(c.v_corte + 1.4)} />)}</g><g opacity={0.3 + 0.7 * li(c.v_entra)}><path d="M600 750 Q664 760 668 826 Q726 860 690 920 Q744 980 684 1034 Q668 1096 600 1084 Z" {...L} stroke={av(c.v_entra)} strokeWidth={17} fill={li(c.v_entra) > 0.5 ? VIVA : "none"} fillOpacity={0.3} /><Gta x={830} y={930} s={0.7} k={av(c.v_entra)} /></g><Tx x={290} y={1170} s={56} cor={ac(c.v_corte + 1.4)}>cai</Tx><Tx x={790} y={1170} s={56} cor={av(c.v_entra)}>entra</Tx></g> : null}
          {/* 5 · olhe por baixo */}
          {s5 > 0.01 ? <g opacity={s5}><H /><path d="M790 600 V1150 M140 1150 H940" {...L} stroke={NOIR.cinza} strokeWidth={15} /><path d="M610 760 L790 744 V806 H610 Z" {...L} stroke={ac(c.a_baixo)} strokeWidth={16} fill={FUNDO} /><path d="M820 740 V610" {...L} stroke={NOIR.branco} strokeWidth={15} /><Figura t={t} x={360} y={1146} s={1.25} pose="pe" tom="luz" /><path d="M430 860 L600 812" {...L} stroke={A.hex} strokeWidth={15} strokeDasharray="26 22" opacity={li(c.a_baixo - 0.3)} /></g> : null}
          {/* 6 · passe o dedo */}
          {s6 > 0.01 ? <g opacity={s6}><H v={li(c.a_tapou) > 0.5} /><path d="M160 650 H920 V790 H160 Z" {...L} stroke={NOIR.branco} strokeWidth={17} fill={FUNDO} /><path d="M220 752 H860" {...L} stroke={li(c.a_tapou) > 0.5 ? VIVA : A.hex} strokeWidth={li(c.a_tapou) > 0.5 ? 30 : 15} strokeDasharray={li(c.a_tapou) > 0.5 ? "90 26" : undefined} /><Mao x={LE(330, 760, prog(t, c.a_dedo, 1.9, ease.inOut))} y={830} s={1.05} k={NOIR.branco} /></g> : null}
          {/* 7 · passa da parede, água parada */}
          {s7 > 0.01 ? <g opacity={s7} transform="translate(70 0)"><H v={li(c.a_parada) > 0.5} /><Crt x={400} y={820} k={NOIR.branco} r kr={NOIR.branco} /><path d="M400 1120 V960 M730 1120 V960 M420 1080 H710 m-34 -28 l34 28 l-34 28 M454 1052 l-34 28 l34 28" {...L} stroke={ac(c.a_pedra + 0.5)} strokeWidth={14} opacity={0.3 + 0.7 * li(c.a_pedra + 0.5)} />{li(c.a_parada) > 0.01 ? <path d="M300 754 Q420 700 560 774 Z" {...L} stroke={VIVA} strokeWidth={13} fill={VIVA} fillOpacity={0.4} opacity={li(c.a_parada)} /> : <Gta x={560 + 170 * prog(t, c.a_parada - 1.9, 1.3)} y={724 + 40 * prog(t, c.a_parada - 1.9, 1.3)} s={0.6} k={A.hex} o={prog(t, c.a_parada - 2.1, 0.2)} />}</g> : null}
          {/* 8 · marca escura, mão no canto */}
          {s8 > 0.01 ? <g opacity={s8}><H v={li(c.a_mao - 0.6) < 0.5} /><Jnl x={540} y={920} s={0.9} k={NOIR.branco} m={0} km={VIVA} />{[[330, 1010, 46], [392, 1060, 32], [720, 1030, 40]].map(([a, b, r], i) => <circle key={i} cx={a} cy={b} r={r} {...L} stroke={av(c.a_escura)} strokeWidth={13} fill={li(c.a_escura) > 0.5 ? VIVA : FUNDO} fillOpacity={0.35} />)}{li(c.a_mao) > 0.01 ? <g opacity={li(c.a_mao)}><Mao x={760} y={900} s={0.8} k={A.hex} /></g> : null}</g> : null}
          {/* 9 · não pinte por cima */}
          {s9 > 0.01 ? <g opacity={s9}><H /><path d="M240 640 H660 V780 H240 Z M660 710 H780 V880 H560 V960" {...L} stroke={NOIR.branco} strokeWidth={18} fill="none" /><path d="M530 960 H590 V1150 H530 Z" {...L} stroke={NOIR.branco} strokeWidth={18} fill={FUNDO} /><path d={`M230 1150 L${LE(230, 850, li(c.a_pinte))} ${LE(1150, 620, li(c.a_pinte))}`} {...L} stroke={VIVA} strokeWidth={30} opacity={li(c.a_pinte)} /></g> : null}
          {/* 10 · anote e chame */}
          {s10 > 0.01 ? <g opacity={s10}><H /><g {...L} stroke={NOIR.branco} strokeWidth={14}>{[0, 1, 2, 3].map((i) => <path key={i} d={`M${190 + (i % 2) * 170} ${700 + Math.floor(i / 2) * 210} h120 v150 h-120 Z`} stroke={i === 2 ? ac(c.a_obra - 1.6) : NOIR.branco} fill={i === 2 && li(c.a_obra - 1.6) > 0.5 ? A.hex : FUNDO} fillOpacity={i === 2 ? 0.4 : 1} />)}<path d="M140 620 H530 V1140 H140 Z" /></g><g opacity={0.3 + 0.7 * li(c.a_obra - 0.5)}><Figura t={t} x={740} y={1140} s={1.35} pose="pe" tom="verde" /><path d="M672 838 Q672 770 740 770 Q808 770 808 838 Z M650 840 H830" {...L} stroke={A.hex} strokeWidth={14} fill={FUNDO} /></g></g> : null}
          {/* 11 · da calçada */}
          {s11 > 0.01 ? <g opacity={s11}><H /><path d="M560 600 H880 V1150 H560 Z M140 1150 H940" {...L} stroke={NOIR.cinza} strokeWidth={15} />{[0, 1, 2].map((i) => [0, 1].map((j) => <path key={`${i}${j}`} d={`M${610 + j * 130} ${650 + i * 165} h90 v96 h-90 Z`} {...L} stroke={i === 0 && j === 0 ? av(c.a_pendure) : NOIR.branco} strokeWidth={13} fill={FUNDO} />))}<Figura t={t} x={300} y={1146} s={1.2} pose="pe" tom={li(c.a_calcada) > 0.5 ? "verde" : "luz"} /><path d="M364 880 L600 720" {...L} stroke={A.hex} strokeWidth={14} strokeDasharray="26 22" opacity={li(c.a_calcada)} /></g> : null}
          {/* 12 · onde entra */}
          {s12 > 0.01 ? <g opacity={s12}><H /><Jnl x={540} y={900} s={0.96} k={NOIR.branco} m={0.85 * (1 - li(c.d_aparece + 0.4))} km={NOIR.apagado} r={li(c.d_gota)} /><Gta x={800} y={LE(920, 1100, (t * 0.9) % 1)} s={0.56} k={A.hex} o={li(c.d_gota + 0.4)} /></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={gru - 0.2} linhas={[{ texto: "ESSA MANCHA", size: 108 }, { texto: "TEM MOTIVO", cor: "verde", size: 116 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={gru + 0.2} ate={pin - 0.2} linhas={[{ texto: "A GOTA GRUDA", size: 100 }, { texto: "E VOLTA", cor: "verde", size: 140 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={pin + 0.2} ate={vir - 0.2} linhas={[{ texto: "O RISCO", size: 124 }, { texto: "CORTA", cor: "verde", size: 150 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vir + 0.2} ate={aca - 0.2} linhas={[{ texto: "A CHUVA", size: 120 }, { texto: "CAI OU ENTRA?", cor: "verde", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={aca + 0.2} ate={ded - 0.2} linhas={[{ texto: "OLHE A JANELA", size: 98 }, { texto: "POR BAIXO", cor: "verde", size: 126 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={ded + 0.2} ate={ped - 0.2} linhas={[{ texto: "PASSE", size: 128 }, { texto: "O DEDO", cor: "verde", size: 144 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={ped + 0.2} ate={esc - 0.2} linhas={[{ texto: "A ÁGUA CORRE", size: 100 }, { texto: "OU PARA?", cor: "verde", size: 128 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={esc + 0.2} ate={pit - 0.2} linhas={[{ texto: "MARCA ESCURA", size: 100 }, { texto: "E CANTO ÚMIDO", cor: "verde", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={pit + 0.2} ate={obr - 0.2} linhas={[{ texto: "NÃO PINTE", size: 120 }, { texto: "POR CIMA", cor: "verde", size: 130 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={obr + 0.2} ate={pen - 0.2} linhas={[{ texto: "ANOTE QUAL", size: 112 }, { texto: "E CHAME", cor: "verde", size: 136 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={pen + 0.2} ate={fim - 0.2} linhas={[{ texto: "É APARTAMENTO?", size: 92 }, { texto: "DA CALÇADA", cor: "verde", size: 114 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.2} ate={c.cta_quer - 0.2} linhas={[{ texto: "ACHE ONDE", size: 116 }, { texto: "ELA ENTRA", cor: "verde", size: 124 }]} top={250} respiro={20} />
    </div>
  );
};
