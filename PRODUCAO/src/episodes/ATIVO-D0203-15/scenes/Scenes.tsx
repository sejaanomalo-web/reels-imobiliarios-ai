import React from "react";
import type { Timeline } from "../../types";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0203-15 — "Dez e dez" (grade 03/02/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * O relógio em dez e dez → a marca livre e o sorriso → onze e meia → o carro e a cadeira na frente → uma coisa só, dois passos → nada cobre a vista.
 * Relógio e fotos ilustrativos; fonte na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
/** Relógio (r em px, centro em 0): ângulos dos ponteiros em graus; `sor` desenha o sorriso; `marca` acende o nome. */
export const Rel: React.FC<{ h: number; m: number; r?: number; sor?: number; marca?: number; cor?: string; ruim?: boolean }> = ({ h, m, r = 260, sor = 0, marca = 0, cor = NOIR.branco, ruim = false }) => { const pt = (a: number, d: number) => `${Math.sin(a * Math.PI / 180) * d * r} ${-Math.cos(a * Math.PI / 180) * d * r}`; return <g><path d={`M${-0.3 * r} ${-0.94 * r} L${-0.24 * r} ${-1.32 * r} H${0.24 * r} L${0.3 * r} ${-0.94 * r} M${-0.3 * r} ${0.94 * r} L${-0.24 * r} ${1.32 * r} H${0.24 * r} L${0.3 * r} ${0.94 * r}`} {...L} stroke={NOIR.cinza} /><circle r={r} {...L} stroke={cor} fill={FUNDO} strokeWidth={13} />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${pt(i * 30, 0.84)} L${pt(i * 30, i % 3 === 0 ? 0.74 : 0.79)}`} {...L} stroke={NOIR.cinza} strokeWidth={i % 3 === 0 ? 11 : 7} />)}<Tx x={0} y={-0.42 * r} s={0.2 * r} cor={marca > 0.5 ? A.hex : ruim ? NOIR.vermelho : NOIR.cinza}>MARCA</Tx>{sor > 0.02 ? <path d={`M${pt(-60, 0.62)} Q0 ${0.42 * r} ${pt(60, 0.62)}`} {...L} stroke={A.hex} strokeWidth={24} opacity={sor} /> : null}<path d={`M0 0 L${pt(h, 0.5)}`} {...L} stroke={cor} strokeWidth={22} /><path d={`M0 0 L${pt(m, 0.7)}`} {...L} stroke={cor} strokeWidth={14} /><circle r={16} fill={cor} /></g>; };
/** Foto do imóvel (460 × 400, centro em 0): "fachada" com carro ou "janela" com cadeira; `obj` é a presença do obstáculo e `dx` o desvio; `foco` acende a moldura do assunto. */
export const FotoL: React.FC<{ k: "fachada" | "janela" | "varanda"; obj?: number; dx?: number; foco?: number; s?: number }> = ({ k, obj = 0, dx = 0, foco = 0, s = 1 }) => <g transform={`scale(${s})`}><rect x={-240} y={-210} width={480} height={420} rx={20} {...L} fill={FUNDO} />
  {k === "fachada" ? <g><path d="M-130 150 V-40 L0 -140 L130 -40 V150 Z M-34 150 V50 H34 V150 M-96 0 H-54 V44 H-96 Z M54 0 H96 V44 H54 Z" {...L} stroke={foco > 0.5 ? A.hex : NOIR.branco} strokeWidth={9} /><path d="M-216 150 H216" {...L} stroke={NOIR.cinza} strokeWidth={7} /></g> : k === "janela" ? <g><path d="M-130 -140 H130 V70 H-130 Z M0 -140 V70" {...L} stroke={foco > 0.5 ? A.hex : NOIR.branco} strokeWidth={9} /><path d="M-124 50 L-70 -20 L-30 26 L40 -56 L120 40" {...L} stroke={foco > 0.5 ? A.hex : NOIR.cinza} strokeWidth={7} /><circle cx={78} cy={-94} r={20} {...L} stroke={foco > 0.5 ? A.hex : NOIR.cinza} strokeWidth={7} /><path d="M-216 150 H216" {...L} stroke={NOIR.cinza} strokeWidth={7} /></g> : <g><path d="M-170 -130 H170 V20 M-170 -130 V20 M-190 20 H190 V130 H-190 Z M-114 20 V130 M-38 20 V130 M38 20 V130 M114 20 V130" {...L} stroke={foco > 0.5 ? A.hex : NOIR.branco} strokeWidth={9} /></g>}
  {obj > 0.02 ? <g transform={`translate(${dx} 0)`} opacity={obj} stroke={NOIR.vermelho}>{k === "fachada" ? <g {...L} stroke={NOIR.vermelho} strokeWidth={10}><path d="M-170 140 V80 Q-166 58 -130 54 L-100 48 Q-70 -6 -20 -8 H50 Q92 -6 116 48 L150 56 Q176 62 176 84 V140 Z" fill={FUNDO} /><circle cx={-94} cy={144} r={30} fill={FUNDO} /><circle cx={104} cy={144} r={30} fill={FUNDO} /></g> : <path d="M-62 -60 V160 M62 60 V160 M-62 60 H62 M-62 -60 H-30 V56 M-62 0 H-30" {...L} stroke={NOIR.vermelho} strokeWidth={14} fill="none" />}</g> : null}</g>;
/** Marca de passo no chão. */
const Pas: React.FC<{ x: number; y: number }> = ({ x, y }) => <ellipse cx={x} cy={y} rx={26} ry={9} fill={A.hex} />;
/** Cantos de enquadramento. */
const Canto: React.FC<{ w: number; h: number; o: number }> = ({ w, h, o }) => o < 0.02 ? null : <path d={`M${-w} ${-h + 50} V${-h} H${-w + 50} M${w - 50} ${-h} H${w} V${-h + 50} M${w} ${h - 50} V${h} H${w - 50} M${-w + 50} ${h} H${-w} V${h - 50}`} {...L} stroke={A.hex} strokeWidth={13} opacity={o} />;

export const Hora: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const w = (a: number, b: number) => prog(t, a, 0.35) * (1 - prog(t, b, 0.3));
  const rel = 1 - prog(t, c.p_testaram - 1.0, 0.35), est = w(c.p_testaram - 0.65, c.v_foto - 1.3), fot = w(c.v_foto - 0.95, c.a_escolha - 1.0), esc = w(c.a_escolha - 0.65, c.a_frente - 1.6), tira = w(c.a_frente - 1.25, c.d_marca - 1.7), fim = prog(t, c.d_marca - 1.35, 0.35);
  const gira = prog(t, 0.2, 1.9, ease.inOut), H = 305 - 95 * (1 - gira), M = 60 + 720 - 720 * (1 - gira) - 210 * (1 - gira);
  const K3: ["janela" | "varanda" | "fachada", number][] = [["janela", c.a_janela], ["varanda", c.a_varanda], ["fachada", c.a_fachada]];
  const sai = prog(t, c.a_tirar + 0.15, 0.5, ease.inOut), passo = prog(t, c.a_passos - 0.5, 0.8, ease.inOut), flash = prog(t, c.a_fotografe - 0.15, 0.08) * (1 - prog(t, c.a_fotografe, 0.4));
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[
        { t: 0, s: 1.05, y: 0 },
        { t: c.h_dez, s: 1.0, e: ease.inOut },
        { t: c.t_abrem, s: 1.03, e: ease.inOut },
        { t: c.t_marca, s: 1.0, e: ease.inOut },
        { t: c.t_sorriso, s: 1.03, e: ease.inOut },
        { t: c.p_testaram, s: 1.0, e: ease.inOut },
        { t: c.p_vontade, s: 1.03, e: ease.inOut },
        { t: c.p_onze, s: 1.0, e: ease.inOut },
        { t: c.v_foto, s: 1.03, e: ease.inOut },
        { t: c.v_carro, s: 1.0, e: ease.inOut },
        { t: c.v_cadeira, s: 1.03, e: ease.inOut },
        { t: c.a_escolha, s: 1.0, e: ease.inOut },
        { t: c.a_janela, s: 1.03, e: ease.inOut },
        { t: c.a_frente, s: 1.0, e: ease.inOut },
        { t: c.a_passos, s: 1.03, e: ease.inOut },
        { t: c.a_fotografe, s: 1.0, e: ease.inOut },
        { t: c.d_marca, s: 1.03, e: ease.inOut },
        { t: c.d_vista, s: 1.0, e: ease.inOut },
      ]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · dez e dez */}
          {rel > 0.01 ? <g opacity={rel} transform="translate(540 870)"><Halo x={0} y={0} r={470} p={0.5} /><Rel h={H} m={M} r={254} marca={prog(t, c.t_marca - 0.3, 0.2)} sor={prog(t, c.t_sorriso - 0.5, 0.35)} />{[-1, 1].map((d) => <path key={d} d={`M${d * 290} -60 h${d * 90} m${-d * 30} -28 l${d * 30} 28 l${-d * 30} 28`} {...L} stroke={A.hex} strokeWidth={13} opacity={prog(t, c.t_abrem - 0.2, 0.2) * (1 - prog(t, c.t_marca - 0.4, 0.3))} />)}</g> : null}
          {/* 2 · o teste */}
          {est > 0.01 ? <g opacity={est}><Halo x={540} y={860} r={460} p={0.5} /><g transform={`translate(300 830) scale(${1 + 0.08 * prog(t, c.p_vontade - 0.4, 0.3)})`}><Rel h={305} m={60} r={168} sor={1} marca={1} cor={A.hex} /></g><g transform="translate(780 830)" opacity={0.35 + 0.65 * prog(t, c.p_onze - 0.6, 0.3)}><Rel h={345} m={180} r={168} ruim /></g><Tx x={300} y={1130} s={64} cor={A.hex}>10h10</Tx><Tx x={780} y={1130} s={64} cor={NOIR.cinza} o={prog(t, c.p_onze - 0.4, 0.3)}>11h30</Tx><Tx x={300} y={1186} s={44} cor={NOIR.branco} o={prog(t, c.p_vontade - 0.2, 0.25)}>mais vontade</Tx></g> : null}
          {/* 3 · o que está na frente */}
          {fot > 0.01 ? <g opacity={fot}><Halo x={540} y={860} r={460} p={0.5} /><g transform="translate(290 850)"><FotoL k="fachada" obj={prog(t, c.v_carro - 0.4, 0.2)} s={0.92} /></g><g transform="translate(790 850)"><FotoL k="janela" obj={prog(t, c.v_cadeira - 0.3, 0.2)} s={0.92} /></g><Tx x={290} y={1120} s={60} cor={NOIR.vermelho} o={prog(t, c.v_carro - 0.3, 0.2)}>um carro</Tx><Tx x={790} y={1120} s={60} cor={NOIR.vermelho} o={prog(t, c.v_cadeira - 0.2, 0.2)}>uma cadeira</Tx></g> : null}
          {/* 4 · uma coisa só */}
          {esc > 0.01 ? <g opacity={esc}><Halo x={540} y={860} r={460} p={0.5} cor={A.hex} />{K3.map(([k, at], i) => { const f = prog(t, at - 0.2, 0.15) * (1 - prog(t, (i < 2 ? K3[i + 1][1] : 1e6) - 0.2, 0.15)); return <g key={k} transform={`translate(${210 + i * 330} 850)`}><FotoL k={k} foco={f} s={0.62 + 0.05 * f} /><Tx x={0} y={196} s={54} cor={f > 0.5 ? A.hex : NOIR.cinza}>{k}</Tx></g>; })}</g> : null}
          {/* 5 · tire, ou dois passos */}
          {tira > 0.01 ? <g opacity={tira}><Halo x={620} y={840} r={460} p={0.5} cor={A.hex} /><path d="M60 1138 H1020" stroke={NOIR.cinza} strokeWidth={7} opacity={0.6} /><g transform="translate(660 820)"><FotoL k="janela" obj={1 - prog(t, c.a_passos + 0.1, 0.3)} dx={sai * 90 + passo * 260} foco={prog(t, c.a_passos + 0.2, 0.2)} s={1.12} /><Canto w={310} h={274} o={prog(t, c.a_fotografe - 0.5, 0.2)} /><rect x={-270} y={-236} width={540} height={472} rx={22} fill={NOIR.branco} opacity={0.7 * flash} /></g><Figura t={t} x={190 + 110 * passo} y={1130} s={1.05} pose={t > c.a_fotografe - 0.6 ? "celular" : passo > 0.02 && passo < 0.98 ? "andando" : "apontando"} fase={t * 1.6} tom="verde" /><g opacity={passo}><Pas x={170} y={1166} /><Pas x={250} y={1166} /></g></g> : null}
          {/* 6 · nada cobre */}
          {fim > 0.01 ? <g opacity={fim}><Halo x={540} y={860} r={480} p={0.6} cor={A.hex} /><g transform="translate(280 850)"><Rel h={305} m={60} r={180} marca={1} /></g><g transform="translate(780 850)"><FotoL k="janela" foco={prog(t, c.d_vista - 0.8, 0.3)} obj={1 - prog(t, c.d_vista - 1.0, 0.35)} dx={prog(t, c.d_vista - 1.1, 0.4) * 160} s={0.96} /></g></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={c.t_abrem - 0.8} linhas={[{ texto: "EM ANÚNCIO,", size: 88 }, { texto: "DEZ E DEZ", cor: "verde", size: 112 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.t_abrem - 0.4} ate={c.p_testaram - 1.0} linhas={[{ texto: "NOME LIVRE", size: 92 }, { texto: "E UM SORRISO", cor: "verde", size: 92 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.p_testaram - 0.6} ate={c.v_foto - 1.3} linhas={[{ texto: "MAIS VONTADE", size: 84 }, { texto: "DE COMPRAR", cor: "verde", size: 96 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.v_foto - 0.9} ate={c.a_escolha - 1.0} linhas={[{ texto: "NA SUA FOTO,", size: 84 }, { texto: "O QUE COBRE?", cor: "verde", size: 96 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_escolha - 0.6} ate={c.a_frente - 1.6} linhas={[{ texto: "A FOTO VENDE", size: 84 }, { texto: "UMA COISA SÓ", cor: "verde", size: 96 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_frente - 1.2} ate={c.d_marca - 1.7} linhas={[{ texto: "TIRE, OU DÊ", size: 84 }, { texto: "DOIS PASSOS", cor: "verde", size: 100 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.d_marca - 1.3} ate={c.cta_quer - 0.2} linhas={[{ texto: "NADA NA FRENTE", size: 80 }, { texto: "DA VISTA", cor: "verde", size: 108 }]} top={270} respiro={20} />
    </div>
  );
};
