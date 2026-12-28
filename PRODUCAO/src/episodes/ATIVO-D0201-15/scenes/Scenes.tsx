import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0201-15 — "Melhor assim, ou assim?" (grade 01/02/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * A tabela borrada e as duas lentes → a letra nítida → ninguém perguntou o grau → o cliente que não sabe o que quer → duas fotos, três rodadas e
 * os motivos → a imagem ganha foco. Fotos ilustrativas; fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
/** Balão de fala. */
const Bal: React.FC<{ x: number; y: number; w: number; txt: string; s?: number; cor?: string; o?: number; bico?: number }> = ({ x, y, w, txt, s = 56, cor = NOIR.branco, o = 1, bico = 0 }) => o < 0.01 ? null : <g transform={`translate(${x} ${y})`} opacity={o}><path d={`M${-w / 2 + 28} -52 H${w / 2 - 28} Q${w / 2} -52 ${w / 2} -24 V24 Q${w / 2} 52 ${w / 2 - 28} 52 H${bico + 26} L${bico} 88 L${bico - 26} 52 H${-w / 2 + 28} Q${-w / 2} 52 ${-w / 2} 24 V-24 Q${-w / 2} -52 ${-w / 2 + 28} -52 Z`} {...L} strokeWidth={8} stroke={cor} fill={FUNDO} /><Tx x={0} y={s * 0.35} s={s} cor={cor}>{txt}</Tx></g>;
/** Tabela de letras (440 × 520, centro em 0); `b` é o desfoque em px. */
export const Tabela: React.FC<{ b: number; cor?: string; s?: number }> = ({ b, cor = NOIR.branco, s = 1 }) => <g transform={`scale(${s})`}><rect x={-220} y={-260} width={440} height={520} rx={22} {...L} fill={FUNDO} stroke={NOIR.cinza} /><g style={{ filter: b > 0.3 ? `blur(${b}px)` : undefined }}><Tx x={0} y={-90} s={170} cor={cor}>E</Tx><Tx x={0} y={30} s={104} cor={cor}>F P</Tx><Tx x={0} y={126} s={74} cor={cor}>T O Z</Tx><Tx x={0} y={204} s={50} cor={cor}>L P E D</Tx></g></g>;
/** Lente redonda com número; `on` acende. */
export const Lente: React.FC<{ x: number; y: number; n: string; on: number; r?: number }> = ({ x, y, n, on, r = 104 }) => <g transform={`translate(${x} ${y}) scale(${1 + 0.1 * on})`}><circle r={r} fill={on > 0.5 ? DS.cor.acento.deep : FUNDO} stroke={on > 0.5 ? A.hex : NOIR.cinza} strokeWidth={13} /><path d={`M0 ${r} V${r + 56}`} stroke={on > 0.5 ? A.hex : NOIR.cinza} strokeWidth={13} strokeLinecap="round" /><Tx x={0} y={38} s={108} cor={on > 0.5 ? A.hex : NOIR.cinza}>{n}</Tx></g>;
/** Foto de imóvel (380 × 330, centro em 0): 0 cozinha fechada, 1 cozinha aberta, 2 sala clara, 3 escada. */
const FotoI: React.FC<{ x: number; y: number; k: 0 | 1 | 2 | 3; n: string; on: number; fora?: number; p?: number }> = ({ x, y, k, n, on, fora = 0, p = 1 }) => { const cor = on > 0.5 ? A.hex : NOIR.branco; return p < 0.01 ? null : <g transform={`translate(${x + (x < 540 ? -1 : 1) * 60 * fora} ${y + 60 * fora}) rotate(${(x < 540 ? -8 : 8) * fora})`} opacity={p * (1 - fora)}><rect x={-190} y={-165} width={380} height={330} rx={26} {...L} stroke={cor} fill={FUNDO} /><g {...L} stroke={cor} strokeWidth={8}>{k === 0 ? <path d="M-140 110 V-100 H140 V110 M-140 110 H140 M-60 110 V-40 H60 V110" /> : k === 1 ? <path d="M-150 110 H150 M-110 110 V20 H110 V110 M-60 20 V-24 M0 20 V-24 M60 20 V-24 M-110 -110 H110" /> : k === 2 ? <g><rect x={-110} y={-110} width={220} height={120} /><path d="M0 -110 V10 M-130 110 V60 H130 V110 M-150 110 H150" /></g> : <path d="M-150 110 H-90 V60 H-30 V10 H30 V-40 H90 V-90 H150" />}</g><g transform="translate(0 214)"><circle r={42} fill={on > 0.5 ? A.hex : FUNDO} stroke={cor} strokeWidth={8} /><Tx x={0} y={20} s={56} cor={on > 0.5 ? DS.cor.acento.ink : cor}>{n}</Tx></g></g>; };

export const Exame: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const w = (a: number, b: number) => prog(t, a, 0.35) * (1 - prog(t, b, 0.3));
  const len = 1 - prog(t, c.t_borrada - 1.7, 0.35), exa = w(c.t_borrada - 1.35, c.p_grau - 1.8), gra = w(c.p_grau - 1.45, c.v_cliente - 0.9), cli = w(c.v_cliente - 0.55, c.a_duas - 0.8), fot = w(c.a_duas - 0.45, c.a_motivos - 0.6), mot = w(c.a_motivos - 0.25, c.a_busca + 0.5), tanto = w(c.a_busca + 0.75, c.d_explicar - 1.4), fim = prog(t, c.d_explicar - 1.05, 0.35);
  const lado = t < 0.9 ? 0 : t < 1.8 ? 1 : Math.floor(t / 0.9) % 2, bl = 22 - 8 * prog(t, c.t_lente, 0.3) - 6 * prog(t, c.t_dois - 0.1, 0.3) - 4 * prog(t, c.t_tres - 0.1, 0.3) - 4 * prog(t, c.t_nitida - 0.4, 0.4);
  const E: [number, number] = t < c.t_dois - 0.5 ? [t % 1.2 < 0.6 ? 1 : 0, t % 1.2 < 0.6 ? 0 : 1] : t < c.t_tres - 0.6 ? [0, 1] : [t % 1 < 0.5 ? 1 : 0, t % 1 < 0.5 ? 0 : 1], tr = t > c.t_tres - 0.6;
  const g1 = prog(t, c.a_ganhou - 0.3, 0.2), s1 = prog(t, c.a_perdeu - 0.2, 0.35, ease.in), n1 = prog(t, c.a_perdeu + 0.35, 0.3, ease.out), rod = Math.min(3, 1 + Math.floor(prog(t, c.a_perdeu + 0.6, 2.2, ease.linear) * 2.99));
  const MT: [string, number][] = [["mais claro", c.a_motivos + 0.7], ["cozinha aberta", c.a_motivos + 1.6], ["sem escada", c.a_motivos + 2.6]];
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[
        { t: 0, s: 1.05, y: 0 },
        { t: c.h_exame, s: 1.0, e: ease.inOut },
        { t: c.t_borrada, s: 1.03, e: ease.inOut },
        { t: c.t_dois, s: 1.0, e: ease.inOut },
        { t: c.t_nitida, s: 1.03, e: ease.inOut },
        { t: c.p_grau, s: 1.0, e: ease.inOut },
        { t: c.p_comparar, s: 1.03, e: ease.inOut },
        { t: c.v_cliente, s: 1.0, e: ease.inOut },
        { t: c.v_doze, s: 1.03, e: ease.inOut },
        { t: c.a_duas, s: 1.0, e: ease.inOut },
        { t: c.a_ganhou, s: 1.03, e: ease.inOut },
        { t: c.a_perdeu, s: 1.0, e: ease.inOut },
        { t: c.a_motivos, s: 1.03, e: ease.inOut },
        { t: c.a_busca, s: 1.0, e: ease.inOut },
        { t: c.a_faz, s: 1.03, e: ease.inOut },
        { t: c.d_explicar, s: 1.0, e: ease.inOut },
        { t: c.d_escolher, s: 1.03, e: ease.inOut },
      ]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · uma lente ou outra */}
          {len > 0.01 ? <g opacity={len}><Halo x={540} y={820} r={480} p={0.5} cor={A.hex} /><Lente x={320} y={800} n="1" on={lado === 0 ? 1 : 0} r={170} /><Lente x={760} y={800} n="2" on={lado === 1 ? 1 : 0} r={170} /></g> : null}
          {/* 2 · a letra ganha foco */}
          {exa > 0.01 ? <g opacity={exa}><Halo x={300} y={820} r={440} p={0.5} /><g transform="translate(310 840)"><Tabela b={Math.max(0, bl)} cor={bl < 1.5 ? A.hex : NOIR.branco} /></g><Lente x={700} y={690} n={tr ? "2" : "1"} on={E[0]} r={92} /><Lente x={920} y={690} n={tr ? "3" : "2"} on={E[1]} r={80} /><Figura t={t} x={800} y={1130} s={0.92} pose="sentado" tom="luz" flip /></g> : null}
          {/* 3 · ninguém perguntou o grau */}
          {gra > 0.01 ? <g opacity={gra}><Halo x={540} y={840} r={460} p={0.5} /><path d="M60 1138 H1020" stroke={NOIR.cinza} strokeWidth={7} opacity={0.6} /><Figura t={t} x={300} y={1130} s={1.3} pose="pe" tom="luz" /><Bal x={600} y={650} w={640} txt="Qual é o seu grau?" s={58} cor={prog(t, c.p_grau + 0.1, 0.1) > 0.5 ? NOIR.vermelho : NOIR.branco} o={prog(t, c.p_grau - 0.7, 0.25)} bico={-160} /><path d="M300 690 L900 612" stroke={NOIR.vermelho} strokeWidth={16} strokeLinecap="round" opacity={prog(t, c.p_grau + 0.15, 0.2)} /><g opacity={prog(t, c.p_comparar - 0.4, 0.3)}><Lente x={610} y={940} n="1" on={0} r={84} /><Lente x={850} y={940} n="2" on={1} r={84} /></g></g> : null}
          {/* 4 · o cliente que não sabe */}
          {cli > 0.01 ? <g opacity={cli}><Halo x={300} y={860} r={440} p={0.5} /><path d="M60 1138 H1020" stroke={NOIR.cinza} strokeWidth={7} opacity={0.6} /><Figura t={t} x={240} y={1130} s={1.15} pose={t > c.v_doze - 0.3 ? "cabisbaixo" : "pe"} tom="verde" /><Bal x={420} y={640} w={700} txt="não sei o que eu quero" s={56} o={prog(t, c.v_quero - 1.6, 0.25)} bico={-180} />{Array.from({ length: 12 }, (_, i) => { const k = prog(t, c.v_doze - 0.4 + i * 0.05, 0.2, ease.out); return k < 0.01 ? null : <g key={i} transform={`translate(${470 + (i % 4) * 142} ${800 + Math.floor(i / 4) * 120 - 40 * (1 - k)})`} opacity={k}><rect x={-60} y={-48} width={120} height={96} rx={14} {...L} strokeWidth={7} stroke={NOIR.vermelho} fill={FUNDO} /><path d="M-28 28 V-6 L0 -28 L28 -6 V28 Z" {...L} strokeWidth={6} stroke={NOIR.vermelho} /></g>; })}</g> : null}
          {/* 5 · duas fotos, e troca só a que perdeu */}
          {fot > 0.01 ? <g opacity={fot}><Halo x={540} y={800} r={480} p={0.5} cor={A.hex} /><FotoI x={310} y={740} k={0} n="1" on={0} fora={s1} />{n1 > 0.01 ? <FotoI x={310} y={740} k={rod === 1 ? 3 : 2} n="1" on={0} p={n1} /> : null}<FotoI x={770} y={740} k={1} n="2" on={g1} /><Tx x={540} y={1110} s={60} cor={A.hex} o={prog(t, c.a_duas + 0.9, 0.25) * (1 - prog(t, c.a_ganhou - 0.5, 0.2))}>1 ou 2? Por quê?</Tx><Tx x={540} y={1110} s={60} cor={A.hex} o={n1}>{`rodada ${rod} de 3`}</Tx></g> : null}
          {/* 6 · os motivos */}
          {mot > 0.01 ? <g opacity={mot}><Halo x={540} y={820} r={480} p={0.5} cor={A.hex} />{MT.map(([m, q], i) => { const k = prog(t, q - 0.3, 0.3, ease.out); return <g key={m} opacity={0.2 + 0.8 * k} transform={`translate(${-30 * (1 - k)} ${650 + i * 160})`}><rect x={130} y={-62} width={820} height={124} rx={26} {...L} strokeWidth={8} stroke={k > 0.5 ? A.hex : NOIR.cinza} fill={k > 0.5 ? DS.cor.acento.deep : FUNDO} /><path d="M178 0 L206 28 L254 -26" {...L} stroke={A.hex} strokeWidth={13} opacity={k} /><Tx x={300} y={24} s={66} anchor="start" cor={k > 0.5 ? NOIR.branco : NOIR.cinza} o={k}>{m}</Tx></g>; })}<Tx x={540} y={1130} s={60} cor={A.hex} o={prog(t, c.a_busca - 0.3, 0.25)}>essa é a sua busca</Tx></g> : null}
          {/* 7 · tanto faz também serve */}
          {tanto > 0.01 ? <g opacity={tanto}><Halo x={540} y={860} r={440} p={0.5} /><path d="M60 1138 H1020" stroke={NOIR.cinza} strokeWidth={7} opacity={0.6} /><Figura t={t} x={300} y={1130} s={1.25} pose="bracosAbertos" tom="verde" /><Bal x={400} y={640} w={460} txt="tanto faz" s={68} o={prog(t, c.a_faz - 0.6, 0.25)} bico={-90} /><g opacity={prog(t, c.a_faz + 0.9, 0.3)}><Tx x={750} y={900} s={60} cor={A.hex}>isso não</Tx><Tx x={750} y={974} s={60} cor={A.hex}>pesa</Tx></g></g> : null}
          {/* 8 · o foco */}
          {fim > 0.01 ? <g opacity={fim}><Halo x={760} y={840} r={440} p={0.6} cor={A.hex} /><path d="M60 1138 H1020" stroke={NOIR.cinza} strokeWidth={7} opacity={0.6} /><Figura t={t} x={250} y={1130} s={1.25} pose={t > c.d_escolher - 0.3 ? "apontando" : "pe"} tom="verde" /><g transform="translate(740 1060)" style={{ filter: `blur(${(18 * (1 - prog(t, c.d_escolher - 0.5, 0.5))).toFixed(1)}px)` }}><path d="M-210 60 V-190 L0 -370 L210 -190 V60 Z M-50 60 V-90 H50 V60 M-150 -110 H-90 V-50 H-150 Z M90 -110 H150 V-50 H90 Z" {...L} strokeWidth={13} stroke={A.hex} /></g></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={c.t_borrada - 1.7} linhas={[{ texto: "MELHOR ASSIM?", size: 88 }, { texto: "OU ASSIM?", cor: "verde", size: 104 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.t_borrada - 1.3} ate={c.p_grau - 1.8} linhas={[{ texto: "UM OU DOIS?", size: 92 }, { texto: "DOIS OU TRÊS?", cor: "verde", size: 92 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.p_grau - 1.4} ate={c.v_cliente - 0.9} linhas={[{ texto: "NINGUÉM PERGUNTOU", size: 72 }, { texto: "O SEU GRAU", cor: "verde", size: 100 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.v_cliente - 0.5} ate={c.a_duas - 0.8} linhas={[{ texto: "ELE NÃO SABE", size: 88 }, { texto: "EXPLICAR", cor: "verde", size: 108 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_duas - 0.4} ate={c.a_motivos - 0.6} linhas={[{ texto: "MANDE DUAS FOTOS:", size: 74 }, { texto: "UM OU DOIS?", cor: "verde", size: 100 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_motivos - 0.2} ate={c.a_busca + 0.4} linhas={[{ texto: "ANOTE", size: 96 }, { texto: "OS MOTIVOS", cor: "verde", size: 100 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_busca + 0.85} ate={c.d_explicar - 1.4} linhas={[{ texto: "“TANTO FAZ”", size: 92 }, { texto: "TAMBÉM SERVE", cor: "verde", size: 92 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.d_explicar - 1.0} ate={c.cta_quer - 0.2} linhas={[{ texto: "ELE SABIA", size: 92 }, { texto: "ESCOLHER", cor: "verde", size: 116 }]} top={270} respiro={20} />
    </div>
  );
};
