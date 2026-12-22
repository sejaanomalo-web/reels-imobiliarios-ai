import React from "react";
import type { Timeline } from "../../types";
import { F } from "../../../theme";
import { A, aa, Bolha, CamNoir, Figura, Halo, Holofote, Icone, NOIR, Pilula, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D1228-15 — "O desfile das três" (grade 28/12/2026 · 15h · FORA DA BOLHA · Pictograma).
 * Sem corte seco: num parque genérico em linha fina, o visitante pergunta A QUE HORAS É O DESFILE DAS 3? e o relógio marca
 * 3:00 → travelling pela rua do desfile: o carro alegórico sai às 3:00 e chega ao ponto do visitante às 3:20 → "3 HORAS" está
 * certo e não ajuda → virada: o mesmo pictograma diante de um prédio pergunta É SILENCIOSO? (bolha: trabalhar de casa) e
 * É PERTO DA ESCOLA? (bolha: o filho vai sozinho) → a pergunta do corretor em verde: O QUE TE PREOCUPA NISSO?
 * Fontes: Theme Park Insider (2021) e MousePlanet. Parque genérico, sem marca nem personagens.
 */
const CHAO = 1180;
type P = { t: number; tl: Timeline };
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>;
const L = "rgba(244,244,242,0.75)";
const Chao: React.FC = () => <line x1={-600} y1={CHAO} x2={1680} y2={CHAO} stroke="rgba(244,244,242,0.3)" strokeWidth={2} strokeDasharray="3 9" />;
const VIS = 820;

/** Relógio fixo em linha fina com o horário dado. */
const Hora: React.FC<{ x: number; y: number; r?: number; min: number; texto: string; verde?: boolean; p?: number }> = ({ x, y, r = 80, min, texto, verde = false, p = 1 }) => {
  const cor = verde ? A.hex : NOIR.branco;
  const am = (min / 60) * Math.PI * 2 - Math.PI / 2;
  const ah = ((3 + min / 60) / 12) * Math.PI * 2 - Math.PI / 2;
  return (
    <g opacity={p}>
      <circle cx={x} cy={y} r={r} fill="rgba(8,8,8,0.92)" stroke={cor} strokeWidth={4} />
      <line x1={x} y1={y} x2={x + Math.cos(ah) * r * 0.5} y2={y + Math.sin(ah) * r * 0.5} stroke={cor} strokeWidth={6} strokeLinecap="round" />
      <line x1={x} y1={y} x2={x + Math.cos(am) * r * 0.78} y2={y + Math.sin(am) * r * 0.78} stroke={cor} strokeWidth={4} strokeLinecap="round" />
      <text x={x} y={y + r + 46} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={36} fill={cor}>{texto}</text>
    </g>
  );
};

/* ------------------------------------------------------------ 1 · o desfile ------------------------------------------------------------ */
export const Desfile: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = 1 - prog(t, c.v_imovel - 0.9, 0.5);
  if (on <= 0.001) return null;
  const cena = luz(t, 0.05, 99, 0.6);
  const rua = prog(t, c.t_comeca - 0.3, 0.6);
  const carro = prog(t, c.t_passa - 0.3, c.t_esta - c.t_passa + 0.6, ease.inOut);
  const cx = 160 + (VIS - 160) * carro;
  const inutil = prog(t, c.p_ajuda - 0.2, 0.5);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.004} keys={[{ t: 0, s: 1.12, x: 120, y: 20 }, { t: c.h_desfile, s: 1.0, e: ease.inOut }, { t: c.t_comeca, s: 1.0, x: -40, e: ease.inOut }, { t: c.t_esta, s: 1.06, x: 60, e: ease.inOut }, { t: c.v_imovel - 0.9, s: 1.25, x: -220, y: 40, e: ease.in }]}>
        <Svg>
          <Chao />
          <Holofote x={VIS} chao={CHAO} w={380} p={0.6 * cena} cor={carro > 0.98 ? A.hex : "#FFFFFF"} />
          {/* a rua do desfile */}
          <g opacity={rua}>
            <line x1={160} y1={CHAO + 40} x2={VIS} y2={CHAO + 40} stroke={L} strokeWidth={4} strokeDasharray="12 10" />
            <circle cx={160} cy={CHAO + 40} r={12} fill={NOIR.branco} />
            <text x={160} y={CHAO - 170} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={28} fill={NOIR.cinza}>SAÍDA</text>
          </g>
          {/* o carro alegórico genérico */}
          <g opacity={rua} transform={`translate(${cx} ${CHAO - 10})`}>
            <rect x={-70} y={-80} width={140} height={70} rx={14} fill="none" stroke={NOIR.branco} strokeWidth={4} />
            <path d="M-50 -80 L-30 -130 L0 -100 L30 -140 L50 -80" fill="none" stroke={NOIR.branco} strokeWidth={4} strokeLinejoin="round" />
            <circle cx={-40} cy={-4} r={12} fill="none" stroke={NOIR.branco} strokeWidth={4} />
            <circle cx={40} cy={-4} r={12} fill="none" stroke={NOIR.branco} strokeWidth={4} />
          </g>
          <Figura t={t} x={VIS} y={CHAO} s={0.55} pose={t > c.h_pergunta && t < c.t_boba ? "apontando" : "pe"} tom="luz" p={cena} flip />
          <Hora x={300} y={760} min={0} texto="3:00 · SAI" p={prog(t, c.h_tres - 0.2, 0.4) * (1 - inutil * 0.5)} />
          <Hora x={780} y={760} min={20} texto="3:20 · PASSA AQUI" verde p={prog(t, c.t_ali - 0.2, 0.4)} />
          {carro > 0.98 ? <Halo x={VIS} y={1000} r={240} p={0.2} cor={A.hex} /> : null}
        </Svg>
        <Bolha t={t} at={c.h_desfile - 0.3} ate={c.t_sabe - 0.3} x={VIS} y={940} texto="A QUE HORAS É O DESFILE DAS 3?" lado="dir" tom="branco" size={30} />
        <Pilula t={t} at={c.h_piada - 0.1} ate={c.t_boba - 0.3} x={540} y={1218} texto="PIADA ENTRE FUNCIONÁRIOS" tom="cinza" size={26} />
        <Pilula t={t} at={c.p_certo - 0.1} ate={c.v_imovel - 0.5} x={300} y={1218} texto="“ÀS 3”: CERTO" tom="branco" size={26} />
        <Pilula t={t} at={c.p_nada - 0.15} ate={c.v_imovel - 0.5} x={760} y={1218} texto="NÃO AJUDA" tom="vermelho" size={26} />
      </CamNoir>
      <TituloNoir t={t} at={0.05} ate={c.t_boba - 0.5} linhas={[{ texto: "A QUE HORAS É", size: 64 }, { texto: "O DESFILE DAS 3?", cor: "verde", size: 74 }]} top={290} />
      <TituloNoir t={t} at={c.t_boba - 0.35} ate={c.p_responder - 0.4} linhas={[{ texto: "ELE QUER SABER", size: 62 }, { texto: "QUANDO PASSA ALI", cor: "verde", size: 76 }]} top={290} />
      <TituloNoir t={t} at={c.p_responder - 0.25} ate={c.v_imovel - 0.9} linhas={[{ texto: "RESPOSTA CERTA", size: 62 }, { texto: "QUE NÃO AJUDA", cor: "vermelho", size: 78 }]} top={290} />
    </div>
  );
};

/* ------------------------------------------------------------ 2 · no imóvel ------------------------------------------------------------ */
export const Imovel: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_imovel - 0.9;
  const on = luz(t, ini, c.cta_quer - 0.2, 0.6, 0.45);
  if (on <= 0.001) return null;
  const pred = prog(t, ini + 0.1, 0.6, ease.out);
  const pens1 = prog(t, c.a_trabalhar - 0.2, 0.5) * (1 - prog(t, c.a_escola - 0.4, 0.4));
  const pens2 = prog(t, c.a_filho - 0.2, 0.5) * (1 - prog(t, c.a_responder - 0.4, 0.4));
  const preoc = prog(t, c.a_preocupa - 0.3, 0.5);
  const fim = prog(t, c.d_resposta - 0.3, 0.6);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} t0={ini} push={0.005} keys={[{ t: ini, s: 1.08, y: 30 }, { t: c.v_pergunta, s: 1.0, e: ease.inOut }, { t: c.a_silencioso, s: 1.04, x: 40, e: ease.inOut }, { t: c.a_responder, s: 1.0, x: 0, e: ease.inOut }]}>
        <Svg>
          <Chao />
          <Holofote x={300} chao={CHAO} w={380} p={0.6 * pred} cor={fim > 0.5 ? A.hex : "#FFFFFF"} />
          <Holofote x={780} chao={CHAO} w={380} p={0.6 * pred} cor={preoc > 0.5 ? A.hex : "#FFFFFF"} />
          <Icone nome="predio" x={540} y={1060} r={70} tom="branco" p={pred} />
          {/* as bolhas de pensamento do cliente */}
          <g opacity={pens1}>
            <circle cx={340} cy={980} r={10} fill={L} /><circle cx={360} cy={940} r={14} fill={L} />
            <circle cx={380} cy={830} r={86} fill="rgba(8,8,8,0.92)" stroke={L} strokeWidth={4} />
            <rect x={340} y={800} width={80} height={52} rx={6} fill="none" stroke={NOIR.branco} strokeWidth={4} />
            <path d="M326 860 H434" stroke={NOIR.branco} strokeWidth={5} />
          </g>
          <g opacity={pens2}>
            <circle cx={340} cy={980} r={10} fill={L} /><circle cx={360} cy={940} r={14} fill={L} />
            <circle cx={380} cy={830} r={86} fill="rgba(8,8,8,0.92)" stroke={L} strokeWidth={4} />
            <circle cx={380} cy={800} r={14} fill="none" stroke={NOIR.branco} strokeWidth={4} />
            <path d="M362 870 C362 830 398 830 398 870" fill="none" stroke={NOIR.branco} strokeWidth={4} />
            <path d="M410 846 H450 M440 836 L450 846 L440 856" fill="none" stroke={NOIR.branco} strokeWidth={4} />
          </g>
          <Figura t={t} x={300} y={CHAO} s={0.55} pose="pe" tom="luz" p={pred} />
          <Figura t={t} x={780} y={CHAO} s={0.55} pose={preoc > 0.5 && fim < 0.5 ? "apontando" : "pe"} tom="luz" p={pred} flip />
          {fim > 0.01 ? <Halo x={540} y={980} r={340} p={0.18 * fim} cor={A.hex} /> : null}
          {fim > 0.01 ? <line x1={340} y1={900} x2={740} y2={900} stroke={A.hex} strokeWidth={4} strokeDasharray="10 10" opacity={fim} /> : null}
          {fim > 0.01 ? <line x1={340} y1={900} x2={740} y2={900} stroke={aa(0.4 * fim)} strokeWidth={14} style={{ filter: "blur(8px)" }} /> : null}
        </Svg>
        <Bolha t={t} at={c.a_silencioso - 0.2} ate={c.a_escola - 0.4} x={250} y={690} texto="É SILENCIOSO?" lado="esq" tom="branco" size={30} />
        <Pilula t={t} at={c.a_trabalhar - 0.1} ate={c.a_escola - 0.4} x={540} y={1218} texto="TRABALHAR DE CASA" tom="branco" size={26} />
        <Bolha t={t} at={c.a_escola - 0.2} ate={c.a_responder - 0.4} x={250} y={690} texto="É PERTO DA ESCOLA?" lado="esq" tom="branco" size={30} />
        <Pilula t={t} at={c.a_filho - 0.1} ate={c.a_responder - 0.4} x={540} y={1218} texto="O FILHO VAI SOZINHO?" tom="branco" size={26} />
        <Bolha t={t} at={c.a_preocupa - 0.3} ate={c.cta_quer - 0.2} x={850} y={760} texto="O QUE TE PREOCUPA NISSO?" lado="dir" tom="verde" size={30} />
      </CamNoir>
      <TituloNoir t={t} at={ini + 0.1} ate={c.a_silencioso - 0.4} linhas={[{ texto: "NO IMÓVEL", size: 66 }, { texto: "É IGUAL", cor: "verde", size: 86 }]} top={290} />
      <TituloNoir t={t} at={c.a_silencioso - 0.25} ate={c.a_preocupa - 0.5} linhas={[{ texto: "A PERGUNTA", size: 66 }, { texto: "TEM OUTRA DENTRO", cor: "verde", size: 74 }]} top={290} />
      <TituloNoir t={t} at={c.a_preocupa - 0.35} ate={c.d_resposta - 0.4} linhas={[{ texto: "ANTES DE RESPONDER", size: 58 }, { texto: "PERGUNTE", cor: "verde", size: 86 }]} top={290} />
      <TituloNoir t={t} at={c.d_resposta - 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "RESPONDA A PERGUNTA", size: 58 }, { texto: "QUE ELE QUIS FAZER", cor: "verde", size: 70 }]} top={290} />
    </div>
  );
};
