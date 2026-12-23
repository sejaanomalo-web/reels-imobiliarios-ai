import React from "react";
import type { Timeline } from "../../types";
import { F } from "../../../theme";
import { A, aa, CamNoir, Figura, Halo, Holofote, Icone, NOIR, Pilula, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D1231-12 — "E se a carteira zerasse?" (grade 31/12/2026 · 12h · E SE…? · Pictograma cinematográfico).
 * Plano contínuo, sem corte: seis casas acesas em volta do corretor; a folhinha vira para 1 DE JANEIRO e todas apagam →
 * três voltam em verde; três ficam apagadas, cada uma com o motivo → um fio prende cada apagada ao corretor → a lista e a
 * conversa com o dono → duas saídas: MUDA O QUE TRAVA (acende) ou SAI DA CARTEIRA (some) → só as escolhidas, acesas.
 * Premissa hipotética; casas e motivos ilustrativos.
 */
const CHAO = 1180;
const YB = 880;
type P = { t: number; tl: Timeline };
const L = "rgba(244,244,242,0.75)";
const CASAS = [160, 312, 464, 616, 768, 920];
/** índices que ficam de fora e o motivo */
const FORA: Record<number, { cue: string; rot: string; y: number }> = {
  1: { cue: "p_preco", rot: "PREÇO PARADO", y: 950 },
  3: { cue: "p_chave", rot: "CHAVE DIFÍCIL", y: 698 },
  5: { cue: "p_dono", rot: "DONO SUMIDO", y: 950 },
};
const CasaL: React.FC<{ x: number; on: number; cor: string; op: number }> = ({ x, on, cor, op }) => (
  <g opacity={op} fill="none" stroke={cor} strokeWidth={4.5} strokeLinejoin="round">
    <path d={`M${x - 56} ${YB} V${YB - 84} L${x} ${YB - 138} L${x + 56} ${YB - 84} V${YB} Z`} fill={on > 0.02 ? (cor === A.hex ? aa(0.16 * on) : `rgba(244,244,242,${0.12 * on})`) : "rgba(8,8,8,0.9)"} />
    <rect x={x - 17} y={YB - 50} width={34} height={50} />
    <rect x={x - 42} y={YB - 76} width={20} height={20} fill={on > 0.3 ? cor : "none"} /><rect x={x + 22} y={YB - 76} width={20} height={20} fill={on > 0.3 ? cor : "none"} />
  </g>
);

export const Carteira: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const vira = prog(t, c.h_janeiro - 0.25, 0.4, ease.inOut);
  const zera = prog(t, c.h_zero - 0.2, 0.35);
  const folhinha = luz(t, -0.4, c.t_trazer - 0.6, 0.4, 0.4);
  const fio = prog(t, c.v_captaria - 0.2, 0.8, ease.inOut) * (1 - prog(t, c.a_muda - 0.3, 0.5));
  const lista = luz(t, c.a_lista - 0.3, c.a_muda - 0.4, 0.5, 0.4);
  const conversa = prog(t, c.a_conversa - 0.3, 0.5) * (1 - prog(t, c.a_muda - 0.3, 0.4));
  const muda = prog(t, c.a_muda - 0.15, 0.5);
  const sai = prog(t, c.a_sai - 0.15, 0.8, ease.inOut);
  const fim = prog(t, c.d_escolheria - 0.3, 0.6);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[
        { t: 0, s: 1.05, y: 20 },
        { t: c.h_zero, s: 1.0, e: ease.inOut },
        { t: c.t_captaria, s: 1.04, y: 20, e: ease.inOut },
        { t: c.p_preco, s: 1.0, e: ease.inOut },
        { t: c.v_ocupando, s: 1.06, y: -20, e: ease.inOut },
        { t: c.a_conversa, s: 1.02, y: -10, e: ease.inOut },
        { t: c.d_boa, s: 1.0, y: 0, e: ease.inOut },
      ]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <Holofote x={540} chao={CHAO} w={700} p={0.55 * (1 - 0.5 * zera * (1 - prog(t, c.p_voltariam - 0.2, 0.5)))} cor={fim > 0.5 ? A.hex : "#FFFFFF"} />
          <line x1={-600} y1={CHAO} x2={1680} y2={CHAO} stroke="rgba(244,244,242,0.3)" strokeWidth={2} strokeDasharray="3 9" />
          <line x1={80} y1={YB} x2={1000} y2={YB} stroke={L} strokeWidth={2} opacity={0.6} />
          {/* fios da atenção: as casas que ficaram de fora continuam presas ao corretor */}
          {fio > 0.001 ? [1, 3, 5].map((i) => {
            const d = `M540 1010 Q ${(540 + CASAS[i]) / 2} ${1030} ${CASAS[i]} ${YB + 6}`;
            return <path key={i} d={d} fill="none" stroke={NOIR.vermelho} strokeWidth={4} pathLength={1} strokeDasharray={`${fio} 1.01`} opacity={0.85 * Math.min(1, fio * 2)} />;
          }) : null}
          {CASAS.map((x, i) => {
            const f = FORA[i];
            const inicio = 1 - zera;
            const volta = f ? 0 : prog(t, c.p_voltariam - 0.25 + i * 0.09, 0.4);
            const conserta = f && i !== 5 ? muda * prog(t, c.a_muda - 0.15 + i * 0.05, 0.4) : 0;
            const verde = Math.max(volta, conserta);
            const some = i === 5 ? sai : 0;
            const marc = f ? prog(t, c[f.cue] - 0.2, 0.35) * (1 - conserta) : 0;
            const cor = verde > 0.5 ? A.hex : marc > 0.5 ? NOIR.vermelho : NOIR.branco;
            return (
              <g key={i} transform={`translate(${220 * some} ${-60 * some})`}>
                <Halo x={x} y={YB - 60} r={130} p={0.35 * verde * (0.6 + 0.4 * fim)} cor={A.hex} />
                <CasaL x={x} on={Math.max(inicio, verde)} cor={cor} op={(0.32 + 0.68 * Math.max(inicio, verde, marc)) * (1 - some)} />
              </g>
            );
          })}
          {/* a folhinha: 31 DEZ vira 1 JAN */}
          <g transform="translate(540 610)" opacity={folhinha}>
            <g transform={`scale(1 ${Math.abs(Math.cos(vira * Math.PI))})`}>
              <rect x={-105} y={-82} width={210} height={164} rx={14} fill="rgba(8,8,8,0.95)" stroke={vira > 0.5 ? A.hex : NOIR.branco} strokeWidth={4.5} />
              <line x1={-105} y1={-36} x2={105} y2={-36} stroke={vira > 0.5 ? A.hex : NOIR.branco} strokeWidth={3} />
              <text x={0} y={-47} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={30} fill={NOIR.branco}>{vira > 0.5 ? "JANEIRO" : "DEZEMBRO"}</text>
              <text x={0} y={56} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={92} fill={vira > 0.5 ? A.hex : NOIR.branco}>{vira > 0.5 ? "1" : "31"}</text>
            </g>
          </g>
          {/* a lista dos que ficaram de fora */}
          {lista > 0.001 ? (
            <g opacity={lista}>
              <rect x={210} y={500} width={480} height={200} rx={14} fill="rgba(8,8,8,0.95)" stroke={NOIR.branco} strokeWidth={4} />
              <text x={450} y={552} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={34} fill={NOIR.branco}>FORA DA LISTA</text>
              {[0, 1, 2].map((i) => { const k = prog(t, c.a_fora - 0.3 + i * 0.14, 0.3); return <g key={i} opacity={k}><rect x={246} y={582 + i * 36} width={20} height={20} fill="none" stroke={NOIR.vermelho} strokeWidth={3.5} /><line x1={284} y1={592 + i * 36} x2={284 + (330 - i * 50) * k} y2={592 + i * 36} stroke={L} strokeWidth={9} strokeLinecap="round" /></g>; })}
            </g>
          ) : null}
          <Icone nome="chat" x={860} y={575} r={50} tom="verde" p={conversa} />
          <Figura t={t} x={540} y={CHAO} s={0.62} pose={fim > 0.5 ? "comemorando" : conversa > 0.5 ? "celular" : zera > 0.5 && t < c.p_voltariam ? "cabisbaixo" : "pe"} tom="luz" />
        </svg>
        {[1, 3, 5].map((i) => <Pilula key={i} t={t} at={c[FORA[i].cue] - 0.15} ate={c.v_captaria - 0.3} x={CASAS[i] + (i === 5 ? -45 : 0)} y={FORA[i].y} texto={FORA[i].rot} tom="vermelho" size={27} />)}
        <Pilula t={t} at={c.t_hoje - 0.4} ate={c.p_voltariam - 0.4} x={540} y={620} texto="COM O PREÇO E AS CONDIÇÕES DE HOJE" tom="branco" size={30} />
        <Pilula t={t} at={c.v_tempo - 0.3} ate={c.a_lista - 0.5} x={540} y={620} texto="AINDA OCUPAM O SEU TEMPO" tom="vermelho" size={32} />
        <Pilula t={t} at={c.a_conversa - 0.1} ate={c.a_muda - 0.4} x={860} y={668} texto="COM O DONO" tom="verde" size={28} />
        <Pilula t={t} at={c.a_muda - 0.05} ate={c.d_boa - 0.4} x={390} y={620} texto="MUDA O QUE TRAVA" tom="verde" size={32} />
        <Pilula t={t} at={c.a_sai - 0.05} ate={c.d_boa - 0.4} x={800} y={690} texto="OU SAI DA CARTEIRA" tom="branco" size={30} />
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={c.t_apagados - 0.6} linhas={[{ texto: "E SE A SUA CARTEIRA", size: 60 }, { texto: "VOLTASSE A ZERO?", cor: "verde", size: 76 }]} top={280} respiro={20} />
      <TituloNoir t={t} at={c.t_apagados - 0.35} ate={c.p_voltariam - 0.5} linhas={[{ texto: "SÓ VOLTA O QUE VOCÊ", size: 58 }, { texto: "CAPTARIA DE NOVO", cor: "verde", size: 74 }]} top={280} respiro={20} />
      <TituloNoir t={t} at={c.p_voltariam - 0.25} ate={c.v_captaria - 0.9} linhas={[{ texto: "UNS VOLTAM,", size: 62 }, { texto: "OUTROS NÃO", cor: "vermelho", size: 80 }]} top={280} respiro={20} />
      <TituloNoir t={t} at={c.v_captaria - 0.65} ate={c.a_lista - 0.4} linhas={[{ texto: "O QUE FICOU DE FORA", size: 58 }, { texto: "AINDA PRENDE VOCÊ", cor: "vermelho", size: 70 }]} top={280} respiro={20} />
      <TituloNoir t={t} at={c.a_lista - 0.15} ate={c.a_muda - 0.45} linhas={[{ texto: "FAÇA ESSA LISTA", cor: "verde", size: 74 }]} top={320} />
      <TituloNoir t={t} at={c.a_muda - 0.2} ate={c.d_boa - 0.4} linhas={[{ texto: "CADA IMÓVEL TEM", size: 58 }, { texto: "DUAS SAÍDAS", cor: "verde", size: 80 }]} top={280} respiro={20} />
      <TituloNoir t={t} at={c.d_boa - 0.15} ate={c.cta_quer - 0.2} linhas={[{ texto: "VOCÊ ESCOLHERIA", size: 62 }, { texto: "OUTRA VEZ", cor: "verde", size: 88 }]} top={280} respiro={20} />
    </div>
  );
};
