import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0227-15 — "A roupa que muda de cor" (grade 27/02/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Camiseta na loja e em casa → a lâmpada troca → porta da loja → três lâmpadas diferentes na sala → parede manchada na foto → lâmpadas iguais e cortina → teste da parede branca → visita → luz inventa defeito.
 * A cor diferente aparece por hachura, nunca por amarelo. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
const CAM = "M-90 -170 Q0 -110 90 -170 L190 -106 L150 -14 L104 -40 V190 H-104 V-40 L-150 -14 L-190 -106 Z";
/** Hachura dentro de um retângulo: `o` opacidade. */
const Hch: React.FC<{ x: number; y: number; w: number; h: number; o: number; cor?: string; passo?: number }> = ({ x, y, w, h, o, cor = NOIR.cinza, passo = 34 }) => o < 0.02 ? null : <g opacity={o} {...L} stroke={cor} strokeWidth={8}>{Array.from({ length: Math.floor((w + h) / passo) }, (_, i) => { const d = (i + 1) * passo; const x1 = Math.min(d, w), y1 = d - x1, y2 = Math.min(d, h), x2 = d - y2; return <path key={i} d={`M${x + x1} ${y + y1} L${x + x2} ${y + y2}`} />; })}</g>;
/** Camiseta (~380 × 380, centro em 0): `h` 0–1 hachura (outra luz). */
export const Cms: React.FC<{ h: number; cor?: string }> = ({ h, cor = NOIR.branco }) => <g><path d={CAM} {...L} stroke={cor} strokeWidth={15} fill={FUNDO} /><Hch x={-92} y={-92} w={184} h={270} o={h} cor={cor} /></g>;
/** Lâmpada pendurada: `k` 0 raios cheios, 1 raios tracejados, 2 queimada; `on` 0–1. */
export const Lmp: React.FC<{ x: number; y: number; s?: number; k: number; on: number; fio?: number }> = ({ x, y, s = 1, k, on, fio = 150 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k === 2 && on > 0.5 ? VIVA : on > 0.5 && k === 0 ? A.hex : NOIR.branco} strokeWidth={12}><path d={`M0 ${-fio} V-72 M-26 -72 H26 V-44 H-26 Z`} fill={FUNDO} /><circle cy={10} r={56} fill={on > 0.5 && k === 0 ? A.hex : FUNDO} />{k === 2 ? <path d="M-22 -8 L22 30 M22 -8 L-22 30" opacity={on} /> : <g opacity={on} strokeDasharray={k ? "12 18" : undefined}>{[-60, -30, 0, 30, 60].map((g) => { const r = (g * Math.PI) / 180; return <path key={g} d={`M${Math.sin(r) * 84} ${10 + Math.cos(r) * 84} L${Math.sin(r) * 134} ${10 + Math.cos(r) * 134}`} />; })}</g>}</g>;
/** Celular em pé (~330 × 560) com o conteúdo dentro. */
const Cll: React.FC<{ x: number; y: number; s?: number; cor?: string; children?: React.ReactNode }> = ({ x, y, s = 1, cor = NOIR.branco, children }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-165} y={-280} width={330} height={560} rx={44} {...L} stroke={cor} strokeWidth={15} fill={FUNDO} /><path d="M-30 -246 H30" {...L} stroke={NOIR.cinza} strokeWidth={9} />{children}</g>;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const lam = c.t_mesma - 0.75, por = c.p_blusa - 1.7, sal = c.v_amarela - 3.0, man = c.a_foto - 0.45, tro = c.a_iguais - 1.7, tes = c.a_celular - 0.9, vis = c.a_visita - 1.6, fim = c.d_misturada - 0.6;
  const s1 = w(-0.5, lam - 0.2), s2 = w(lam, por - 0.2), s3 = w(por, sal - 0.2), s4 = w(sal, man - 0.2), s5 = w(man, tro - 0.2), s6 = w(tro, tes - 0.2), s7 = w(tes, vis - 0.2), s8 = w(vis, fim - 0.2), s9 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const troca = prog(t, c.t_lampada - 0.2, 0.15) * (1 - prog(t, c.t_cor - 0.2, 0.15)) + prog(t, c.t_cor + 0.7, 0.15);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_roupa, s: 1.0, e: ease.inOut }, { t: c.h_casa, s: 1.02, e: ease.inOut }, { t: c.t_mesma, s: 1.0, e: ease.inOut }, { t: c.t_lampada, s: 1.02, e: ease.inOut }, { t: c.t_cor, s: 1.0, e: ease.inOut }, { t: c.p_blusa, s: 1.02, e: ease.inOut }, { t: c.p_dia, s: 1.0, e: ease.inOut }, { t: c.v_amarela, s: 1.02, e: ease.inOut }, { t: c.v_branca, s: 1.0, e: ease.inOut }, { t: c.v_queimada, s: 1.02, e: ease.inOut }, { t: c.a_foto, s: 1.0, e: ease.inOut }, { t: c.a_mancha, s: 1.02, e: ease.inOut }, { t: c.a_iguais, s: 1.0, e: ease.inOut }, { t: c.a_cortina, s: 1.02, e: ease.inOut }, { t: c.a_celular, s: 1.0, e: ease.inOut }, { t: c.a_continua, s: 1.02, e: ease.inOut }, { t: c.a_fotografar, s: 1.0, e: ease.inOut }, { t: c.a_visita, s: 1.02, e: ease.inOut }, { t: c.d_misturada, s: 1.0, e: ease.inOut }, { t: c.d_defeito, s: 1.02, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · na loja e em casa */}
          {s1 > 0.01 ? <g opacity={s1}><Halo x={540} y={860} r={480} p={0.6} cor={A.hex} /><g transform="translate(300 830) scale(1.05)"><Cms h={0} /></g><Tx x={300} y={1130} s={64}>na loja</Tx><g opacity={0.3 + 0.7 * li(c.h_casa)}><g transform="translate(780 830) scale(1.05)"><Cms h={1} cor={A.hex} /></g><Tx x={780} y={1130} s={64} cor={A.hex}>em casa</Tx></g></g> : null}
          {/* 2 · a lâmpada troca */}
          {s2 > 0.01 ? <g opacity={s2}><Halo x={540} y={860} r={500} p={0.7} cor={A.hex} /><Lmp x={540} y={680} k={troca > 0.5 ? 1 : 0} on={1} fio={130} /><g transform="translate(540 1010) scale(0.98)"><Cms h={troca} /></g></g> : null}
          {/* 3 · a porta da loja */}
          {s3 > 0.01 ? <g opacity={s3}><Halo x={760} y={860} r={460} p={0.4 + 0.5 * li(c.p_dia)} cor={A.hex} /><path d="M80 1184 H1000" {...L} stroke={NOIR.cinza} strokeWidth={9} /><path d="M100 1180 V620 H560 V1180" {...L} stroke={NOIR.branco} strokeWidth={14} /><path d="M160 700 H470 M200 700 V760 M300 700 V760 M400 700 V760" {...L} stroke={NOIR.cinza} strokeWidth={11} />{[200, 300, 400].map((x) => <g key={x} transform={`translate(${x} 806) scale(0.21)`}><path d={CAM} {...L} stroke={NOIR.cinza} strokeWidth={42} /></g>)}{(() => { const m = prog(t, c.p_blusa - 0.8, c.p_dia - c.p_blusa + 0.4, ease.inOut); return <g transform={`translate(${330 * m} 0)`}><Figura t={t} x={330} y={1178} s={1.0} pose={m > 0.03 && m < 0.97 ? "andando" : "pe"} fase={t * 2} tom="luz" /><g transform="translate(420 1010) scale(0.32)"><path d={CAM} {...L} stroke={A.hex} strokeWidth={34} fill={FUNDO} /></g></g>; })()}<g opacity={0.35 + 0.65 * li(c.p_dia)} {...L} stroke={li(c.p_dia) > 0.5 ? A.hex : NOIR.branco} strokeWidth={14}><circle cx={820} cy={700} r={64} fill={li(c.p_dia) > 0.5 ? A.hex : FUNDO} />{Array.from({ length: 8 }, (_, i) => { const r = (i * Math.PI) / 4; return <path key={i} d={`M${820 + 92 * Math.cos(r)} ${700 + 92 * Math.sin(r)} L${820 + 134 * Math.cos(r)} ${700 + 134 * Math.sin(r)}`} />; })}</g></g> : null}
          {/* 4 · três lâmpadas diferentes */}
          {s4 > 0.01 ? <g opacity={s4}><Halo x={540} y={860} r={480} p={0.5} /><path d="M100 600 H980 V1180 H100 Z" {...L} strokeWidth={14} />{([["amarela", c.v_amarela], ["branca", c.v_branca], ["queimada", c.v_queimada]] as [string, number][]).map(([x, k], i) => <g key={x} opacity={0.4 + 0.6 * li(k)}><Lmp x={260 + i * 280} y={760} s={1.05} k={i} on={li(k)} fio={150} /><Tx x={260 + i * 280} y={1000} s={58} cor={i === 2 && li(k) > 0.5 ? VIVA : NOIR.branco}>{x}</Tx></g>)}<path d="M340 1170 V1080 Q340 1056 370 1056 H710 Q740 1056 740 1080 V1170 M300 1170 V1104 H340 M740 1104 H780 V1170 M340 1124 H740" {...L} stroke={NOIR.cinza} strokeWidth={11} /></g> : null}
          {/* 5 · a parede na foto */}
          {s5 > 0.01 ? <g opacity={s5}><Halo x={540} y={860} r={480} p={0.5} /><Cll x={540} y={880}><path d="M-140 -200 H140 V120 H-140 Z M0 -200 V120" {...L} strokeWidth={11} /><Hch x={2} y={-198} w={136} h={316} o={1} cor={li(c.a_mancha) > 0.5 ? VIVA : NOIR.branco} passo={30} /><path d="M-90 116 V60 H60 V116" {...L} stroke={NOIR.cinza} strokeWidth={10} /><Tx x={0} y={206} s={62} cor={VIVA} o={li(c.a_mancha)}>mancha?</Tx></Cll></g> : null}
          {/* 6 · todas iguais e a cortina */}
          {s6 > 0.01 ? <g opacity={s6}><Halo x={540} y={860} r={500} p={0.7} cor={A.hex} /><path d="M100 600 H980 V1180 H100 Z" {...L} strokeWidth={14} />{[0, 1, 2].map((i) => <Lmp key={i} x={260 + i * 280} y={740} s={0.95} k={0} on={prog(t, c.a_iguais - 0.7 + i * 0.3, 0.15)} fio={140} />)}<g opacity={0.45 + 0.55 * li(c.a_cortina)}><rect x={400} y={930} width={280} height={200} {...L} strokeWidth={12} stroke={li(c.a_cortina) > 0.5 ? A.hex : NOIR.branco} />{(() => { const a = prog(t, c.a_cortina - 0.3, 0.6, ease.inOut); return <g {...L} strokeWidth={11}>{[0, 1, 2].map((i) => <path key={i} d={`M${400 + (i * 46 + 22) * (1 - 0.75 * a)} 930 V1130 M${680 - (i * 46 + 22) * (1 - 0.75 * a)} 930 V1130`} />)}</g>; })()}<path d="M370 916 H710" {...L} strokeWidth={14} /></g></g> : null}
          {/* 7 · o teste */}
          {s7 > 0.01 ? <g opacity={s7}><Halo x={540} y={860} r={500} p={0.7} cor={A.hex} /><path d="M120 600 H960 V1180 H120 Z" {...L} stroke={NOIR.cinza} strokeWidth={11} strokeDasharray="30 24" /><Cll x={540} y={880} cor={A.hex}><rect x={-134} y={-206} width={268} height={350} rx={14} fill={NOIR.branco} opacity={0.94} /><g opacity={li(c.a_continua)}><path d="M-62 -34 l44 48 l88 -104" {...L} stroke={DS.cor.acento.ink} strokeWidth={30} /></g><circle cy={210} r={34} {...L} strokeWidth={12} stroke={li(c.a_fotografar) > 0.5 ? A.hex : NOIR.branco} fill={li(c.a_fotografar) > 0.5 ? A.hex : FUNDO} /></Cll></g> : null}
          {/* 8 · a visita */}
          {s8 > 0.01 ? <g opacity={s8}><Halo x={540} y={860} r={500} p={0.7} cor={A.hex} /><path d="M100 600 H980 V1180 H100 Z" {...L} strokeWidth={14} />{[0, 1, 2].map((i) => <Lmp key={i} x={260 + i * 280} y={740} s={0.95} k={0} on={1} fio={140} />)}<Figura t={t} x={430} y={1174} s={0.92} pose="pe" tom="luz" /><Figura t={t} x={600} y={1174} s={0.92} pose="apontando" tom="luz" /></g> : null}
          {/* 9 · luz misturada */}
          {s9 > 0.01 ? <g opacity={s9}><Halo x={540} y={860} r={500} p={0.6} cor={A.hex} /><path d="M140 860 H940 V1180 H140 Z M540 860 V1180" {...L} strokeWidth={14} /><Hch x={546} y={866} w={388} h={308} o={1} cor={li(c.d_defeito) > 0.5 ? VIVA : NOIR.branco} passo={40} /><Lmp x={340} y={690} k={0} on={1} fio={110} /><Lmp x={740} y={690} k={1} on={1} fio={110} /></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={lam - 0.2} linhas={[{ texto: "A MESMA ROUPA", size: 86 }, { texto: "OUTRA COR?", cor: "verde", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={lam + 0.25} ate={por - 0.2} linhas={[{ texto: "QUEM MUDOU", size: 92 }, { texto: "FOI A LUZ", cor: "verde", size: 102 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={por + 0.25} ate={sal - 0.2} linhas={[{ texto: "ATÉ A PORTA", size: 92 }, { texto: "DA LOJA", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={sal + 0.25} ate={man - 0.2} linhas={[{ texto: "NA SUA SALA", size: 92 }, { texto: "OLHE PARA CIMA", cor: "verde", size: 86 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={man + 0.25} ate={tro - 0.2} linhas={[{ texto: "DUAS CORES", size: 94 }, { texto: "NA MESMA PAREDE", cor: "verde", size: 80 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={tro + 0.25} ate={tes - 0.2} linhas={[{ texto: "LÂMPADAS", size: 96 }, { texto: "TODAS IGUAIS", cor: "verde", size: 92 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={tes + 0.25} ate={vis - 0.2} linhas={[{ texto: "O TESTE DA", size: 92 }, { texto: "PAREDE BRANCA", cor: "verde", size: 86 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vis + 0.25} ate={fim - 0.2} linhas={[{ texto: "NA VISITA", size: 94 }, { texto: "A MESMA SALA", cor: "verde", size: 92 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "LUZ MISTURADA", size: 86 }, { texto: "INVENTA DEFEITO", cor: "verde", size: 80 }]} top={250} respiro={20} />
    </div>
  );
};
