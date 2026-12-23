import React from "react";
import type { Timeline } from "../../types";
import { F } from "../../../theme";
import { A, aa, CamNoir, Figura, Halo, Holofote, IconeTraco, NOIR, Pilula, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0104-15 — "A música na mesa" (grade 04/01/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Plano contínuo: quem batuca tem a música acesa em cima da cabeça, o outro só recebe pontos → 120 músicas: aposta metade, acerto três → de volta à
 * mesa: música inteira × batidas → o anúncio com elogios vagos → cada elogio vira um detalhe visível → as notas chegam ao cliente.
 * Fonte: Elizabeth Newton (Stanford, 1990), por Wikipedia e Temple Law. Anúncio ilustrativo.
 */
const CHAO = 1190;
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const L = "rgba(244,244,242,0.75)";
/** Nota musical simples. `d` = colcheia dupla. */
export const Nota: React.FC<{ x: number; y: number; s?: number; cor?: string; d?: boolean; o?: number; rot?: number }> = ({ x, y, s = 1, cor = A.hex, d = false, o = 1, rot = 0 }) => o < 0.01 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o} fill={cor} stroke={cor} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round">
    {d ? <g><path d="M-22 22 V-44 L36 -56 V10" fill="none" /><path d="M-22 -44 L36 -56 V-40 L-22 -28 Z" /><ellipse cx={-34} cy={24} rx={15} ry={11} /><ellipse cx={24} cy={12} rx={15} ry={11} /></g> : <g><path d="M10 24 V-52 q6 24 28 32" fill="none" /><ellipse cx={-2} cy={26} rx={15} ry={11} /></g>}
  </g>
);
/** Pauta com notas: a música inteira na cabeça de quem batuca. */
export const Musica: React.FC<{ x: number; y: number; t: number; p?: number; s?: number; cor?: string }> = ({ x, y, t, p = 1, s = 1, cor = A.hex }) => p < 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={p}>
    <Halo x={0} y={0} r={250} p={0.8} cor={cor} />
    {[0, 1, 2, 3].map((l) => <path key={l} d={`M-190 ${-42 + l * 28 + 9 * Math.sin(t * 2.2)} Q-95 ${-70 + l * 28 - 9 * Math.sin(t * 2.2)} 0 ${-42 + l * 28} T190 ${-42 + l * 28}`} fill="none" stroke={cor} strokeWidth={4} opacity={0.45} />)}
    {[0, 1, 2, 3, 4].map((i) => <Nota key={i} x={-150 + i * 76} y={-6 + 26 * Math.sin(i * 1.9 + 0.5) + 9 * Math.sin(t * 5 + i)} d={i % 2 === 1} s={1.05} cor={cor} />)}
  </g>
);
/** Mesa em linha com a mão que bate e os pontos que chegam ao outro lado. */
const Mesa: React.FC<{ t: number; p?: number; viva?: number }> = ({ t, p = 1, viva = 1 }) => {
  const b = Math.abs(Math.sin(t * 7.2)) * viva;
  return (
    <g opacity={p}>
      <path d={`M270 ${CHAO} V1010 M810 ${CHAO} V1010`} stroke={NOIR.branco} strokeWidth={7} /><path d="M215 1005 H865" stroke={NOIR.branco} strokeWidth={13} strokeLinecap="round" />
      <g transform={`translate(330 ${985 - 34 * b})`}><circle r={17} fill={NOIR.branco} /><path d="M-6 -6 L-86 -42" stroke={NOIR.branco} strokeWidth={17} strokeLinecap="round" /></g>
      {viva > 0.05 ? Array.from({ length: 6 }, (_, i) => { const k = (t * 0.75 + i / 6) % 1; return <circle key={i} cx={390 + 330 * k} cy={968} r={9} fill={L} opacity={viva * Math.sin(Math.PI * k)} />; }) : null}
      {b < 0.25 && viva > 0.5 ? <g stroke={NOIR.branco} strokeWidth={5} strokeLinecap="round"><path d="M292 972 l-16 -14 M368 972 l16 -14" /></g> : null}
    </g>
  );
};
/** 120 músicas em 12×10. */
const Cento: React.FC<{ apos: number; tudo: number; tres: number }> = ({ apos, tudo, tres }) => (
  <g>{Array.from({ length: 120 }, (_, i) => {
    const x = 210 + (i % 12) * 60, y = 640 + Math.floor(i / 12) * 47; const ac = [27, 64, 101].includes(i);
    const meta = i < 60 && apos > (i % 12) / 14 + Math.floor(i / 12) / 40 ? 1 - tudo : 0; const v = ac && tres > ([27, 64, 101].indexOf(i) + 1) * 0.28 ? 1 : 0;
    return <g key={i}>{v ? <circle cx={x} cy={y} r={31} fill={aa(0.25)} /> : null}<circle cx={x} cy={y} r={v ? 20 : 13} fill={v ? A.hex : meta > 0.5 ? NOIR.branco : FUNDO} stroke={v ? A.hex : NOIR.branco} strokeWidth={4} opacity={v || meta > 0.5 ? 1 : 0.3 + 0.35 * tudo * (1 - tres)} /></g>;
  })}</g>
);
/** Linha do anúncio: elogio vago que vira detalhe com ícone. */
const Linha: React.FC<{ y: number; vago?: string; pv?: number; risca?: number; novo: string; icone: "lupa" | "lampada" | "casa"; pn: number }> = ({ y, vago, pv = 0, risca = 0, novo, icone, pn }) => (
  <g transform={`translate(0 ${y})`}>
    {vago && pv > 0.01 ? <g opacity={pv * (1 - prog(pn, 0, 0.5))}><text x={-250} y={14} fontFamily={F.sans} fontWeight={700} fontSize={42} fill={risca > 0.4 ? NOIR.vermelho : NOIR.branco}>{vago}</text>{risca > 0.01 ? <path d={`M-256 2 H${-256 + 512 * risca}`} stroke={NOIR.vermelho} strokeWidth={8} strokeLinecap="round" /> : null}</g> : null}
    {pn > 0.01 ? <g opacity={pn} transform={`translate(${14 * (1 - pn)} 0)`}><g transform="translate(-222 0) scale(1.45)"><IconeTraco nome={icone} cor={A.hex} w={3.4} /></g><text x={-170} y={15} fontFamily={F.sans} fontWeight={800} fontSize={42} fill={A.hex}>{novo}</text></g> : null}
  </g>
);

export const Batucada: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const mesa1 = 1 - prog(t, c.t_stanford - 0.6, 0.45);
  const teste = prog(t, c.t_stanford - 0.35, 0.45) * (1 - prog(t, c.v_inteira - 1.7, 0.4));
  const mesa2 = prog(t, c.v_inteira - 1.45, 0.45) * (1 - prog(t, c.a_anuncio - 0.45, 0.4));
  const ad = prog(t, c.a_anuncio - 0.3, 0.45);
  const m = Math.max(mesa1, mesa2);
  const mus = mesa1 > 0.01 ? prog(t, c.h_famosa - 0.5, 0.4) : prog(t, c.v_inteira - 0.5, 0.4);
  const bat = prog(t, c.v_batidas - 0.4, 0.3);
  const pn = [c.a_padaria, c.a_sol, c.a_quarto].map((a0) => prog(t, a0 - 0.2, 0.35));
  const risca = prog(t, c.a_elogio - 0.35, 0.4);
  const fim = prog(t, c.d_tambem - 0.5, 0.6, ease.out);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[
        { t: 0, s: 1.06, y: 8 },
        { t: c.h_famosa + 0.3, s: 1.0, y: 0, e: ease.inOut },
        { t: c.h_adivinhar, s: 1.04, e: ease.inOut },
        { t: c.t_stanford, s: 1.0, e: ease.inOut },
        { t: c.t_metade + 0.4, s: 1.03, e: ease.inOut },
        { t: c.p_tres + 0.4, s: 1.06, e: ease.inOut },
        { t: c.v_inteira, s: 1.0, e: ease.inOut },
        { t: c.v_batidas, s: 1.05, e: ease.inOut },
        { t: c.a_localizacao, s: 1.0, e: ease.inOut },
        { t: c.a_elogio, s: 1.03, e: ease.inOut },
        { t: c.d_musica, s: 1.0, e: ease.inOut },
      ]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <Holofote x={540} chao={CHAO} w={820} p={0.5} cor={fim > 0.5 ? A.hex : "#FFFFFF"} />
          <line x1={-600} y1={CHAO} x2={1680} y2={CHAO} stroke="rgba(244,244,242,0.3)" strokeWidth={2} strokeDasharray="3 9" />
          {m > 0.01 ? (
            <g opacity={m}>
              <Figura t={t} x={190} y={CHAO} s={1.12} pose="pe" tom="luz" /><Figura t={t} x={890} y={CHAO} s={1.12} pose="pe" tom={bat > 0.5 ? "cinza" : "luz"} />
              <Mesa t={t} />
              <Musica x={300} y={725} t={t} p={mus} s={1.02} />
              {mesa1 > 0.01 ? <text x={890} y={860} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={120} fill={NOIR.branco} opacity={prog(t, c.h_adivinhar - 0.2, 0.25)}>?</text> : null}
              {mesa2 > 0.01 && bat > 0.01 ? <g opacity={bat}>{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={715 + i * 60} cy={760 - 12 * Math.abs(Math.sin(t * 7.2 - i * 0.7))} r={13} fill={NOIR.vermelho} />)}</g> : null}
            </g>
          ) : null}
          {teste > 0.01 ? <g opacity={teste}><Cento apos={prog(t, c.t_apostou - 0.1, 0.9)} tudo={prog(t, c.p_cento - 0.5, 0.35)} tres={prog(t, c.p_tres - 0.3, 0.5)} /></g> : null}
          {ad > 0.01 ? (
            <g opacity={ad}>
              <Halo x={650} y={860} r={440} p={0.45 * fim} cor={A.hex} />
              <g transform={`translate(${690 + 90 * (1 - ad)} 850)`}>
                <rect x={-300} y={-300} width={600} height={620} rx={24} fill={FUNDO} stroke={pn[2] > 0.5 ? A.hex : NOIR.branco} strokeWidth={6} /><rect x={-262} y={-264} width={524} height={210} rx={10} fill="none" stroke={L} strokeWidth={5} />
                <path d="M-70 -72 V-160 L0 -224 L70 -160 V-72 Z M-20 -72 V-126 H20 V-72" fill="none" stroke={pn[2] > 0.5 ? A.hex : NOIR.branco} strokeWidth={6} strokeLinejoin="round" />
                <Linha y={25} vago="Ótima localização" pv={prog(t, c.a_localizacao - 0.35, 0.3)} risca={risca} novo="Padaria na esquina" icone="lupa" pn={pn[0]} />
                <Linha y={125} vago="Planta bem resolvida" pv={prog(t, c.a_resolvida - 0.7, 0.3)} risca={risca} novo="Sol na sala cedo" icone="lampada" pn={pn[1]} />
                <Linha y={225} novo="Longe da rua" icone="casa" pn={pn[2]} />
              </g>
              <Figura t={t} x={215} y={CHAO} s={1.12} pose={fim > 0.5 ? "comemorando" : "celular"} tom={fim > 0.5 ? "verde" : "luz"} />
              <text x={215} y={845} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={104} fill={NOIR.vermelho} opacity={prog(t, c.a_conhece - 0.2, 0.25) * (1 - prog(t, c.a_elogio - 0.3, 0.3))}>?</text>
              {fim > 0.01 ? [0, 1, 2, 3].map((i) => { const k = prog(t, c.d_tambem - 0.6 + i * 0.14, 0.7, ease.out); return <Nota key={i} x={480 - (480 - (110 + i * 72)) * k} y={860 - 150 * Math.sin(Math.PI * 0.5 * k) + 10 * Math.sin(t * 5 + i)} d={i % 2 === 1} s={1.15} o={k} />; }) : null}
            </g>
          ) : null}
        </svg>
        <Pilula t={t} at={c.h_batuque - 0.3} ate={c.h_famosa - 0.3} x={560} y={900} texto="TOC TOC TOC" tom="branco" size={36} />
        <Pilula t={t} at={c.t_metade - 0.2} ate={c.p_cento - 0.6} x={540} y={1150} texto="APOSTA: METADE" tom="branco" size={42} />
        <Pilula t={t} at={c.p_cento - 0.1} ate={c.p_tres - 0.4} x={540} y={1150} texto="120 MÚSICAS" tom="branco" size={42} />
        <Pilula t={t} at={c.p_tres - 0.1} ate={c.v_inteira - 1.75} x={540} y={1150} texto="SÓ 3 RECONHECIDAS" tom="verde" size={42} cheia />
        <Pilula t={t} at={c.v_inteira - 0.2} ate={c.a_anuncio - 0.5} x={290} y={580} texto="NA CABEÇA DELE" tom="verde" size={36} />
        <Pilula t={t} at={c.v_batidas - 0.2} ate={c.a_anuncio - 0.5} x={835} y={640} texto="O QUE CHEGA" tom="vermelho" size={36} />
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={c.t_stanford - 0.65} linhas={[{ texto: "BATUQUE", cor: "verde", size: 96 }, { texto: "UMA MÚSICA", size: 80 }]} top={280} respiro={20} />
      <TituloNoir t={t} at={c.t_stanford - 0.3} ate={c.p_cento - 0.6} linhas={[{ texto: "STANFORD, 1990", size: 80 }, { texto: "O TESTE", cor: "verde", size: 92 }]} top={280} respiro={20} />
      <TituloNoir t={t} at={c.p_cento - 0.35} ate={c.v_inteira - 1.75} linhas={[{ texto: "DE 120 MÚSICAS", size: 76 }, { texto: "SÓ TRÊS", cor: "verde", size: 104 }]} top={280} respiro={20} />
      <TituloNoir t={t} at={c.v_inteira - 1.35} ate={c.a_anuncio - 0.5} linhas={[{ texto: "UM OUVE A MÚSICA", size: 68 }, { texto: "O OUTRO, BATIDAS", cor: "vermelho", size: 72 }]} top={280} respiro={20} />
      <TituloNoir t={t} at={c.a_anuncio - 0.2} ate={c.a_elogio - 0.55} linhas={[{ texto: "SEU ANÚNCIO", size: 80 }, { texto: "TAMBÉM BATUCA", cor: "vermelho", size: 82 }]} top={280} respiro={20} />
      <TituloNoir t={t} at={c.a_elogio - 0.3} ate={c.d_tambem - 0.55} linhas={[{ texto: "TROQUE O ELOGIO", size: 74 }, { texto: "PELO QUE SE VÊ", cor: "verde", size: 84 }]} top={280} respiro={20} />
      <TituloNoir t={t} at={c.d_tambem - 0.3} ate={c.cta_quer - 0.2} linhas={[{ texto: "AGORA ELE OUVE", size: 76 }, { texto: "A MÚSICA", cor: "verde", size: 104 }]} top={280} respiro={20} />
    </div>
  );
};
