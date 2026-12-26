import React from "react";
import type { Timeline } from "../../types";
import { A, CamNoir, Figura, Halo, Holofote, IconeTraco, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0118-15 — "Dizer, mostrar, fazer" (grade 18/01/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * A criança na cadeira do dentista → três degraus de luz → o barulho que vem do escuro → a mesma cadeira com o proprietário →
 * dizer, mostrar, combinar → a proposta chega e ninguém se assusta. Fontes: revisões em odontopediatria (PMC, PubMed).
 */
const CHAO = 1190;
type P = { t: number; tl: Timeline };
type Nome = React.ComponentProps<typeof IconeTraco>["nome"];
const FUNDO = "rgba(9,9,9,0.97)";
const Ico: React.FC<{ nome: Nome; x: number; y: number; s?: number; cor?: string; p?: number }> = ({ nome, x, y, s = 1, cor, p = 1 }) => p < 0.01 ? null : <g transform={`translate(${x} ${y}) scale(${2.6 * s})`} opacity={p}><IconeTraco nome={nome} cor={cor} w={3.4} /></g>;
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
/** Cadeira de dentista de perfil (origem no pé, no chão). */
export const Cadeira: React.FC<{ x: number; cor?: string }> = ({ x, cor = NOIR.branco }) => <g transform={`translate(${x} ${CHAO})`} fill="none" stroke={cor} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round"><path d="M-70 0 H90 M10 0 V-120 M-90 -130 H110 L170 -40 H210 M-90 -130 L-180 -390" /><path d="M-196 -440 L-172 -372" strokeWidth={30} /></g>;
/** Aparelho girando: cabo, ponta e arcos de som (origem na ponta). */
export const Apar: React.FC<{ x: number; y: number; t: number; som?: number; cor?: string; s?: number }> = ({ x, y, t, som = 0, cor = NOIR.branco, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={cor} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round"><path d="M0 0 V-34 M-26 -34 H26 V-66 H-26 Z M26 -50 L190 -150" /><path d="M70 -76 L190 -150" strokeWidth={24} /><g transform={`rotate(${t * 900})`}><path d="M-14 0 H14 M0 -14 V14" strokeWidth={8} /></g>{som > 0.01 ? [0, 1, 2].map((i) => <path key={i} d={`M${-46 - i * 34} ${-40 - i * 14} Q${-74 - i * 40} 0 ${-46 - i * 34} ${40 + i * 14}`} opacity={som * (0.4 + 0.6 * Math.abs(Math.sin(t * 9 - i)))} />) : null}</g>;
const Papel: React.FC<{ x: number; y: number; a: string; b: string; cor: string; s?: number; o?: number }> = ({ x, y, a, b, cor, s = 1, o = 1 }) => o < 0.01 ? null : <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><rect x={-170} y={-130} width={340} height={260} rx={24} fill={FUNDO} stroke={cor} strokeWidth={11} /><Tx x={0} y={-36} s={46}>{a}</Tx><Tx x={0} y={62} s={72} cor={cor}>{b}</Tx></g>;

export const Dentista: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const e1 = 1 - prog(t, c.t_dizer - 1.75, 0.3);
  const e2 = prog(t, c.t_dizer - 1.5, 0.3) * (1 - prog(t, c.p_barulho - 0.95, 0.3));
  const e3 = prog(t, c.p_barulho - 0.7, 0.3) * (1 - prog(t, c.v_proprietario - 0.6, 0.3));
  const e4 = prog(t, c.v_proprietario - 0.35, 0.3) * (1 - prog(t, c.a_diga - 0.75, 0.3));
  const e5 = prog(t, c.a_diga - 0.5, 0.3) * (1 - prog(t, c.a_chegar - 0.85, 0.3));
  const e6 = prog(t, c.a_chegar - 0.6, 0.3);
  const ap = prog(t, c.h_aparelho - 0.35, 0.5, ease.out), vem = prog(t, c.p_barulho - 0.1, 1.1, ease.inOut), susto = prog(t, c.p_assusta - 0.2, 0.15), pr = prog(t, c.v_proposta - 0.5, 0.45, ease.out);
  const chega = prog(t, c.a_chegar - 0.35, 0.5, ease.out), conv = prog(t, c.a_conversam - 0.2, 0.3), av = prog(t, c.d_avisado - 0.2, 0.3);
  const PASSOS: [string, number][] = [["DIZER", c.t_dizer], ["MOSTRAR", c.t_mostrar], ["FAZER", c.t_fazer]];
  const DONO: [Nome, string, string, number][] = [["chat", "DIZER", "pode vir abaixo", c.a_diga], ["documento", "MOSTRAR", "um valor de exemplo", c.a_mostre], ["check", "COMBINAR", "a resposta de vocês", c.a_combinem]];
  const tr = susto * 7 * Math.sin(t * 46);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[
        { t: 0, s: 1.02, y: 0 },
        { t: c.h_aparelho, s: 1.06, e: ease.inOut },
        { t: c.t_dizer, s: 1.0, e: ease.inOut },
        { t: c.t_fazer, s: 1.04, e: ease.inOut },
        { t: c.t_comeca, s: 1.0, e: ease.inOut },
        { t: c.p_assusta, s: 1.07, e: ease.inOut },
        { t: c.v_proprietario, s: 1.0, e: ease.inOut },
        { t: c.v_proposta, s: 1.05, e: ease.inOut },
        { t: c.a_diga, s: 1.0, e: ease.inOut },
        { t: c.a_combinem, s: 1.02, e: ease.inOut },
        { t: c.a_chegar, s: 1.0, e: ease.inOut },
        { t: c.d_avisado, s: 1.04, e: ease.inOut },
      ]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · a criança, a cadeira e o aparelho mostrado */}
          {e1 > 0.01 ? <g opacity={e1}><Halo x={420} y={920} r={420} p={0.8} /><Cadeira x={420} /><Figura t={t} x={400} y={CHAO - 130} s={0.72} pose="sentado" tom="verde" /><Figura t={t} x={850} y={CHAO} s={1.02} pose="apontando" flip /><g opacity={ap}><Apar x={600} y={760} t={t} som={ap} cor={A.hex} s={1.1} /></g></g> : null}
          {/* 2 · dizer, mostrar, fazer */}
          {e2 > 0.01 ? <g opacity={e2}><Halo x={540} y={860} r={430} p={0.5} cor={A.hex} />{PASSOS.map(([k, at], i) => { const p = prog(t, at - 0.15, 0.25, ease.out); return <g key={k} transform={`translate(${540 + (i - 1) * 60} ${640 + i * 196})`} opacity={0.3 + 0.7 * p}><rect x={-330} y={-82} width={660} height={164} rx={30} fill={FUNDO} stroke={p > 0.5 ? A.hex : NOIR.cinza} strokeWidth={11} /><Tx x={-250} y={26} s={76} cor={p > 0.5 ? A.hex : NOIR.cinza}>{`${i + 1}`}</Tx><Tx x={40} y={27} s={78} o={0.25 + 0.75 * p}>{k}</Tx></g>; })}</g> : null}
          {/* 3 · o barulho que vem do escuro */}
          {e3 > 0.01 ? <g opacity={e3}><Halo x={380} y={920} r={380} p={0.5 + 0.4 * susto} cor={susto > 0.5 ? NOIR.vermelho : undefined} /><Cadeira x={400} cor={NOIR.cinza} /><g transform={`translate(${tr} 0)`}><Figura t={t} x={380} y={CHAO - 130} s={0.72} pose="sentado" tom="verde" /></g><Apar x={1010 - 360 * vem} y={780} t={t} som={1} cor={NOIR.vermelho} s={1.3} /></g> : null}
          {/* 4 · a mesma cadeira, com o proprietário */}
          {e4 > 0.01 ? <g opacity={e4}><Holofote x={400} chao={CHAO} w={520} p={0.5} /><Cadeira x={400} /><Figura t={t} x={380} y={CHAO - 130} s={0.94} pose="sentado" /><Tx x={250} y={640} s={44}>DONO</Tx><Papel x={1130 - 330 * pr} y={800} a="PROPOSTA" b="MENOS" cor={NOIR.vermelho} s={0.96} o={pr} /></g> : null}
          {/* 5 · dizer, mostrar, combinar */}
          {e5 > 0.01 ? <g opacity={e5}><Halo x={540} y={860} r={440} p={0.55} cor={A.hex} />{DONO.map(([n, k, r, at], i) => { const p = prog(t, at - 0.2, 0.3, ease.out); const y = 640 + i * 206; return <g key={k}><rect x={110} y={y - 88} width={860} height={176} rx={30} fill={FUNDO} stroke={p > 0.5 ? A.hex : NOIR.cinza} strokeWidth={10} opacity={0.35 + 0.65 * p} /><Ico nome={n} x={205} y={y} s={1.1} cor={A.hex} p={p} /><Tx x={300} y={y - 8} s={62} o={p} anchor="start">{k}</Tx><Tx x={300} y={y + 54} s={48} cor={A.hex} o={prog(t, at + 0.2, 0.3)} anchor="start">{r}</Tx></g>; })}</g> : null}
          {/* 6 · a proposta chega e a conversa continua */}
          {e6 > 0.01 ? <g opacity={e6}><Halo x={540} y={900} r={440} p={0.5 + 0.35 * av} cor={A.hex} /><Papel x={540} y={360 + 330 * chega} a="PROPOSTA" b="MENOS" cor={av > 0.5 ? A.hex : NOIR.branco} o={chega} /><Figura t={t} x={250} y={CHAO} s={1.05} pose={conv > 0.5 && av < 0.5 ? "apontando" : av > 0.5 ? "bracosAbertos" : "pe"} /><Figura t={t} x={830} y={CHAO} s={1.05} pose={conv > 0.5 ? "bracosAbertos" : "pe"} tom="verde" flip /><Tx x={250} y={840} s={42}>DONO</Tx><Tx x={830} y={840} s={42} cor={A.hex}>VOCÊ</Tx></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={c.t_dizer - 1.8} linhas={[{ texto: "POR QUE ELE", size: 84 }, { texto: "MOSTRA ANTES?", cor: "verde", size: 90 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.t_dizer - 1.35} ate={c.p_barulho - 1.0} linhas={[{ texto: "A TÉCNICA", size: 84 }, { texto: "DO DENTISTA", cor: "verde", size: 92 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.p_barulho - 0.55} ate={c.v_proprietario - 0.65} linhas={[{ texto: "SEM AVISO,", size: 84 }, { texto: "ASSUSTA MAIS", cor: "verde", size: 90 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.v_proprietario - 0.2} ate={c.a_diga - 0.8} linhas={[{ texto: "O DONO LEVA", size: 84 }, { texto: "ESSE SUSTO", cor: "verde", size: 92 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_diga - 0.35} ate={c.a_chegar - 0.9} linhas={[{ texto: "NO DIA", size: 84 }, { texto: "DO ANÚNCIO", cor: "verde", size: 92 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_chegar - 0.45} ate={c.cta_quer - 0.2} linhas={[{ texto: "AVISADO,", size: 84 }, { texto: "NÃO SE ASSUSTA", cor: "verde", size: 84 }]} top={270} respiro={20} />
    </div>
  );
};
