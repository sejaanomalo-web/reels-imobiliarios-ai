import React from "react";
import type { Timeline } from "../../types";
import { F } from "../../../theme";
import { A, aa, Bolha, CamNoir, Celular, Figura, Halo, Holofote, Icone, NOIR, Pilula, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D1227-21 — "A venda que você perdeu" (grade 27/12/2026 · 21h · IDEIA QUE MUDA O JOGO · Pictograma).
 * Sem corte seco: o cliente entra na casa vendida por outro corretor; o fio de luz entre ele e o corretor começa a apagar
 * (quase todo corretor some) → ao longo do fio acendem as semanas de atendimento (explica, responde, cuida) → virada: ele
 * pode ter comprado a sua forma de trabalhar → travelling até o celular: PARABÉNS (sem "se não der certo, me chama"),
 * a data anotada, 1 ANO DE CASA → o fio volta a acender em verde. Situação e personagens ilustrativos.
 */
const CHAO = 1180;
type P = { t: number; tl: Timeline };
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>;
const L = "rgba(244,244,242,0.75)";
const Chao: React.FC = () => <line x1={-400} y1={CHAO} x2={1480} y2={CHAO} stroke="rgba(244,244,242,0.3)" strokeWidth={2} strokeDasharray="3 9" />;
const XC = 260, XK = 820, YF = 880;
const MARCOS = [
  { x: 400, nome: "EXPLICA", cue: "p_explica" },
  { x: 540, nome: "RESPONDE", cue: "p_responde" },
  { x: 680, nome: "CUIDA", cue: "p_cuida" },
];

/* ------------------------------------------------------------ 1 · a venda perdida ------------------------------------------------------------ */
export const Perdida: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = 1 - prog(t, c.a_parabens - 0.9, 0.5);
  if (on <= 0.001) return null;
  const cena = luz(t, 0.05, 99, 0.6);
  const casa = prog(t, c.h_outro - 0.2, 0.5);
  const fio = prog(t, c.h_melhor - 0.3, 0.6) * (1 - 0.85 * prog(t, c.t_apaga - 0.2, 0.6)) + 0.6 * prog(t, c.p_semanas - 0.2, 0.6);
  const some = prog(t, c.t_some - 0.2, 0.5) * (1 - prog(t, c.p_semanas - 0.3, 0.5));
  const vir = prog(t, c.v_imovel - 0.2, 0.6);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.004} keys={[{ t: 0, s: 1.1, x: -120, y: 20 }, { t: c.h_melhor, s: 1.0, e: ease.inOut }, { t: c.p_semanas, s: 1.05, y: -20, e: ease.inOut }, { t: c.v_imovel, s: 1.0, y: 0, e: ease.inOut }, { t: c.a_parabens - 0.9, s: 1.25, x: 240, y: 60, e: ease.in }]}>
        <Svg>
          <Chao />
          <Holofote x={XC} chao={CHAO} w={380} p={0.6 * cena * (1 - 0.6 * some)} />
          <Holofote x={XK} chao={CHAO} w={380} p={0.6 * cena} cor={vir > 0.5 ? A.hex : "#FFFFFF"} />
          <Icone nome="casa" x={XK + 120} y={1040} r={64} tom="branco" p={casa} />
          {/* o fio de luz */}
          <line x1={XC + 40} y1={YF} x2={XK - 40} y2={YF} stroke={vir > 0.5 ? A.hex : L} strokeWidth={4} strokeDasharray="10 10" opacity={Math.min(1, fio)} />
          {vir > 0.01 ? <line x1={XC + 40} y1={YF} x2={XK - 40} y2={YF} stroke={aa(0.35 * vir)} strokeWidth={14} style={{ filter: "blur(8px)" }} /> : null}
          {MARCOS.map((m) => {
            const k = prog(t, c[m.cue] - 0.2, 0.4);
            return <circle key={m.nome} cx={m.x} cy={YF} r={14} fill={k > 0.5 ? (vir > 0.5 ? A.hex : NOIR.branco) : "rgba(244,244,242,0.3)"} opacity={Math.max(0.3 * fio, k)} />;
          })}
          <Figura t={t} x={XC} y={CHAO} s={0.55} pose="pe" tom={some > 0.5 ? "apagado" : "luz"} p={cena} />
          <Figura t={t} x={XK} y={CHAO} s={0.55} pose={casa > 0.5 && casa < 0.99 ? "andando" : "pe"} fase={t * 2} tom="luz" p={cena} flip />
          {vir > 0.01 ? <Halo x={XK} y={980} r={220} p={0.2 * vir} cor={A.hex} /> : null}
        </Svg>
        <Pilula t={t} at={c.h_outro - 0.1} ate={c.t_perde - 0.3} x={XK} y={1218} texto="COMPROU COM OUTRO" tom="cinza" size={26} />
        <Pilula t={t} at={c.t_apaga - 0.1} ate={c.p_semanas - 0.3} x={XC + 40} y={1218} texto="APAGA A CONVERSA" tom="vermelho" size={26} />
        {MARCOS.map((m, i) => <Pilula key={m.nome} t={t} at={c[m.cue] - 0.1} ate={c.v_imovel - 0.3} x={m.x} y={i % 2 ? YF + 70 : YF - 70} texto={m.nome} tom="branco" size={24} />)}
        <Pilula t={t} at={c.p_semanas - 0.1} ate={c.v_imovel - 0.3} x={540} y={1218} texto="SEMANAS COM VOCÊ" tom="branco" size={26} />
      </CamNoir>
      <TituloNoir t={t} at={0.05} ate={c.t_perde - 0.5} linhas={[{ texto: "COMPROU COM OUTRO.", size: 64 }, { texto: "E AINDA É SEU CONTATO", cor: "verde", size: 62 }]} top={290} />
      <TituloNoir t={t} at={c.t_perde - 0.35} ate={c.p_semanas - 0.4} linhas={[{ texto: "QUASE TODO", size: 62 }, { texto: "CORRETOR SOME", cor: "vermelho", size: 80 }]} top={290} />
      <TituloNoir t={t} at={c.p_semanas - 0.25} ate={c.v_imovel - 0.4} linhas={[{ texto: "ELE VIU COMO", size: 62 }, { texto: "VOCÊ TRABALHA", cor: "verde", size: 80 }]} top={290} />
      <TituloNoir t={t} at={c.v_imovel - 0.25} ate={c.a_parabens - 0.9} linhas={[{ texto: "NÃO COMPROU O IMÓVEL", size: 56 }, { texto: "COMPROU O SEU JEITO", cor: "verde", size: 70 }]} top={290} />
    </div>
  );
};

/* ------------------------------------------------------------ 2 · a mensagem e a data ------------------------------------------------------------ */
export const Relacao: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_parabens - 0.9;
  const on = luz(t, ini, c.cta_quer - 0.2, 0.6, 0.45);
  if (on <= 0.001) return null;
  const tel = prog(t, ini + 0.1, 0.6, ease.out) * (1 - prog(t, c.a_anote - 0.4, 0.4));
  const cal = prog(t, c.a_anote - 0.2, 0.5) * (1 - prog(t, c.d_perdida - 0.4, 0.5));
  const ano = prog(t, c.a_aniversario - 0.2, 0.5);
  const fim = prog(t, c.d_perdida - 0.3, 0.6);
  const fio = prog(t, c.d_relacao - 0.3, 0.6);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} t0={ini} push={0.005} keys={[{ t: ini, s: 1.08, y: 30 }, { t: c.a_certo, s: 1.0, e: ease.inOut }, { t: c.a_anote, s: 1.03, e: ease.inOut }, { t: c.d_perdida, s: 1.0, x: 0, e: ease.inOut }]}>
        <Svg>
          <Chao />
          <g opacity={tel}>
            <Holofote x={540} chao={CHAO} w={760} p={0.55} />
            <Celular x={540} y={840} w={640} h={600} brilho={0.6} />
          </g>
          {/* o calendário */}
          <g opacity={cal}>
            <rect x={390} y={620} width={300} height={320} rx={18} fill="rgba(8,8,8,0.95)" stroke={ano > 0.5 ? A.hex : L} strokeWidth={4} />
            <rect x={390} y={620} width={300} height={70} rx={18} fill={ano > 0.5 ? aa(0.25) : "rgba(244,244,242,0.12)"} />
            <text x={540} y={668} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={28} fill={NOIR.branco}>DATA DA COMPRA</text>
            <text x={540} y={810} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={ano > 0.5 ? 64 : 72} fill={ano > 0.5 ? A.hex : NOIR.branco}>{ano > 0.5 ? "1 ANO" : "27/12"}</text>
            <text x={540} y={880} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={30} fill={ano > 0.5 ? A.hex : NOIR.cinza} opacity={ano}>DE CASA</text>
          </g>
          {/* a relação continua */}
          <g opacity={fim}>
            <Holofote x={300} chao={CHAO} w={380} p={0.6} cor={A.hex} />
            <Holofote x={780} chao={CHAO} w={380} p={0.6} cor={A.hex} />
            <line x1={340} y1={YF} x2={740} y2={YF} stroke={A.hex} strokeWidth={4} strokeDasharray="10 10" opacity={fio} />
            <line x1={340} y1={YF} x2={740} y2={YF} stroke={aa(0.4 * fio)} strokeWidth={14} style={{ filter: "blur(8px)" }} />
            <Figura t={t} x={300} y={CHAO} s={0.55} pose="pe" tom="luz" />
            <Figura t={t} x={780} y={CHAO} s={0.55} pose="pe" tom="luz" flip />
            <Halo x={540} y={YF} r={360} p={0.18 * fio} cor={A.hex} />
          </g>
        </Svg>
        <Bolha t={t} at={c.a_parabens - 0.1} ate={c.a_anote - 0.4} x={830} y={720} texto="PARABÉNS PELA CASA NOVA!" lado="dir" tom="verde" size={30} />
        <Bolha t={t} at={c.a_certo - 0.1} ate={c.a_anote - 0.4} x={830} y={860} texto="SE NÃO DER CERTO, ME CHAMA" lado="dir" tom="vermelho" size={26} />
        <Pilula t={t} at={c.a_certo + 0.2} ate={c.a_anote - 0.4} x={540} y={980} texto="SEM ESTA FRASE" tom="vermelho" size={26} />
        <Bolha t={t} at={c.a_mensagem - 0.1} ate={c.d_perdida - 0.4} x={800} y={1040} texto="1 ANO DE CASA! COMO ESTÁ TUDO?" lado="dir" tom="verde" size={26} />
        <Pilula t={t} at={c.d_acaba - 0.1} ate={c.d_relacao - 0.2} x={540} y={1218} texto="A VENDA ACABA" tom="cinza" size={28} />
        <Pilula t={t} at={c.d_relacao - 0.1} ate={c.cta_quer - 0.2} x={540} y={1218} texto="A RELAÇÃO CONTINUA" tom="verde" size={28} />
      </CamNoir>
      <TituloNoir t={t} at={ini + 0.1} ate={c.a_anote - 0.4} linhas={[{ texto: "MANDE PARABÉNS", size: 66 }, { texto: "SEM COBRANÇA", cor: "verde", size: 80 }]} top={290} />
      <TituloNoir t={t} at={c.a_anote - 0.25} ate={c.d_perdida - 0.4} linhas={[{ texto: "ANOTE A DATA", size: 66 }, { texto: "VOLTE EM 1 ANO", cor: "verde", size: 80 }]} top={290} />
      <TituloNoir t={t} at={c.d_perdida - 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "A VENDA ACABA", size: 66 }, { texto: "A RELAÇÃO, NÃO", cor: "verde", size: 80 }]} top={290} />
    </div>
  );
};
