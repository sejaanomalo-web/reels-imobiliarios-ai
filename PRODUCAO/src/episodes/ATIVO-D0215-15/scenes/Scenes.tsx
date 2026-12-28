import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0215-15 — "O cinto que foi um presente" (grade 15/02/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * O cinto de três pontos → antes e 1959 → patente que abriu → protegeu quem não era cliente → três linhas → proteja primeiro.
 * Fontes na Parte A do roteiro. Sem logotipo de fabricante.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Motorista de frente (420 × 600, centro em 0): `p` 0–1 cinto puxado, `so` só a cintura, `pt` pontos acesos 0–3. */
export const Cinto: React.FC<{ p: number; so?: boolean; pt?: number; cor?: string; fita?: string }> = ({ p, so = false, pt = 3, cor = NOIR.branco, fita = A.hex }) => <g><path d="M-196 300 V-150 Q-196 -210 -140 -210 H140 Q196 -210 196 -150 V300" {...L} stroke={NOIR.cinza} strokeWidth={10} /><rect x={-74} y={-322} width={148} height={128} rx={40} {...L} stroke={NOIR.cinza} strokeWidth={10} /><circle cy={-196} r={76} {...L} stroke={cor} strokeWidth={12} fill={FUNDO} /><path d="M-138 300 V-30 Q-138 -96 -70 -96 H70 Q138 -96 138 -30 V300" {...L} stroke={cor} strokeWidth={12} fill={FUNDO} />{so ? null : <path d={`M-112 -84 L${-112 + 236 * p} ${-84 + 304 * p}`} {...L} stroke={fita} strokeWidth={34} />}<path d={`M124 220 L${124 - 252 * Math.max(0, so ? p : 2 * p - 1)} 220`} {...L} stroke={fita} strokeWidth={34} />{([[-112, -84], [124, 220], [-128, 220]] as [number, number][]).map(([x, y], i) => pt > i && !(so && i === 0) ? <circle key={i} cx={x} cy={y} r={30} {...L} stroke={fita} strokeWidth={11} fill={DS.cor.acento.deep} /> : null)}</g>;
/** Carro de lado (~420 × 200, rodas em 0): `g` 0–1 cinto verde no motorista. */
const Car: React.FC<{ g?: number; cor?: string }> = ({ g = 0, cor = NOIR.branco }) => <g {...L} stroke={cor} strokeWidth={11}><path d="M-200 -30 V-92 Q-200 -110 -176 -114 L-120 -122 L-66 -196 H56 L126 -122 L184 -108 Q204 -102 204 -84 V-30 Z" fill={FUNDO} /><circle cx={-16} cy={-146} r={22} /><path d="M-50 -92 Q-46 -118 -16 -118 Q14 -118 18 -92" /><path d="M-34 -112 L10 -80" stroke={A.hex} strokeWidth={13} opacity={g} /><circle cx={-112} cy={-28} r={34} fill={FUNDO} /><circle cx={118} cy={-28} r={34} fill={FUNDO} /></g>;
/** Cadeado (~200 × 260, centro em 0): `a` 0–1 aberto. */
const Cad: React.FC<{ a: number }> = ({ a }) => <g {...L} strokeWidth={14} stroke={a > 0.5 ? A.hex : VIVA}><g transform={`rotate(${-34 * a} 60 -20)`}><path d="M-60 -10 V-70 Q-60 -134 0 -134 Q60 -134 60 -70 V-10" /></g><rect x={-96} y={-10} width={192} height={150} rx={26} fill={FUNDO} /><path d="M0 50 V86" /></g>;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const ano = c.t_engenheiro - 2.6, pat = c.p_patente - 0.8, car = c.v_proteger - 1.1, lis = c.a_tombo - 1.6, env = c.a_mande - 0.4, fim = c.d_proteja - 0.6;
  const s1 = w(-0.5, ano - 0.2), s2 = w(ano, pat - 0.2), s3 = w(pat, car - 0.2), s4 = w(car, lis - 0.2), s5 = w(lis, env - 0.2), s6 = w(env, fim - 0.2), s7 = prog(t, fim, 0.3);
  const ab = prog(t, c.p_deixou - 0.35, 0.35, ease.inOut);
  const lin: [string, number][] = [["visite antes de pagar", c.a_visite], ["confira o dono", c.a_dono], ["recibo assinado", c.a_recibo]];
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_presente, s: 1.0, e: ease.inOut }, { t: c.t_engenheiro, s: 1.02, e: ease.inOut }, { t: c.t_pontos, s: 1.0, e: ease.inOut }, { t: c.t_cintura, s: 1.02, e: ease.inOut }, { t: c.p_patente, s: 1.0, e: ease.inOut }, { t: c.p_cobrar, s: 1.02, e: ease.inOut }, { t: c.p_deixou, s: 1.0, e: ease.inOut }, { t: c.v_proteger, s: 1.02, e: ease.inOut }, { t: c.v_comprou, s: 1.0, e: ease.inOut }, { t: c.a_tombo, s: 1.02, e: ease.inOut }, { t: c.a_visite, s: 1.0, e: ease.inOut }, { t: c.a_dono, s: 1.02, e: ease.inOut }, { t: c.a_recibo, s: 1.0, e: ease.inOut }, { t: c.a_mande, s: 1.02, e: ease.inOut }, { t: c.a_outro, s: 1.0, e: ease.inOut }, { t: c.d_proteja, s: 1.02, e: ease.inOut }, { t: c.d_conversa, s: 1.0, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · o cinto se puxa */}
          {s1 > 0.01 ? <g opacity={s1}><Halo x={540} y={860} r={480} p={0.6} /><g transform="translate(540 880)"><Cinto p={prog(t, -0.3, 0.9, ease.inOut)} pt={t > c.h_presente - 0.3 ? 3 : 1} /></g>{t > c.h_presente - 0.3 ? <path d="M664 1100 q-54 -64 -86 -36 q-22 30 86 36 q54 -64 86 -36 q22 30 -86 36" {...L} stroke={A.hex} strokeWidth={11} opacity={prog(t, c.h_presente - 0.3, 0.2)} /> : null}</g> : null}
          {/* 2 · antes e 1959 */}
          {s2 > 0.01 ? <g opacity={s2}><Halo x={540} y={820} r={480} p={0.5} /><g transform="translate(280 800) scale(0.78)" opacity={0.3 + 0.7 * prog(t, c.t_cintura - 0.9, 0.3)}><Cinto p={1} so pt={3} fita={VIVA} /></g><Tx x={280} y={1130} s={64} cor={t > c.t_cintura - 0.9 ? VIVA : NOIR.cinza}>antes</Tx><g transform="translate(790 800) scale(0.78)"><Cinto p={prog(t, c.t_engenheiro - 0.6, 0.9, ease.inOut)} pt={t > c.t_pontos - 0.7 ? 1 + Math.min(2, Math.floor((t - c.t_pontos + 0.7) / 0.25)) : 0} /></g><Tx x={790} y={1130} s={64} cor={A.hex}>1959</Tx></g> : null}
          {/* 3 · a patente que abre */}
          {s3 > 0.01 ? <g opacity={s3}><Halo x={540} y={820} r={480} p={0.5} cor={ab > 0.5 ? A.hex : undefined} /><rect x={200} y={600} width={380} height={500} rx={24} {...L} strokeWidth={11} fill={FUNDO} /><Tx x={390} y={690} s={64} cor={NOIR.branco}>patente</Tx><path d="M250 1010 H530 M250 1050 H430" {...L} stroke={NOIR.cinza} strokeWidth={10} /><g transform="translate(390 850) scale(0.34)"><Cinto p={1} /></g><g transform="translate(790 800) scale(1.1)"><Cad a={ab} /></g><g opacity={prog(t, c.p_cobrar - 0.3, 0.2)}><rect x={640} y={1010} width={300} height={104} rx={24} {...L} stroke={ab > 0.5 ? A.hex : VIVA} strokeWidth={10} fill={FUNDO} /><Tx x={790} y={1082} s={60} cor={ab > 0.5 ? A.hex : VIVA}>{ab > 0.5 ? "liberado" : "cobrar?"}</Tx></g></g> : null}
          {/* 4 · carros de outras marcas */}
          {s4 > 0.01 ? <g opacity={s4}><Halo x={540} y={840} r={480} p={0.5} />{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${296 + 490 * (i % 2) + 26 * Math.sin(t * 0.9 + i)} ${800 + 300 * Math.floor(i / 2)})`}><Car g={prog(t, c.v_proteger - 0.5 + i * 0.14, 0.2)} /><path d="M-230 8 H230" {...L} stroke={NOIR.cinza} strokeWidth={8} /></g>)}</g> : null}
          {/* 5 · três linhas */}
          {s5 > 0.01 ? <g opacity={s5}><Halo x={540} y={840} r={480} p={0.5} /><rect x={130} y={560} width={820} height={570} rx={30} {...L} strokeWidth={11} fill={FUNDO} />{lin.map(([x, q], i) => { const v = prog(t, q - 0.35, 0.25); return <g key={x} transform={`translate(0 ${670 + i * 176})`} opacity={0.3 + 0.7 * v}><circle cx={216} cy={0} r={42} {...L} stroke={v > 0.5 ? A.hex : NOIR.cinza} strokeWidth={10} fill={v > 0.5 ? DS.cor.acento.deep : FUNDO} />{v > 0.5 ? <path d="M196 0 L210 18 L238 -16" {...L} stroke={A.hex} strokeWidth={11} /> : null}{v > 0.02 ? <Tx x={606} y={20} s={56} cor={NOIR.branco} o={v}>{x}</Tx> : <path d="M300 0 H880" {...L} stroke={NOIR.cinza} strokeWidth={10} />}</g>; })}</g> : null}
          {/* 6 · para todo cliente */}
          {s6 > 0.01 ? <g opacity={s6}><Halo x={540} y={840} r={480} p={0.5} /><path d="M80 1130 H1000" {...L} stroke={NOIR.cinza} strokeWidth={9} />{[200, 430, 660].map((x, i) => { const v = prog(t, i < 2 ? c.a_mande - 0.2 + i * 0.2 : c.a_outro - 0.6, 0.3); return <g key={x}><Figura t={t} x={x} y={1124} s={1.15} pose="pe" tom={v > 0.5 ? "luz" : "cinza"} /><g transform={`translate(${x} ${560 + 100 * v})`} opacity={v}><rect x={-62} y={-52} width={124} height={104} rx={16} {...L} stroke={A.hex} strokeWidth={9} fill={DS.cor.acento.deep} /><path d="M-32 -20 H32 M-32 4 H32 M-32 28 H12" {...L} stroke={A.hex} strokeWidth={8} /></g></g>; })}<g opacity={prog(t, c.a_outro - 0.8, 0.25)}><Figura t={t} x={860} y={1124} s={1.15} pose="pe" tom="cinza" /><Tx x={866} y={630} s={46} cor={NOIR.cinza}>outro</Tx><Tx x={866} y={684} s={46} cor={NOIR.cinza}>corretor</Tx></g></g> : null}
          {/* 7 · protegido */}
          {s7 > 0.01 ? <g opacity={s7}><Halo x={540} y={860} r={480} p={0.7} cor={A.hex} /><g transform="translate(540 890)"><Cinto p={prog(t, fim, 0.5, ease.inOut)} pt={t > fim + 0.5 ? 3 : 1} /></g></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={ano - 0.2} linhas={[{ texto: "O CINTO FOI", size: 90 }, { texto: "UM PRESENTE", cor: "verde", size: 102 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={ano + 0.25} ate={pat - 0.2} linhas={[{ texto: "TRÊS PONTOS", size: 98 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={pat + 0.25} ate={car - 0.2} linhas={[{ texto: "PODIA COBRAR", size: 92 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={car + 0.25} ate={lis - 0.2} linhas={[{ texto: "PROTEGEU QUEM", size: 80 }, { texto: "NÃO COMPROU", cor: "verde", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={lis + 0.25} ate={env - 0.2} linhas={[{ texto: "O SEU CINTO", size: 98 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={env + 0.25} ate={fim - 0.2} linhas={[{ texto: "PARA TODOS", size: 98 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "PROTEJA", size: 90 }, { texto: "PRIMEIRO", cor: "verde", size: 108 }]} top={250} respiro={20} />
    </div>
  );
};
