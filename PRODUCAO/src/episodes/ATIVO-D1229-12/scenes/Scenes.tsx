import React from "react";
import type { Timeline } from "../../types";
import { F } from "../../../theme";
import { A, aa, Bolha, CamNoir, Figura, Halo, Holofote, Icone, NOIR, Pilula, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D1229-12 — "E se o anúncio dissesse por quê?" (grade 29/12/2026 · 12h · E SE…? · Pictograma).
 * Sem corte seco: o comprador diante de uma casa em linha fina com a placa À VENDA pergunta POR QUE ESTÃO VENDENDO? → sem
 * resposta, ícones de suspeita acendem em vermelho em volta da casa (barulho, infiltração, cadeado) → a placa ganha a linha
 * MUDANÇA DE CIDADE e a suspeita apaga → travelling até o corretor e o proprietário: o cartão mostra PRESSA e APERTO riscados
 * (nem todo motivo vai no anúncio) e depois a RESPOSTA COMBINADA em verde. Premissa hipotética; casa e textos ilustrativos.
 */
const CHAO = 1180;
type P = { t: number; tl: Timeline };
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>;
const L = "rgba(244,244,242,0.75)";
const Chao: React.FC = () => <line x1={-600} y1={CHAO} x2={1680} y2={CHAO} stroke="rgba(244,244,242,0.3)" strokeWidth={2} strokeDasharray="3 9" />;
const CASA = 760;

/* ------------------------------------------------------------ 1 · a suspeita ------------------------------------------------------------ */
export const Suspeita: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = 1 - prog(t, c.v_motivo - 0.9, 0.5);
  if (on <= 0.001) return null;
  const cena = luz(t, 0.05, 99, 0.6);
  const placa = prog(t, c.h_anuncio - 0.3, 0.5);
  const some = prog(t, c.p_suspeita - 0.3, 0.6);
  const s1 = prog(t, c.t_vizinho - 0.2, 0.4) * (1 - some);
  const s2 = prog(t, c.t_infiltracao - 0.2, 0.4) * (1 - some);
  const s3 = prog(t, c.t_escondida - 0.2, 0.4) * (1 - some);
  const linha = prog(t, c.p_cidade - 0.2, 0.5);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.004} keys={[{ t: 0, s: 1.1, x: -40, y: 20 }, { t: c.h_vendendo, s: 1.0, e: ease.inOut }, { t: c.t_imagina, s: 1.06, x: -60, e: ease.inOut }, { t: c.p_linha, s: 1.04, x: 40, e: ease.inOut }, { t: c.v_motivo - 0.9, s: 1.2, x: 200, y: 40, e: ease.in }]}>
        <Svg>
          <Chao />
          <Holofote x={CASA} chao={CHAO} w={420} p={0.55 * cena} cor={some > 0.5 ? A.hex : "#FFFFFF"} />
          {/* a casa em linha fina */}
          <g opacity={cena} fill="none" stroke={NOIR.branco} strokeWidth={4} strokeLinejoin="round">
            <path d={`M${CASA - 140} ${CHAO} V${CHAO - 190} L${CASA} ${CHAO - 300} L${CASA + 140} ${CHAO - 190} V${CHAO}`} />
            <rect x={CASA - 40} y={CHAO - 110} width={80} height={110} />
            <rect x={CASA - 110} y={CHAO - 160} width={50} height={50} />
            <rect x={CASA + 60} y={CHAO - 160} width={50} height={50} />
          </g>
          {/* a placa do anúncio */}
          <g opacity={placa}>
            <line x1={520} y1={CHAO} x2={520} y2={1010} stroke={L} strokeWidth={4} />
            <rect x={370} y={850} width={300} height={linha > 0.01 ? 160 : 110} rx={10} fill="rgba(8,8,8,0.92)" stroke={NOIR.branco} strokeWidth={4} />
            <text x={520} y={912} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={40} fill={NOIR.branco}>À VENDA</text>
            <text x={520} y={970} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={26} fill={A.hex} opacity={linha}>MUDANÇA DE CIDADE</text>
          </g>
          {/* a suspeita em volta da casa */}
          <Icone nome="audio" x={CASA - 120} y={800} r={46} tom="vermelho" p={s1} />
          <Icone nome="alerta" x={CASA + 100} y={790} r={46} tom="vermelho" p={s2} />
          <Icone nome="cadeado" x={CASA} y={700} r={46} tom="vermelho" p={s3} />
          <Figura t={t} x={200} y={CHAO} s={0.55} pose={t > c.h_dono && t < c.t_comprador ? "apontando" : "pe"} tom="luz" p={cena} />
          {some > 0.01 ? <Halo x={CASA} y={1000} r={260} p={0.18 * some} cor={A.hex} /> : null}
        </Svg>
        <Bolha t={t} at={c.h_dono - 0.3} ate={c.t_imagina - 0.3} x={150} y={720} texto="POR QUE ESTÃO VENDENDO?" lado="esq" tom="branco" size={30} />
        <Pilula t={t} at={c.t_vizinho - 0.1} ate={c.t_infiltracao - 0.2} x={540} y={1150} texto="VIZINHO BARULHENTO?" tom="vermelho" size={26} />
        <Pilula t={t} at={c.t_infiltracao - 0.1} ate={c.t_escondida - 0.2} x={540} y={1150} texto="INFILTRAÇÃO?" tom="vermelho" size={26} />
        <Pilula t={t} at={c.t_escondida - 0.1} ate={c.p_linha - 0.3} x={540} y={1150} texto="ALGO ESCONDIDO?" tom="vermelho" size={26} />
        <Pilula t={t} at={c.p_familia - 0.1} ate={c.v_motivo - 0.6} x={540} y={1150} texto="OU: A FAMÍLIA CRESCEU" tom="verde" size={26} />
      </CamNoir>
      <TituloNoir t={t} at={0.05} ate={c.t_comprador - 0.5} linhas={[{ texto: "E SE O ANÚNCIO", size: 64 }, { texto: "DISSESSE POR QUÊ?", cor: "verde", size: 72 }]} top={290} />
      <TituloNoir t={t} at={c.t_comprador - 0.35} ate={c.p_linha - 0.4} linhas={[{ texto: "SEM RESPOSTA,", size: 62 }, { texto: "ELE IMAGINA", cor: "vermelho", size: 80 }]} top={290} />
      <TituloNoir t={t} at={c.p_linha - 0.25} ate={c.v_motivo - 0.9} linhas={[{ texto: "UMA LINHA", size: 62 }, { texto: "TIRA A SUSPEITA", cor: "verde", size: 76 }]} top={290} />
    </div>
  );
};

/* ------------------------------------------------------------ 2 · a resposta combinada ------------------------------------------------------------ */
export const Combinado: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_motivo - 0.9;
  const on = luz(t, ini, c.cta_quer - 0.2, 0.6, 0.45);
  if (on <= 0.001) return null;
  const cena = prog(t, ini + 0.1, 0.6, ease.out);
  const ruim = prog(t, c.v_pressa - 0.2, 0.4) * (1 - prog(t, c.a_combine - 0.3, 0.4));
  const risca = prog(t, c.v_enfraquecem - 0.2, 0.5);
  const bom = prog(t, c.a_combine - 0.2, 0.5);
  const resp = prog(t, c.a_verdadeira - 0.2, 0.5);
  const fim = prog(t, c.d_confianca - 0.3, 0.6);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} t0={ini} push={0.005} keys={[{ t: ini, s: 1.08, y: 30 }, { t: c.v_pressa, s: 1.0, e: ease.inOut }, { t: c.a_combine, s: 1.04, x: -30, e: ease.inOut }, { t: c.d_pronta, s: 1.0, x: 0, e: ease.inOut }]}>
        <Svg>
          <Chao />
          <Holofote x={220} chao={CHAO} w={360} p={0.6 * cena} cor={bom > 0.5 ? A.hex : "#FFFFFF"} />
          <Holofote x={860} chao={CHAO} w={360} p={0.6 * cena} cor={fim > 0.5 ? A.hex : "#FFFFFF"} />
          {/* o cartão no meio */}
          <g opacity={cena}>
            <rect x={340} y={760} width={400} height={300} rx={14} fill="rgba(8,8,8,0.92)" stroke={bom > 0.5 ? A.hex : NOIR.branco} strokeWidth={4} />
            <g opacity={ruim}>
              <text x={540} y={830} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={28} fill={NOIR.cinza}>NO ANÚNCIO?</text>
              <text x={540} y={910} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={36} fill={NOIR.vermelho}>PRESSA</text>
              <text x={540} y={980} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={36} fill={NOIR.vermelho}>APERTO</text>
              <line x1={430} y1={898} x2={430 + 220 * risca} y2={898} stroke={NOIR.vermelho} strokeWidth={6} />
              <line x1={430} y1={968} x2={430 + 220 * risca} y2={968} stroke={NOIR.vermelho} strokeWidth={6} />
            </g>
            <g opacity={bom}>
              <text x={540} y={830} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={28} fill={A.hex}>RESPOSTA COMBINADA</text>
              <line x1={380} y1={860} x2={700} y2={860} stroke={L} strokeWidth={2} />
              <text x={540} y={940} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={32} fill={NOIR.branco} opacity={resp}>VERDADEIRA</text>
              <text x={540} y={1000} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={32} fill={NOIR.branco} opacity={resp}>E CURTA</text>
            </g>
          </g>
          <Figura t={t} x={220} y={CHAO} s={0.55} pose={bom > 0.5 && resp < 0.5 ? "apontando" : "pe"} tom="luz" p={cena} />
          <Figura t={t} x={860} y={CHAO} s={0.55} pose="pe" tom="luz" p={cena} flip />
          {fim > 0.01 ? <Halo x={540} y={950} r={340} p={0.18 * fim} cor={A.hex} /> : null}
          {fim > 0.01 ? <rect x={340} y={760} width={400} height={300} rx={14} fill="none" stroke={aa(0.4 * fim)} strokeWidth={14} style={{ filter: "blur(8px)" }} /> : null}
        </Svg>
        <Pilula t={t} at={c.a_proprietario - 0.1} ate={c.d_pronta - 0.3} x={540} y={1150} texto="CORRETOR + PROPRIETÁRIO" tom="branco" size={26} />
        <Bolha t={t} at={c.a_vendendo - 0.3} ate={c.cta_quer - 0.2} x={860} y={720} texto="POR QUE ESTÃO VENDENDO?" lado="dir" tom="verde" size={30} />
      </CamNoir>
      <TituloNoir t={t} at={ini + 0.1} ate={c.a_primeira - 0.4} linhas={[{ texto: "NEM TODO MOTIVO", size: 62 }, { texto: "VAI NO ANÚNCIO", cor: "vermelho", size: 76 }]} top={290} />
      <TituloNoir t={t} at={c.a_primeira - 0.25} ate={c.d_pronta - 0.4} linhas={[{ texto: "ANTES DA VISITA", size: 62 }, { texto: "COMBINE A RESPOSTA", cor: "verde", size: 70 }]} top={290} />
      <TituloNoir t={t} at={c.d_pronta - 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "RESPOSTA PRONTA", size: 62 }, { texto: "VIRA CONFIANÇA", cor: "verde", size: 78 }]} top={290} />
    </div>
  );
};
