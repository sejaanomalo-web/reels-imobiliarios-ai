import React from "react";
import type { Timeline } from "../../types";
import { F } from "../../../theme";
import { A, aa, CamNoir, Celular, Figura, Halo, Holofote, NOIR, Pilula, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D1227-12 — "E se o cliente lesse a sua ficha?" (grade 27/12/2026 · 12h · E SE…? · Pictograma).
 * Sem corte seco: o pictograma do cliente abre o celular e a luz da tela vira a ficha dele → os rótulos acendem em vermelho
 * (INDECISO, ENROLADO, SÓ OLHA) → "sobre o quê? por quê?" → os rótulos se apagam e cada linha é reescrita em verde com a
 * frase do cliente (3 quartos perto da escola, vender o atual, decide com a esposa no sábado) → halo verde na ficha.
 * Premissa hipotética; cliente e dados ilustrativos.
 */
const CHAO = 1180;
type P = { t: number; tl: Timeline };
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>;
const L = "rgba(244,244,242,0.75)";
const Chao: React.FC = () => <line x1={-400} y1={CHAO} x2={1480} y2={CHAO} stroke="rgba(244,244,242,0.3)" strokeWidth={2} strokeDasharray="3 9" />;

/* ------------------------------------------------------------ 1 · o cliente abre a ficha ------------------------------------------------------------ */
export const Abre: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = 1 - prog(t, c.t_indeciso - 0.7, 0.5);
  if (on <= 0.001) return null;
  const cena = luz(t, 0.05, 99, 0.6);
  const tela = prog(t, c.h_cadastro - 0.2, 0.5);
  const le = prog(t, c.h_lesse - 0.2, 0.5);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.004} keys={[{ t: 0, s: 1.0 }, { t: c.h_lesse, s: 1.12, y: 80, e: ease.inOut }, { t: c.t_indeciso - 0.6, s: 1.35, y: 220, e: ease.in }]}>
        <Svg>
          <Chao />
          <Holofote x={540} chao={CHAO} w={520} p={0.7 * cena} />
          <Halo x={540} y={900} r={300} p={0.3 * tela} />
          <Figura t={t} x={540} y={CHAO} s={0.66} pose="pe" tom="luz" p={cena} item="celular" />
          <g opacity={tela}>
            <Celular x={760} y={760} w={190} h={330} brilho={le}>
              {[0, 1, 2].map((i) => <rect key={i} x={26} y={70 + i * 70} width={138 - i * 20} height={22} rx={8} fill={le > 0.5 ? NOIR.vermelho : "rgba(244,244,242,0.4)"} opacity={0.4 + 0.6 * le} />)}
            </Celular>
          </g>
        </Svg>
        <Pilula t={t} at={c.h_cadastro - 0.1} ate={c.t_indeciso - 0.8} x={760} y={980} texto="O SEU CADASTRO" tom="branco" size={26} />
      </CamNoir>
      <TituloNoir t={t} at={0.05} ate={c.t_indeciso - 0.7} linhas={[{ texto: "E SE O CLIENTE", size: 70 }, { texto: "LESSE A SUA FICHA?", cor: "verde", size: 70 }]} top={290} />
    </div>
  );
};

/* ------------------------------------------------------------ 2 · a ficha ------------------------------------------------------------ */
const LINHAS: { rot: string; frase: string; cueRot: string; cueFrase: string }[] = [
  { rot: "INDECISO", frase: "3 QUARTOS PERTO DA ESCOLA", cueRot: "t_indeciso", cueFrase: "a_escola" },
  { rot: "ENROLADO", frase: "ESPERA VENDER O ATUAL", cueRot: "t_enrolado", cueFrase: "a_espera" },
  { rot: "SÓ OLHA", frase: "DECIDE COM A ESPOSA · SÁBADO", cueRot: "t_olha", cueFrase: "a_sabado" },
];
const FX = 150, FW = 780, FY = 560, FH = 560;
export const Ficha: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.t_indeciso - 0.8;
  const on = luz(t, ini, c.cta_quer - 0.2, 0.6, 0.45);
  if (on <= 0.001) return null;
  const abre = prog(t, ini, 0.7, ease.out);
  const apaga = prog(t, c.v_anotacao - 0.2, 0.6);
  const fim = prog(t, c.d_escreva - 0.3, 0.6);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} t0={ini} push={0.005} keys={[{ t: ini, s: 1.12, y: 60 }, { t: c.t_enrolado, s: 1.0, y: 0, e: ease.inOut }, { t: c.p_nenhuma, s: 1.04, y: -20, e: ease.inOut }, { t: c.a_troque, s: 1.0, y: 0, e: ease.inOut }, { t: c.d_escreva, s: 1.03, e: ease.inOut }]}>
        <Svg>
          <Holofote x={540} chao={CHAO + 40} w={900} p={0.55 * abre} cor={fim > 0.5 ? A.hex : "#FFFFFF"} />
          {fim > 0.01 ? <Halo x={540} y={FY + FH / 2} r={420} p={0.22 * fim} cor={A.hex} /> : null}
          <g opacity={abre} transform={`translate(540 ${FY + FH / 2}) scale(${0.85 + 0.15 * abre}) translate(-540 ${-(FY + FH / 2)})`}>
            <rect x={FX} y={FY} width={FW} height={FH} rx={20} fill="rgba(8,8,8,0.95)" stroke={fim > 0.5 ? A.hex : L} strokeWidth={4} />
            <circle cx={FX + 70} cy={FY + 70} r={30} fill="none" stroke={L} strokeWidth={4} />
            <text x={FX + 124} y={FY + 82} fontFamily={F.sans} fontWeight={800} fontSize={34} fill={NOIR.branco}>FICHA DO CLIENTE</text>
            <line x1={FX + 40} y1={FY + 130} x2={FX + FW - 40} y2={FY + 130} stroke="rgba(244,244,242,0.3)" strokeWidth={2} />
            {LINHAS.map((l, i) => {
              const kr = prog(t, c[l.cueRot] - 0.15, 0.35) * (1 - apaga);
              const kf = prog(t, c[l.cueFrase] - 0.15, 0.4);
              const y = FY + 230 + i * 120;
              return (
                <g key={l.rot}>
                  <rect x={FX + 40} y={y - 46} width={FW - 80} height={80} rx={12} fill={kf > 0.5 ? aa(0.12) : "none"} stroke={kf > 0.5 ? A.hex : kr > 0.5 ? NOIR.vermelho : "rgba(244,244,242,0.25)"} strokeWidth={3} />
                  <text x={540} y={y + 10} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={44} fill={NOIR.vermelho} opacity={kr} style={{ textDecoration: apaga > 0.3 ? "line-through" : "none" }}>{l.rot}</text>
                  <text x={540} y={y + 8} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={34} fill={A.hex} opacity={kf}>{l.frase}</text>
                </g>
              );
            })}
          </g>
        </Svg>
        <Pilula t={t} at={c.t_pressa - 0.1} ate={c.p_nenhuma - 0.3} x={540} y={1180} texto="ESCRITO NA PRESSA" tom="cinza" size={26} />
        <Pilula t={t} at={c.p_nenhuma - 0.1} ate={c.v_anotacao - 0.3} x={330} y={1180} texto="SOBRE O QUÊ?" tom="vermelho" size={28} />
        <Pilula t={t} at={c.p_ligacao - 0.1} ate={c.v_anotacao - 0.3} x={750} y={1180} texto="POR QUÊ?" tom="vermelho" size={28} />
        <Pilula t={t} at={c.v_disse - 0.1} ate={c.a_escola - 0.3} x={540} y={1180} texto="O QUE O CLIENTE DISSE" tom="verde" size={28} />
        <Pilula t={t} at={c.d_ler - 0.1} ate={c.cta_quer - 0.2} x={540} y={1180} texto="ÚTIL PARA A PRÓXIMA LIGAÇÃO" tom="verde" size={26} />
      </CamNoir>
      <TituloNoir t={t} at={ini + 0.1} ate={c.p_nenhuma - 0.4} linhas={[{ texto: "O QUE ELE", size: 64 }, { texto: "ENCONTRARIA", cor: "vermelho", size: 84 }]} top={290} />
      <TituloNoir t={t} at={c.p_nenhuma - 0.25} ate={c.v_anotacao - 0.4} linhas={[{ texto: "NÃO AJUDA", cor: "vermelho", size: 84 }, { texto: "NA PRÓXIMA LIGAÇÃO", size: 58 }]} top={290} />
      <TituloNoir t={t} at={c.v_anotacao - 0.25} ate={c.d_escreva - 0.4} linhas={[{ texto: "TROQUE O RÓTULO", size: 62 }, { texto: "PELA FRASE DELE", cor: "verde", size: 76 }]} top={290} />
      <TituloNoir t={t} at={c.d_escreva - 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "ESCREVA COMO SE", size: 62 }, { texto: "ELE FOSSE LER", cor: "verde", size: 80 }]} top={290} />
    </div>
  );
};
