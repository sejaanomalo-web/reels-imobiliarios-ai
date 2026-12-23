import React from "react";
import type { Timeline } from "../../types";
import { F } from "../../../theme";
import { A, aa, CamNoir, Figura, Halo, Holofote, NOIR, Pilula, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0103-12 — "O anúncio vencido" (grade 03/01/2027 · 12h · E SE…? · Pictograma cinematográfico).
 * Plano contínuo: a caixa de leite vira anúncio com VÁLIDO ATÉ → a prateleira: os dias correm e as datas ficam vermelhas → o cliente rola a
 * lista e passa direto → o imóvel acende, o anúncio é que venceu → três conferências (capa, preço, descrição) → foto trocada e data nova.
 * Premissa hipotética; trinta dias é referência prática.
 */
const CHAO = 1190;
type P = { t: number; tl: Timeline };
const L = "rgba(244,244,242,0.75)";
const FUNDO = "rgba(9,9,9,0.97)";
/** Anúncio em linha fina (300×440, centrado). `on` acende foto, preço e descrição; `nova` troca a foto; `cor` da data. */
export const Anuncio: React.FC<{ x: number; y: number; s?: number; p?: number; rot?: number; data?: string; venc?: number; on?: [number, number, number]; nova?: number; validade?: number; foco?: number }> = ({ x, y, s = 1, p = 1, rot = 0, data = "30 DIAS", venc = 0, on = [0, 0, 0], nova = 0, validade = 1, foco = -1 }) => {
  if (p <= 0.01) return null;
  const cd = nova > 0.5 ? A.hex : venc > 0.5 ? NOIR.vermelho : NOIR.branco;
  const cor = (i: number) => (on[i] > 0.5 ? A.hex : foco === i ? NOIR.vermelho : NOIR.branco);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={Math.min(1, p * 1.4)}>
      <rect x={-150} y={-220} width={300} height={440} rx={18} fill={FUNDO} stroke={nova > 0.5 ? A.hex : venc > 0.5 ? NOIR.vermelho : NOIR.branco} strokeWidth={6} />
      <rect x={-124} y={-194} width={248} height={168} rx={8} fill={on[0] > 0.5 ? aa(0.14) : "none"} stroke={cor(0)} strokeWidth={5} />
      <g stroke={cor(0)} strokeWidth={6} fill="none" strokeLinejoin="round" strokeLinecap="round">
        <g opacity={1 - nova}><path d="M-44 -52 V-108 L0 -146 L44 -108 V-52 Z M-12 -52 V-86 H12 V-52" /></g>
        {nova > 0.01 ? <g opacity={nova}><path d="M-96 -48 V-116 L-46 -158 L4 -116 V-48 Z M4 -116 H72 L26 -158 H-46 M72 -116 V-48 H4 M-60 -48 V-86 H-34 V-48" /><circle cx={98} cy={-168} r={15} /></g> : null}
      </g>
      <text x={-120} y={30} fontFamily={F.mono} fontWeight={700} fontSize={48} fill={cor(1)}>R$ •••</text>
      {[0, 1, 2].map((i) => <line key={i} x1={-120} x2={[118, 86, 40][i]} y1={66 + i * 28} y2={66 + i * 28} stroke={cor(2)} strokeWidth={9} strokeLinecap="round" opacity={0.9} />)}
      {validade > 0.01 ? <g opacity={validade} transform={`translate(0 178) scale(${1 + 0.35 * (1 - validade)})`}><rect x={-132} y={-32} width={264} height={60} rx={10} fill={nova > 0.5 ? aa(0.16) : FUNDO} stroke={cd} strokeWidth={5} /><text y={13} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={36} fill={cd}>{data}</text></g> : null}
    </g>
  );
};
/** Caixa de leite em linha fina (topo dobrado), centrada na base. */
export const Leite: React.FC<{ x: number; y: number; s?: number; p?: number; brilho?: number }> = ({ x, y, s = 1, p = 1, brilho = 0 }) => p <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={p}>
    <Halo x={0} y={-160} r={250} p={0.55 * brilho} />
    <path d="M-105 0 V-250 L-60 -335 H60 L105 -250 V0 Z" fill={FUNDO} stroke={NOIR.branco} strokeWidth={6} strokeLinejoin="round" /><path d="M-60 -335 V-375 H60 V-335 M-105 -250 H105 M-60 -335 L-20 -250 M60 -335 L20 -250" fill="none" stroke={NOIR.branco} strokeWidth={5} strokeLinejoin="round" />
    <path d="M0 -205 q-42 56 0 74 q42 -18 0 -74 Z" fill={NOIR.branco} /><rect x={-86} y={-92} width={172} height={62} rx={8} fill="none" stroke={L} strokeWidth={4} /><text y={-49} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={27} fill={NOIR.branco}>VAL. 03/01</text>
  </g>
);

export const Vencido: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const gan = 1 - prog(t, c.t_trinta - 0.35, 0.45);
  const prat = prog(t, c.t_trinta - 0.3, 0.45) * (1 - prog(t, c.p_lista - 1.2, 0.45));
  const lis = prog(t, c.p_lista - 1.0, 0.45) * (1 - prog(t, c.v_bom - 0.75, 0.4));
  const vir = prog(t, c.v_bom - 0.6, 0.45) * (1 - prog(t, c.a_trinta - 0.55, 0.4));
  const met = prog(t, c.a_trinta - 0.4, 0.45);
  const dia = Math.round(1 + 29 * prog(t, c.t_trinta - 0.05, 1.6, ease.inOut));
  const vence = (i: number) => prog(t, c.t_vencido - 0.2 + i * 0.12, 0.12);
  /* a lista: rola, para na foto, no título, e vai embora */
  const rol = 340 * prog(t, c.p_lista - 0.3, 1.6, ease.inOut) + 720 * prog(t, c.p_passa - 0.25, 0.9, ease.in);
  const nova = prog(t, c.d_troque - 0.1, 0.45);
  const data = prog(t, c.d_data - 0.15, 0.3);
  const est = (at: number) => prog(t, at - 0.15, 0.25);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[
        { t: 0, s: 1.05, y: 8 },
        { t: c.h_validade, s: 1.0, y: 0, e: ease.inOut },
        { t: c.h_leite + 0.2, s: 1.04, e: ease.inOut },
        { t: c.t_vencido, s: 1.0, e: ease.inOut },
        { t: c.t_seus + 0.6, s: 1.05, e: ease.inOut },
        { t: c.p_lista, s: 1.0, e: ease.inOut },
        { t: c.p_titulo, s: 1.05, e: ease.inOut },
        { t: c.v_bom, s: 1.0, e: ease.inOut },
        { t: c.v_venceu + 0.6, s: 1.04, e: ease.inOut },
        { t: c.a_tres, s: 1.0, e: ease.inOut },
        { t: c.a_descricao, s: 1.03, e: ease.inOut },
        { t: c.d_data, s: 1.0, e: ease.inOut },
      ]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <Holofote x={540} chao={CHAO} w={820} p={0.5} cor={nova > 0.5 ? A.hex : "#FFFFFF"} />
          <line x1={-600} y1={CHAO} x2={1680} y2={CHAO} stroke="rgba(244,244,242,0.3)" strokeWidth={2} strokeDasharray="3 9" />
          {/* gancho: leite = anúncio */}
          {gan > 0.01 ? (
            <g opacity={gan}>
              <Anuncio x={720} y={880} s={1.32} p={prog(t, -0.4, 0.4)} data="VÁLIDO ATÉ…" validade={prog(t, c.h_validade - 0.25, 0.25)} rot={2 * Math.sin(t * 1.4)} />
              <Leite x={285} y={CHAO} s={1.25} p={prog(t, c.h_leite - 0.6, 0.4, ease.out)} brilho={prog(t, c.h_leite - 0.1, 0.3)} />
            </g>
          ) : null}
          {/* a prateleira */}
          {prat > 0.01 ? (
            <g opacity={prat}>
              {[830, 1150].map((y, l) => <g key={y}><line x1={110} x2={970} y1={y} y2={y} stroke={NOIR.branco} strokeWidth={8} strokeLinecap="round" />{[0, 1, 2, 3].map((k) => { const i = l * 4 + k; const v = vence(i); return <Anuncio key={k} x={210 + k * 220} y={y - 144} s={0.62} data={v > 0.5 ? "VENCIDO" : `DIA ${dia}`} venc={v} p={prog(t, c.t_trinta - 0.3 + i * 0.05, 0.3)} rot={v > 0.5 ? (i % 2 ? 2.5 : -2.5) : 0} />; })}</g>)}
            </g>
          ) : null}
          {/* o cliente rolando a lista */}
          {lis > 0.01 ? (
            <g opacity={lis}>
              <defs><clipPath id="d0103l"><rect x={466} y={560} width={428} height={620} rx={34} /></clipPath></defs>
              <rect x={456} y={550} width={448} height={640} rx={44} fill="rgba(5,5,5,0.97)" stroke={NOIR.branco} strokeWidth={7} />
              <g clipPath="url(#d0103l)">{[0, 1, 2, 3].map((i) => { const meu = i === 1; return <Anuncio key={i} x={680} y={690 + i * 500 - rol - (meu ? 0 : 0)} s={1.04} validade={0} foco={meu ? (t > c.p_titulo - 0.2 && t < c.p_passa - 0.1 ? 1 : t > c.p_foto - 0.3 && t < c.p_titulo - 0.2 ? 0 : -1) : -1} venc={meu && t > c.p_passa - 0.2 ? 1 : 0} />; })}</g>
              <Figura t={t} x={255} y={CHAO} s={1.05} pose="celular" tom="luz" />
              <g transform={`translate(860 ${1010 - 170 * prog(t, c.p_passa - 0.3, 0.5, ease.inOut)})`} opacity={prog(t, c.p_passa - 0.5, 0.2)}><circle r={34} fill="none" stroke={NOIR.branco} strokeWidth={6} /><circle r={16} fill={NOIR.branco} /></g>
            </g>
          ) : null}
          {/* o imóvel continua bom; o anúncio venceu */}
          {vir > 0.01 ? (
            <g opacity={vir}>
              <Halo x={320} y={960} r={330} p={0.75 * prog(t, c.v_bom - 0.3, 0.4)} cor={A.hex} />
              <path d={`M150 ${CHAO} V960 L320 810 L490 960 V${CHAO} Z M278 ${CHAO} V1060 H362 V${CHAO}`} fill={FUNDO} stroke={A.hex} strokeWidth={8} strokeLinejoin="round" /><path d="M196 990 h50 v46 h-50 Z M394 990 h50 v46 h-50 Z" fill={aa(0.35)} stroke={A.hex} strokeWidth={5} />
              <Anuncio x={775} y={905} s={1.2} data={t > c.v_venceu - 0.1 ? "VENCIDO" : "VÁLIDO ATÉ…"} venc={prog(t, c.v_venceu - 0.12, 0.12)} rot={-5 * prog(t, c.v_venceu - 0.12, 0.2)} />
            </g>
          ) : null}
          {/* as três conferências */}
          {met > 0.01 ? (
            <g opacity={met}>
              <Halo x={735} y={860} r={420} p={0.5 * nova} cor={A.hex} />
              <Anuncio x={735} y={870} s={1.42} venc={nova > 0.01 ? 0 : 1} data={data > 0.5 ? "+30 DIAS" : "VENCIDO"} validade={data > 0.01 ? Math.max(0.3, data) : 1} on={[est(c.a_capa), est(c.a_preco), est(c.a_descricao)]} nova={nova} />
              <Figura t={t} x={250} y={CHAO} s={1.05} pose={t > c.d_data - 0.1 ? "comemorando" : t > c.a_tres - 0.3 ? "apontando" : "pe"} tom={nova > 0.5 ? "verde" : "luz"} />
            </g>
          ) : null}
        </svg>
        <Pilula t={t} at={c.t_seus - 0.15} ate={c.p_lista - 1.25} x={540} y={900} texto="QUANTOS SÃO SEUS?" tom="vermelho" size={50} cheia />
        <Pilula t={t} at={c.p_foto - 0.2} ate={c.p_titulo - 0.3} x={265} y={800} texto="JÁ VIU A FOTO" tom="vermelho" size={34} />
        <Pilula t={t} at={c.p_titulo - 0.15} ate={c.p_passa - 0.3} x={265} y={800} texto="JÁ LEU O TÍTULO" tom="vermelho" size={32} />
        <Pilula t={t} at={c.p_passa - 0.1} ate={c.v_bom - 0.75} x={265} y={800} texto="PASSA DIRETO" tom="vermelho" size={36} />
        <Pilula t={t} at={c.v_bom - 0.1} ate={c.a_trinta - 0.6} x={320} y={760} texto="IMÓVEL: BOM" tom="verde" size={38} />
        <Pilula t={t} at={c.a_capa - 0.1} ate={c.cta_quer - 0.3} x={266} y={620} texto="1 · FOTO DE CAPA" tom="verde" size={33} />
        <Pilula t={t} at={c.a_preco - 0.1} ate={c.cta_quer - 0.3} x={266} y={708} texto="2 · PREÇO" tom="verde" size={33} />
        <Pilula t={t} at={c.a_descricao - 0.1} ate={c.cta_quer - 0.3} x={266} y={796} texto="3 · DESCRIÇÃO" tom="verde" size={33} />
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={c.t_trinta - 0.45} linhas={[{ texto: "E SE ANÚNCIO", size: 78 }, { texto: "VENCESSE?", cor: "verde", size: 96 }]} top={280} respiro={20} />
      <TituloNoir t={t} at={c.t_trinta - 0.15} ate={c.p_lista - 1.25} linhas={[{ texto: "30 DIAS", size: 78 }, { texto: "NA PRATELEIRA", cor: "vermelho", size: 82 }]} top={280} respiro={20} />
      <TituloNoir t={t} at={c.p_lista - 0.8} ate={c.v_bom - 0.75} linhas={[{ texto: "QUEM PROCURA", size: 70 }, { texto: "JÁ VIU ESSE", cor: "vermelho", size: 88 }]} top={280} respiro={20} />
      <TituloNoir t={t} at={c.v_bom - 0.4} ate={c.a_trinta - 0.55} linhas={[{ texto: "O QUE VENCEU", size: 74 }, { texto: "FOI O ANÚNCIO", cor: "vermelho", size: 82 }]} top={280} respiro={20} />
      <TituloNoir t={t} at={c.a_trinta - 0.3} ate={c.d_troque - 0.45} linhas={[{ texto: "A CADA 30 DIAS,", size: 72 }, { texto: "3 CONFERÊNCIAS", cor: "verde", size: 78 }]} top={280} respiro={20} />
      <TituloNoir t={t} at={c.d_troque - 0.2} ate={c.cta_quer - 0.2} linhas={[{ texto: "TROQUE E PONHA", size: 70 }, { texto: "DATA NOVA", cor: "verde", size: 98 }]} top={280} respiro={20} />
    </div>
  );
};
