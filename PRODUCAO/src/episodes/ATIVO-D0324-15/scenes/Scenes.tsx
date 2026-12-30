import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0324-15 — "A garrafa que segura o calor" (grade 24/03/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Café com vapor e garrafa → corte com duas paredes, vazio e lado que brilha → frasco do cientista com gelo → casa só com telha e sol → corte do telhado: vão, forro, manta e saída de ar → laje do último andar → relógio às três e mão perto do teto → abafado ou fresco → foto no anúncio → garrafa × casa.
 * Desenho ilustrativo. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Garrafa térmica (base em 0, ~250 × 600). */
export const Gar: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k} strokeWidth={16}><path d="M-110 0 V-360 Q-110 -420 -66 -444 V-470 H66 V-444 Q110 -420 110 -360 V0 Z" fill={FUNDO} /><path d="M-84 -470 V-566 Q-84 -590 -60 -590 H60 Q84 -590 84 -566 V-470 Z" fill={FUNDO} /><path d="M-110 -90 H110 M-110 -330 H110" strokeWidth={12} /><path d="M110 -290 Q190 -290 190 -210 Q190 -130 110 -130" /></g>;
/** Xícara com vapor (base em 0): `v` 0–1 vapor. */
export const Xic: React.FC<{ x: number; y: number; s?: number; k: string; t: number; v: number }> = ({ x, y, s = 1, k, t, v }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k} strokeWidth={16}><path d="M-120 -170 H100 V-70 Q100 0 -10 0 Q-120 0 -120 -70 Z" fill={FUNDO} /><path d="M100 -146 Q164 -146 164 -100 Q164 -54 96 -56" />{[-66, -10, 46].map((q, i) => <path key={q} d={`M${q} -206 q ${18 * Math.sin(t * 3 + i)} -34 0 -66 q ${-18 * Math.sin(t * 3 + i)} -32 0 -62`} strokeWidth={13} opacity={v} />)}</g>;
/** Garrafa cortada (centro em 540, base 1130): `p` parede de dentro, `ar` vazio, `b` brilho. */
const Cte: React.FC<{ t: number; p: number; ar: number; b: number }> = ({ t, p, ar, b }) => <g transform="translate(540 1130)" {...L}><path d="M-210 0 V-430 Q-210 -510 -120 -540 M210 0 V-430 Q210 -510 120 -540 M-210 0 H210" stroke={p > 0.5 ? A.hex : NOIR.branco} strokeWidth={17} /><path d="M-120 -540 V-70 H120 V-540" stroke={p > 0.5 ? A.hex : NOIR.cinza} strokeWidth={17} opacity={0.25 + 0.75 * p} /><path d="M-96 -330 q 24 -22 48 0 t 48 0 t 48 0 t 48 0" stroke={NOIR.branco} strokeWidth={13} />{ar < 0.98 ? [-165, 165].map((x) => [0, 1, 2, 3, 4].map((i) => <circle key={`${x}${i}`} cx={x + 6 * Math.sin(t * 3 + i)} cy={-110 - i * 76 - 260 * ar} r={9} stroke={NOIR.cinza} strokeWidth={8} opacity={(1 - ar) * 0.8} />)) : null}{b > 0.02 ? <g opacity={b} stroke={A.hex} strokeWidth={9} fill={FUNDO}>{[[-120, -440], [-120, -270], [-120, -130], [120, -400], [120, -220]].map(([x, y], i) => <path key={i} d="M0 -36 L9 -9 L36 0 L9 9 L0 36 L-9 9 L-36 0 L-9 -9 Z" transform={`translate(${x} ${y}) scale(${1 + 0.14 * Math.sin(t * 6 + i)})`} />)}<g stroke={VIVA} strokeWidth={13} fill="none">{[-215, -130].map((y) => <path key={y} d={`M-54 ${y} H54 m-20 -18 l20 18 l-20 18 M-34 ${y - 18} l-20 18 l20 18`} />)}</g></g> : null}</g>;
/** Corte da casa (base em 0, 640 × 520): `f` forro, `m` manta, `v` ar que sai, `q` calor que entra. */
export const Cas: React.FC<{ x: number; y: number; s?: number; k: string; t: number; f?: number; m?: number; v?: number; q?: number }> = ({ x, y, s = 1, k, t, f = 0, m = 0, v = 0, q = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L}><path d="M-270 0 V-250 M270 0 V-250 M-310 0 H310" stroke={NOIR.branco} strokeWidth={16} /><path d="M-340 -228 L0 -470 L340 -228" stroke={k} strokeWidth={22} />{m > 0.02 ? <path d="M-250 -244 L0 -422 L250 -244" stroke={A.hex} strokeWidth={13} strokeDasharray="30 16" opacity={m} /> : null}<path d="M-262 -226 H262" stroke={f > 0.5 ? A.hex : NOIR.cinza} strokeWidth={f > 0.5 ? 17 : 9} strokeDasharray={f > 0.5 ? undefined : "18 20"} opacity={0.35 + 0.65 * f} />{v > 0.02 ? <g stroke={A.hex} strokeWidth={14} opacity={v}><path d={`M-150 -262 H${-330 - 10 * Math.sin(t * 5)} m30 -28 l-30 28 l30 28 M150 -262 H${330 + 10 * Math.sin(t * 5)} m-30 -28 l30 28 l-30 28`} /></g> : null}{q > 0.02 ? <g stroke={VIVA} strokeWidth={15} opacity={q}>{[-150, 0, 150].map((a, i) => <path key={a} d={`M${a} -196 q ${20 * Math.sin(t * 4 + i)} 28 0 56 q ${-20 * Math.sin(t * 4 + i)} 28 0 54`} />)}</g> : null}</g>;
/** Sol (centro em 0). */
const Sol: React.FC<{ x: number; y: number; r?: number; k: string; t: number }> = ({ x, y, r = 58, k, t }) => <g transform={`translate(${x} ${y}) rotate(${t * 10})`} {...L} stroke={k} strokeWidth={14}><circle r={r} fill={FUNDO} />{[0, 45, 90, 135, 180, 225, 270, 315].map((g) => <path key={g} transform={`rotate(${g})`} d={`M0 ${-r - 22} V${-r - 52}`} />)}</g>;
/** Relógio às três (centro em 0). */
const Rel: React.FC<{ x: number; y: number; r: number; p: number; k: string }> = ({ x, y, r, p, k }) => <g transform={`translate(${x} ${y})`} {...L} stroke={k} strokeWidth={14}><circle r={r} fill={FUNDO} />{[0, 90, 180, 270].map((g) => <path key={g} transform={`rotate(${g})`} d={`M0 ${-r + 6} V${-r + 24}`} />)}<path d={`M0 0 V${-r * 0.7}`} transform={`rotate(${360 * p})`} /><path d={`M0 0 V${-r * 0.48}`} transform={`rotate(${90 * p})`} strokeWidth={18} /></g>;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const par = seg("paredes") - 0.05, ide = seg("ideia") - 0.05, vir = seg("virada") - 0.05, per = seg("acao") - 0.05, laj = c.a_laje - 1.6, tar = c.a_tarde - 0.75, fre = c.a_fresco - 0.75, fim = seg("desfecho") - 0.05;
  const s1 = w(-0.5, par - 0.2), s2 = w(par, ide - 0.2), s3 = w(ide, vir - 0.2), s4 = w(vir, per - 0.2), s5 = w(per, laj - 0.2), s6 = w(laj, tar - 0.2), s7 = w(tar, fre - 0.2), s8 = w(fre, fim - 0.2), s9 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const ac = (k: number) => (li(k) > 0.5 ? A.hex : NOIR.branco);
  const vv = (k: number) => (li(k) > 0.5 ? VIVA : NOIR.branco);
  const abaf = li(c.a_abafado), bri = c.t_brilha - 1.0, sai = c.a_sair - 1.3;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_cafe, s: 1.0, e: ease.inOut }, { t: c.h_garrafa, s: 1.02, e: ease.inOut }, { t: c.t_paredes, s: 1.0, e: ease.inOut }, { t: c.t_ar, s: 1.02, e: ease.inOut }, { t: c.t_brilha, s: 1.0, e: ease.inOut }, { t: c.p_cientista, s: 1.02, e: ease.inOut }, { t: c.p_geladas, s: 1.0, e: ease.inOut }, { t: c.v_teto, s: 1.02, e: ease.inOut }, { t: c.v_sol, s: 1.0, e: ease.inOut }, { t: c.a_perguntas, s: 1.02, e: ease.inOut }, { t: c.a_forro, s: 1.0, e: ease.inOut }, { t: c.a_manta, s: 1.02, e: ease.inOut }, { t: c.a_sair, s: 1.0, e: ease.inOut }, { t: c.a_laje, s: 1.02, e: ease.inOut }, { t: c.a_tarde, s: 1.0, e: ease.inOut }, { t: c.a_mao, s: 1.02, e: ease.inOut }, { t: c.a_abafado, s: 1.0, e: ease.inOut }, { t: c.a_fresco, s: 1.02, e: ease.inOut }, { t: c.a_anuncio, s: 1.0, e: ease.inOut }, { t: c.d_dentro, s: 1.02, e: ease.inOut }, { t: c.d_fora, s: 1.0, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · café e garrafa */}
          {s1 > 0.01 ? <g opacity={s1}><Halo x={540} y={850} r={480} p={0.55} cor={A.hex} /><Gar x={330} y={1130} s={0.95} k={ac(c.h_garrafa)} /><Xic x={740} y={1130} s={1.05} k={ac(c.h_cafe)} t={t} v={0.3 + 0.7 * li(c.h_cafe)} /><path d="M150 1140 H930" {...L} stroke={NOIR.linha} strokeWidth={11} /></g> : null}
          {/* 2 · corte: duas paredes, vazio, brilho */}
          {s2 > 0.01 ? <g opacity={s2}><Halo x={540} y={860} r={480} p={0.5} cor={A.hex} /><Cte t={t} p={li(c.t_paredes)} ar={prog(t, c.t_ar - 1.2, 1.2, ease.inOut)} b={li(c.t_brilha)} /></g> : null}
          {/* 3 · frasco do cientista, com frio */}
          {s3 > 0.01 ? <g opacity={s3}><Halo x={540} y={860} r={480} p={0.5} cor={A.hex} /><g transform="translate(690 1130)" {...L} stroke={ac(c.p_geladas)} strokeWidth={16}><path d="M-60 -470 V-360 Q-160 -310 -160 -170 Q-160 0 0 0 Q160 0 160 -170 Q160 -310 60 -360 V-470 Z" fill={FUNDO} /><path d="M-24 -470 V-340 Q-116 -290 -116 -170 Q-116 -44 0 -44 Q116 -44 116 -170 Q116 -290 24 -340 V-470" strokeWidth={10} /><g transform="translate(0 -170)" opacity={0.25 + 0.75 * li(c.p_geladas)}>{[0, 60, 120].map((g) => <path key={g} transform={`rotate(${g})`} d="M0 -66 V66 M-20 -56 L0 -36 L20 -56 M-20 56 L0 36 L20 56" strokeWidth={11} />)}</g></g><Tx x={690} y={620} s={74} cor={ac(c.p_cientista + 1.4)}>1892</Tx></g> : null}
          {/* 4 · só a telha e o sol */}
          {s4 > 0.01 ? <g opacity={s4}><Halo x={540} y={860} r={480} p={0.5} cor={VIVA} /><Cas x={540} y={1150} s={0.98} k={vv(c.v_teto)} t={t} q={li(c.v_sol)} /><Sol x={820} y={680} k={vv(c.v_sol)} t={t} /></g> : null}
          {/* 5 · o que tem no meio */}
          {s5 > 0.01 ? <g opacity={s5}><Halo x={540} y={860} r={480} p={0.5} cor={A.hex} /><Cas x={540} y={1150} s={1.08} k={NOIR.branco} t={t} f={li(c.a_forro)} m={li(c.a_manta)} v={li(c.a_sair)} /><Tx x={540} y={860} s={120} cor={ac(c.a_perguntas)} o={1 - li(c.a_forro)}>?</Tx><Tx x={540} y={1010} s={62} cor={A.hex} o={li(c.a_forro) * (1 - li(c.a_manta))}>forro</Tx><Tx x={540} y={1010} s={62} cor={A.hex} o={li(c.a_manta) * (1 - li(c.a_sair - 0.5))}>manta</Tx><Tx x={540} y={1010} s={62} cor={A.hex} o={li(c.a_sair)}>o ar sai</Tx></g> : null}
          {/* 6 · último andar com laje */}
          {s6 > 0.01 ? <g opacity={s6}><Halo x={540} y={860} r={480} p={0.5} cor={A.hex} /><g transform="translate(540 1150)" {...L}><path d="M-190 0 V-440 H190 V0 M-190 -290 H190 M-190 -145 H190" stroke={NOIR.branco} strokeWidth={15} fill={FUNDO} />{[-240, -95].map((y) => [-100, 60].map((x) => <rect key={`${x}${y}`} x={x} y={y - 0} width={46} height={62} stroke={NOIR.cinza} strokeWidth={10} />))}{[-100, 60].map((x) => <rect key={x} x={x} y={-400} width={46} height={66} stroke={ac(c.a_laje)} strokeWidth={12} />)}<path d="M-230 -458 H230" stroke={ac(c.a_laje)} strokeWidth={32} /></g><Sol x={830} y={650} r={50} k={VIVA} t={t} /><Tx x={250} y={650} s={120} cor={ac(c.a_laje)}>?</Tx></g> : null}
          {/* 7 · três da tarde, mão perto do teto */}
          {s7 > 0.01 ? <g opacity={s7}><Halo x={540} y={860} r={480} p={0.5} cor={abaf > 0.5 ? VIVA : A.hex} /><path d="M430 620 H950" {...L} stroke={abaf > 0.5 ? VIVA : NOIR.branco} strokeWidth={26} /><Rel x={260} y={760} r={120} p={prog(t, c.a_tarde - 0.8, 0.7, ease.inOut)} k={ac(c.a_tarde)} />{[520, 860].map((x, i) => <path key={x} d={`M${x} 660 q ${20 * Math.sin(t * 4 + i)} 34 0 66 q ${-20 * Math.sin(t * 4 + i)} 34 0 64`} {...L} stroke={VIVA} strokeWidth={15} opacity={abaf} />)}<Tx x={260} y={1010} s={58} cor={VIVA} o={abaf}>abafado?</Tx><Tx x={260} y={1090} s={50} cor={NOIR.branco} o={li(c.a_abafado + 1.4)}>veja a manta</Tx></g> : null}
          {/* 8 · fresco: foto e anúncio */}
          {s8 > 0.01 ? <g opacity={s8}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><g transform="translate(540 850)" {...L}><rect x={-330} y={-270} width={660} height={540} rx={24} stroke={ac(c.a_anuncio)} strokeWidth={16} fill={FUNDO} /></g><Cas x={540} y={960} s={0.62} k={NOIR.branco} t={t} f={1} m={1} v={1} /><Tx x={540} y={1070} s={58} cor={ac(c.a_anuncio)} o={0.35 + 0.65 * li(c.a_anuncio)}>teto que segura o sol</Tx></g> : null}
          {/* 9 · dentro × fora */}
          {s9 > 0.01 ? <g opacity={s9}><Halo x={540} y={850} r={480} p={0.55} cor={A.hex} /><g opacity={1 - 0.5 * li(c.d_fora - 0.8)}><Gar x={270} y={1050} s={0.72} k={ac(c.d_dentro)} /><Tx x={270} y={1150} s={60} cor={ac(c.d_dentro)}>dentro</Tx></g><path d="M480 600 V1140" {...L} stroke={NOIR.linha} strokeWidth={9} /><g opacity={0.4 + 0.6 * li(c.d_fora - 0.8)}><Cas x={740} y={1050} s={0.64} k={ac(c.d_fora - 0.3)} t={t} f={1} m={1} /><Sol x={880} y={650} r={40} k={VIVA} t={t} /><Tx x={740} y={1150} s={60} cor={ac(c.d_fora - 0.3)}>fora</Tx></g></g> : null}
        </svg>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: s3 }}><svg width={1080} height={1920} style={{ overflow: "visible" }}><Figura t={t} x={310} y={1130} s={1.6} pose="apontando" tom={li(c.p_cientista) > 0.5 ? "verde" : "luz"} /></svg></div>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: s4 }}><svg width={1080} height={1920} style={{ overflow: "visible" }}><Figura t={t} x={614} y={1142} s={0.5} pose={li(c.v_sol) > 0.5 ? "cabisbaixo" : "pe"} tom="luz" /></svg></div>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: s7 }}><svg width={1080} height={1920} style={{ overflow: "visible" }}><Figura t={t} x={690} y={1130} s={1.3} pose={li(c.a_mao) > 0.5 ? "comemorando" : "pe"} tom={abaf > 0.5 ? "luz" : "verde"} /></svg></div>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={par - 0.2} linhas={[{ texto: "HORAS DEPOIS", size: 86 }, { texto: "E AINDA QUENTE", cor: "verde", size: 76 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={par + 0.25} ate={bri - 0.2} linhas={[{ texto: "DUAS PAREDES", size: 86 }, { texto: "E UM VAZIO", cor: "verde", size: 94 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={bri + 0.25} ate={ide - 0.2} linhas={[{ texto: "E UM LADO", size: 98 }, { texto: "QUE BRILHA", cor: "verde", size: 94 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={ide + 0.25} ate={vir - 0.2} linhas={[{ texto: "NASCEU PARA", size: 88 }, { texto: "GUARDAR FRIO", cor: "verde", size: 84 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vir + 0.25} ate={per - 0.2} linhas={[{ texto: "E O TETO", size: 104 }, { texto: "DA CASA?", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={per + 0.25} ate={sai - 0.2} linhas={[{ texto: "O QUE TEM", size: 98 }, { texto: "NO MEIO?", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={sai + 0.25} ate={laj - 0.2} linhas={[{ texto: "O AR QUENTE", size: 88 }, { texto: "SAI?", cor: "verde", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={laj + 0.25} ate={tar - 0.2} linhas={[{ texto: "O QUE COBRE", size: 88 }, { texto: "A LAJE?", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={tar + 0.25} ate={fre - 0.2} linhas={[{ texto: "VOLTE ÀS TRÊS", size: 82 }, { texto: "DA TARDE", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fre + 0.25} ate={fim - 0.2} linhas={[{ texto: "ESTÁ FRESCO?", size: 86 }, { texto: "FOTOGRAFE", cor: "verde", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "SEGURA O CALOR", size: 76 }, { texto: "DO LADO CERTO", cor: "verde", size: 78 }]} top={250} respiro={20} />
    </div>
  );
};
