import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0211-15 — "A mesinha da pizza" (grade 11/02/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * A mesinha → a tampa que cede → três perninhas → como o imóvel chega na tela → mande para você → chegar inteiro.
 * Telas ilustrativas, sem marca; fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Mesinha de três pernas (260 de largura, 170 de altura, base em 0). */
export const Mesinha: React.FC<{ cor?: string; e?: number }> = ({ cor = A.hex, e = 12 }) => <g {...L} stroke={cor} strokeWidth={e}><path d="M-86 -132 L-112 0 M0 -118 V22 M86 -132 L112 0" /><ellipse cx={0} cy={-146} rx={130} ry={30} fill={DS.cor.acento.deep} /></g>;
/** Caixa de pizza em corte (900 de largura, base em 0): `ced` 0–1 tampa que cede; `mesa` 0–1 mesinha no meio; `vap` vapor. */
export const CaixaP: React.FC<{ ced: number; mesa?: number; vap?: number; t?: number }> = ({ ced, mesa = 0, vap = 0, t = 0 }) => { const mal = ced > 0.6; return <g {...L}>
  <path d="M-430 -200 V0 H430 V-200" stroke={NOIR.branco} strokeWidth={12} />
  <path d="M-380 -14 H380 V-40 Q360 -66 320 -62 H-320 Q-360 -66 -380 -40 Z" stroke={NOIR.branco} strokeWidth={10} fill={FUNDO} />{[-250, -110, 120, 260].map((x) => <circle key={x} cx={x} cy={-72} r={17} stroke={NOIR.branco} strokeWidth={8} fill={FUNDO} />)}
  {mal ? <path d="M-70 -66 Q-50 -86 -40 -66 M0 -66 Q14 -88 30 -66 M52 -66 Q66 -86 78 -66" stroke={VIVA} strokeWidth={9} /> : null}
  {mesa > 0.02 ? <g transform={`translate(0 ${-64 - 220 * (1 - mesa)}) scale(0.66 0.72)`} opacity={Math.min(1, mesa * 2)}><Mesinha e={16} /></g> : null}
  <path d={`M-430 -200 Q0 ${-200 + 236 * ced} 430 -200`} stroke={mal ? VIVA : mesa > 0.9 ? A.hex : NOIR.branco} strokeWidth={13} />
  {vap > 0.02 ? [-220, 0, 220].map((x, i) => <path key={x} d={`M${x} ${-232 - 16 * Math.sin(t * 2 + i)} q-26 -36 0 -70 t0 -70`} stroke={NOIR.cinza} strokeWidth={8} opacity={vap * 0.8} />) : null}</g>; };
/** Celular (300 × 520, centro em 0): 0 imóvel inteiro, 1 foto cortada, 2 página de login, 3 arquivos sem nome, 4 em dúvida. */
export const Cel: React.FC<{ k: number; ok?: boolean }> = ({ k, ok = false }) => { const mau = k > 0 && k < 4, cor = mau ? VIVA : ok ? A.hex : NOIR.branco; return <g {...L}><rect x={-150} y={-260} width={300} height={520} rx={42} stroke={cor} strokeWidth={12} fill={FUNDO} /><clipPath id={`cl${k}${ok ? 1 : 0}`}><rect x={-126} y={-216} width={252} height={436} rx={18} /></clipPath><g clipPath={`url(#cl${k}${ok ? 1 : 0})`}>
  {k === 0 ? <g stroke={cor} strokeWidth={10}><path d="M-88 -30 L0 -120 L88 -30 M-66 -48 V60 H66 V-48 M-18 60 V6 H18 V60" /><path d="M-90 116 H90 M-90 160 H40" /></g> : k === 1 ? <g stroke={cor} strokeWidth={13}><path d="M-10 -60 L170 -250 L350 -60 M36 -96 V190 H300 M120 190 V60 H200" /></g> : k === 2 ? <g stroke={cor} strokeWidth={10}><circle cx={0} cy={-130} r={36} /><path d="M-60 -40 Q0 -100 60 -40" /><rect x={-98} y={0} width={196} height={58} rx={14} /><rect x={-98} y={84} width={196} height={58} rx={14} /></g> : k === 3 ? <g stroke={cor} strokeWidth={8}>{Array.from({ length: 15 }, (_, i) => <path key={i} d={`M${-104 + (i % 3) * 78} ${-196 + Math.floor(i / 3) * 80} h30 l14 14 v44 h-44 Z`} />)}</g> : null}</g>{k === 4 ? <Tx x={0} y={70} s={210} cor={NOIR.cinza}>?</Tx> : null}</g>; };
/** Casa simples em linha (180 de largura, centro em 0). */
const Casa: React.FC<{ cor: string }> = ({ cor }) => <path d="M-90 -6 L0 -88 L90 -6 M-66 -26 V80 H66 V-26 M-18 80 V26 H18 V80" {...L} stroke={cor} strokeWidth={11} fill={FUNDO} />;

export const Pizza: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const cx = c.t_carmela - 0.2, tr = c.p_perninhas - 0.75, vir = c.v_imovel - 0.6, tes = c.a_teste - 0.5, env = c.a_envie - 0.55, fim = c.d_bonito - 0.6;
  const s1 = w(-0.5, cx - 0.2), s2 = w(cx, vir - 0.2), s4 = w(vir, tes - 0.2), s5 = w(tes, env - 0.2), s6 = w(env, fim - 0.2), s7 = prog(t, fim, 0.3);
  const cede = prog(t, c.t_vapor - 0.2, c.t_grudava - c.t_vapor - 0.1, ease.inOut), mesa = prog(t, c.p_perninhas - 0.35, 0.45, ease.out), k = t < c.a_cortada - 0.35 ? 0 : t < c.a_login - 0.35 ? 1 : t < c.a_quinze - 0.35 ? 2 : t < c.a_arrume - 0.3 ? 3 : 0, vai = prog(t, c.v_tela - 1.4, 0.7, ease.inOut), ent = prog(t, c.a_envie - 0.3, 0.5, ease.inOut), int = prog(t, c.d_inteiro - 0.45, 0.3, ease.out);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.04, y: 0 }, { t: c.h_mesinha, s: 1.0, e: ease.inOut }, { t: c.h_patente, s: 1.02, e: ease.inOut }, { t: c.t_carmela, s: 1.0, e: ease.inOut }, { t: c.t_vapor, s: 1.02, e: ease.inOut }, { t: c.t_grudava, s: 1.0, e: ease.inOut }, { t: c.p_perninhas, s: 1.02, e: ease.inOut }, { t: c.p_igual, s: 1.0, e: ease.inOut }, { t: c.p_abria, s: 1.02, e: ease.inOut }, { t: c.v_imovel, s: 1.0, e: ease.inOut }, { t: c.v_tela, s: 1.02, e: ease.inOut }, { t: c.a_teste, s: 1.0, e: ease.inOut }, { t: c.a_mesmo, s: 1.02, e: ease.inOut }, { t: c.a_cortada, s: 1.0, e: ease.inOut }, { t: c.a_login, s: 1.02, e: ease.inOut }, { t: c.a_quinze, s: 1.0, e: ease.inOut }, { t: c.a_arrume, s: 1.02, e: ease.inOut }, { t: c.a_envie, s: 1.0, e: ease.inOut }, { t: c.d_bonito, s: 1.02, e: ease.inOut }, { t: c.d_inteiro, s: 1.0, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · a mesinha gigante */}
          {s1 > 0.01 ? <g opacity={s1}><Halo x={540} y={860} r={460} p={0.7} cor={A.hex} /><g transform={`translate(540 ${1010 + 8 * Math.sin(t * 2)}) scale(2.5)`}><Mesinha e={7} /></g><Tx x={540} y={1170} s={66} o={prog(t, c.h_patente - 0.75, 0.2)}>patente de 1985</Tx></g> : null}
          {/* 2 e 3 · a caixa em corte */}
          {s2 > 0.01 ? <g opacity={s2}><Halo x={540} y={880} r={480} p={0.5} cor={mesa > 0.5 ? A.hex : undefined} /><g transform="translate(540 1030) scale(1 1.25)"><CaixaP ced={cede * (1 - mesa)} mesa={mesa} vap={prog(t, c.t_vapor - 0.4, 0.4) * (1 - prog(t, tr, 0.3))} t={t} /></g><Tx x={540} y={1150} s={64} o={prog(t, c.t_carmela - 0.1, 0.2) * (1 - prog(t, c.t_vapor - 0.4, 0.2))}>Nova York</Tx><Tx x={540} y={1150} s={64} cor={VIVA} o={prog(t, c.t_grudava - 0.3, 0.2) * (1 - prog(t, tr, 0.2))}>grudou no queijo</Tx><Tx x={540} y={1150} s={64} o={prog(t, c.p_igual - 0.3, 0.2) * (1 - prog(t, c.p_abria - 0.9, 0.2))}>a mesma pizza</Tx><Tx x={540} y={1150} s={64} cor={A.hex} o={prog(t, c.p_abria - 0.65, 0.2)}>outra chegada</Tx></g> : null}
          {/* 4 · e o imóvel que você manda? */}
          {s4 > 0.01 ? <g opacity={s4}><Halo x={760} y={840} r={420} p={0.5} /><path d="M60 1138 H1020" {...L} stroke={NOIR.cinza} strokeWidth={9} /><Figura t={t} x={240} y={1130} s={1.25} pose="apontando" tom="verde" /><g transform={`translate(${430 + 330 * vai} ${800 + 30 * vai}) scale(${1 - 0.55 * vai})`} opacity={1 - 0.95 * prog(t, c.v_tela - 0.75, 0.2)}><Casa cor={A.hex} /></g><g transform="translate(770 840)"><Cel k={4} /></g></g> : null}
          {/* 5 · mande para você e abra */}
          {s5 > 0.01 ? <g opacity={s5}><Halo x={690} y={840} r={440} p={0.5} cor={k === 0 ? A.hex : undefined} /><path d="M60 1138 H1020" {...L} stroke={NOIR.cinza} strokeWidth={9} /><Figura t={t} x={250} y={1130} s={1.25} pose="celular" tom="verde" /><path d="M330 700 Q420 560 510 640" {...L} stroke={A.hex} strokeWidth={11} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - prog(t, c.a_mesmo - 0.7, 0.4)} /><path d="M470 636 L514 646 L520 600" {...L} stroke={A.hex} strokeWidth={11} opacity={prog(t, c.a_mesmo - 0.35, 0.1)} /><g transform="translate(700 840)"><Cel k={k} ok={k === 0} /></g>{t > c.a_arrume - 0.25 ? <g transform="translate(850 600)"><circle r={54} fill={A.hex} /><path d="M-24 2 L-7 20 L26 -18" {...L} stroke={DS.cor.acento.ink} strokeWidth={15} /></g> : null}</g> : null}
          {/* 6 · só depois, para ele */}
          {s6 > 0.01 ? <g opacity={s6}><Halo x={540} y={840} r={460} p={0.5} cor={A.hex} /><path d="M60 1138 H1020" {...L} stroke={NOIR.cinza} strokeWidth={9} /><Figura t={t} x={220} y={1130} s={1.25} pose="apontando" tom="verde" /><Figura t={t} x={860} y={1130} s={1.25} pose="pe" tom="luz" flip /><g transform={`translate(${400 + 260 * ent} 820) scale(0.72)`}><Cel k={0} ok /></g></g> : null}
          {/* 7 · chegar inteiro */}
          {s7 > 0.01 ? <g opacity={s7}><Halo x={540} y={820} r={480} p={0.35 + 0.35 * int} cor={int > 0.3 ? A.hex : undefined} /><g transform={`translate(540 ${840 - 60 * int}) scale(${1 - 0.12 * int})`}><Cel k={0} ok={int > 0.5} /></g><g transform={`translate(540 ${1180 + 60 * (1 - int)}) scale(1.35 0.82)`} opacity={int}><Mesinha e={10} /></g></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={cx - 0.2} linhas={[{ texto: "A MESINHA", size: 104 }, { texto: "DA PIZZA", cor: "verde", size: 118 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={cx + 0.25} ate={tr - 0.2} linhas={[{ texto: "CARMELA VITALE", size: 88 }, { texto: "1985", cor: "verde", size: 110 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={tr + 0.25} ate={vir - 0.2} linhas={[{ texto: "TRÊS PERNINHAS", size: 88 }, { texto: "RESOLVERAM", cor: "verde", size: 100 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vir + 0.25} ate={tes - 0.2} linhas={[{ texto: "E O SEU IMÓVEL,", size: 84 }, { texto: "COMO CHEGA?", cor: "verde", size: 100 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={tes + 0.25} ate={c.a_arrume - 0.6} linhas={[{ texto: "MANDE PRIMEIRO", size: 86 }, { texto: "PARA VOCÊ", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={c.a_arrume - 0.1} ate={fim - 0.2} linhas={[{ texto: "ARRUME. TESTE.", size: 88 }, { texto: "DEPOIS ENVIE", cor: "verde", size: 96 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "TEM QUE", size: 92 }, { texto: "CHEGAR INTEIRO", cor: "verde", size: 92 }]} top={250} respiro={20} />
    </div>
  );
};
