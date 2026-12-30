import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0325-15 — "O passarinho no fio" (grade 25/03/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Passarinho no fio entre dois postes → pés num fio só com a corrente passando → toque no poste e caminho até o chão → banho com a corrente descendo pela pessoa → fio terra como desvio → prédio com o fio que nasce com ele → três lugares → tomada de três furos → fio do chuveiro preso ou solto → quadro com o dispositivo → choquinho no registro → eletricista e recibo → passarinho × pé no chão.
 * Desenho ilustrativo. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Passarinho pousado (pés em 0, ~170 × 170). */
export const Pas: React.FC<{ x: number; y: number; s?: number; k: string; t: number }> = ({ x, y, s = 1, k, t }) => <g transform={`translate(${x} ${y}) scale(${s}) rotate(${2.5 * Math.sin(t * 2.3)})`} {...L} stroke={k} strokeWidth={13}><path d="M-14 0 V-30 M20 0 V-30" strokeWidth={9} /><path d="M-92 -26 Q-60 -40 -44 -66 Q-28 -112 12 -122 Q22 -164 62 -160 Q98 -154 96 -118 L128 -106 L94 -96 Q90 -32 20 -28 Q-24 -24 -92 -26 Z" fill={FUNDO} /><path d="M-26 -62 Q18 -44 44 -92" strokeWidth={10} /><circle cx={66} cy={-126} r={6} fill={k} /></g>;
/** Fio com corrente correndo: `y` altura; `on` acende. */
export const Fio: React.FC<{ y: number; t: number; on: number; a?: number; b?: number; k?: string }> = ({ y, t, on, a = 90, b = 990, k = A.hex }) => <g {...L}><path d={`M${a} ${y} H${b}`} stroke={NOIR.branco} strokeWidth={13} />{on > 0.02 ? <path d={`M${a} ${y} H${b}`} stroke={k} strokeWidth={13} strokeDasharray="44 40" strokeDashoffset={-t * 220} opacity={on} /> : null}</g>;
/** Poste (base em 0, 640 de altura). */
const Pst: React.FC<{ x: number; y: number; h?: number; k?: string }> = ({ x, y, h = 640, k = NOIR.cinza }) => <g transform={`translate(${x} ${y})`} {...L} stroke={k} strokeWidth={17}><path d={`M0 0 V${-h} M-74 ${-h + 50} H74 M-74 ${-h + 50} V${-h + 22} M74 ${-h + 50} V${-h + 22}`} /></g>;
/** Caminho de corrente tracejado: `p` 0–1 desenha. */
const Cam: React.FC<{ d: string; k: string; t: number; p: number }> = ({ d, k, t, p }) => p > 0.02 ? <path d={d} {...L} stroke={k} strokeWidth={17} strokeDasharray="34 26" strokeDashoffset={-t * 170} opacity={p} /> : null;
/** Raio (centro em 0). */
const Rai: React.FC<{ x: number; y: number; s?: number; k: string; o?: number }> = ({ x, y, s = 1, k, o = 1 }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M14 -70 L-34 10 H-4 L-16 70 L38 -16 H6 Z" {...L} stroke={k} strokeWidth={12} fill={FUNDO} opacity={o} />;
/** Chuveiro na parede (ducha em 0,0; cano sobe): `g` gotas; `f` 0 fio preso, 1 solto; `v` mostra o fio. */
const Chu: React.FC<{ x: number; y: number; s?: number; k: string; t: number; g?: number; v?: number; f?: number }> = ({ x, y, s = 1, k, t, g = 0, v = 0, f = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k} strokeWidth={14}><path d="M190 -150 H60 Q0 -150 0 -92" /><path d="M-96 0 Q-96 -92 0 -92 Q96 -92 96 0 Z" fill={FUNDO} />{g > 0.02 ? [-66, -22, 22, 66].map((q, i) => <path key={q} d={`M${q} 40 V430`} strokeWidth={9} stroke={NOIR.cinza} strokeDasharray="26 34" strokeDashoffset={-t * 200 - i * 20} opacity={g * 0.75} />) : null}{v > 0.02 ? <g opacity={v} strokeWidth={13}>{f < 0.5 ? <><path d="M48 -78 Q70 -210 190 -216" stroke={A.hex} /><circle cx={196} cy={-216} r={15} stroke={A.hex} /></> : <path d="M48 -78 Q60 -190 108 -196 Q154 -200 142 -232 Q126 -262 100 -240 Q80 -218 112 -206" stroke={VIVA} />}</g> : null}</g>;
/** Tomada de três furos (centro em 0, ~380): `m` acende o do meio; `q` 0–1 interrogação atrás. */
const Tom: React.FC<{ x: number; y: number; s?: number; k: string; m: number }> = ({ x, y, s = 1, k, m }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k} strokeWidth={14}><rect x={-190} y={-190} width={380} height={380} rx={44} fill={FUNDO} /><path d="M-140 0 L-86 -82 H86 L140 0 L86 82 H-86 Z" strokeWidth={12} /><circle cx={-66} cy={0} r={19} /><circle cx={66} cy={0} r={19} /><circle cx={0} cy={20} r={19} stroke={m > 0.5 ? A.hex : k} fill={m > 0.5 ? A.hex : FUNDO} /></g>;
/** Quadro de luz (centro em 0, 520 × 460): `d` acende o dispositivo; `off` 0–1 desarma. */
const Qdr: React.FC<{ x: number; y: number; s?: number; k: string; d: number; off: number }> = ({ x, y, s = 1, k, d, off }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k} strokeWidth={15}><rect x={-260} y={-230} width={520} height={460} rx={26} fill={FUNDO} />{[-176, -96, -16].map((q) => <g key={q} strokeWidth={11}><rect x={q - 30} y={-120} width={60} height={240} rx={10} stroke={NOIR.cinza} /><path d={`M${q} -30 V-76`} strokeWidth={20} stroke={NOIR.branco} /></g>)}<g stroke={d > 0.5 ? A.hex : NOIR.branco} strokeWidth={13}><rect x={50} y={-140} width={156} height={280} rx={14} fill={FUNDO} /><path d={off > 0.5 ? "M128 4 V54" : "M128 -26 V-76"} strokeWidth={26} /></g></g>;
/** Registro do chuveiro (centro em 0). */
const Rgt: React.FC<{ x: number; y: number; k: string }> = ({ x, y, k }) => <g transform={`translate(${x} ${y})`} {...L} stroke={k} strokeWidth={15}><path d="M0 -330 V330" strokeWidth={22} stroke={NOIR.cinza} /><circle r={86} fill={FUNDO} /><path d="M-52 0 H52 M0 -52 V52" strokeWidth={20} /></g>;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const um = seg("fio") - 0.05, pos = c.t_poste - 1.55, ban = seg("caminho") - 0.05, des = seg("virada") - 0.05, obr = seg("acao") - 0.05, tre = c.a_tomada - 3.7, tom = c.a_tomada - 0.65, chu = c.a_chuveiro - 0.65, qua = c.a_quadro - 0.1, cho = c.a_choquinho - 2.3, ele = c.a_eletricista - 0.8, fim = seg("desfecho") - 0.05;
  const s1 = w(-0.5, um - 0.2), s2 = w(um, pos - 0.2), s3 = w(pos, ban - 0.2), s4 = w(ban, des - 0.2), s5 = w(des, obr - 0.2), s6 = w(obr, tre - 0.2), s7 = w(tre, tom - 0.2), s8 = w(tom, chu - 0.2), s9 = w(chu, qua - 0.2), s10 = w(qua, cho - 0.2), s11 = w(cho, ele - 0.2), s12 = w(ele, fim - 0.2), s13 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const ac = (k: number) => (li(k) > 0.5 ? A.hex : NOIR.branco);
  const vv = (k: number) => (li(k) > 0.5 ? VIVA : NOIR.branco);
  const sol = li(c.a_solto - 0.75);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_passarinho, s: 1.0, e: ease.inOut }, { t: c.h_fio, s: 1.02, e: ease.inOut }, { t: c.t_encosta, s: 1.0, e: ease.inOut }, { t: c.t_corrente, s: 1.02, e: ease.inOut }, { t: c.t_poste, s: 1.0, e: ease.inOut }, { t: c.p_chao, s: 1.02, e: ease.inOut }, { t: c.p_banho, s: 1.0, e: ease.inOut }, { t: c.v_terra, s: 1.02, e: ease.inOut }, { t: c.v_desvio, s: 1.0, e: ease.inOut }, { t: c.a_obra, s: 1.02, e: ease.inOut }, { t: c.a_tomada, s: 1.0, e: ease.inOut }, { t: c.a_chuveiro, s: 1.02, e: ease.inOut }, { t: c.a_solto, s: 1.0, e: ease.inOut }, { t: c.a_quadro, s: 1.02, e: ease.inOut }, { t: c.a_choquinho, s: 1.0, e: ease.inOut }, { t: c.a_eletricista, s: 1.02, e: ease.inOut }, { t: c.a_recibo, s: 1.0, e: ease.inOut }, { t: c.d_passarinho, s: 1.02, e: ease.inOut }, { t: c.d_voce, s: 1.0, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · o passarinho no fio */}
          {s1 > 0.01 ? <g opacity={s1}><Halo x={540} y={820} r={480} p={0.55} cor={A.hex} /><Pst x={170} y={1190} h={520} /><Pst x={910} y={1190} h={520} /><path d="M244 720 Q540 812 836 720" {...L} strokeWidth={11} stroke={NOIR.linha} /><path d="M96 712 Q540 960 984 712" {...L} strokeWidth={14} stroke={ac(c.h_fio)} /><Pas x={540} y={838} s={1.5} k={ac(c.h_passarinho)} t={t} /></g> : null}
          {/* 2 · um fio só */}
          {s2 > 0.01 ? <g opacity={s2}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><Fio y={980} t={t} on={0.25 + 0.75 * li(c.t_corrente)} /><Pas x={520} y={974} s={2.1} k={ac(c.t_encosta)} t={t} /><Tx x={540} y={1110} s={58} cor={ac(c.t_corrente)} o={0.35 + 0.65 * li(c.t_corrente)}>não tem saída</Tx></g> : null}
          {/* 3 · no fio e no poste */}
          {s3 > 0.01 ? <g opacity={s3}><Halo x={540} y={860} r={480} p={0.55} cor={VIVA} /><Pst x={800} y={1190} h={620} k={li(c.t_poste) > 0.5 ? VIVA : NOIR.cinza} /><Fio y={820} t={t} on={1} a={90} b={620} k={li(c.t_poste) > 0.5 ? VIVA : A.hex} /><Pas x={520} y={814} s={1.75} k={vv(c.t_poste)} t={0} /><path d="M740 612 Q770 596 794 606" {...L} stroke={vv(c.t_poste)} strokeWidth={14} opacity={li(c.t_poste)} /><Cam d="M800 640 V1180" k={VIVA} t={t} p={li(c.t_poste)} /><Rai x={900} y={640} k={VIVA} o={li(c.t_poste)} /></g> : null}
          {/* 4 · no banho, o caminho é você */}
          {s4 > 0.01 ? <g opacity={s4}><Halo x={540} y={860} r={480} p={0.5} cor={VIVA} /><Chu x={540} y={700} s={0.9} k={NOIR.branco} t={t} g={1} /><path d="M230 1168 H850" {...L} stroke={vv(c.p_chao)} strokeWidth={18} /></g> : null}
          {/* 5 · o desvio */}
          {s5 > 0.01 ? <g opacity={s5}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><Chu x={440} y={700} s={0.9} k={NOIR.branco} t={t} g={0.8} /><path d="M150 1168 H930" {...L} stroke={NOIR.branco} strokeWidth={14} /><path d="M484 630 Q520 570 640 570 H800 V1168" {...L} stroke={ac(c.v_terra)} strokeWidth={15} opacity={0.3 + 0.7 * li(c.v_terra)} /><Cam d="M640 570 H800 V1168" k={NOIR.branco} t={t} p={li(c.v_desvio)} /><path d="M744 1196 H856 M766 1222 H834 M786 1248 H814" {...L} stroke={ac(c.v_terra)} strokeWidth={13} opacity={0.3 + 0.7 * li(c.v_terra)} /></g> : null}
          {/* 6 · obra que já nasce com ele */}
          {s6 > 0.01 ? <g opacity={s6}><Halo x={540} y={860} r={480} p={0.5} cor={A.hex} /><g transform="translate(410 1150)" {...L} strokeWidth={15}><path d="M-170 0 V-540 H170 V0 Z M-170 -405 H170 M-170 -270 H170 M-170 -135 H170" fill={FUNDO} />{[-470, -335, -200, -65].map((y) => <circle key={y} cx={-70} cy={y} r={20} stroke={NOIR.cinza} strokeWidth={11} />)}<path d="M100 -500 V60" stroke={ac(c.a_obra + 0.8)} opacity={0.3 + 0.7 * li(c.a_obra + 0.8)} strokeWidth={17} /></g><Tx x={770} y={800} s={52} cor={NOIR.cinza}>depois de</Tx><Tx x={770} y={910} s={112} cor={ac(c.a_obra + 0.8)}>2006</Tx></g> : null}
          {/* 7 · três lugares */}
          {s7 > 0.01 ? <g opacity={s7}><Halo x={540} y={860} r={480} p={0.5} cor={A.hex} />{["tomada", "chuveiro", "quadro"].map((a, i) => { const z = li(tre + 1.2 + i * 0.5); return <g key={a} opacity={0.45 + 0.55 * z}>{i === 0 ? <Tom x={210} y={860} s={0.68} k={z > 0.5 ? A.hex : NOIR.branco} m={0} /> : i === 1 ? <Chu x={520} y={920} s={0.95} k={z > 0.5 ? A.hex : NOIR.branco} t={t} /> : <Qdr x={858} y={860} s={0.5} k={z > 0.5 ? A.hex : NOIR.branco} d={z} off={0} />}<Tx x={210 + i * 324} y={1100} s={54} cor={z > 0.5 ? A.hex : NOIR.branco}>{a}</Tx></g>; })}</g> : null}
          {/* 8 · tomada */}
          {s8 > 0.01 ? <g opacity={s8}><Halo x={540} y={860} r={480} p={0.5} cor={A.hex} /><Tom x={540} y={820} s={1.25} k={NOIR.branco} m={li(c.a_tomada + 0.5)} /><Tx x={540} y={1150} s={58} cor={li(c.a_tomada + 1.7) > 0.5 ? VIVA : NOIR.branco} o={0.3 + 0.7 * li(c.a_tomada + 1.7)}>bom sinal, não é prova</Tx></g> : null}
          {/* 9 · fio do chuveiro */}
          {s9 > 0.01 ? <g opacity={s9}><Halo x={540} y={860} r={480} p={0.5} cor={sol > 0.5 ? VIVA : A.hex} /><Chu x={440} y={1000} s={1.45} k={NOIR.branco} t={t} v={1} f={sol} /><Tx x={760} y={1140} s={72} cor={sol > 0.5 ? VIVA : A.hex}>{sol > 0.5 ? "solto" : "preso"}</Tx></g> : null}
          {/* 10 · quadro */}
          {s10 > 0.01 ? <g opacity={s10}><Halo x={540} y={860} r={480} p={0.5} cor={A.hex} /><Qdr x={540} y={830} s={1.12} k={NOIR.branco} d={li(c.a_quadro + 1.6)} off={li(c.a_quadro + 3.2)} /><Tx x={683} y={945} s={72} cor={ac(c.a_quadro + 1.6)} o={li(c.a_quadro + 1.6)}>DR</Tx><Tx x={540} y={1160} s={56} cor={ac(c.a_quadro + 3.2)} o={0.3 + 0.7 * li(c.a_quadro + 3.2)}>escapou? desliga</Tx></g> : null}
          {/* 11 · choquinho */}
          {s11 > 0.01 ? <g opacity={s11}><Halo x={540} y={860} r={480} p={0.55} cor={VIVA} /><Rgt x={730} y={830} k={vv(c.a_choquinho)} />{[0, 1, 2].map((i) => <Rai key={i} x={600 + i * 130} y={650 - (i === 1 ? 40 : 0)} s={0.8 + 0.12 * Math.sin(t * 16 + i * 2)} k={VIVA} o={li(c.a_choquinho)} />)}<Tx x={300} y={650} s={56} cor={vv(c.a_choquinho + 1.2)} o={li(c.a_choquinho + 1.2)}>não é normal</Tx></g> : null}
          {/* 12 · eletricista e recibo */}
          {s12 > 0.01 ? <g opacity={s12}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><g transform="translate(730 850)" {...L} stroke={ac(c.a_recibo)} strokeWidth={15} opacity={0.45 + 0.55 * li(c.a_recibo)}><path d="M-160 -240 H160 V240 l-40 -30 l-40 30 l-40 -30 l-40 30 l-40 -30 l-40 30 l-40 -30 l-40 30 Z" fill={FUNDO} /><path d="M-104 -80 H104 M-104 -20 H104 M-104 40 H40" strokeWidth={11} stroke={NOIR.cinza} /><path d="M-100 120 q 26 -46 50 -4 t 48 -6 t 50 -6" /></g><Tx x={730} y={690} s={60} cor={ac(c.a_recibo)}>recibo</Tx></g> : null}
          {/* 13 · ele não toca, você toca */}
          {s13 > 0.01 ? <g opacity={s13}><Halo x={540} y={850} r={480} p={0.55} cor={A.hex} /><g opacity={1 - 0.45 * li(c.d_voce)}><Fio y={840} t={t} on={1} a={110} b={460} /><Pas x={280} y={834} s={1.45} k={ac(c.d_passarinho)} t={t} /><Tx x={285} y={1150} s={56} cor={ac(c.d_passarinho)}>só o fio</Tx></g><path d="M540 600 V1150" {...L} stroke={NOIR.linha} strokeWidth={9} /><g opacity={0.45 + 0.55 * li(c.d_voce)}><path d="M620 1064 H960" {...L} stroke={ac(c.d_voce)} strokeWidth={18} /><Tx x={790} y={1150} s={56} cor={ac(c.d_voce)}>e o chão</Tx></g></g> : null}
        </svg>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: s4 }}><svg width={1080} height={1920} style={{ overflow: "visible" }}><Figura t={t} x={540} y={1156} s={1.45} pose="pe" tom="luz" /><Cam d="M540 712 V1160" k={VIVA} t={t} p={li(c.p_banho)} /></svg></div>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: s5 }}><svg width={1080} height={1920} style={{ overflow: "visible" }}><Figura t={t} x={440} y={1156} s={1.45} pose="pe" tom={li(c.v_desvio) > 0.5 ? "verde" : "luz"} /></svg></div>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: s11 }}><svg width={1080} height={1920} style={{ overflow: "visible" }}><Figura t={t} x={420} y={1170} s={1.75} pose="apontando" tom="luz" /></svg></div>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: s12 }}><svg width={1080} height={1920} style={{ overflow: "visible" }}><Figura t={t} x={310} y={1130} s={1.75} pose="apontando" tom={li(c.a_eletricista) > 0.5 ? "verde" : "luz"} /></svg></div>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: s13 * (0.45 + 0.55 * li(c.d_voce)) }}><svg width={1080} height={1920} style={{ overflow: "visible" }}><Figura t={t} x={790} y={1052} s={1.35} pose="pe" tom={li(c.d_voce) > 0.5 ? "verde" : "luz"} /></svg></div>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={um - 0.2} linhas={[{ texto: "POR QUE ELE", size: 94 }, { texto: "NÃO LEVA?", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={um + 0.25} ate={pos - 0.2} linhas={[{ texto: "ENCOSTA NUM", size: 86 }, { texto: "FIO SÓ", cor: "verde", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={pos + 0.25} ate={ban - 0.2} linhas={[{ texto: "NO FIO", size: 104 }, { texto: "E NO POSTE?", cor: "verde", size: 90 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={ban + 0.25} ate={des - 0.2} linhas={[{ texto: "O CAMINHO", size: 98 }, { texto: "ATÉ O CHÃO", cor: "verde", size: 94 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={des + 0.25} ate={obr - 0.2} linhas={[{ texto: "FIO TERRA", size: 100 }, { texto: "É O DESVIO", cor: "verde", size: 96 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={obr + 0.25} ate={tre - 0.2} linhas={[{ texto: "OBRA NOVA", size: 100 }, { texto: "NASCE COM ELE", cor: "verde", size: 78 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={tre + 0.25} ate={tom - 0.2} linhas={[{ texto: "CASA ANTIGA?", size: 86 }, { texto: "TRÊS LUGARES", cor: "verde", size: 84 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={tom + 0.25} ate={chu - 0.2} linhas={[{ texto: "TEM TRÊS", size: 104 }, { texto: "FUROS?", cor: "verde", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={chu + 0.25} ate={qua - 0.2} linhas={[{ texto: "O FIO VERDE", size: 90 }, { texto: "DO CHUVEIRO", cor: "verde", size: 86 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={qua + 0.25} ate={cho - 0.2} linhas={[{ texto: "O QUADRO", size: 104 }, { texto: "TEM ISTO?", cor: "verde", size: 100 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={cho + 0.25} ate={ele - 0.2} linhas={[{ texto: "ALGUÉM LEVOU", size: 80 }, { texto: "UM CHOQUINHO?", cor: "verde", size: 78 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={ele + 0.25} ate={fim - 0.2} linhas={[{ texto: "ELETRICISTA", size: 90 }, { texto: "ANTES", cor: "verde", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "ELE NÃO TOCA", size: 84 }, { texto: "EM MAIS NADA", cor: "verde", size: 82 }]} top={250} respiro={20} />
    </div>
  );
};
