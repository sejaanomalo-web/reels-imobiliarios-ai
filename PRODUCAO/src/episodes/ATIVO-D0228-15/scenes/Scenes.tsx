import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0228-15 — "A bola velha voava mais" (grade 28/02/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Bola com buraquinhos → lisa e marcada no ar → o ar segura menos → fábrica marca a bola → cliente só quer novo → marca testada → três perguntas → nota do conserto → cano × pintura → promessa e resposta.
 * Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
const FUROS: [number, number][] = [[0, 0], [-42, -28], [42, -28], [-42, 28], [42, 28], [0, -56], [0, 56], [-76, 0], [76, 0], [-38, -78], [38, -78], [-38, 78], [38, 78], [-78, -50], [78, -50], [-78, 50], [78, 50]];
/** Bola de golfe (raio 116, centro em 0): `m` 0–1 marcas, `cor` do traço, `v` marcas acesas. */
export const Bol: React.FC<{ x: number; y: number; s?: number; m: number; v?: boolean; cor?: string }> = ({ x, y, s = 1, m, v = false, cor = NOIR.branco }) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle r={116} {...L} stroke={cor} strokeWidth={14} fill={FUNDO} />{FUROS.map(([a, b], i) => <circle key={i} cx={a} cy={b} r={11} fill={v ? A.hex : NOIR.cinza} opacity={Math.max(0, Math.min(1, m * 17 - i))} />)}</g>;
/** Casa em linha (~300 × 320, base em 0): `m` marcas de uso, `cor` do traço. */
export const Csu: React.FC<{ x: number; y: number; s?: number; m: number; cor?: string; mc?: string }> = ({ x, y, s = 1, m, cor = NOIR.branco, mc = NOIR.cinza }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={cor} strokeWidth={13}><path d="M-130 0 V-180 H130 V0 Z M-166 -180 L0 -310 L166 -180 Z" fill={FUNDO} /><path d="M-32 0 V-94 H32 V0" /><g stroke={mc} strokeWidth={10} opacity={m}><path d="M-104 -150 L-80 -124 L-96 -100 L-70 -74 M70 -152 L92 -128 L76 -104 M-10 -240 L14 -220 L-4 -198 M66 -50 H104 M66 -28 H92" /></g></g>;
/** Certo ou xis (~120), centro em 0. */
const Mk: React.FC<{ x: number; y: number; ok?: boolean; o: number }> = ({ x, y, ok = true, o }) => <path transform={`translate(${x} ${y})`} d={ok ? "M-46 4 L-14 38 L48 -36" : "M-36 -36 L36 36 M36 -36 L-36 36"} {...L} stroke={ok ? A.hex : VIVA} strokeWidth={22} opacity={o} />;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const lis = c.t_lisa - 1.2, arr = c.p_ar - 1.6, fab = c.p_fabrica - 1.5, vir = c.v_novo - 2.3, tes = c.a_testado - 1.9, per = c.a_problema - 1.7, not = c.a_nota - 0.9, vaz = c.a_vazamento - 0.8, fim = c.d_promete - 0.7;
  const s1 = w(-0.5, lis - 0.2), s2 = w(lis, arr - 0.2), s3 = w(arr, fab - 0.2), s4 = w(fab, vir - 0.2), s5 = w(vir, tes - 0.2), s6 = w(tes, per - 0.2), s7 = w(per, not - 0.2), s8 = w(not, vaz - 0.2), s9 = w(vaz, fim - 0.2), s10 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const voo = (p: number, alc: number, alt: number): [number, number] => [130 + alc * p, 1120 - 4 * alt * p * (1 - p)];
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_bola, s: 1.0, e: ease.inOut }, { t: c.h_buraquinhos, s: 1.02, e: ease.inOut }, { t: c.t_lisa, s: 1.0, e: ease.inOut }, { t: c.t_velha, s: 1.02, e: ease.inOut }, { t: c.t_longe, s: 1.0, e: ease.inOut }, { t: c.p_ar, s: 1.02, e: ease.inOut }, { t: c.p_fabrica, s: 1.0, e: ease.inOut }, { t: c.v_novo, s: 1.02, e: ease.inOut }, { t: c.v_marca, s: 1.0, e: ease.inOut }, { t: c.v_costas, s: 1.02, e: ease.inOut }, { t: c.a_testado, s: 1.0, e: ease.inOut }, { t: c.a_problema, s: 1.02, e: ease.inOut }, { t: c.a_resolveu, s: 1.0, e: ease.inOut }, { t: c.a_voltou, s: 1.02, e: ease.inOut }, { t: c.a_nota, s: 1.0, e: ease.inOut }, { t: c.a_vazamento, s: 1.02, e: ease.inOut }, { t: c.a_parede, s: 1.0, e: ease.inOut }, { t: c.d_promete, s: 1.02, e: ease.inOut }, { t: c.d_resposta, s: 1.0, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · os buraquinhos */}
          {s1 > 0.01 ? <g opacity={s1}><Halo x={540} y={860} r={480} p={0.7} cor={A.hex} /><Bol x={540} y={870} s={2.1} m={0.35 + 0.65 * prog(t, c.h_bola - 0.2, c.h_buraquinhos - c.h_bola, ease.inOut)} v={li(c.h_buraquinhos) > 0.5} /></g> : null}
          {/* 2 · a lisa e a velha no ar */}
          {s2 > 0.01 ? <g opacity={s2}><Halo x={540} y={860} r={480} p={0.5} cor={A.hex} /><path d="M80 1150 H1000" {...L} stroke={NOIR.cinza} strokeWidth={9} />{(() => { const a = prog(t, c.t_lisa - 0.4, 1.3, ease.inOut), b = prog(t, c.t_velha + 0.1, c.t_longe - c.t_velha + 0.1, ease.inOut); const [ax, ay] = voo(a, 370, 230), [bx, by] = voo(b, 760, 420); return <><path d={`M130 1120 Q315 ${1120 - 460} 500 1120`} {...L} stroke={NOIR.cinza} strokeWidth={8} strokeDasharray="6 22" opacity={a > 0.9 ? 0.9 : 0.3} />{t > c.t_velha - 0.5 ? <path d={`M130 1120 Q510 ${1120 - 840} 890 1120`} {...L} stroke={A.hex} strokeWidth={9} strokeDasharray="6 22" opacity={0.35 + 0.65 * b} /> : null}<Bol x={ax} y={ay - 30} s={0.4} m={0} /><Tx x={500} y={1080 - 60} s={56} o={prog(a, 0.9, 0.1)}>lisa</Tx>{t > c.t_velha - 0.5 ? <Bol x={bx} y={by - 30} s={0.4} m={1} v cor={A.hex} /> : null}<Tx x={722} y={1108} s={56} cor={A.hex} o={prog(b, 0.9, 0.1)}>marcada</Tx></>; })()}</g> : null}
          {/* 3 · o ar segura menos */}
          {s3 > 0.01 ? <g opacity={s3}><Halo x={540} y={860} r={480} p={0.6} cor={A.hex} />{[0, 1].map((k) => { const y = 740 + k * 300, cr = k ? A.hex : NOIR.cinza, q = k ? li(c.p_ar) : 1, f = (t * 60) % 40; return <g key={k} opacity={k ? 0.35 + 0.65 * q : 1}><g {...L} stroke={cr} strokeWidth={9} strokeDasharray="26 14" strokeDashoffset={-f}>{k ? <><path d={`M130 ${y - 40} C280 ${y - 130} 420 ${y - 120} 520 ${y - 26} S760 ${y - 14} 930 ${y - 14}`} /><path d={`M130 ${y + 40} C280 ${y + 130} 420 ${y + 120} 520 ${y + 26} S760 ${y + 14} 930 ${y + 14}`} /></> : <><path d={`M130 ${y - 40} C260 ${y - 130} 340 ${y - 130} 460 ${y - 104} S760 ${y - 110} 930 ${y - 116}`} /><path d={`M130 ${y + 40} C260 ${y + 130} 340 ${y + 130} 460 ${y + 104} S760 ${y + 110} 930 ${y + 116}`} /></>}</g>{k ? null : <path d={`M530 ${y - 34} q46 34 0 68 M640 ${y - 48} q60 48 0 96 M760 ${y - 56} q70 56 0 112`} {...L} stroke={NOIR.cinza} strokeWidth={9} />}<Bol x={350} y={y} s={0.72} m={k} v={!!k} cor={k ? A.hex : NOIR.branco} /></g>; })}</g> : null}
          {/* 4 · a fábrica */}
          {s4 > 0.01 ? <g opacity={s4}><Halo x={540} y={860} r={480} p={0.6} cor={A.hex} /><path d="M100 1050 H980 M160 1110 H920" {...L} strokeWidth={14} />{[200, 370, 540, 710, 880].map((x) => <circle key={x} cx={x} cy={1080} r={22} {...L} stroke={NOIR.cinza} strokeWidth={9} />)}<path d="M430 640 H650 V800 H600 L540 850 L480 800 H430 Z M540 560 V640" {...L} stroke={A.hex} strokeWidth={13} fill={FUNDO} />{[-1, 0, 1, 2].map((i) => { const x = 200 + i * 260 + ((t - fab) * 110) % 260; return x < 130 || x > 960 ? null : <Bol key={i} x={x} y={968} s={0.62} m={x > 540 ? 1 : 0} v={x > 540} cor={x > 540 ? A.hex : NOIR.branco} />; })}</g> : null}
          {/* 5 · só quer novo */}
          {s5 > 0.01 ? <g opacity={s5}><Halo x={540} y={860} r={480} p={0.5} /><path d="M80 1174 H1000" {...L} stroke={NOIR.cinza} strokeWidth={9} /><Csu x={250} y={1170} s={1.05} m={0} cor={li(c.v_novo) > 0.5 && li(c.v_marca) < 0.5 ? A.hex : NOIR.branco} /><Csu x={830} y={1170} s={1.05} m={0.6 + 0.4 * li(c.v_marca)} mc={li(c.v_marca) > 0.5 ? VIVA : NOIR.cinza} /><Tx x={250} y={780} s={60}>novo</Tx><Tx x={830} y={780} s={60}>usado</Tx><Figura t={t} x={540} y={1170} s={0.98} pose={t > c.v_costas - 0.2 ? "andando" : "pe"} fase={t * 2} flip={t > c.v_costas - 0.2} tom="luz" /></g> : null}
          {/* 6 · a marca testada */}
          {s6 > 0.01 ? <g opacity={s6}><Halo x={540} y={860} r={500} p={0.7} cor={A.hex} /><path d="M80 1174 H1000" {...L} stroke={NOIR.cinza} strokeWidth={9} /><Csu x={430} y={1170} s={1.65} m={1} mc={li(c.a_testado) > 0.5 ? A.hex : NOIR.branco} /><g opacity={0.3 + 0.7 * li(c.a_testado)}><circle cx={850} cy={880} r={104} {...L} stroke={A.hex} strokeWidth={13} fill={FUNDO} /><Mk x={850} y={880} o={1} /><Tx x={850} y={1050} s={56} cor={A.hex}>testado</Tx></g></g> : null}
          {/* 7 · três perguntas */}
          {s7 > 0.01 ? <g opacity={s7}><Halo x={540} y={860} r={480} p={0.6} cor={A.hex} />{([["o que deu problema?", c.a_problema], ["como você resolveu?", c.a_resolveu], ["depois disso, voltou?", c.a_voltou]] as [string, number][]).map(([x, k], i) => { const q = li(k), y = 660 + i * 190; return <g key={x} opacity={0.45 + 0.55 * q}><rect x={120} y={y - 74} width={840} height={148} rx={30} {...L} strokeWidth={12} stroke={q > 0.5 ? A.hex : NOIR.branco} fill={FUNDO} /><Tx x={540} y={y + 22} s={66}>{x}</Tx></g>; })}</g> : null}
          {/* 8 · a nota do conserto */}
          {s8 > 0.01 ? <g opacity={s8}><Halo x={540} y={860} r={480} p={0.6} cor={A.hex} /><path d="M300 580 H700 L780 660 V1150 H300 Z M700 580 V660 H780" {...L} strokeWidth={14} fill={FUNDO} /><Tx x={530} y={730} s={66} cor={A.hex}>conserto</Tx><path d="M370 790 H710 M370 850 H620" {...L} stroke={NOIR.cinza} strokeWidth={11} /><Tx x={540} y={960} s={60}>com data</Tx><Mk x={540} y={1060} o={li(c.a_nota)} /></g> : null}
          {/* 9 · cano × pintura */}
          {s9 > 0.01 ? <g opacity={s9}><Halo x={300} y={860} r={400} p={0.7} cor={A.hex} /><g {...L} strokeWidth={14} stroke={A.hex}><path d="M150 700 H300 Q350 700 350 750 V900" /><path d="M120 660 V740 M310 900 H390" /></g><path d="M350 940 q-34 50 0 74 q34 -24 0 -74 Z" {...L} stroke={NOIR.cinza} strokeWidth={9} /><path d="M296 1024 L404 936" {...L} stroke={A.hex} strokeWidth={13} /><Tx x={300} y={1100} s={46} cor={A.hex}>5 anos sem voltar</Tx><path d="M540 620 V1130" {...L} stroke={NOIR.cinza} strokeWidth={8} strokeDasharray="8 24" /><g opacity={0.35 + 0.65 * li(c.a_parede)} {...L} strokeWidth={13}><path d="M650 680 H880 V760 H650 Z M880 720 H930 V830 H765 V880 M740 880 H790 V1010 H740 Z" /><Tx x={770} y={1100} s={46}>pintada ontem</Tx></g></g> : null}
          {/* 10 · promessa e resposta */}
          {s10 > 0.01 ? <g opacity={s10}><Halo x={760} y={860} r={460} p={0.7} cor={A.hex} /><path d="M80 1174 H1000" {...L} stroke={NOIR.cinza} strokeWidth={9} /><Csu x={290} y={1170} s={1.2} m={0} /><Csu x={790} y={1170} s={1.2} m={1} cor={li(c.d_resposta) > 0.5 ? A.hex : NOIR.branco} mc={A.hex} /><Tx x={290} y={740} s={64} o={li(c.d_promete)}>promete</Tx><Tx x={785} y={740} s={56} cor={A.hex} o={li(c.d_resposta)}>já respondeu</Tx></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={lis - 0.2} linhas={[{ texto: "POR QUE TEM", size: 92 }, { texto: "BURAQUINHOS?", cor: "verde", size: 92 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={lis + 0.25} ate={arr - 0.2} linhas={[{ texto: "A BOLA VELHA", size: 92 }, { texto: "VOAVA MAIS", cor: "verde", size: 100 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={arr + 0.25} ate={fab - 0.2} linhas={[{ texto: "O AR", size: 100 }, { texto: "SEGURA MENOS", cor: "verde", size: 88 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fab + 0.25} ate={vir - 0.2} linhas={[{ texto: "JÁ SAI", size: 96 }, { texto: "MARCADA", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vir + 0.25} ate={tes - 0.2} linhas={[{ texto: "O CLIENTE", size: 94 }, { texto: "SÓ QUER NOVO", cor: "verde", size: 90 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={tes + 0.25} ate={per - 0.2} linhas={[{ texto: "A MARCA MOSTRA", size: 80 }, { texto: "O QUE PASSOU", cor: "verde", size: 90 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={per + 0.25} ate={not - 0.2} linhas={[{ texto: "PERGUNTE", size: 96 }, { texto: "AO DONO", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={not + 0.25} ate={vaz - 0.2} linhas={[{ texto: "MOSTRE", size: 98 }, { texto: "A NOTA", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vaz + 0.25} ate={fim - 0.2} linhas={[{ texto: "O QUE VALE", size: 92 }, { texto: "MAIS?", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "O USADO JÁ", size: 90 }, { texto: "TEM RESPOSTA", cor: "verde", size: 90 }]} top={250} respiro={20} />
    </div>
  );
};
