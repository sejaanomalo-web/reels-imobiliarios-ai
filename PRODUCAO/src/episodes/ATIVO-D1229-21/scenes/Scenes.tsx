import React from "react";
import type { Timeline } from "../../types";
import { F } from "../../../theme";
import { A, Bolha, CamNoir, Figura, Halo, Holofote, Icone, NOIR, Pilula, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D1229-21 — "O apartamento da varanda verde" (grade 29/12/2026 · 21h · IDEIA QUE MUDA O JOGO · Pictograma).
 * Sem corte seco: o cliente com o celular diante de três casas em linha fina, cada uma com um código (AP 0342, 0517, 0889);
 * ele pergunta GOSTEI DO DA ÁRVORE. QUAL? → os códigos se embaralham e a comparação trava (X vermelho) → virada: cada casa
 * ganha um apelido pelo detalhe que ele notou (DA ÁRVORE, DA VARANDA VERDE, DA JABUTICABEIRA), os ícones acendem e o mesmo
 * nome aparece nas mensagens → com nome, ele escolhe. Códigos e apelidos ilustrativos.
 */
const CHAO = 1180;
type P = { t: number; tl: Timeline };
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>;
const Chao: React.FC = () => <line x1={-600} y1={CHAO} x2={1680} y2={CHAO} stroke="rgba(244,244,242,0.3)" strokeWidth={2} strokeDasharray="3 9" />;
const XS = [220, 540, 860];
const CODIGOS = ["AP 0342", "AP 0517", "AP 0889"];
const APELIDOS = ["DA ÁRVORE", "DA VARANDA", "DA JABUTICABA"];
const Rotulo: React.FC<{ x: number; y: number; texto: string; cor: string; p: number }> = ({ x, y, texto, cor, p }) => (
  <g opacity={p}>
    <rect x={x - 130} y={y - 34} width={260} height={50} rx={25} fill="rgba(8,8,8,0.92)" stroke={cor} strokeWidth={3} />
    <text x={x} y={y + 2} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={26} fill={cor}>{texto}</text>
  </g>
);

/* ------------------------------------------------------------ 1 · os códigos ------------------------------------------------------------ */
export const Codigos: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = 1 - prog(t, c.v_lembra - 0.9, 0.5);
  if (on <= 0.001) return null;
  const cena = luz(t, 0.05, 99, 0.6);
  const mist = prog(t, c.t_misturam - 0.3, 0.8) * (1 - prog(t, c.p_trava - 0.2, 0.4));
  const trava = prog(t, c.p_trava - 0.2, 0.4);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.004} keys={[{ t: 0, s: 1.1, y: 30 }, { t: c.h_qual, s: 1.0, e: ease.inOut }, { t: c.t_codigo, s: 1.04, x: -40, e: ease.inOut }, { t: c.p_nome, s: 1.0, x: 0, e: ease.inOut }, { t: c.v_lembra - 0.9, s: 1.15, y: 40, e: ease.in }]}>
        <Svg>
          <Chao />
          {XS.map((x, i) => (
            <g key={x}>
              <Holofote x={x} chao={CHAO} w={260} p={0.45 * cena} />
              <Icone nome="casa" x={x} y={830} r={70} tom={trava > 0.5 ? "cinza" : "branco"} p={prog(t, c.h_terceira - 0.3 + 0.12 * i, 0.4)} />
              <Rotulo x={x + Math.sin(t * 7 + i * 2) * 40 * mist} y={960 + Math.cos(t * 6 + i) * 20 * mist} texto={CODIGOS[i]} cor={NOIR.branco} p={prog(t, c.t_codigo - 0.2 + 0.1 * i, 0.4)} />
            </g>
          ))}
          <Icone nome="x" x={540} y={680} r={60} tom="vermelho" p={trava} />
          <Figura t={t} x={540} y={CHAO} s={0.42} pose="celular" tom="luz" p={cena} />
        </Svg>
        <Bolha t={t} at={c.h_gostei - 0.3} ate={c.t_codigo - 0.3} x={120} y={640} texto="GOSTEI DO DA ÁRVORE. QUAL?" lado="esq" tom="branco" size={30} />
        <Pilula t={t} at={c.t_casa - 0.1} ate={c.p_nome - 0.3} x={540} y={715} texto="PARA ELE: A CASA DA ÁRVORE" tom="branco" size={26} />
        <Pilula t={t} at={c.p_trava - 0.1} ate={c.v_lembra - 0.6} x={540} y={575} texto="A COMPARAÇÃO TRAVA" tom="vermelho" size={26} />
      </CamNoir>
      <TituloNoir t={t} at={0.05} ate={c.t_codigo - 0.5} linhas={[{ texto: "GOSTEI DAQUELE.", size: 62 }, { texto: "QUAL?", cor: "verde", size: 96 }]} top={290} />
      <TituloNoir t={t} at={c.t_codigo - 0.35} ate={c.p_nome - 0.4} linhas={[{ texto: "VOCÊ: O CÓDIGO", size: 62 }, { texto: "ELE: A ÁRVORE", cor: "verde", size: 80 }]} top={290} />
      <TituloNoir t={t} at={c.p_nome - 0.25} ate={c.v_lembra - 0.9} linhas={[{ texto: "DOIS NOMES,", size: 62 }, { texto: "NENHUMA ESCOLHA", cor: "vermelho", size: 74 }]} top={290} />
    </div>
  );
};

/* ------------------------------------------------------------ 2 · os apelidos ------------------------------------------------------------ */
const ATS = (c: Record<string, number>) => [c.v_detalhe, c.a_varanda, c.a_jabuticabeir];
export const Apelidos: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_lembra - 0.9;
  const on = luz(t, ini, c.cta_quer - 0.2, 0.6, 0.45);
  if (on <= 0.001) return null;
  const cena = prog(t, ini + 0.1, 0.6, ease.out);
  const fim = prog(t, c.d_escolher - 0.3, 0.6);
  const ats = ATS(c);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} t0={ini} push={0.005} keys={[{ t: ini, s: 1.08, y: 30 }, { t: c.v_detalhe, s: 1.0, e: ease.inOut }, { t: c.a_varanda, s: 1.02, e: ease.inOut }, { t: c.d_nome, s: 1.0, e: ease.inOut }]}>
        <Svg>
          <Chao />
          {XS.map((x, i) => {
            const k = prog(t, ats[i] - 0.2, 0.5);
            const esc = i === 0 ? fim : 0;
            return (
              <g key={x}>
                <Holofote x={x} chao={CHAO} w={260} p={0.5 * cena} cor={k > 0.5 ? A.hex : "#FFFFFF"} />
                <Icone nome="casa" x={x} y={830} r={70} tom={k > 0.5 ? "verde" : "branco"} p={cena} />
                <Rotulo x={x} y={960} texto={CODIGOS[i]} cor={NOIR.cinza} p={cena * (1 - k)} />
                <Rotulo x={x} y={960} texto={APELIDOS[i]} cor={A.hex} p={k} />
                {esc > 0.01 ? <Halo x={x} y={860} r={200} p={0.22 * esc} cor={A.hex} /> : null}
              </g>
            );
          })}
          {/* os detalhes que ele notou */}
          <g opacity={prog(t, ats[0] - 0.2, 0.5)} stroke={A.hex} strokeWidth={4} fill="none">
            <line x1={XS[0] + 95} y1={900} x2={XS[0] + 95} y2={840} /><circle cx={XS[0] + 95} cy={815} r={30} />
          </g>
          <g opacity={prog(t, ats[1] - 0.2, 0.5)} stroke={A.hex} strokeWidth={4} fill="none">
            <path d={`M${XS[1] - 50} 850 H${XS[1] + 50} M${XS[1] - 50} 850 V875 M${XS[1]} 850 V875 M${XS[1] + 50} 850 V875`} />
          </g>
          <g opacity={prog(t, ats[2] - 0.2, 0.5)} fill={A.hex}>
            {[0, 1, 2, 3, 4].map((j) => <circle key={j} cx={XS[2] + 80 + (j % 3) * 16} cy={790 + Math.floor(j / 3) * 18} r={7} />)}
          </g>
          <Icone nome="check" x={XS[0]} y={680} r={50} tom="verde" p={fim} />
          <Figura t={t} x={540} y={CHAO} s={0.42} pose={fim > 0.5 ? "comemorando" : "celular"} tom="luz" p={cena} />
        </Svg>
        <Pilula t={t} at={c.a_apelido - 0.1} ate={c.a_mensagens - 0.3} x={540} y={715} texto="O DETALHE QUE ELE NOTOU" tom="branco" size={26} />
        <Pilula t={t} at={c.a_mensagens - 0.1} ate={c.d_nome - 0.3} x={540} y={715} texto="O MESMO NOME NAS MENSAGENS" tom="verde" size={26} />
      </CamNoir>
      <TituloNoir t={t} at={ini + 0.1} ate={c.a_apelido - 0.4} linhas={[{ texto: "ELE LEMBRA", size: 62 }, { texto: "DO DETALHE", cor: "verde", size: 84 }]} top={290} />
      <TituloNoir t={t} at={c.a_apelido - 0.25} ate={c.d_nome - 0.4} linhas={[{ texto: "DÊ A CADA IMÓVEL", size: 60 }, { texto: "UM APELIDO", cor: "verde", size: 84 }]} top={290} />
      <TituloNoir t={t} at={c.d_nome - 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "COM NOME,", size: 62 }, { texto: "ELE ESCOLHE", cor: "verde", size: 84 }]} top={290} />
    </div>
  );
};
