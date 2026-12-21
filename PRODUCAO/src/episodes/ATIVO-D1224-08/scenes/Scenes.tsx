import React from "react";
import type { Timeline } from "../../types";
import { F } from "../../../theme";
import {
  A, aa, CamNoir, Figura, Halo, Holofote, Icone, NOIR, Pilula, TituloNoir, ease, luz, prog,
} from "../../../estilos/pictograma";

/**
 * ATIVO-D1224-08 — "O banco fecha às onze" (grade 24/12/2026 · 08h · AGORA · Pictograma).
 * Sem corte seco: a fachada da agência com o relógio que só anda duas horas; a porta de aço baixa → a régua dos dias
 * 24–31/12: 25 e 31 riscados, 26–27 fim de semana, 30 aceso (último dia com compensação) → três papéis do negócio
 * (TRANSFERÊNCIA DO SINAL, GUIA DO IMPOSTO, ASSINATURA NA AGÊNCIA) escorregam para JANEIRO → travelling para a mesa:
 * a revisão de hoje (marcar, antecipar, avisar) e o aviso enviado. Fonte: FEBRABAN, calendário de fim de ano 2026.
 */
const CHAO = 1240;
type P = { t: number; tl: Timeline };
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>;
const Chao: React.FC = () => <line x1={-400} y1={CHAO} x2={1480} y2={CHAO} stroke="rgba(244,244,242,0.3)" strokeWidth={2} strokeDasharray="3 9" />;
const L = "rgba(244,244,242,0.75)";

/** Relógio da agência: o ponteiro das horas vai de 9h a 11h com `k` (0–1). */
const RelogioAgencia: React.FC<{ x: number; y: number; r: number; k: number; p: number; fechado: number }> = ({ x, y, r, k, p, fechado }) => {
  const h = 9 + 2 * k;
  const ang = (h % 12) * 30;
  return (
    <g transform={`translate(${x} ${y})`} opacity={p}>
      <circle r={r} fill="#080808" stroke={fechado > 0.5 ? NOIR.vermelho : NOIR.branco} strokeWidth={4} style={{ filter: "drop-shadow(0 0 10px rgba(255,255,255,0.25))" }} />
      {Array.from({ length: 12 }, (_, i) => <line key={i} x1={0} y1={-r + 10} x2={0} y2={-r + (i % 3 ? 20 : 30)} stroke={NOIR.branco} strokeWidth={i % 3 ? 2 : 4} transform={`rotate(${i * 30})`} />)}
      <path d={`M0 0 L${Math.sin((270 * Math.PI) / 180) * r * 0.8} ${-Math.cos((270 * Math.PI) / 180) * r * 0.8} A ${r * 0.8} ${r * 0.8} 0 0 1 ${Math.sin((330 * Math.PI) / 180) * r * 0.8} ${-Math.cos((330 * Math.PI) / 180) * r * 0.8} Z`} fill={aa(0.18)} stroke="none" />
      <line x1={0} y1={0} x2={0} y2={-r * 0.5} stroke={NOIR.branco} strokeWidth={8} strokeLinecap="round" transform={`rotate(${ang})`} />
      <line x1={0} y1={0} x2={0} y2={-r * 0.78} stroke={NOIR.branco} strokeWidth={4} strokeLinecap="round" transform={`rotate(${k * 720})`} />
      <circle r={8} fill={A.hex} />
    </g>
  );
};

const DIAS = [24, 25, 26, 27, 28, 29, 30, 31];
const CW = 100, CX0 = 140, CY = 700;

/* ------------------------------------------------------------ 1 · a agência e os dias ------------------------------------------------------------ */
export const Agencia: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = 1 - prog(t, c.v_pix - 0.8, 0.5);
  if (on <= 0.001) return null;
  const cena = luz(t, 0.05, 99, 0.6);
  const ponteiro = prog(t, c.h_agencias - 0.2, c.h_duas - c.h_agencias + 0.6, ease.inOut);
  const porta = prog(t, c.f_amanha - 0.1, 0.6, ease.inOut);
  const sai = prog(t, c.f_um + 0.1, 0.6, ease.inOut);
  const cal = prog(t, c.f_fecham - 0.2, 0.6, ease.out);
  const x25 = prog(t, c.f_fecham - 0.1, 0.3, ease.out);
  const x31 = prog(t, c.f_um - 0.1, 0.3, ease.out);
  const d30 = prog(t, c.f_ultimo - 0.15, 0.4);
  const docs = [c.r_transferencia, c.r_guia, c.r_assinatura].map((at) => prog(t, at - 0.2, 0.4, ease.out));
  const escorrega = prog(t, c.r_escorregar - 0.15, 0.9, ease.inOut);
  const NOMES = ["TRANSFERÊNCIA DO SINAL", "GUIA DO IMPOSTO", "ASSINATURA NA AGÊNCIA"];
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.004} keys={[{ t: 0, s: 1.1, y: 60 }, { t: c.h_agencias, s: 1.0, e: ease.out }, { t: c.f_amanha, s: 1.04, y: -20, e: ease.inOut }, { t: c.f_ultimo, s: 1.02, e: ease.inOut }, { t: c.r_negocio, s: 1.0, e: ease.inOut }]}>
        <Svg>
          <Chao />
          <Holofote x={540} chao={CHAO} w={900} p={0.7 * cena} />
          {/* a fachada da agência */}
          <g opacity={cena * (1 - sai)}>
            <rect x={260} y={680} width={560} height={CHAO - 680} fill="rgba(8,8,8,0.9)" stroke={L} strokeWidth={4} />
            <line x1={240} y1={680} x2={840} y2={680} stroke={NOIR.branco} strokeWidth={6} />
            <rect x={420} y={900} width={240} height={CHAO - 900} fill="none" stroke={L} strokeWidth={4} />
            {/* porta de aço que baixa */}
            <rect x={424} y={904} width={232} height={(CHAO - 908) * porta} fill="rgba(60,60,60,0.9)" stroke={NOIR.vermelho} strokeWidth={porta > 0.05 ? 3 : 0} />
            {Array.from({ length: 9 }, (_, i) => (904 + i * 37 < 904 + (CHAO - 908) * porta ? <line key={i} x1={428} y1={904 + i * 37 + 18} x2={652} y2={904 + i * 37 + 18} stroke="rgba(244,244,242,0.25)" strokeWidth={2} /> : null))}
            <RelogioAgencia x={540} y={790} r={80} k={ponteiro} p={prog(t, 0.2, 0.5)} fechado={porta} />
          </g>
          <Figura t={t} x={170} y={CHAO} s={0.6} pose={docs[0] > 0.5 ? "apontando" : "pe"} tom="luz" item="pasta" p={cena} />
          {/* a régua dos dias */}
          <g opacity={cal * sai}>
            {DIAS.map((d, i) => {
              const x = CX0 + i * CW;
              const fds = d === 26 || d === 27;
              const verm = (d === 25 && x25 > 0.5) || (d === 31 && x31 > 0.5);
              const verde = d === 30 && d30 > 0.5;
              const cor = verde ? A.hex : verm ? NOIR.vermelho : fds ? NOIR.cinza : NOIR.branco;
              return (
                <g key={d}>
                  <rect x={x + 6} y={CY} width={CW - 12} height={110} rx={10} fill={verde ? aa(0.15) : "rgba(8,8,8,0.9)"} stroke={cor} strokeWidth={verde ? 5 : 3} style={{ filter: verde ? `drop-shadow(0 0 12px ${aa(0.6)})` : undefined }} />
                  <text x={x + CW / 2} y={CY + 72} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={40} fill={cor}>{d}</text>
                  {verm ? <g stroke={NOIR.vermelho} strokeWidth={6} strokeLinecap="round"><line x1={x + 20} y1={CY + 18} x2={x + CW - 20} y2={CY + 92} /><line x1={x + CW - 20} y1={CY + 18} x2={x + 20} y2={CY + 92} /></g> : null}
                </g>
              );
            })}
            <text x={CX0} y={CY - 24} fontFamily={F.mono} fontWeight={700} fontSize={26} fill={NOIR.cinza}>DEZEMBRO · 2026</text>
          </g>
          {/* os papéis que escorregam */}
          {NOMES.map((n, i) => {
            const k = docs[i];
            if (k <= 0.01) return null;
            const dx = escorrega * (260 + i * 40);
            const dy = escorrega * (200 - i * 70);
            return (
              <g key={n} transform={`translate(${dx} ${dy})`} opacity={k * (1 - 0.5 * escorrega)}>
                <Icone nome="documento" x={300} y={900 + i * 90} r={34} tom={escorrega > 0.5 ? "vermelho" : "branco"} p={1} />
                <text x={350} y={910 + i * 90} fontFamily={F.sans} fontWeight={800} fontSize={30} fill={NOIR.branco} opacity={1 - escorrega}>{n}</text>
              </g>
            );
          })}
        </Svg>
        <Pilula t={t} at={c.h_duas - 0.1} ate={c.f_amanha - 0.2} x={540} y={620} texto="9H ÀS 11H · HORÁRIO DE BRASÍLIA" tom="branco" size={26} />
        <Pilula t={t} at={c.f_ultimo - 0.1} ate={c.r_negocio - 0.2} x={CX0 + 6 * CW + CW / 2} y={CY + 160} texto="ÚLTIMA COMPENSAÇÃO" tom="verde" size={26} cheia />
        <Pilula t={t} at={c.r_janeiro - 0.2} ate={c.v_pix - 0.8} x={760} y={1150} texto="JANEIRO" tom="vermelho" size={34} />
      </CamNoir>
      <TituloNoir t={t} at={0.05} ate={c.f_amanha - 0.3} linhas={[{ texto: "VÉSPERA DE NATAL", size: 60 }, { texto: "BANCO SÓ 2 HORAS", cor: "verde", size: 88 }]} top={290} />
      <TituloNoir t={t} at={c.f_amanha - 0.15} ate={c.r_negocio - 0.3} linhas={[{ texto: "25 E 31 FECHADOS", cor: "vermelho", size: 66 }, { texto: "30/12: ÚLTIMO DIA", cor: "verde", size: 80 }]} top={290} />
      <TituloNoir t={t} at={c.r_negocio - 0.15} ate={c.v_pix - 0.8} linhas={[{ texto: "O SEU NEGÓCIO", size: 64 }, { texto: "PODE IR PARA JANEIRO", cor: "vermelho", size: 70 }]} top={290} />
    </div>
  );
};

/* ------------------------------------------------------------ 2 · a revisão de hoje ------------------------------------------------------------ */
const LINHAS = [
  { k: "TRANSFERÊNCIA DO SINAL", acao: "ATÉ 30/12" },
  { k: "GUIA DO IMPOSTO", acao: "ATÉ 30/12" },
  { k: "ASSINATURA NA AGÊNCIA", acao: "NOVA DATA AVISADA" },
];
export const Revisao: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_pix - 0.8;
  const on = luz(t, ini, c.cta_quer - 0.2, 0.6, 0.45);
  if (on <= 0.001) return null;
  const pix = prog(t, c.v_pix - 0.1, 0.4, ease.out);
  const resto = prog(t, c.v_resto - 0.1, 0.4);
  const lista = prog(t, c.a_abra - 0.2, 0.5, ease.out);
  const marca = prog(t, c.a_marque - 0.1, 0.4);
  const ant = prog(t, c.a_antecipe - 0.1, 0.4);
  const avisa = prog(t, c.a_avise - 0.1, 0.4);
  const fim = prog(t, c.d_lembra - 0.3, 0.6);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} t0={ini} push={0.005} keys={[{ t: ini, s: 1.1, x: -120 }, { t: c.v_pix + 0.3, s: 1.0, e: ease.inOut }, { t: c.a_abra, s: 1.04, y: -30, e: ease.inOut }, { t: c.d_janeiro, s: 1.0, e: ease.inOut }]}>
        <Svg>
          <Chao />
          <Holofote x={540} chao={CHAO} w={860} p={0.75} cor={fim > 0.5 ? A.hex : "#FFFFFF"} />
          {fim > 0.01 ? <Halo x={540} y={820} r={360} p={0.26 * fim} cor={A.hex} /> : null}
          {/* a virada: o que funciona e o que espera */}
          <g opacity={pix * (1 - lista)}>
            <Icone nome="relogio" x={360} y={860} r={70} tom="verde" p={pix} brilho t={t} />
            <text x={360} y={980} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={34} fill={A.hex}>24 H</text>
            <Icone nome="calendario" x={720} y={860} r={70} tom="cinza" p={resto} />
            <text x={720} y={980} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={34} fill={NOIR.cinza} opacity={resto}>DIA ÚTIL</text>
          </g>
          {/* a lista dos negócios */}
          <g opacity={lista}>
            <rect x={110} y={560} width={860} height={420} rx={14} fill="rgba(8,8,8,0.9)" stroke={L} strokeWidth={4} style={{ filter: "drop-shadow(0 0 8px rgba(255,255,255,0.25))" }} />
            <text x={540} y={614} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={28} fill="rgba(244,244,242,0.7)">NEGÓCIOS EM ANDAMENTO</text>
            {LINHAS.map((ln, i) => {
              const y = 690 + i * 100;
              const feito = i < 2 ? ant : avisa;
              const cor = feito > 0.5 ? A.hex : NOIR.branco;
              return (
                <g key={ln.k}>
                  <rect x={140} y={y - 30} width={44} height={44} rx={8} fill={feito > 0.5 ? A.hex : "none"} stroke={marca > 0.5 ? cor : NOIR.cinza} strokeWidth={4} />
                  {feito > 0.5 ? <path d={`M${150} ${y - 8} L${160} ${y + 4} L${176} ${y - 18}`} fill="none" stroke={A.ink} strokeWidth={6} strokeLinecap="round" /> : null}
                  <text x={206} y={y + 4} fontFamily={F.sans} fontWeight={800} fontSize={30} fill={marca > 0.5 ? cor : NOIR.cinza}>{ln.k}</text>
                  <text x={206} y={y + 44} fontFamily={F.mono} fontWeight={700} fontSize={24} fill={A.hex} opacity={feito}>{ln.acao}</text>
                </g>
              );
            })}
          </g>
          <Figura t={t} x={240} y={CHAO} s={0.62} pose={avisa > 0.5 ? "celular" : lista > 0.5 ? "apontando" : "pe"} tom={fim > 0.5 ? "verde" : "luz"} item={avisa > 0.5 ? "celular" : undefined} p={prog(t, ini + 0.2, 0.5)} />
          {avisa > 0.01 ? <Icone nome="chat" x={460} y={1060} r={40} tom="verde" p={avisa} brilho t={t} /> : null}
          <Figura t={t} x={840} y={CHAO} s={0.58} pose={fim > 0.5 ? "comemorando" : "pe"} tom={avisa > 0.5 ? "luz" : "cinza"} flip p={prog(t, c.a_avise - 0.2, 0.5)} />
        </Svg>
        <Pilula t={t} at={c.a_avise - 0.05} ate={c.cta_quer - 0.3} x={600} y={1110} texto="AVISO ENVIADO" tom="verde" size={28} cheia />
      </CamNoir>
      <TituloNoir t={t} at={ini + 0.2} ate={c.a_abra - 0.4} linhas={[{ texto: "O PIX FUNCIONA", cor: "verde", size: 70 }, { texto: "O RESTO ESPERA", size: 70 }]} top={290} />
      <TituloNoir t={t} at={c.a_abra - 0.25} ate={c.d_janeiro - 0.4} linhas={[{ texto: "HOJE MESMO", size: 60 }, { texto: "MARQUE, ANTECIPE, AVISE", cor: "verde", size: 66 }]} top={290} />
      <TituloNoir t={t} at={c.d_janeiro - 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "O CLIENTE LEMBRA", size: 62 }, { texto: "DE QUEM AVISOU ANTES", cor: "verde", size: 66 }]} top={290} />
    </div>
  );
};
