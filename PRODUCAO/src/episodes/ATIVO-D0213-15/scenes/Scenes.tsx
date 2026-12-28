import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0213-15 — "Por que o um fica em cima?" (grade 13/02/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Dois teclados → em linha, em círculo, em cruz → tempo, erros e preferência → olharam gente usando → o dedo no anúncio → o pior juiz.
 * Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
const TEL = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"], CAL = ["7", "8", "9", "4", "5", "6", "1", "2", "3", "0"];
const POS: ((i: number) => [number, number])[] = [
  (i) => i === 9 ? [0, 186] : [(i % 3) * 124 - 124, Math.floor(i / 3) * 124 - 186], (i) => i === 9 ? [0, 186] : [(i % 3) * 124 - 124, Math.floor(i / 3) * 124 - 186],
  (i) => [(i % 5) * 124 - 248, Math.floor(i / 5) * 124 - 62], (i) => [190 * Math.sin((i * Math.PI) / 5), -190 * Math.cos((i * Math.PI) / 5)],
  (i) => ([[0, -248], [0, -124], [-248, 0], [-124, 0], [0, 0], [124, 0], [248, 0], [0, 124], [0, 248], [124, 124]] as [number, number][])[i],
];
/** Teclado (centro em 0): `k` 0 telefone, 1 calculadora, 2 em linha, 3 em círculo, 4 em cruz; `um` acende o 1; `ap` tecla apertada. */
export const Tec: React.FC<{ k: number; um?: number; ap?: number; cor?: string }> = ({ k, um = 0, ap = -1, cor = NOIR.branco }) => <g>{(k === 1 ? CAL : TEL).map((d, i) => { const [x, y] = POS[k](i), on = (d === "1" && um > 0.5) || ap === i; return <g key={i} transform={`translate(${x} ${y})`}><circle r={52} {...L} stroke={on ? A.hex : cor} strokeWidth={9} fill={on ? DS.cor.acento.deep : FUNDO} /><Tx x={0} y={22} s={62} cor={on ? A.hex : cor}>{d}</Tx></g>; })}</g>;
/** Celular com um anúncio (380 × 620, centro em 0): `ok` itens achados (0–2); `tr` condomínio travado; `sobe` 0–1 o item sobe. */
export const Anun: React.FC<{ ok: number; tr?: boolean; sobe?: number }> = ({ ok, tr = false, sobe = 0 }) => { const it: [string, number][] = [["preço", -20], ["bairro", 74], ["condomínio", 238 - 70 * sobe]]; return <g><rect x={-190} y={-310} width={380} height={620} rx={44} {...L} strokeWidth={11} fill={FUNDO} /><rect x={-156} y={-270} width={312} height={170} rx={14} {...L} strokeWidth={7} /><path d="M-44 -140 V-190 L0 -226 L44 -190 V-140 Z" {...L} strokeWidth={8} />{it.map(([n, y], i) => { const v = i < 2 ? ok > i : sobe > 0.5, r = i === 2 && tr && sobe < 0.5, cor = v ? A.hex : r ? VIVA : NOIR.cinza; return <g key={n}><rect x={-156} y={y - 34} width={312} height={68} rx={14} {...L} stroke={cor} strokeWidth={i === 2 && !r && !v ? 4 : 8} fill={v ? DS.cor.acento.deep : FUNDO} /><Tx x={0} y={y + 14} s={i === 2 ? 46 : 50} cor={cor}>{n}</Tx></g>; })}{sobe < 0.3 ? <path d="M-150 150 H150 M-150 178 H90" {...L} stroke={NOIR.cinza} strokeWidth={7} opacity={0.6} /> : null}</g>; };
/** Mão com o dedo (ponta em 0,0). */
const Dedo: React.FC = () => <path d="M0 0 Q-4 -30 26 -30 H150 Q190 -52 240 -40 V110 H130 Q96 104 100 76 M26 30 H112 Q84 34 92 58 M26 30 Q-4 30 0 0" {...L} stroke={NOIR.branco} strokeWidth={11} fill={FUNDO} />;

export const Teclados: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const bot = c.t_botoes - 1.35, pes = c.p_pessoas - 0.85, hoj = c.p_hoje - 0.5, vir = c.v_bonito - 2.1, gen = c.v_gente - 0.75, tes = c.a_anuncio - 1.6, fim = c.d_escreveu - 0.75;
  const s1 = w(-0.5, bot - 0.2), s2 = w(bot, pes - 0.2), s3 = w(pes, hoj - 0.2), s4 = w(hoj, vir - 0.2), s5 = w(vir, gen - 0.2), s6 = w(gen, tes - 0.2), s7 = w(tes, fim - 0.2), s8 = prog(t, fim, 0.3);
  const tec = Math.floor(t * 2.6) % 10, lay = t < c.t_linha - 0.35 ? 0 : t < c.t_circulo - 0.3 ? 2 : t < c.t_cruz - 0.3 ? 3 : 4;
  const ok = (t > c.a_preco - 0.2 ? 1 : 0) + (t > c.a_bairro - 0.15 ? 1 : 0), sobe = prog(t, c.a_mude - 0.25, 0.4, ease.inOut), tr = t > c.a_condominio - 0.2, dy = t < c.a_preco - 0.4 ? -20 : t < c.a_bairro - 0.35 ? -20 : t < c.a_condominio - 0.4 ? 74 : t < c.a_travou - 0.5 ? 120 + 60 * Math.sin((t - c.a_condominio) * 4) : 238 - 70 * sobe;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_celular, s: 1.0, e: ease.inOut }, { t: c.h_calculadora, s: 1.02, e: ease.inOut }, { t: c.h_que, s: 1.0, e: ease.inOut }, { t: c.t_botoes, s: 1.02, e: ease.inOut }, { t: c.t_linha, s: 1.0, e: ease.inOut }, { t: c.t_circulo, s: 1.02, e: ease.inOut }, { t: c.t_cruz, s: 1.0, e: ease.inOut }, { t: c.p_pessoas, s: 1.02, e: ease.inOut }, { t: c.p_tempo, s: 1.0, e: ease.inOut }, { t: c.p_erros, s: 1.02, e: ease.inOut }, { t: c.p_preferencia, s: 1.0, e: ease.inOut }, { t: c.p_hoje, s: 1.02, e: ease.inOut }, { t: c.v_bonito, s: 1.0, e: ease.inOut }, { t: c.v_gente, s: 1.02, e: ease.inOut }, { t: c.a_anuncio, s: 1.0, e: ease.inOut }, { t: c.a_preco, s: 1.02, e: ease.inOut }, { t: c.a_bairro, s: 1.0, e: ease.inOut }, { t: c.a_condominio, s: 1.02, e: ease.inOut }, { t: c.a_dedo, s: 1.0, e: ease.inOut }, { t: c.a_travou, s: 1.02, e: ease.inOut }, { t: c.d_escreveu, s: 1.0, e: ease.inOut }, { t: c.d_juiz, s: 1.02, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · os dois teclados do bolso */}
          {s1 > 0.01 ? <g opacity={s1}><Halo x={540} y={840} r={480} p={0.6} />{[0, 1].map((k) => <g key={k} transform={`translate(${290 + 500 * k} 830) scale(0.98)`}><rect x={-210} y={-300} width={420} height={600} rx={k ? 26 : 56} {...L} strokeWidth={11} fill={FUNDO} /><g transform="translate(0 10)"><Tec k={k} um={k ? prog(t, c.h_calculadora - 0.4, 0.1) : prog(t, -0.2, 0.1)} /></g></g>)}<Tx x={290} y={1186} s={50}>celular</Tx><Tx x={790} y={1186} s={50}>calculadora</Tx></g> : null}
          {/* 2 · teclados testados */}
          {s2 > 0.01 ? <g opacity={s2}><Halo x={540} y={850} r={480} p={0.5} /><g transform="translate(540 850) scale(1.12)"><Tec k={lay} um={0} /></g></g> : null}
          {/* 3 · pessoas discando, três medidas */}
          {s3 > 0.01 ? <g opacity={s3}><Halo x={540} y={840} r={480} p={0.5} /><path d="M60 1150 H1020" {...L} stroke={NOIR.cinza} strokeWidth={9} /><Figura t={t} x={250} y={1142} s={1.3} pose="apontando" tom="luz" /><g transform="translate(500 840) scale(0.62)"><Tec k={0} ap={tec} /></g>{([["tempo", c.p_tempo], ["erros", c.p_erros], ["gosto", c.p_preferencia]] as [string, number][]).map(([n, q], i) => { const v = t > q - 0.2; return <g key={n} transform={`translate(810 ${690 + i * 150})`} opacity={v ? 1 : 0.3}><rect x={-140} y={-56} width={280} height={112} rx={22} {...L} stroke={v ? A.hex : NOIR.cinza} strokeWidth={9} fill={v ? DS.cor.acento.deep : FUNDO} /><Tx x={0} y={20} s={60} cor={v ? A.hex : NOIR.cinza}>{n}</Tx></g>; })}</g> : null}
          {/* 4 · o de hoje entre os melhores */}
          {s4 > 0.01 ? <g opacity={s4}><Halo x={540} y={850} r={480} p={0.6} cor={A.hex} /><g transform="translate(540 850) scale(1.2)"><Tec k={0} um={1} /></g></g> : null}
          {/* 5 · a discussão sobre o mais bonito */}
          {s5 > 0.01 ? <g opacity={s5}><Halo x={540} y={840} r={460} p={0.4} /><Figura t={t} x={240} y={1142} s={1.25} pose="apontando" tom="cinza" /><Figura t={t} x={840} y={1142} s={1.25} pose="bracosAbertos" tom="cinza" /><path d="M360 1010 H720 M400 1010 V1142 M680 1010 V1142" {...L} stroke={NOIR.cinza} strokeWidth={12} /><g transform="translate(540 800) scale(0.5)" opacity={0.7}><Tec k={3} cor={NOIR.cinza} /></g><path d="M400 640 L680 960 M680 640 L400 960" {...L} stroke={VIVA} strokeWidth={16} opacity={prog(t, c.v_bonito - 0.5, 0.2)} /></g> : null}
          {/* 6 · gente usando */}
          {s6 > 0.01 ? <g opacity={s6}><Halo x={540} y={840} r={480} p={0.6} cor={A.hex} /><path d="M60 1150 H1020" {...L} stroke={NOIR.cinza} strokeWidth={9} /><Figura t={t} x={300} y={1142} s={1.35} pose="apontando" tom="verde" /><g transform="translate(690 830) scale(0.95)"><Tec k={0} ap={tec} /></g></g> : null}
          {/* 7 · o dedo no anúncio */}
          {s7 > 0.01 ? <g opacity={s7}><Halo x={500} y={840} r={480} p={0.5} cor={sobe > 0.5 ? A.hex : undefined} /><g transform="translate(470 850)"><Anun ok={ok} tr={tr} sobe={sobe} /></g><g opacity={prog(t, c.a_celular - 0.4, 0.2)} transform={`translate(${650} ${850 + dy})`}><Dedo /></g></g> : null}
          {/* 8 · quem escreveu é o pior juiz */}
          {s8 > 0.01 ? <g opacity={s8}><Halo x={540} y={840} r={460} p={0.5} /><path d="M60 1150 H1020" {...L} stroke={NOIR.cinza} strokeWidth={9} /><g transform="translate(540 850) scale(0.92)"><Anun ok={2} sobe={1} /></g><Figura t={t} x={200} y={1142} s={1.25} pose="pe" tom="cinza" /><Figura t={t} x={880} y={1142} s={1.25} pose="celular" tom="verde" /><path d="M150 720 L250 820 M250 720 L150 820" {...L} stroke={VIVA} strokeWidth={18} opacity={prog(t, c.d_juiz - 0.5, 0.2)} /><path d="M826 770 L864 812 L934 726" {...L} stroke={A.hex} strokeWidth={18} opacity={prog(t, c.d_juiz - 0.2, 0.2)} /></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={bot - 0.2} linhas={[{ texto: "POR QUE O UM", size: 86 }, { texto: "FICA EM CIMA?", cor: "verde", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={bot + 0.25} ate={pes - 0.2} linhas={[{ texto: "VÁRIOS TECLADOS", size: 88 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={pes + 0.25} ate={hoj - 0.2} linhas={[{ texto: "GENTE DISCANDO", size: 92 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={hoj + 0.25} ate={vir - 0.2} linhas={[{ texto: "ENTRE OS", size: 88 }, { texto: "MELHORES", cor: "verde", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vir + 0.25} ate={gen - 0.2} linhas={[{ texto: "O MAIS BONITO?", size: 92 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={gen + 0.25} ate={tes - 0.2} linhas={[{ texto: "OLHARAM", size: 90 }, { texto: "GENTE USANDO", cor: "verde", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={tes + 0.25} ate={fim - 0.2} linhas={[{ texto: "OLHE O DEDO", size: 104 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "QUEM ESCREVEU", size: 86 }, { texto: "É O PIOR JUIZ", cor: "verde", size: 98 }]} top={250} respiro={20} />
    </div>
  );
};
