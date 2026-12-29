import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0304-15 — "O número que vigia os outros" (grade 04/03/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Último número aceso → doze mais um → a conta → número trocado é recusado → proposta com cinco valores soltos → última linha soma tudo → faltou ou sobrou → datas em ordem → quem compra, quem assina → o erro se entrega.
 * Código e valores de exemplo (789… é a faixa do Brasil; 7891234567895 fecha a conta do EAN-13). Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
const NUM = "7891234567895";
/** Módulos do EAN-13 (95 colunas) para o número de exemplo. */
const MODULOS = (() => {
  const l = ["0001101", "0011001", "0010011", "0111101", "0100011", "0110001", "0101111", "0111011", "0110111", "0001011"];
  const r = l.map((x) => [...x].map((b) => (b === "1" ? "0" : "1")).join("")), g = r.map((x) => [...x].reverse().join(""));
  const par = "LGLGLG"; // primeiro número 7
  const esq = [...NUM.slice(1, 7)].map((d, i) => (par[i] === "L" ? l : g)[Number(d)]!).join("");
  return `101${esq}01010${[...NUM.slice(7)].map((d) => r[Number(d)]!).join("")}101`;
})();
/** Código de barras em linha (~800 de largura, topo em 0): `u` 0–1 acende o último número. */
export const Cdb: React.FC<{ x: number; y: number; s?: number; u?: number }> = ({ x, y, s = 1, u = 0 }) => { const w = 7.6, x0 = -((95 * w) / 2) + 22; const px = (i: number) => (i === 0 ? x0 - 34 : i < 7 ? x0 + w * (3 + 7 * (i - 1) + 3.5) : x0 + w * (50 + 7 * (i - 7) + 3.5)); return <g transform={`translate(${x} ${y}) scale(${s})`}>{[...MODULOS].map((b, i) => b === "1" ? <rect key={i} x={x0 + i * w} y={0} width={w + 0.4} height={i < 3 || i > 91 || (i > 44 && i < 50) ? 330 : 290} fill={u > 0.5 && i > 84 && i < 92 ? A.hex : NOIR.branco} /> : null)}{[...NUM].map((d, i) => <Tx key={i} x={px(i)} y={374} s={i === 12 ? 62 + 24 * u : 62} cor={i === 12 && u > 0.5 ? A.hex : NOIR.branco}>{d}</Tx>)}</g>; };
/** Olho em linha (~190 × 110): `ab` 0–1 aberto. */
export const Olh: React.FC<{ x: number; y: number; s?: number; ab?: number; cor?: string; o?: number; dx?: number }> = ({ x, y, s = 1, ab = 1, cor = A.hex, o = 1, dx = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={cor} opacity={o}><path d={`M-96 0 Q0 ${-92 * ab} 96 0 Q0 ${92 * Math.max(0.35, ab)} -96 0 Z`} strokeWidth={13} fill={FUNDO} />{ab > 0.4 ? <circle cx={dx} r={24} strokeWidth={12} fill={cor} /> : <path d="M-58 34 L-70 58 M0 44 V70 M58 34 L70 58" strokeWidth={11} />}</g>;
/** Fileira dos treze números em caixas: `n` acesas; `ult` 0–1 último; `ruim` índice trocado. */
const Fil: React.FC<{ y: number; n: number; ult?: number; ruim?: number }> = ({ y, n, ult = 0, ruim = -1 }) => <g>{[...NUM].map((d, i) => { const q = i === 12 ? ult > 0.5 : n > i, mal = i === ruim, cor = mal ? VIVA : i === 12 && q ? A.hex : q ? NOIR.branco : NOIR.cinza; return <g key={i} opacity={q || mal ? 1 : 0.5} transform={`translate(${128 + i * 68 + (i === 12 ? 10 : 0)} ${y})`}><rect x={-29} y={-46} width={58} height={92} rx={12} {...L} strokeWidth={mal || i === 12 ? 9 : 7} stroke={cor} fill={FUNDO} /><Tx x={0} y={19} s={52} cor={cor}>{mal ? "9" : i === 12 && !q ? "?" : d}</Tx></g>; })}</g>;
/** Linha de valor da proposta. */
const Lvl: React.FC<{ y: number; nome: string; val: string; cor: string; o?: number; forte?: boolean }> = ({ y, nome, val, cor, o = 1, forte = false }) => <g opacity={o}><rect x={130} y={y - 52} width={820} height={104} rx={20} {...L} strokeWidth={forte ? 13 : 8} stroke={cor} fill={FUNDO} /><Tx x={172} y={y + 20} s={54} cor={forte ? cor : NOIR.branco} anchor="start">{nome}</Tx><Tx x={910} y={y + 20} s={54} cor={cor} anchor="end">{val}</Tx></g>;
const VAL: [string, string][] = [["entrada", "60 mil"], ["FGTS", "40 mil"], ["financiamento", "280 mil"], ["parcelas", "20 mil"]];

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const tre = c.t_treze - 0.55, tro = c.p_trocado - 1.6, pro = c.v_proposta - 1.4, lin = c.a_linha - 0.9, fal = c.a_faltou - 0.7, dat = c.a_datas - 1.4, nom = c.a_nomes - 0.35, fim = c.d_linha - 0.45;
  const s1 = w(-0.5, tre - 0.2), s2 = w(tre, tro - 0.2), s3 = w(tro, pro - 0.2), s4 = w(pro, lin - 0.2), s5 = w(lin, fal - 0.2), s6 = w(fal, dat - 0.2), s7 = w(dat, nom - 0.15), s8 = w(nom, fim - 0.15), s9 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const ks = [c.a_entrada, c.a_fgts, c.a_financiament, c.a_parcelas];
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_ultimo, s: 1.0, e: ease.inOut }, { t: c.h_vigia, s: 1.02, e: ease.inOut }, { t: c.t_treze, s: 1.0, e: ease.inOut }, { t: c.t_doze, s: 1.02, e: ease.inOut }, { t: c.t_conta, s: 1.0, e: ease.inOut }, { t: c.p_trocado, s: 1.02, e: ease.inOut }, { t: c.p_recusa, s: 1.0, e: ease.inOut }, { t: c.v_proposta, s: 1.02, e: ease.inOut }, { t: c.v_valores, s: 1.0, e: ease.inOut }, { t: c.v_vigia, s: 1.02, e: ease.inOut }, { t: c.a_linha, s: 1.0, e: ease.inOut }, { t: c.a_entrada, s: 1.02, e: ease.inOut }, { t: c.a_fgts, s: 1.0, e: ease.inOut }, { t: c.a_financiament, s: 1.02, e: ease.inOut }, { t: c.a_parcelas, s: 1.0, e: ease.inOut }, { t: c.a_preco, s: 1.02, e: ease.inOut }, { t: c.a_faltou, s: 1.0, e: ease.inOut }, { t: c.a_sobrou, s: 1.02, e: ease.inOut }, { t: c.a_datas, s: 1.0, e: ease.inOut }, { t: c.a_sinal, s: 1.02, e: ease.inOut }, { t: c.a_assinatura, s: 1.0, e: ease.inOut }, { t: c.a_chave, s: 1.02, e: ease.inOut }, { t: c.a_nomes, s: 1.0, e: ease.inOut }, { t: c.a_assinam, s: 1.02, e: ease.inOut }, { t: c.d_linha, s: 1.0, e: ease.inOut }, { t: c.d_erro, s: 1.02, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · o último número vigia */}
          {s1 > 0.01 ? <g opacity={s1}><Halo x={760} y={960} r={420} p={0.7} cor={A.hex} /><Cdb x={540} y={760} s={1.08} u={prog(t, 0.25, 0.3)} /><path d="M868 1190 H932" {...L} stroke={A.hex} strokeWidth={13} opacity={prog(t, 0.45, 0.25)} /><Olh x={760} y={640} s={1.15} dx={-38 * prog(t, c.h_vigia - 0.3, 0.6, ease.inOut)} ab={0.2 + 0.8 * li(c.h_vigia - 0.2)} o={li(c.h_vigia - 0.5)} /></g> : null}
          {/* 2 · doze mais um */}
          {s2 > 0.01 ? <g opacity={s2}><Halo x={540} y={860} r={460} p={0.55} cor={A.hex} /><Fil y={650} n={Math.floor(12 * prog(t, c.t_doze - 0.4, 0.8, ease.linear) + 0.01)} ult={prog(t, c.t_conta + 0.5, 0.2)} /><path d="M100 730 V756 H904 V730" {...L} strokeWidth={9} stroke={li(c.t_doze) > 0.5 ? NOIR.branco : NOIR.cinza} /><Tx x={500} y={826} s={58} o={li(c.t_doze + 0.9)}>o produto</Tx><g opacity={li(c.t_conta)}><path d="M500 860 V922 M470 896 L500 926 L530 896" {...L} strokeWidth={12} /><rect x={340} y={950} width={320} height={150} rx={26} {...L} strokeWidth={13} fill={FUNDO} /><Tx x={500} y={1046} s={70}>conta</Tx><path d="M680 1025 H954 V712 M924 744 L954 712 L984 744" {...L} stroke={A.hex} strokeWidth={13} strokeDasharray={620} strokeDashoffset={620 * (1 - prog(t, c.t_conta, 0.6))} /></g></g> : null}
          {/* 3 · número trocado */}
          {s3 > 0.01 ? <g opacity={s3}><Halo x={540} y={860} r={460} p={0.6} cor={VIVA} /><Fil y={680} n={12} ult={1} ruim={t > c.p_trocado - 0.3 ? 6 : -1} /><path d="M536 760 V806" {...L} stroke={VIVA} strokeWidth={12} opacity={li(c.p_trocado)} /><Tx x={536} y={870} s={58} cor={VIVA} o={li(c.p_trocado)}>trocado</Tx><g opacity={0.3 + 0.7 * li(c.p_recusa)}><rect x={200} y={930} width={680} height={210} rx={34} {...L} strokeWidth={14} stroke={li(c.p_recusa) > 0.5 ? VIVA : NOIR.cinza} fill={FUNDO} />{li(c.p_recusa) > 0.5 ? <><path d="M262 1000 L332 1070 M332 1000 L262 1070" {...L} stroke={VIVA} strokeWidth={20} /><Tx x={620} y={1060} s={86} cor={VIVA}>não passa</Tx></> : <Tx x={540} y={1060} s={80} cor={NOIR.cinza}>…</Tx>}</g></g> : null}
          {/* 4 · cinco valores sem vigia */}
          {s4 > 0.01 ? <g opacity={s4}><Halo x={540} y={860} r={480} p={0.5} />{[...VAL, ["preço", "400 mil"] as [string, string]].map(([n, v], i) => <Lvl key={n} y={620 + i * 118} nome={n} val={v} cor={t > c.v_valores - 0.5 + i * 0.12 ? NOIR.branco : NOIR.cinza} o={(t > c.v_valores - 0.5 + i * 0.12 ? 1 : 0.5) * (1 - 0.72 * li(c.v_vigia))} />)}<g opacity={li(c.v_vigia)}><Olh x={540} y={826} s={2.6} ab={0.1} cor={VIVA} /></g></g> : null}
          {/* 5 · a última linha */}
          {s5 > 0.01 ? <g opacity={s5}><Halo x={540} y={1000} r={460} p={0.65} cor={A.hex} />{VAL.map(([n, v], i) => { const q = li(ks[i]!); return <Lvl key={n} y={620 + i * 118} nome={(i ? "+ " : "") + n} val={v} cor={q > 0.5 ? NOIR.branco : NOIR.cinza} o={0.5 + 0.5 * q} />; })}<Lvl y={1112} nome="= preço" val={t > c.a_preco - 0.3 ? "400 mil" : "…"} cor={A.hex} forte o={0.6 + 0.4 * li(c.a_preco)} /></g> : null}
          {/* 6 · faltou ou sobrou */}
          {s6 > 0.01 ? <g opacity={s6}><Halo x={540} y={860} r={480} p={0.55} cor={VIVA} />{([["faltou mil", "quem paga?", c.a_faltou], ["sobrou mil", "contado 2 vezes", c.a_sobrou]] as [string, string, number][]).map(([x, z, k], i) => { const q = li(k), y = 740 + i * 280; return <g key={x} opacity={0.4 + 0.6 * q}><rect x={130} y={y - 116} width={820} height={232} rx={36} {...L} strokeWidth={13} stroke={q > 0.5 ? VIVA : NOIR.cinza} fill={FUNDO} /><path d={i ? "M190 0 H290 M240 -50 V50" : "M190 0 H290"} transform={`translate(0 ${y})`} {...L} stroke={q > 0.5 ? VIVA : NOIR.cinza} strokeWidth={22} /><Tx x={620} y={y - 10} s={82} cor={q > 0.5 ? VIVA : NOIR.branco}>{x}</Tx><Tx x={620} y={y + 72} s={58}>{z}</Tx></g>; })}</g> : null}
          {/* 7 · datas em ordem */}
          {s7 > 0.01 ? <g opacity={s7}><Halo x={540} y={860} r={480} p={0.6} cor={A.hex} /><path d="M210 800 H870" {...L} stroke={NOIR.cinza} strokeWidth={11} /><path d={`M210 800 H${210 + 660 * prog(t, c.a_sinal - 0.2, c.a_chave - c.a_sinal + 0.2, ease.linear)}`} {...L} stroke={A.hex} strokeWidth={14} />{([["sinal", "10/03", c.a_sinal], ["assinatura", "28/03", c.a_assinatura], ["chave", "30/03", c.a_chave]] as [string, string, number][]).map(([x, d, k], i) => { const q = li(k), px = 210 + i * 330; return <g key={x} opacity={0.45 + 0.55 * q}><circle cx={px} cy={800} r={74} {...L} strokeWidth={13} stroke={q > 0.5 ? A.hex : NOIR.cinza} fill={FUNDO} /><Tx x={px} y={826} s={78} cor={q > 0.5 ? A.hex : NOIR.branco}>{String(i + 1)}</Tx><Tx x={px} y={960} s={54}>{x}</Tx><Tx x={px} y={1040} s={56} cor={q > 0.5 ? A.hex : NOIR.cinza}>{d}</Tx></g>; })}</g> : null}
          {/* 8 · quem compra, quem assina */}
          {s8 > 0.01 ? <g opacity={s8}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><path d="M80 1090 H1000" {...L} stroke={NOIR.cinza} strokeWidth={9} /><Figura t={t} x={220} y={1086} s={1.15} pose="pe" tom="verde" /><Figura t={t} x={400} y={1086} s={1.15} pose="pe" tom="verde" /><Tx x={310} y={1170} s={58}>2 compram</Tx><g opacity={0.35 + 0.65 * li(c.a_assinam)}><rect x={570} y={620} width={380} height={400} rx={24} {...L} strokeWidth={13} fill={FUNDO} /><path d="M610 780 H910 M610 940 H910" {...L} stroke={NOIR.cinza} strokeWidth={9} /><path d="M636 760 C666 680 690 790 724 738 C750 700 780 780 812 734 C836 706 850 750 880 728" {...L} stroke={A.hex} strokeWidth={13} /><Tx x={760} y={920} s={92} cor={VIVA}>?</Tx></g><Tx x={760} y={1170} s={58} cor={VIVA} o={li(c.a_assinam)}>1 assina</Tx></g> : null}
          {/* 9 · o erro se entrega */}
          {s9 > 0.01 ? <g opacity={s9}><Halo x={540} y={1000} r={460} p={0.7} cor={A.hex} />{VAL.map(([n, v], i) => { const mal = i === 2 && t > c.d_erro - 0.3; return <Lvl key={n} y={620 + i * 118} nome={(i ? "+ " : "") + n} val={mal ? "279 mil" : v} cor={mal ? VIVA : NOIR.branco} forte={mal} />; })}<Lvl y={1112} nome="= preço" val={t > c.d_erro - 0.3 ? "não fecha" : "400 mil"} cor={A.hex} forte /></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={tre - 0.2} linhas={[{ texto: "O ÚLTIMO", size: 96 }, { texto: "VIGIA OS OUTROS", cor: "verde", size: 82 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={tre + 0.25} ate={tro - 0.2} linhas={[{ texto: "DOZE NÚMEROS", size: 84 }, { texto: "MAIS UM", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={tro + 0.25} ate={pro - 0.2} linhas={[{ texto: "TROCOU UM?", size: 90 }, { texto: "A CONTA ACUSA", cor: "verde", size: 86 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={pro + 0.25} ate={lin - 0.2} linhas={[{ texto: "NA PROPOSTA,", size: 86 }, { texto: "NINGUÉM VIGIA", cor: "verde", size: 86 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={lin + 0.25} ate={fal - 0.2} linhas={[{ texto: "CRIE A", size: 92 }, { texto: "ÚLTIMA LINHA", cor: "verde", size: 92 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fal + 0.25} ate={dat - 0.2} linhas={[{ texto: "NÃO FECHOU?", size: 90 }, { texto: "ACHE O ERRO", cor: "verde", size: 90 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={dat + 0.25} ate={nom - 0.2} linhas={[{ texto: "AS DATAS", size: 98 }, { texto: "EM ORDEM", cor: "verde", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={nom + 0.25} ate={fim - 0.2} linhas={[{ texto: "E OS", size: 92 }, { texto: "NOMES", cor: "verde", size: 116 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "O ERRO", size: 100 }, { texto: "SE ENTREGA", cor: "verde", size: 98 }]} top={250} respiro={20} />
    </div>
  );
};
