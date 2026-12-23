import React from "react";
import type { Timeline } from "../../types";
import { A, CamNoir, Figura, Halo, NOIR, Pilula, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0110-12 — "E se o anúncio só pudesse ter uma foto?" (grade 10/01/2027 · 12h · E SE…? · Pictograma cinematográfico).
 * Trinta fotos se apagam até sobrar uma → fachada, sala ou banheiro? → por que morar ali: varanda ou escola → foto bonita × foto do motivo →
 * a mão cobre o texto do anúncio e a ordem muda → as outras confirmam a primeira. Hipótese criativa.
 */
const CHAO = 1190;
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const L = "rgba(244,244,242,0.6)";
/** Celular em linha, centrado na origem (240×440). `costas` mostra a traseira com a câmera. */
export const Fone: React.FC<{ x: number; y: number; s?: number; rot?: number; aceso?: number; costas?: boolean; cor?: string; children?: React.ReactNode }> = ({ x, y, s = 1, rot = 0, aceso = 0, costas = false, cor = NOIR.branco, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><rect x={-120} y={-220} width={240} height={440} rx={36} fill={FUNDO} stroke={cor} strokeWidth={9} />
    {costas ? <g fill="none" stroke={cor} strokeWidth={7}><rect x={-92} y={-192} width={84} height={104} rx={20} /><circle cx={-50} cy={-162} r={15} /><circle cx={-50} cy={-118} r={15} /></g> : <g><rect x={-100} y={-182} width={200} height={364} rx={14} fill={NOIR.branco} opacity={0.1 + 0.75 * aceso} /><path d="M-26 -202 H26" stroke={cor} strokeWidth={6} strokeLinecap="round" /></g>}{children}</g>
);
type Cena = "fachada" | "sala" | "banheiro" | "varanda" | "escola";
const T: React.FC<{ d: string; cor: string; w?: number }> = ({ d, cor, w = 8 }) => <path d={d} fill="none" stroke={cor} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />;
/** Moldura 400×300 com a cena em traço. */
export const Quadro: React.FC<{ n: Cena; x: number; y: number; s?: number; cor?: string; o?: number; brilho?: boolean }> = ({ n, x, y, s = 1, cor = NOIR.branco, o = 1, brilho = false }) => o < 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} style={{ filter: `drop-shadow(0 0 ${brilho ? 26 : 8}px ${cor})` }}><rect x={-200} y={-150} width={400} height={300} rx={20} fill="#0A0A0C" stroke={cor} strokeWidth={9} />
    {n === "fachada" ? <T cor={cor} d="M-80 120 V-100 H80 V120 M-150 120 H150 M-44 -62 h30 v30 h-30 Z M14 -62 h30 v30 h-30 Z M-44 0 h30 v30 h-30 Z M14 0 h30 v30 h-30 Z M-20 120 V70 H20 V120" /> : null}
    {n === "sala" ? <T cor={cor} d="M-130 90 V20 Q-130 0 -108 0 Q-88 0 -88 20 V40 H88 V20 Q88 0 108 0 Q130 0 130 20 V90 Z M-88 20 V-20 Q-88 -40 -68 -40 H68 Q88 -40 88 -20 V20 M-60 -80 h120 v-44 h-120 Z" /> : null}
    {n === "banheiro" ? <T cor={cor} d="M-140 10 H140 Q140 96 70 96 H-70 Q-140 96 -140 10 Z M-90 96 L-104 122 M90 96 L104 122 M96 10 V-90 Q96 -118 66 -118 Q40 -118 40 -92 M22 -86 H58 M28 -60 v14 M40 -56 v14 M52 -60 v14" /> : null}
    {n === "varanda" ? <T cor={cor} d="M-160 20 H160 M-160 120 H160 M-130 20 V120 M-78 20 V120 M-26 20 V120 M26 20 V120 M78 20 V120 M130 20 V120 M60 -62 a34 34 0 1 1 -0.1 0 M60 -116 v-14 M106 -96 l10 -10 M14 -96 l-10 -10 M-180 -20 Q-110 -80 -50 -20 Q-10 -56 40 -20" /> : null}
    {n === "escola" ? <T cor={cor} d="M-110 40 V-40 L0 -96 L110 -40 V40 Z M-20 40 V0 H20 V40 M-76 -14 h28 v28 h-28 Z M48 -14 h28 v28 h-28 Z M0 -96 V-136 H40 V-116 H0 M-180 120 L-60 40 M180 120 L60 40 M0 60 v16 M0 94 v20" /> : null}</g>
);

export const UmaFoto: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const e1 = 1 - prog(t, c.t_fachada - 0.95, 0.3);
  const e2 = prog(t, c.t_fachada - 0.75, 0.3) * (1 - prog(t, c.p_alguem - 1.2, 0.3));
  const e3 = prog(t, c.p_alguem - 1.0, 0.35) * (1 - prog(t, c.v_parar - 1.6, 0.3));
  const e4 = prog(t, c.v_parar - 1.4, 0.35) * (1 - prog(t, c.a_anuncios - 1.1, 0.3));
  const e5 = prog(t, c.a_anuncios - 0.9, 0.35) * (1 - prog(t, c.d_outras - 0.75, 0.3));
  const e6 = prog(t, c.d_outras - 0.55, 0.35);
  const some = (i: number) => prog(t, c.t_sumiram - 0.75 + ((i * 17) % 30) * 0.026, 0.12);
  const uma = prog(t, c.h_uma - 0.3, 0.3);
  const vota = t < c.t_sala - 0.2 ? 0 : t < c.t_banheiro - 0.4 ? 1 : 2;
  const var_ = prog(t, c.p_varanda - 0.5, 0.3), esc = prog(t, c.p_filho - 0.9, 0.35);
  const mot = prog(t, c.v_motivo - 0.6, 0.35), cobre = prog(t, c.a_cubra - 0.35, 0.6, ease.inOut), prim = prog(t, c.a_primeira - 0.3, 0.3), troca = prog(t, c.a_ordem - 0.6, 0.6, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[
        { t: 0, s: 1.03, y: 0 },
        { t: c.h_uma, s: 1.0, y: 0, e: ease.inOut },
        { t: c.t_sobrou + 0.4, s: 1.04, y: 0, e: ease.inOut },
        { t: c.t_fachada, s: 1.0, e: ease.inOut },
        { t: c.t_banheiro, s: 1.03, e: ease.inOut },
        { t: c.p_alguem, s: 1.0, e: ease.inOut },
        { t: c.p_varanda, s: 1.03, e: ease.inOut },
        { t: c.p_escola, s: 1.0, e: ease.inOut },
        { t: c.v_motivo, s: 1.03, e: ease.inOut },
        { t: c.a_cubra, s: 1.0, e: ease.inOut },
        { t: c.a_primeira, s: 1.03, e: ease.inOut },
        { t: c.d_outras, s: 1.0, e: ease.inOut },
        { t: c.d_confirmar, s: 1.03, e: ease.inOut },
      ]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · trinta fotos, uma sobra */}
          {e1 > 0.01 ? <g opacity={e1}><Halo x={540} y={860} r={420} p={0.4} />{Array.from({ length: 30 }).map((_, i) => { const col = i % 5, lin = Math.floor(i / 5); const fica = i === 12; const k = fica ? 1 : 1 - some(i); const sob = prog(t, c.t_sobrou - 0.3, 0.5, ease.inOut); const x0 = 190 + col * 175, y0 = 580 + lin * 118; const x = fica ? x0 + (540 - x0) * sob : x0, y = fica ? y0 + (850 - y0) * sob : y0; const tipos: Cena[] = ["fachada", "sala", "banheiro", "varanda", "escola"]; return <Quadro key={i} n={fica ? "fachada" : tipos[(i * 3) % 5]} x={x} y={y} s={(fica ? 0.36 + 1.2 * sob : 0.36) * (0.6 + 0.4 * k)} o={k * (fica ? 1 : 1 - 0.55 * uma)} cor={fica && uma > 0.5 ? A.hex : NOIR.branco} brilho={fica && uma > 0.5} />; })}</g> : null}
          {/* 2 · qual das três? */}
          {e2 > 0.01 ? <g opacity={e2}><Halo x={540} y={830} r={400} p={0.4} />{(["fachada", "sala", "banheiro"] as Cena[]).map((n, i) => { const at = [c.t_fachada, c.t_sala, c.t_banheiro][i]; const xy = [[540, 660], [300, 960], [780, 960]][i]; const p = prog(t, at - 0.35, 0.25); return <Quadro key={n} n={n} x={xy[0]} y={xy[1]} s={(vota === i ? 1.02 : 0.92) * (0.8 + 0.2 * p)} o={p * (vota === i ? 1 : 0.55)} />; })}</g> : null}
          {/* 3 · por que alguém moraria ali? */}
          {e3 > 0.01 ? <g opacity={e3}><Halo x={540} y={840} r={400} p={0.6} cor={var_ > 0.5 ? A.hex : "#FFFFFF"} />
            {var_ < 0.99 ? <g opacity={1 - var_}><g transform="translate(540 720)" fill="none" stroke={NOIR.branco} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round"><path d="M-160 40 L0 -110 L160 40 M-116 0 V150 H116 V0" /></g><text x={540} y={840} textAnchor="middle" fill={A.hex} fontFamily="Manrope" fontWeight={800} fontSize={150}>?</text><Figura t={t} x={400} y={CHAO} s={0.7} pose="pe" /><Figura t={t} x={540} y={CHAO} s={0.7} pose="apontando" /><Figura t={t} x={680} y={CHAO} s={0.45} pose="pe" /></g> : null}
            <Quadro n="varanda" x={540} y={790 - 20 * esc} s={1.75 * (0.85 + 0.15 * var_)} o={var_ * (1 - esc)} cor={A.hex} brilho /><Quadro n="escola" x={540} y={770} s={1.75 * (0.85 + 0.15 * esc)} o={esc} cor={A.hex} brilho />
            {var_ > 0.3 && esc < 0.5 ? <Figura t={t} x={540} y={CHAO} s={0.42} pose="bracosAbertos" p={var_ * (1 - esc)} /> : null}
            {esc > 0.05 ? <g opacity={esc}><Figura t={t} x={380 + 230 * prog(t, c.p_filho, 2.6, ease.linear)} y={CHAO} s={0.42} pose="andando" fase={t * 1.4} /><Figura t={t} x={455 + 230 * prog(t, c.p_filho, 2.6, ease.linear)} y={CHAO} s={0.28} pose="andando" fase={t * 1.8} tom="verde" /></g> : null}</g> : null}
          {/* 4 · bonita × motivo */}
          {e4 > 0.01 ? <g opacity={e4}><Halo x={780} y={760} r={320} p={0.8 * mot} cor={A.hex} /><Quadro n="sala" x={305} y={740} s={1.02} o={1 - 0.5 * mot} brilho={mot < 0.5} />{mot < 0.6 ? [0, 1, 2].map((i) => <path key={i} transform={`translate(${150 + i * 150} ${560 + (i % 2) * 20}) scale(${0.7 + 0.3 * Math.sin(t * 5 + i * 2)})`} d="M0 -22 L6 -6 L22 0 L6 6 L0 22 L-6 6 L-22 0 L-6 -6 Z" fill={NOIR.branco} opacity={1 - mot} />) : null}<Quadro n="varanda" x={775} y={740} s={1.02 * (0.85 + 0.15 * mot)} o={0.25 + 0.75 * mot} cor={mot > 0.5 ? A.hex : NOIR.branco} brilho={mot > 0.5} />
            <Figura t={t} x={300 + 360 * prog(t, c.v_motivo - 0.3, 1.0, ease.inOut)} y={CHAO} s={0.85} pose={t > c.v_motivo - 0.3 && t < c.v_motivo + 0.7 ? "andando" : t >= c.v_motivo + 0.7 ? "comemorando" : "pe"} fase={t * 1.6} tom={t >= c.v_motivo + 0.7 ? "verde" : "luz"} /></g> : null}
          {/* 5 · o teste da mão */}
          {e5 > 0.01 ? <g opacity={e5}><Halo x={540} y={840} r={380} p={0.5} cor={prim > 0.5 ? A.hex : "#FFFFFF"} /><Fone x={540} y={842} s={1.3}><Quadro n={troca > 0.5 ? "varanda" : "fachada"} x={0} y={-104} s={0.44} cor={prim > 0.5 ? A.hex : NOIR.branco} brilho={prim > 0.5} />
              {["varanda", "sala"].map((n, i) => <Quadro key={n} n={(i === 0 && troca > 0.5 ? "fachada" : n) as Cena} x={-46 + i * 92} y={0} s={0.2} o={0.7} />)}{[0, 1, 2, 3].map((i) => <path key={i} d={`M-86 ${56 + i * 30} h${[170, 150, 172, 96][i]}`} stroke={L} strokeWidth={11} strokeLinecap="round" />)}</Fone>
            <g transform={`translate(${540 + 520 * (1 - cobre)} ${986 + 90 * (1 - cobre)}) rotate(${-6 + 16 * (1 - cobre)})`} opacity={cobre}><path d="M-190 -64 Q-214 -64 -214 -40 Q-214 -16 -190 -16 L-196 -14 Q-222 -10 -220 14 Q-218 36 -192 36 Q-212 44 -206 66 Q-200 84 -176 82 L-20 88 Q60 100 130 84 L420 130 V-60 L150 -50 Q90 -104 20 -110 Q-24 -112 -20 -84 Q-16 -66 20 -58 Z" fill="#0A0A0C" stroke={NOIR.branco} strokeWidth={10} strokeLinejoin="round" /></g></g> : null}
          {/* 6 · as outras confirmam */}
          {e6 > 0.01 ? <g opacity={e6}><Halo x={540} y={800} r={400} p={0.8} cor={A.hex} /><Quadro n="varanda" x={540} y={720} s={1.35} cor={A.hex} brilho />{(["sala", "fachada", "banheiro", "escola"] as Cena[]).map((n, i) => { const p = prog(t, c.d_outras - 0.2 + i * 0.16, 0.3); const ok = prog(t, c.d_confirmar - 0.3 + i * 0.1, 0.2); return <g key={n}><Quadro n={n} x={189 + i * 234} y={1060 + 30 * (1 - p)} s={0.52} o={p} /><g transform={`translate(${270 + i * 234} 990) scale(${ok})`}><circle r={26} fill={A.hex} /><path d="M-11 1 l8 9 l15 -18" fill="none" stroke="#01290B" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" /></g></g>; })}</g> : null}
        </svg>
        <Pilula t={t} at={c.t_fachada - 0.2} ate={c.t_sala - 0.45} x={540} y={1185} texto="FACHADA?" tom="branco" size={42} />
        <Pilula t={t} at={c.t_sala - 0.2} ate={c.t_banheiro - 0.65} x={540} y={1185} texto="SALA?" tom="branco" size={42} />
        <Pilula t={t} at={c.t_banheiro - 0.3} ate={c.p_alguem - 1.3} x={540} y={1185} texto="BANHEIRO REFORMADO?" tom="branco" size={42} />
        <Pilula t={t} at={c.a_primeira + 0.3} ate={c.a_ordem - 0.8} x={540} y={1190} texto="DÁ PARA SABER?" tom="branco" size={42} />
        <Pilula t={t} at={c.a_ordem - 0.3} ate={c.d_outras - 0.8} x={540} y={1190} texto="NOVA CAPA" tom="verde" size={42} />
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={c.t_sumiram - 0.85} linhas={[{ texto: "E SE FOSSE", size: 80 }, { texto: "SÓ UMA FOTO?", cor: "verde", size: 92 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.t_sumiram - 0.45} ate={c.t_fachada - 0.95} linhas={[{ texto: "29 SUMIRAM", size: 80 }, { texto: "SOBROU UMA", cor: "verde", size: 92 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.t_fachada - 0.45} ate={c.p_alguem - 1.3} linhas={[{ texto: "COM QUAL", size: 80 }, { texto: "VOCÊ FICA?", cor: "verde", size: 96 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.p_alguem - 0.75} ate={c.p_varanda - 0.95} linhas={[{ texto: "POR QUE ALGUÉM", size: 80 }, { texto: "MORARIA ALI?", cor: "verde", size: 88 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.p_varanda - 0.5} ate={c.p_filho - 1.3} linhas={[{ texto: "É PELA VARANDA?", size: 80 }, { texto: "FOTO DELA", cor: "verde", size: 92 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.p_filho - 0.75} ate={c.v_parar - 1.7} linhas={[{ texto: "É PELA ESCOLA?", size: 80 }, { texto: "FOTO DA RUA", cor: "verde", size: 92 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.v_parar - 1.15} ate={c.a_anuncios - 1.2} linhas={[{ texto: "BONITA", size: 80 }, { texto: "OU COM MOTIVO?", cor: "verde", size: 84 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_anuncios - 0.65} ate={c.a_ordem - 0.85} linhas={[{ texto: "CUBRA O TEXTO", size: 80 }, { texto: "COM A MÃO", cor: "verde", size: 96 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_ordem - 0.4} ate={c.d_outras - 0.85} linhas={[{ texto: "NÃO DÁ?", size: 80 }, { texto: "MUDE A ORDEM", cor: "verde", size: 88 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.d_outras - 0.4} ate={c.cta_quer - 0.2} linhas={[{ texto: "AS OUTRAS", size: 80 }, { texto: "SÓ CONFIRMAM", cor: "verde", size: 88 }]} top={270} respiro={20} />
    </div>
  );
};
