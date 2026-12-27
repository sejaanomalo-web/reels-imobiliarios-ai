import React from "react";
import type { Timeline } from "../../types";
import { A, CamNoir, Figura, Halo, IconeTraco, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0129-15 — "A parada do mergulhador" (grade 29/01/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * O mergulhador para perto do barco → o gás que vira bolha → a espera de três minutos → o cliente empolgado que some → a corda com três
 * paradas (por mês, quem mais, olhar de novo) → os dois na superfície. Precaução de mergulho recreativo; fontes na Parte A do roteiro.
 */
const CHAO = 1190;
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;
const Ic: React.FC<{ n: React.ComponentProps<typeof IconeTraco>["nome"]; x: number; y: number; s: number; cor: string }> = ({ n, x, y, s, cor }) => <g transform={`translate(${x} ${y}) scale(${s / 40})`}><IconeTraco nome={n} cor={cor} w={3.4} /></g>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
/** Barco pequeno (linha d'água em 0). */
export const Barco: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = NOIR.branco }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={cor}><path d="M-170 -46 H170 L128 26 H-128 Z" fill={FUNDO} /><path d="M-60 -46 V-120 H50 L78 -46" fill={FUNDO} /><path d="M-26 -88 H22" strokeWidth={7} /></g>;
/** Linha da superfície com ondas. */
export const Agua: React.FC<{ t: number; y: number; cor?: string }> = ({ t, y, cor = NOIR.branco }) => <path d={Array.from({ length: 56 }, (_, i) => `${i ? "L" : "M"}${i * 20 - 10} ${(y + 9 * Math.sin(i * 0.55 + t * 1.6)).toFixed(1)}`).join(" ")} {...L} stroke={cor} strokeWidth={7} opacity={0.7} />;
/** Mergulhador: boneco com cilindro, máscara e nadadeiras (pés em `y`). */
export const Merg: React.FC<{ t: number; x: number; y: number; s?: number; verde?: boolean }> = ({ t, x, y, s = 1, verde = false }) => <g><g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={verde ? A.hex : NOIR.branco} strokeWidth={8}><path d="M-22 -8 L-74 20 M22 -8 L74 20" strokeWidth={20} /></g><Figura t={t} x={x} y={y} s={s} pose="pe" tom={verde ? "verde" : "luz"} /><g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={verde ? A.hex : NOIR.branco} strokeWidth={8}><rect x={42} y={-206} width={40} height={112} rx={18} fill={FUNDO} /><rect x={-34} y={-276} width={68} height={34} rx={14} fill={FUNDO} /><path d="M34 -258 Q92 -250 66 -206" strokeWidth={6} /></g></g>;
/** Bolhas que sobem do mergulhador. */
const Bol: React.FC<{ t: number; x: number; y: number; teto: number }> = ({ t, x, y, teto }) => <g>{Array.from({ length: 7 }, (_, i) => { const k = (t * 0.42 + i / 7) % 1; return <circle key={i} cx={x + 18 * Math.sin(i * 2.1 + t * 2)} cy={y + (teto - y) * k} r={7 + 7 * k} fill="none" stroke={NOIR.branco} strokeWidth={4} opacity={0.65 * Math.sin(Math.PI * k)} />; })}</g>;
/** Relógio de três minutos; `p` 0 → 1 completa. */
const Rel: React.FC<{ x: number; y: number; r: number; p: number; k: string }> = ({ x, y, r, p, k }) => <g><circle cx={x} cy={y} r={r} fill={FUNDO} stroke={NOIR.cinza} strokeWidth={8} opacity={0.8} /><circle cx={x} cy={y} r={r} fill="none" stroke={A.hex} strokeWidth={12} pathLength={1} strokeDasharray={`${p} 1.01`} transform={`rotate(-90 ${x} ${y})`} strokeLinecap="round" /><Tx x={x} y={y + 22} s={66} cor={A.hex}>{k}</Tx></g>;

export const Agua5: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const w = (a: number, b: number) => prog(t, a, 0.35) * (1 - prog(t, b, 0.3));
  const mar = 1 - prog(t, c.v_esse - 1.5, 0.35), vis = w(c.v_esse - 1.15, c.a_parada - 0.9), cor = w(c.a_parada - 0.55, c.d_calma - 0.75), fim = prog(t, c.d_calma - 0.45, 0.35);
  const sobe = prog(t, -0.6, 2.4, ease.out), my = 1200 - 70 * sobe + 6 * Math.sin(t * 1.5), rel = prog(t, c.h_minutos - 0.3, 0.3) * (1 - prog(t, c.t_nitrogenio - 1.4, 0.3)), lup = prog(t, c.t_nitrogenio - 0.9, 0.35) * (1 - prog(t, c.p_espera - 0.9, 0.3)), bo = prog(t, c.t_bolha - 0.5, 0.9, ease.inOut), esp = prog(t, c.p_espera - 0.2, 0.35), bar = prog(t, c.p_barco - 0.25, 0.25);
  const pr = prog(t, c.v_proposta - 0.6, 0.35, ease.out), su = prog(t, c.v_sumiu - 0.35, 0.6);
  const k = [prog(t, c.a_mes - 0.9, 0.35), prog(t, c.a_sim - 0.9, 0.35), prog(t, c.a_olhar - 0.5, 0.35)], sb = prog(t, c.a_sobe - 0.2, 0.7, ease.inOut), Y = [1090, 900, 710], uy = 1175 - 85 * k[0] - 190 * k[1] - 190 * k[2] - 130 * sb;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[
        { t: 0, s: 1.05, y: 0 },
        { t: c.h_minutos, s: 1.0, e: ease.inOut },
        { t: c.t_nitrogenio, s: 1.03, e: ease.inOut },
        { t: c.t_bolha, s: 1.0, e: ease.inOut },
        { t: c.p_espera, s: 1.03, e: ease.inOut },
        { t: c.p_barco, s: 1.0, e: ease.inOut },
        { t: c.v_esse, s: 1.03, e: ease.inOut },
        { t: c.v_sumiu, s: 1.0, e: ease.inOut },
        { t: c.a_minutos, s: 1.02, e: ease.inOut },
        { t: c.a_sim, s: 1.0, e: ease.inOut },
        { t: c.a_sobe, s: 1.03, e: ease.inOut },
        { t: c.d_calma, s: 1.0, e: ease.inOut },
        { t: c.d_cliente, s: 1.03, e: ease.inOut },
      ]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · a parada */}
          {mar > 0.01 ? <g opacity={mar}><Halo x={360} y={960} r={420} p={0.55} cor={rel > 0.5 || esp > 0.5 ? A.hex : undefined} /><path d="M360 660 V1230" stroke={NOIR.cinza} strokeWidth={6} strokeDasharray="4 20" strokeLinecap="round" /><Agua t={t} y={660} /><Barco x={360} y={640} s={0.8} cor={bar > 0.5 ? A.hex : NOIR.branco} />
            <Bol t={t} x={440} y={my - 270} teto={690} /><Merg t={t} x={360} y={my} s={1.12} />
            {rel > 0.01 ? <g opacity={rel}><Rel x={770} y={930} r={150} p={prog(t, c.h_minutos - 0.2, 2.6, ease.linear)} k="3 min" /></g> : null}
            {lup > 0.01 ? <g opacity={lup}><path d="M420 960 L610 930" stroke={NOIR.cinza} strokeWidth={6} /><circle cx={780} cy={900} r={180} fill={FUNDO} stroke={bo > 0.5 ? NOIR.vermelho : NOIR.branco} strokeWidth={9} />{[[-80, -70], [30, -100], [95, -20], [-20, -5], [-105, 50], [55, 80], [-30, 105]].map(([x, y], i) => <circle key={i} cx={780 + x + 5 * Math.sin(t * 3 + i)} cy={900 + y - 10 * bo + 5 * Math.cos(t * 2.6 + i)} r={11 + (i % 3 === 0 ? 34 : 20) * bo} fill={bo > 0.5 ? "none" : NOIR.branco} stroke={bo > 0.5 ? NOIR.vermelho : NOIR.branco} strokeWidth={7} />)}<Tx x={780} y={1155} s={56} cor={bo > 0.5 ? NOIR.vermelho : NOIR.branco}>{bo > 0.5 ? "vira bolha" : "nitrogênio"}</Tx></g> : null}
            {esp > 0.01 ? <g opacity={esp}><path d="M560 672 V1000 M530 672 H590 M530 1000 H590" stroke={A.hex} strokeWidth={9} strokeLinecap="round" /><Tx x={620} y={860} s={84} cor={A.hex} anchor="start">uns 5 m</Tx><Tx x={620} y={1100} s={52} anchor="start" o={prog(t, c.p_barco - 2.6, 0.3)}>ar sobrando</Tx></g> : null}</g> : null}
          {/* 2 · o cliente que correu */}
          {vis > 0.01 ? <g opacity={vis}><Halo x={330} y={900} r={440} p={0.55} cor={su > 0.5 ? undefined : A.hex} /><path d={`M60 ${CHAO - 20} H1020`} stroke={NOIR.branco} strokeWidth={8} opacity={0.4} /><g opacity={1 - 0.86 * su}><Figura t={t} x={300} y={CHAO - 20} s={1.4} pose={pr > 0.6 ? "pe" : "comemorando"} tom="verde" /></g>{su > 0.3 ? <Tx x={300} y={940} s={190} cor={NOIR.vermelho} o={su}>?</Tx> : null}
            <g opacity={1 - prog(t, c.v_proposta - 0.5, 0.3)}><path d="M430 590 H830 Q866 590 866 626 V724 Q866 760 830 760 H520 L440 820 L458 760 H430 Q394 760 394 724 V626 Q394 590 430 590 Z" {...L} stroke={A.hex} fill={FUNDO} strokeWidth={9} /><Tx x={630} y={704} s={84} cor={A.hex}>É ESSE!</Tx></g>
            {pr > 0.01 ? <g opacity={pr}><Figura t={t} x={960 - 240 * pr} y={CHAO - 20} s={1.35} pose={su > 0.4 ? "cabisbaixo" : "apontando"} /><Ic n="documento" x={560} y={720} s={150} cor={su > 0.4 ? NOIR.cinza : NOIR.branco} /><Tx x={560} y={620} s={52} cor={su > 0.4 ? NOIR.cinza : NOIR.branco}>proposta</Tx></g> : null}</g> : null}
          {/* 3 · a corda com três paradas */}
          {cor > 0.01 ? <g opacity={cor}><Halo x={250} y={uy - 60} r={360} p={0.6} cor={A.hex} /><Agua t={t} y={572} cor={sb > 0.6 ? A.hex : NOIR.branco} /><path d="M250 580 V1180" stroke={NOIR.branco} strokeWidth={7} opacity={0.7} /><path d={`M250 1180 V${uy}`} stroke={A.hex} strokeWidth={12} strokeLinecap="round" />
            {["quanto por mês?", "quem mais decide?", "olhar o que de novo?"].map((n, i) => <g key={n} opacity={0.3 + 0.7 * k[i]}><circle cx={250} cy={Y[i]} r={30} fill={k[i] > 0.5 ? A.hex : FUNDO} stroke={k[i] > 0.5 ? A.hex : NOIR.cinza} strokeWidth={8} /><Tx x={330} y={Y[i] + 20} s={58} anchor="start" cor={k[i] > 0.5 ? NOIR.branco : NOIR.cinza} o={k[i]}>{n}</Tx></g>)}
            <Merg t={t} x={140} y={uy + 22} s={0.56} verde />
            <g opacity={prog(t, c.a_minutos - 0.3, 0.3) * (1 - prog(t, c.a_mes - 1.6, 0.3))}><Rel x={680} y={880} r={170} p={prog(t, c.a_minutos - 0.2, 1.6, ease.linear)} k="3 min" /></g></g> : null}
          {/* 4 · os dois na superfície */}
          {fim > 0.01 ? <g opacity={fim}><Halo x={540} y={880} r={480} p={0.6} cor={A.hex} /><path d="M120 1010 H960 L860 1130 H220 Z" {...L} fill={FUNDO} /><Agua t={t} y={1130} cor={A.hex} /><Merg t={t} x={360} y={1000} s={1.25} /><g opacity={prog(t, c.d_cliente - 0.35, 0.3)}><Figura t={t} x={720} y={1006} s={1.25} pose="bracosAbertos" tom="verde" /></g></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={c.t_nitrogenio - 1.3} linhas={[{ texto: "QUASE LÁ,", size: 92 }, { texto: "E ELE PARA", cor: "verde", size: 108 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.t_nitrogenio - 0.9} ate={c.p_espera - 1.0} linhas={[{ texto: "RÁPIDO DEMAIS,", size: 84 }, { texto: "O GÁS MACHUCA", cor: "verde", size: 90 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.p_espera - 0.5} ate={c.v_esse - 1.5} linhas={[{ texto: "ELE ESPERA", size: 92 }, { texto: "VENDO O BARCO", cor: "verde", size: 90 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.v_esse - 1.0} ate={c.v_sumiu - 0.7} linhas={[{ texto: "O CLIENTE", size: 92 }, { texto: "EMPOLGADO", cor: "verde", size: 108 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.v_sumiu - 0.4} ate={c.a_parada - 0.9} linhas={[{ texto: "NO DIA SEGUINTE", size: 80 }, { texto: "SUMIU", cor: "verde", size: 120 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_parada - 0.4} ate={c.d_calma - 0.8} linhas={[{ texto: "ANTES DA PROPOSTA", size: 72 }, { texto: "FAÇA A PARADA", cor: "verde", size: 92 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.d_calma - 0.3} ate={c.cta_quer - 0.2} linhas={[{ texto: "COM CALMA,", size: 92 }, { texto: "CHEGA INTEIRO", cor: "verde", size: 96 }]} top={270} respiro={20} />
    </div>
  );
};
