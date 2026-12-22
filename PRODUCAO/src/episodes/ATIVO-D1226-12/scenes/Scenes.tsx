import React from "react";
import type { Timeline } from "../../types";
import { F } from "../../../theme";
import { A, aa, CamNoir, Figura, Halo, Holofote, Icone, NOIR, Pilula, TituloNoir, ease, luz, prog, type IconeNome } from "../../../estilos/pictograma";

/**
 * ATIVO-D1226-12 — "O dono como comprador" (grade 26/12/2026 · 12h · E SE…? · Pictograma).
 * Sem corte seco: o pictograma do proprietário percorre o próprio prédio como visita (portaria → elevador → corredor → porta)
 * → em cada parada acende o que ele não via mais (lâmpada queimada, porta que range, mancha no teto do banheiro) →
 * o dono acostumado (apagado) × o comprador que vê pela primeira vez → a lista ANTES DA 1ª VISITA ganha os checks.
 * Premissa editorial; situação ilustrativa.
 */
const CHAO = 1180;
type P = { t: number; tl: Timeline };
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>;
const L = "rgba(244,244,242,0.75)";
const Chao: React.FC = () => <line x1={-400} y1={CHAO} x2={1480} y2={CHAO} stroke="rgba(244,244,242,0.3)" strokeWidth={2} strokeDasharray="3 9" />;

const PARADAS: { x: number; nome: string; icone: IconeNome; cue: string }[] = [
  { x: 200, nome: "PORTARIA", icone: "predio", cue: "t_portaria" },
  { x: 430, nome: "ELEVADOR", icone: "documento", cue: "t_elevador" },
  { x: 660, nome: "CORREDOR", icone: "lampada", cue: "p_corredor" },
  { x: 880, nome: "A PORTA", icone: "casa", cue: "t_porta" },
];

/** Elevador em linha. */
const Elevador: React.FC<{ x: number; y: number; p: number }> = ({ x, y, p }) => (
  <g opacity={p} fill="none" stroke={L} strokeWidth={4} strokeLinejoin="round">
    <rect x={x - 60} y={y - 90} width={120} height={180} rx={6} />
    <line x1={x} y1={y - 90} x2={x} y2={y + 90} />
    <path d={`M${x - 14} ${y - 112} l14 -14 l14 14 M${x - 14} ${y - 104} l14 14 l14 -14`} />
  </g>
);
/** Porta que range (ondas). */
const Porta: React.FC<{ x: number; y: number; p: number; range: number; t: number }> = ({ x, y, p, range, t }) => (
  <g opacity={p} fill="none" strokeLinejoin="round">
    <rect x={x - 55} y={y - 100} width={110} height={200} rx={4} stroke={L} strokeWidth={4} />
    <circle cx={x + 32} cy={y + 4} r={6} stroke={L} strokeWidth={4} />
    {[0, 1, 2].map((i) => <path key={i} d={`M${x + 75 + i * 18} ${y - 30} q12 30 0 60`} stroke={NOIR.vermelho} strokeWidth={4} opacity={range * (0.4 + 0.6 * Math.abs(Math.sin(t * 6 + i)))} />)}
  </g>
);

/* ------------------------------------------------------------ 1 · o percurso ------------------------------------------------------------ */
export const Percurso: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = 1 - prog(t, c.v_mora - 0.8, 0.5);
  if (on <= 0.001) return null;
  const cena = luz(t, 0.05, 99, 0.6);
  const anda = prog(t, c.t_portaria - 0.3, c.t_armario - c.t_portaria + 0.4, ease.inOut);
  const xFig = 200 + (880 - 200) * anda;
  const lamp = prog(t, c.p_lampada - 0.15, 0.4);
  const range = prog(t, c.p_range - 0.15, 0.4);
  const mancha = prog(t, c.p_mancha - 0.15, 0.4);
  const linha = prog(t, c.h_visita - 0.3, 0.8, ease.out);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.004} keys={[{ t: 0, s: 1.1, x: 200, y: 20 }, { t: c.h_comprador, s: 1.0, e: ease.inOut }, { t: c.t_porta, s: 1.03, x: -60, e: ease.inOut }, { t: c.p_lampada, s: 1.05, x: 0, y: -20, e: ease.inOut }, { t: c.p_mancha, s: 1.03, x: -80, e: ease.inOut }]}>
        <Svg>
          <Chao />
          <Holofote x={xFig} chao={CHAO} w={420} p={0.65 * cena} />
          {/* o trajeto */}
          <line x1={200} y1={CHAO - 4} x2={200 + 680 * linha} y2={CHAO - 4} stroke={aa(0.55)} strokeWidth={3} strokeDasharray="6 10" />
          {PARADAS.map((p, i) => {
            const k = prog(t, c[p.cue] - 0.25, 0.4) + (i === 0 ? prog(t, c.h_visita - 0.2, 0.4) : 0);
            return <circle key={p.nome} cx={p.x} cy={CHAO - 4} r={10} fill={k > 0.5 ? A.hex : "rgba(244,244,242,0.4)"} opacity={linha} />;
          })}
          <Icone nome="predio" x={200} y={900} r={70} tom="branco" p={prog(t, c.h_visita - 0.2, 0.5)} />
          <Elevador x={430} y={930} p={prog(t, c.t_elevador - 0.25, 0.4)} />
          <Icone nome="lampada" x={660} y={880} r={56} tom={lamp > 0.5 ? "vermelho" : "branco"} p={prog(t, c.t_elevador + 0.3, 0.4)} brilho={lamp > 0.5} t={t} />
          <Porta x={880} y={960} p={prog(t, c.t_porta - 0.25, 0.4)} range={range} t={t} />
          {/* a mancha no teto do banheiro */}
          {mancha > 0.01 ? (
            <g opacity={mancha}>
              <rect x={760} y={560} width={280} height={160} rx={10} fill="rgba(8,8,8,0.92)" stroke={L} strokeWidth={3} />
              <path d="M840 600 q20 -18 46 -4 q30 -8 40 16 q22 10 4 30 q-10 22 -40 12 q-26 14 -44 -6 q-24 -6 -6 -48 Z" fill="none" stroke={NOIR.vermelho} strokeWidth={4} />
              <text x={900} y={704} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={24} fill={NOIR.vermelho}>TETO DO BANHEIRO</text>
            </g>
          ) : null}
          <Figura t={t} x={xFig} y={CHAO} s={0.55} pose={anda > 0.02 && anda < 0.98 ? "andando" : lamp > 0.5 ? "apontando" : "pe"} fase={t * 2.2} tom="luz" p={cena} />
        </Svg>
        <Pilula t={t} at={c.h_proprietario - 0.1} ate={c.t_portaria - 0.3} x={540} y={1080} texto="O PROPRIETÁRIO · COMO VISITA" tom="branco" size={26} />
        {PARADAS.map((p) => <Pilula key={p.nome} t={t} at={c[p.cue] - 0.1} ate={c.p_lampada - 0.3} x={p.x} y={1218} texto={p.nome} tom="branco" size={24} />)}
        <Pilula t={t} at={c.p_lampada - 0.1} ate={c.v_mora - 0.9} x={620} y={745} texto="LÂMPADA QUEIMADA" tom="vermelho" size={26} />
        <Pilula t={t} at={c.p_range - 0.1} ate={c.v_mora - 0.9} x={860} y={810} texto="A PORTA QUE RANGE" tom="vermelho" size={24} />
      </CamNoir>
      <TituloNoir t={t} at={0.05} ate={c.t_portaria - 0.5} linhas={[{ texto: "E SE O DONO", size: 66 }, { texto: "VISITASSE COMO COMPRADOR?", cor: "verde", size: 60 }]} top={290} />
      <TituloNoir t={t} at={c.t_portaria - 0.35} ate={c.p_lampada - 0.4} linhas={[{ texto: "PELO CAMINHO", size: 62 }, { texto: "DE QUEM VISITA", cor: "verde", size: 80 }]} top={290} />
      <TituloNoir t={t} at={c.p_lampada - 0.25} ate={c.v_mora - 0.8} linhas={[{ texto: "O QUE ELE", size: 62 }, { texto: "NÃO VÊ MAIS", cor: "vermelho", size: 88 }]} top={290} />
    </div>
  );
};

/* ------------------------------------------------------------ 2 · a lista antes da 1ª visita ------------------------------------------------------------ */
const ITENS: { texto: string; cue: string }[] = [
  { texto: "LÂMPADA DO CORREDOR", cue: "a_anote" },
  { texto: "PORTA QUE RANGE", cue: "a_resolver" },
  { texto: "MANCHA NO BANHEIRO", cue: "a_visita" },
];
export const Lista: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_mora - 0.8;
  const on = luz(t, ini, c.cta_quer - 0.2, 0.6, 0.45);
  if (on <= 0.001) return null;
  const duo = prog(t, ini + 0.2, 0.6) * (1 - prog(t, c.a_anunciar - 0.4, 0.5));
  const lista = prog(t, c.a_anunciar - 0.3, 0.6, ease.out);
  const fim = prog(t, c.d_dono - 0.3, 0.6);
  const ve = prog(t, c.v_comprador - 0.2, 0.5);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} t0={ini} push={0.005} keys={[{ t: ini, s: 1.08, y: -40 }, { t: c.v_acostumou, s: 1.0, e: ease.inOut }, { t: c.a_anunciar, s: 1.02, y: -10, e: ease.inOut }, { t: c.d_dono, s: 1.0, e: ease.inOut }]}>
        <Svg>
          <Chao />
          {/* o dono acostumado × o comprador que vê pela primeira vez */}
          <g opacity={duo}>
            <Holofote x={300} chao={CHAO} w={380} p={0.25} />
            <Holofote x={780} chao={CHAO} w={420} p={0.7 * ve} cor={A.hex} />
            <Figura t={t} x={300} y={CHAO} s={0.55} pose="pe" tom="apagado" />
            <Figura t={t} x={780} y={CHAO} s={0.55} pose={ve > 0.5 ? "apontando" : "pe"} tom="luz" flip />
            <Halo x={780} y={980} r={240} p={0.25 * ve} cor={A.hex} />
          </g>
          {/* a lista */}
          <g opacity={lista}>
            <Holofote x={540} chao={CHAO} w={900} p={0.6} cor={fim > 0.5 ? A.hex : "#FFFFFF"} />
            {fim > 0.01 ? <Halo x={540} y={860} r={380} p={0.2 * fim} cor={A.hex} /> : null}
            <rect x={200} y={600} width={680} height={460} rx={18} fill="rgba(8,8,8,0.95)" stroke={fim > 0.5 ? A.hex : L} strokeWidth={4} />
            <text x={540} y={668} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={34} fill={NOIR.branco}>ANTES DA 1ª VISITA</text>
            {ITENS.map((it, i) => {
              const k = prog(t, c[it.cue] - 0.15, 0.35);
              const y = 760 + i * 100;
              return (
                <g key={it.texto}>
                  <rect x={250} y={y - 32} width={52} height={52} rx={10} fill={k > 0.5 ? aa(0.2) : "none"} stroke={k > 0.5 ? A.hex : L} strokeWidth={4} />
                  {k > 0.01 ? <path d={`M${262} ${y - 6} l12 12 l22 -26`} fill="none" stroke={A.hex} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" opacity={k} /> : null}
                  <text x={330} y={y + 8} fontFamily={F.sans} fontWeight={800} fontSize={32} fill={k > 0.5 ? A.hex : NOIR.branco}>{it.texto}</text>
                </g>
              );
            })}
          </g>
        </Svg>
        <Pilula t={t} at={c.v_acostumou - 0.1} ate={c.a_anunciar - 0.5} x={300} y={1218} texto="ACOSTUMOU" tom="cinza" size={26} />
        <Pilula t={t} at={c.v_primeira - 0.1} ate={c.a_anunciar - 0.5} x={780} y={1218} texto="PRIMEIRA VEZ" tom="verde" size={26} />
        <Pilula t={t} at={c.a_caminho - 0.1} ate={c.d_dono - 0.3} x={540} y={1120} texto="NO CAMINHO DO CLIENTE" tom="verde" size={26} />
      </CamNoir>
      <TituloNoir t={t} at={ini + 0.2} ate={c.a_anunciar - 0.4} linhas={[{ texto: "QUEM MORA SE ACOSTUMA", size: 58 }, { texto: "QUEM VISITA VÊ TUDO", cor: "verde", size: 70 }]} top={290} />
      <TituloNoir t={t} at={c.a_anunciar - 0.25} ate={c.d_dono - 0.4} linhas={[{ texto: "ANTES DE ANUNCIAR", size: 62 }, { texto: "FAÇA O PERCURSO", cor: "verde", size: 80 }]} top={290} />
      <TituloNoir t={t} at={c.d_dono - 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "O DONO VÊ PRIMEIRO", size: 62 }, { texto: "O COMPRADOR NÃO DESCOBRE", cor: "verde", size: 62 }]} top={290} />
    </div>
  );
};
