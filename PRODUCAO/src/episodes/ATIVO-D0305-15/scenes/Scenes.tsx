import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0305-15 — "A janela do avião tinha canto" (grade 05/03/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Janela quase quadrada com trinca → avião partido → 1954 → tanque de água → força no canto → janela redonda → janela da casa → risco na diagonal → reforço → moeda e data → três perguntas → engenheiro → mostrar ao comprador → o canto conta.
 * Desenhos simplificados, sem marca. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Trinca em zigue-zague a partir de (0,0), subindo para a direita (~230 × 190): `p` 0–1. */
export const Trc: React.FC<{ x: number; y: number; s?: number; p: number; cor?: string; w?: number; r?: number }> = ({ x, y, s = 1, p, cor = VIVA, w = 13, r = 0 }) => p < 0.02 ? null : <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M0 0 L46 -30 L62 -74 L116 -92 L140 -140 L196 -152 L230 -190" {...L} stroke={cor} strokeWidth={w} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - p)} /></g>;
/** Janela de avião em linha (~320 × 380, centro em 0): `q` 0 quase quadrada · 1 redonda. */
export const Jav: React.FC<{ x: number; y: number; s?: number; q?: number; cor?: string }> = ({ x, y, s = 1, q = 0, cor = NOIR.branco }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={cor}><rect x={-190} y={-220} width={380} height={440} rx={34 + 150 * q} strokeWidth={9} stroke={NOIR.cinza} fill={FUNDO} /><rect x={-145} y={-175} width={290} height={350} rx={16 + 129 * q} strokeWidth={15} /></g>;
/** Avião de lado em linha (~680 × 200): `br` 0–1 parte ao meio. */
const Avi: React.FC<{ x: number; y: number; s?: number; br?: number; cor?: string }> = ({ x, y, s = 1, br = 0, cor = NOIR.branco }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={cor} strokeWidth={13}>{br < 0.02 ? <><path d="M-220 -60 H204 L272 -160 H330 V-16 Q296 36 200 45 H-220 Q-320 45 -332 -5 Q-320 -60 -220 -60 Z" fill={FUNDO} />{[-210, -150, -90, -30, 56, 116, 176].map((k) => <rect key={k} x={k} y={-32} width={30} height={32} rx={5} strokeWidth={8} />)}<path d="M-120 24 L10 128 H62 L-26 24" fill={FUNDO} /></> : <><g transform={`translate(${-46 * br} ${26 * br}) rotate(${-9 * br})`}><path d="M4 -60 H-220 Q-320 -60 -332 -5 Q-320 45 -220 45 H-6 L16 20 L-10 -6 L16 -32 Z" fill={FUNDO} />{[-210, -150, -90].map((k) => <rect key={k} x={k} y={-32} width={30} height={32} rx={5} strokeWidth={8} />)}<path d="M-120 24 L10 128 H62 L-26 24" fill={FUNDO} /></g><g transform={`translate(${46 * br} ${34 * br}) rotate(${10 * br})`}><path d="M4 -60 L16 -32 L-10 -6 L16 20 L-6 45 H200 Q296 36 330 -16 V-160 H272 L204 -60 Z" fill={FUNDO} />{[56, 116, 176].map((k) => <rect key={k} x={k} y={-32} width={30} height={32} rx={5} strokeWidth={8} />)}</g></>}</g>;
/** Janela de casa em linha com quatro vidros (~360 × 340, centro em 0): `cn` 0–1 acende os cantos. */
export const Jcs: React.FC<{ x: number; y: number; s?: number; cn?: number; cor?: string }> = ({ x, y, s = 1, cn = 0, cor = NOIR.branco }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={cor}><rect x={-180} y={-170} width={360} height={340} rx={6} strokeWidth={14} fill={FUNDO} /><path d="M0 -170 V170 M-180 0 H180" strokeWidth={9} stroke={NOIR.cinza} /><path d="M-214 186 H214" strokeWidth={14} />{cn > 0.02 ? <path d="M-180 -110 V-170 H-110 M110 -170 H180 V-110 M180 110 V170 H110 M-110 170 H-180 V110" stroke={A.hex} strokeWidth={22} opacity={cn} /> : null}</g>;
/** Seta reta de (x, y), apontando para `r` graus (0 = direita). */
const Set: React.FC<{ x: number; y: number; r: number; o?: number; cor?: string }> = ({ x, y, r, o = 1, cor = VIVA }) => <path transform={`translate(${x} ${y}) rotate(${r})`} d="M-96 0 H0 M-34 -30 L0 0 L-34 30" {...L} stroke={cor} strokeWidth={15} opacity={o} />;
/** Moeda (~raio 62) ao lado da trinca. */
const Moe: React.FC<{ x: number; y: number; p: number }> = ({ x, y, p }) => p < 0.02 ? null : <g transform={`translate(${x} ${y}) scale(${1.4 - 0.4 * p})`} opacity={p} {...L} stroke={A.hex}><circle r={70} strokeWidth={13} fill={FUNDO} /><circle r={52} strokeWidth={6} /><Tx x={0} y={24} s={66} cor={A.hex}>1</Tx></g>;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const par = c.h_partiram - 0.95, tan = c.t_tanque - 1.9, frc = seg("forca") - 0.05, cas = seg("virada") - 0.05, ris = seg("acao") - 0.05, fot = c.a_moeda - 1.2, per = c.a_apareceu - 1.2, eng = c.a_engenheiro - 1.9, com = c.a_comprador - 1.3, fim = seg("desfecho") - 0.05;
  const s1 = w(-0.5, par - 0.2), s2 = w(par, tan - 0.2), s3 = w(tan, frc - 0.2), s4 = w(frc, cas - 0.2), s5 = w(cas, ris - 0.2), s6 = w(ris, fot - 0.2), s7 = w(fot, per - 0.2), s8 = w(per, eng - 0.2), s9 = w(eng, com - 0.2), s10 = w(com, fim - 0.2), s11 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const ond = (d: number) => `M150 ${640 + d} q48 -26 97 0 t97 0 t97 0 t97 0 t97 0 t97 0 t97 0 t97 0`;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_quadrada, s: 1.0, e: ease.inOut }, { t: c.h_partiram, s: 1.02, e: ease.inOut }, { t: c.t_tanque, s: 1.0, e: ease.inOut }, { t: c.t_voo, s: 1.02, e: ease.inOut }, { t: c.t_rasgou, s: 1.0, e: ease.inOut }, { t: c.p_forca, s: 1.02, e: ease.inOut }, { t: c.p_redonda, s: 1.0, e: ease.inOut }, { t: c.v_casa, s: 1.02, e: ease.inOut }, { t: c.v_canto, s: 1.0, e: ease.inOut }, { t: c.a_porta, s: 1.02, e: ease.inOut }, { t: c.a_diagonal, s: 1.0, e: ease.inOut }, { t: c.a_reforco, s: 1.02, e: ease.inOut }, { t: c.a_moeda, s: 1.0, e: ease.inOut }, { t: c.a_data, s: 1.02, e: ease.inOut }, { t: c.a_apareceu, s: 1.0, e: ease.inOut }, { t: c.a_crescendo, s: 1.02, e: ease.inOut }, { t: c.a_emperra, s: 1.0, e: ease.inOut }, { t: c.a_engenheiro, s: 1.02, e: ease.inOut }, { t: c.a_comprador, s: 1.0, e: ease.inOut }, { t: c.d_canto, s: 1.02, e: ease.inOut }, { t: c.d_parede, s: 1.0, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · janela quase quadrada */}
          {s1 > 0.01 ? <g opacity={s1}><Halo x={540} y={860} r={460} p={0.6} cor={VIVA} /><Jav x={540} y={860} s={1.2} /><path d="M640 650 H714 V730" {...L} stroke={VIVA} strokeWidth={26} opacity={prog(t, 0.3, 0.3)} /><Trc x={718} y={646} s={0.8} p={prog(t, 0.7, 1.1, ease.out)} /></g> : null}
          {/* 2 · dois aviões */}
          {s2 > 0.01 ? <g opacity={s2}><Halo x={540} y={860} r={480} p={0.55} cor={VIVA} /><Avi x={500} y={700} s={0.98} br={prog(t, c.h_partiram - 0.35, 0.5, ease.out)} cor={li(c.h_partiram) > 0.5 ? VIVA : NOIR.branco} /><Avi x={560} y={990} s={0.98} br={prog(t, c.h_partiram - 0.1, 0.5, ease.out)} cor={li(c.h_partiram + 0.25) > 0.5 ? VIVA : NOIR.branco} /><Tx x={540} y={1200} s={78} o={li(seg("tanque") + 0.7)}>1954</Tx></g> : null}
          {/* 3 · tanque de água */}
          {s3 > 0.01 ? <g opacity={s3}><Halo x={540} y={860} r={480} p={0.6} cor={NOIR.branco} /><path d="M120 580 V1130 H960 V580" {...L} strokeWidth={16} /><path d={ond(6 * Math.sin(t * 3))} {...L} stroke={NOIR.cinza} strokeWidth={10} /><path d={ond(44 + 6 * Math.sin(t * 3 + 1.5))} {...L} stroke={NOIR.cinza} strokeWidth={7} opacity={0.6} /><g transform={`translate(0 ${5 * Math.sin(t * (t > c.t_voo - 0.3 ? 9 : 2))})`}><Avi x={540} y={900} s={1.1} cor={li(c.t_rasgou) > 0.5 ? NOIR.cinza : NOIR.branco} />{li(c.t_rasgou) > 0.02 ? <g opacity={li(c.t_rasgou)}><rect x={668} y={865} width={33} height={35} rx={5} {...L} stroke={VIVA} strokeWidth={13} fill={FUNDO} /><circle cx={690} cy={872} r={82} {...L} stroke={VIVA} strokeWidth={12} /><Trc x={702} y={864} s={0.34} p={prog(t, c.t_rasgou - 0.1, 0.5)} w={26} /></g> : null}</g><Tx x={540} y={1090} s={56} o={li(c.t_voo) * (1 - li(c.t_rasgou - 0.1))}>enche, esvazia, repete</Tx><Tx x={540} y={1090} s={56} cor={VIVA} o={li(c.t_rasgou + 0.1)}>no canto da janela</Tx></g> : null}
          {/* 4 · a força no canto */}
          {s4 > 0.01 ? (() => { const q = prog(t, c.p_redonda - 0.5, 0.5, ease.inOut), f = li(c.p_forca) * (1 - q), d = 14 * Math.sin(t * 6); return <g opacity={s4}><Halo x={540} y={850} r={460} p={0.65} cor={q > 0.5 ? A.hex : VIVA} /><Jav x={540} y={850} s={1.12} q={q} cor={q > 0.5 ? A.hex : NOIR.branco} />{([[378, 654, 50], [702, 654, 130], [702, 1046, 230], [378, 1046, 310]] as [number, number, number][]).map(([x, y, r]) => <g key={r}><Set x={x + (x < 540 ? -34 - d : 34 + d)} y={y + (y < 850 ? -34 - d : 34 + d)} r={r} o={f} /><circle cx={x} cy={y} r={20} fill={VIVA} opacity={f} /></g>)}</g>; })() : null}
          {/* 5 · a janela da casa */}
          {s5 > 0.01 ? <g opacity={s5}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><path d="M150 760 L540 540 L930 760 M210 740 V1140 H870 V740" {...L} strokeWidth={15} opacity={0.35 + 0.65 * li(c.v_casa)} /><Jcs x={540} y={930} s={0.88} cn={li(c.v_canto)} /></g> : null}
          {/* 6 · risco na diagonal */}
          {s6 > 0.01 ? <g opacity={s6}><Halo x={420} y={860} r={460} p={0.55} cor={VIVA} /><path d="M80 1150 H1000" {...L} stroke={NOIR.cinza} strokeWidth={10} /><Jcs x={320} y={930} s={0.84} /><path d="M690 1146 V750 H890 V1146 M850 960 V976" {...L} strokeWidth={14} opacity={0.45 + 0.55 * li(c.a_porta)} /><Trc x={474} y={784} s={0.86} p={prog(t, c.a_diagonal - 0.25, 0.7, ease.out)} /><Trc x={892} y={746} s={0.4} w={24} p={prog(t, c.a_diagonal + 0.1, 0.7, ease.out)} /><g opacity={li(c.a_reforco)}><rect x={120} y={712} width={400} height={52} rx={8} {...L} stroke={A.hex} strokeWidth={11} strokeDasharray="26 20" /><Tx x={310} y={672} s={54} cor={A.hex}>reforço?</Tx></g></g> : null}
          {/* 7 · foto com moeda e data */}
          {s7 > 0.01 ? <g opacity={s7}><Halo x={540} y={860} r={480} p={0.6} cor={A.hex} /><rect x={150} y={570} width={780} height={580} rx={44} {...L} strokeWidth={15} fill={FUNDO} /><path d="M204 700 V624 H280 M800 624 H876 V700" {...L} stroke={A.hex} strokeWidth={12} /><path d="M150 960 H430 V1150" {...L} strokeWidth={15} /><Trc x={434} y={950} s={1.15} p={1} /><Moe x={680} y={930} p={li(c.a_moeda)} /><Tx x={690} y={1100} s={64} cor={A.hex} o={li(c.a_data)}>05/03/2027</Tx></g> : null}
          {/* 8 · três perguntas */}
          {s8 > 0.01 ? <g opacity={s8}><Halo x={540} y={860} r={480} p={0.5} />{([["quando apareceu?", c.a_apareceu], ["está crescendo?", c.a_crescendo], ["a janela emperra?", c.a_emperra]] as [string, number][]).map(([x, k], i) => { const q = li(k); return <g key={x} opacity={0.45 + 0.55 * q}><rect x={130} y={590 + i * 196} width={820} height={156} rx={36} {...L} strokeWidth={13} stroke={q > 0.5 ? A.hex : NOIR.cinza} fill={FUNDO} /><Tx x={540} y={690 + i * 196} s={70} cor={q > 0.5 ? NOIR.branco : NOIR.cinza}>{x}</Tx></g>; })}</g> : null}
          {/* 9 · engenheiro */}
          {s9 > 0.01 ? <g opacity={s9}><Halo x={540} y={860} r={480} p={0.6} cor={A.hex} /><path d="M80 1150 H1000" {...L} stroke={NOIR.cinza} strokeWidth={10} /><Jcs x={310} y={940} s={0.82} /><Trc x={460} y={796} s={0.72} p={1} /><g opacity={0.3 + 0.7 * li(c.a_engenheiro - 0.4)}><Figura t={t} x={820} y={1146} s={1.35} pose="apontando" tom="verde" flip /></g><Tx x={790} y={680} s={60} cor={A.hex} o={li(c.a_engenheiro)}>engenheiro</Tx></g> : null}
          {/* 10 · mostre ao comprador */}
          {s10 > 0.01 ? <g opacity={s10}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><path d="M80 1150 H1000" {...L} stroke={NOIR.cinza} strokeWidth={10} /><rect x={300} y={600} width={480} height={330} rx={26} {...L} strokeWidth={14} fill={FUNDO} /><path d="M300 800 H400 V930" {...L} strokeWidth={12} /><Trc x={402} y={794} s={0.72} p={1} /><path d="M610 850 L650 890 L728 800" {...L} stroke={A.hex} strokeWidth={22} opacity={li(c.a_comprador + 0.6)} /><Figura t={t} x={200} y={1146} s={1.45} pose="apontando" tom="verde" /><Figura t={t} x={880} y={1146} s={1.45} pose="pe" tom="luz" flip /><Tx x={540} y={1050} s={58}>risco e laudo</Tx></g> : null}
          {/* 11 · o canto conta */}
          {s11 > 0.01 ? <g opacity={s11}><Halo x={540} y={860} r={480} p={0.65} cor={VIVA} /><Jcs x={430} y={930} s={1.15} /><path d="M556 734 H637 V815" {...L} stroke={VIVA} strokeWidth={26} opacity={li(c.d_canto)} /><Trc x={640} y={730} s={1.0} p={prog(t, c.d_canto - 0.2, 0.7, ease.out)} />{[0, 1, 2].map((i) => <path key={i} d={`M${760 + i * 54} ${880 - i * 46} Q${800 + i * 62} 930 ${760 + i * 54} ${980 + i * 46}`} {...L} stroke={A.hex} strokeWidth={14} opacity={li(c.d_parede - 0.2 + i * 0.14) * (0.65 + 0.35 * Math.sin(t * 8 - i))} />)}</g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={par - 0.2} linhas={[{ texto: "JANELA DE AVIÃO", size: 82 }, { texto: "JÁ TEVE CANTO", cor: "verde", size: 86 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={par + 0.25} ate={tan - 0.2} linhas={[{ texto: "DOIS AVIÕES", size: 90 }, { texto: "SE PARTIRAM", cor: "verde", size: 92 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={tan + 0.25} ate={frc - 0.2} linhas={[{ texto: "O TESTE", size: 98 }, { texto: "NA ÁGUA", cor: "verde", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={frc + 0.25} ate={cas - 0.2} linhas={[{ texto: "A FORÇA VAI", size: 88 }, { texto: "PARA O CANTO", cor: "verde", size: 88 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={cas + 0.25} ate={ris - 0.2} linhas={[{ texto: "E A JANELA", size: 90 }, { texto: "DA SUA VENDA?", cor: "verde", size: 86 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={ris + 0.25} ate={fot - 0.2} linhas={[{ texto: "PROCURE NA", size: 88 }, { texto: "QUINA", cor: "verde", size: 116 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fot + 0.25} ate={per - 0.2} linhas={[{ texto: "FOTO, MOEDA", size: 88 }, { texto: "E DATA", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={per + 0.25} ate={eng - 0.2} linhas={[{ texto: "PERGUNTE", size: 96 }, { texto: "AO DONO", cor: "verde", size: 100 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={eng + 0.25} ate={com - 0.2} linhas={[{ texto: "CRESCEU?", size: 98 }, { texto: "CHAME QUEM SABE", cor: "verde", size: 78 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={com + 0.25} ate={fim - 0.2} linhas={[{ texto: "MOSTRE", size: 98 }, { texto: "COM A RESPOSTA", cor: "verde", size: 82 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "O CANTO", size: 100 }, { texto: "CONTA", cor: "verde", size: 116 }]} top={250} respiro={20} />
    </div>
  );
};
