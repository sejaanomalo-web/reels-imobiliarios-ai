import React from "react";
import type { Timeline } from "../../types";
import { F } from "../../../theme";
import { A, aa, Bolha, CamNoir, Figura, Halo, Holofote, Icone, NOIR, Pilula, Relogio, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D1231-21 — "O cone do furacão" (grade 31/12/2026 · 21h · IDEIA QUE MUDA O JOGO · Pictograma cinematográfico).
 * O dono pergunta o prazo → travelling para o mapa: a espiral, o ponto único riscado e o cone que abre com o tempo → chega
 * dado novo e o cone é redesenhado → a mesma forma vira a régua dos meses: 3 MESES quebra no quarto → a faixa de 3 a 6
 * (exemplo), o que encurta e o que alonga, e a faixa que anda → dono e corretor juntos sobre ela.
 * Fonte do cone: NHC/NOAA (trajetória provável do centro da tempestade). Mapa sem lugar real.
 */
const CHAO = 1180;
type P = { t: number; tl: Timeline };
const L = "rgba(244,244,242,0.75)";
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>;
const Chao: React.FC = () => <line x1={-600} y1={CHAO} x2={1680} y2={CHAO} stroke="rgba(244,244,242,0.3)" strokeWidth={2} strokeDasharray="3 9" />;

/* ------------------------------------------------ 1 · a pergunta ------------------------------------------------ */
export const Pergunta: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const sai = c.t_furacao - 1.1;
  const on = 1 - prog(t, sai, 0.6);
  if (on <= 0.001) return null;
  const cuid = prog(t, c.h_cuidado - 0.2, 0.35);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.006} keys={[{ t: 0, s: 1.08, y: 20 }, { t: c.h_cuidado, s: 1.0, e: ease.inOut }, { t: sai, s: 1.0 }, { t: sai + 0.6, s: 1.2, x: -260, y: -60, e: ease.in }]}>
        <Svg>
          <Chao />
          <Holofote x={540} chao={CHAO} w={760} p={0.6} />
          <g opacity={0.9}><Relogio t={t} x={760} y={760} r={130} vel={0.35} /></g>
          <Figura t={t} x={300} y={CHAO} s={0.84} pose="bracosAbertos" tom="luz" />
          <Figura t={t} x={760} y={CHAO} s={0.84} pose={cuid > 0.5 ? "pe" : "apontando"} tom="luz" flip />
        </Svg>
        <Bolha t={t} at={-0.3} x={110} y={700} texto="Quanto tempo leva?" size={42} />
        <Pilula t={t} at={c.h_cuidado - 0.1} x={540} y={600} texto="CUIDADO COM A RESPOSTA" tom="vermelho" size={34} />
      </CamNoir>
      <TituloNoir t={t} at={-0.3} ate={sai} linhas={[{ texto: "EM QUANTO TEMPO", size: 62 }, { texto: "VOCÊ VENDE?", cor: "verde", size: 88 }]} top={280} respiro={20} />
    </div>
  );
};

/* ------------------------------------------------ 2 · o cone ------------------------------------------------ */
const Furacao: React.FC<{ x: number; y: number; t: number; p: number; s?: number }> = ({ x, y, t, p, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${-t * 90}) scale(${s})`} opacity={p} fill="none" stroke={NOIR.branco} strokeWidth={8} strokeLinecap="round">
    <circle r={18} />
    {[0, 120, 240].map((r) => <path key={r} transform={`rotate(${r})`} d="M 30 0 C 44 -30 26 -62 -10 -66 C -44 -70 -72 -50 -84 -26" />)}
  </g>
);
/** cone a partir de (x0,y0) na direção `dir` (graus), comprimento len, meia-abertura final w1 */
const cone = (x0: number, y0: number, dir: number, len: number, w0: number, w1: number) => {
  const a = (dir * Math.PI) / 180; const ux = Math.cos(a), uy = Math.sin(a); const nx = -uy, ny = ux;
  const x1 = x0 + ux * len, y1 = y0 + uy * len;
  return `M${x0 + nx * w0} ${y0 + ny * w0} L${x1 + nx * w1} ${y1 + ny * w1} A${w1} ${w1} 0 0 0 ${x1 - nx * w1} ${y1 - ny * w1} L${x0 - nx * w0} ${y0 - ny * w0} Z`;
};
export const Cone: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.t_furacao - 1.1;
  const sai = c.v_previsao - 1.0;
  const on = luz(t, ini, sai, 0.6, 0.5);
  if (on <= 0.001) return null;
  const alvo = prog(t, c.t_ponto - 0.6, 0.4);
  const risca = prog(t, c.t_ponto - 0.1, 0.3);
  const abre = prog(t, c.t_cone - 0.35, 1.0, ease.out);
  const largo = prog(t, c.t_largo - 0.5, 0.7, ease.out);
  const novo = prog(t, c.p_nova - 0.2, c.p_desenhado - c.p_nova + 0.3, ease.inOut);
  // a tempestade anda com o dado novo; o cone é refeito a partir da nova posição
  const x0 = 220 + 200 * novo, y0 = 1080 - 130 * novo;
  const dir = -35 + 9 * novo;
  const len = (620 - 190 * novo) * abre;
  const w1 = (120 + 70 * largo) * (1 - 0.32 * novo);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} t0={ini} push={0.003} keys={[{ t: ini, s: 1.14, x: 120, y: 30 }, { t: c.t_ponto, s: 1.0, e: ease.inOut }, { t: c.t_largo, s: 1.02, x: -16, y: 10, e: ease.inOut }, { t: c.p_desenhado, s: 1.0, e: ease.inOut }, { t: sai + 0.5, s: 1.1, y: -60, e: ease.in }]}>
        <Svg>
          {/* o mapa: grade e uma costa sem lugar real */}
          <g stroke="rgba(244,244,242,0.1)" strokeWidth={2}>
            {[1, 2, 3, 4, 5, 6].map((i) => <line key={`v${i}`} x1={i * 154} y1={540} x2={i * 154} y2={1210} />)}
            {[0, 1, 2, 3, 4].map((i) => <line key={`h${i}`} x1={60} y1={570 + i * 154} x2={1020} y2={570 + i * 154} />)}
          </g>
          <path d="M 640 540 C 700 590 660 640 740 668 C 830 700 800 770 880 800 C 940 826 930 900 1020 930" fill="none" stroke={L} strokeWidth={4} strokeLinecap="round" />
          {/* o cone antigo fica em fantasma quando o novo é desenhado */}
          {novo > 0.01 ? <path d={cone(220, 1080, -35, 620, 30, 190)} fill="none" stroke="rgba(244,244,242,0.28)" strokeWidth={3} strokeDasharray="8 12" /> : null}
          {abre > 0.01 ? (
            <g>
              <path d={cone(x0, y0, dir, len, 30, w1 * abre + 30 * (1 - abre))} fill={aa(0.16)} stroke={A.hex} strokeWidth={5} strokeLinejoin="round" />
              {[0.33, 0.66, 1].map((k, i) => {
                const a = (dir * Math.PI) / 180; const r = 30 + (w1 - 30) * k;
                return <circle key={i} cx={x0 + Math.cos(a) * len * k} cy={y0 + Math.sin(a) * len * k} r={r * abre} fill="none" stroke={aa(0.45)} strokeWidth={3} strokeDasharray="6 9" opacity={prog(t, c.t_longe - 0.4 + i * 0.16, 0.3)} />;
              })}
            </g>
          ) : null}
          {/* o ponto único, riscado */}
          <g opacity={alvo * (1 - prog(t, c.t_cone - 0.3, 0.4))}>
            <circle cx={728} cy={724} r={26} fill={NOIR.vermelho} />
            <circle cx={728} cy={724} r={52} fill="none" stroke={NOIR.vermelho} strokeWidth={4} />
            <path d={`M 672 668 L ${672 + 112 * risca} ${668 + 112 * risca}`} stroke={NOIR.branco} strokeWidth={10} strokeLinecap="round" opacity={risca > 0.01 ? 1 : 0} />
          </g>
          <Furacao x={x0} y={y0} t={t} p={prog(t, ini + 0.2, 0.5)} s={0.95} />
        </Svg>
        <Pilula t={t} at={c.t_ponto - 0.2} ate={c.t_cone - 0.35} x={720} y={850} texto="UM PONTO SÓ, NÃO" tom="vermelho" size={32} />
        <Pilula t={t} at={c.t_longe - 0.15} ate={c.p_nova - 0.4} x={715} y={1115} texto="MAIS LONGE, MAIS LARGO" tom="verde" size={32} />
        <Pilula t={t} at={c.p_nova - 0.1} ate={sai} x={330} y={640} texto="CHEGOU DADO NOVO" tom="branco" size={32} />
      </CamNoir>
      <TituloNoir t={t} at={ini + 0.35} ate={c.t_cone - 0.5} linhas={[{ texto: "A PREVISÃO", size: 62 }, { texto: "DO FURACÃO", cor: "verde", size: 86 }]} top={280} respiro={20} />
      <TituloNoir t={t} at={c.t_cone - 0.3} ate={c.p_nova - 0.45} linhas={[{ texto: "NÃO É UM PONTO,", size: 60 }, { texto: "É UM CONE", cor: "verde", size: 88 }]} top={280} respiro={20} />
      <TituloNoir t={t} at={c.p_nova - 0.2} ate={sai + 0.1} linhas={[{ texto: "E O CONE", size: 62 }, { texto: "É REFEITO", cor: "verde", size: 88 }]} top={280} respiro={20} />
    </div>
  );
};

/* ------------------------------------------------ 3 · a faixa ------------------------------------------------ */
const X = (m: number) => 100 + m * 110;
const YR = 850;
export const Faixa: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_previsao - 0.9;
  const on = luz(t, ini, c.cta_quer - 0.2, 0.6, 0.45);
  if (on <= 0.001) return null;
  const regua = prog(t, ini + 0.2, 0.8, ease.out);
  const tres = prog(t, c.v_tres - 0.15, 0.35) * (1 - prog(t, c.a_faixa - 0.5, 0.3));
  const passa = prog(t, c.v_quarto - 0.4, 0.6, ease.inOut);
  const quebra = prog(t, c.v_promessa - 0.1, 0.3);
  const abre = prog(t, c.a_faixa - 0.2, 0.7, ease.out);
  const ate6 = prog(t, c.a_tres - 0.1, 0.8, ease.inOut);
  const enc = prog(t, c.a_encurta - 0.2, 0.4);
  const alo = prog(t, c.a_alonga - 0.2, 0.4);
  const anda = prog(t, c.a_mudar - 0.4, 0.7, ease.inOut);
  const fim = prog(t, c.d_mostra - 0.3, 0.6);
  const a0 = 3 + 0.6 * anda, a1 = 4.4 + 1.6 * ate6 + 0.6 * anda;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} t0={ini} push={0.002} keys={[{ t: ini, s: 1.12, y: 70 }, { t: c.v_tres, s: 1.0, e: ease.inOut }, { t: c.v_promessa, s: 1.05, x: 20, y: 10, e: ease.inOut }, { t: c.a_faixa, s: 1.0, e: ease.inOut }, { t: c.a_alonga, s: 1.03, y: 10, e: ease.inOut }, { t: c.d_mostra, s: 1.0, e: ease.inOut }]}>
        <Svg>
          <Chao />
          <Holofote x={540} chao={CHAO} w={760} p={0.5} cor={fim > 0.5 ? A.hex : "#FFFFFF"} />
          {/* a régua dos meses */}
          <line x1={X(0)} y1={YR} x2={X(0) + 880 * regua} y2={YR} stroke={NOIR.branco} strokeWidth={5} strokeLinecap="round" />
          {Array.from({ length: 9 }, (_, m) => {
            const k = prog(t, ini + 0.25 + m * 0.07, 0.3);
            return <g key={m} opacity={k}><line x1={X(m)} y1={YR - 16} x2={X(m)} y2={YR + 16} stroke={NOIR.branco} strokeWidth={4} />{m > 0 ? <text x={X(m)} y={YR + 62} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={36} fill={NOIR.branco}>{m}</text> : null}</g>;
          })}
          <text x={X(8)} y={YR + 104} textAnchor="end" fontFamily={F.sans} fontWeight={700} fontSize={28} fill="rgba(244,244,242,0.75)" opacity={regua}>MESES</text>
          {/* a promessa de um número só */}
          <g opacity={tres}>
            <circle cx={X(3 + passa)} cy={YR} r={24} fill={NOIR.vermelho} />
            <g transform={`translate(${X(3)} ${YR - 40})`} stroke={NOIR.vermelho} strokeWidth={5} fill="none" strokeLinecap="round">
              <line x1={0} y1={14} x2={quebra * -14} y2={-66 + quebra * 10} />
              <path d={quebra > 0.5 ? "M-14 -66 l60 16 l-8 34 l-46 -12" : "M0 -66 h72 l-16 22 l16 22 h-72"} />
            </g>
          </g>
          {/* a faixa */}
          {abre > 0.01 ? (
            <g>
              <Halo x={(X(a0) + X(a1)) / 2} y={YR} r={240} p={0.22 + 0.15 * fim} cor={A.hex} />
              <rect x={X(a0)} y={YR - 34} width={(X(a1) - X(a0)) * abre} height={68} rx={34} fill={aa(0.28)} stroke={A.hex} strokeWidth={5} />
              <path d={`M${X(a0) - 20} ${YR} l28 -20 M${X(a0) - 20} ${YR} l28 20`} stroke={A.hex} strokeWidth={6} strokeLinecap="round" fill="none" opacity={enc} />
              <path d={`M${X(a1) + 20} ${YR} l-28 -20 M${X(a1) + 20} ${YR} l-28 20`} stroke={A.hex} strokeWidth={6} strokeLinecap="round" fill="none" opacity={alo} />
            </g>
          ) : null}
          <Icone nome="telefone" x={540} y={1010} r={42} tom="verde" p={prog(t, c.a_avise - 0.15, 0.4) * (1 - prog(t, c.d_mostra - 0.4, 0.3))} />
          <Figura t={t} x={300} y={CHAO} s={0.58} pose={fim > 0.5 ? "comemorando" : quebra > 0.5 && t < c.a_faixa - 0.3 ? "bracosAbertos" : "pe"} tom="luz" p={regua} />
          <Figura t={t} x={780} y={CHAO} s={0.58} pose={fim > 0.5 ? "comemorando" : quebra > 0.5 && t < c.a_faixa - 0.3 ? "cabisbaixo" : t > c.a_faixa && t < c.a_avise ? "apontando" : t > c.a_avise ? "celular" : "pe"} tom="luz" p={regua} flip />
        </Svg>
        <Pilula t={t} at={c.v_tres - 0.1} ate={c.v_quarto - 0.5} x={540} y={620} texto="“TRÊS MESES”" tom="branco" size={38} />
        <Pilula t={t} at={c.v_promessa - 0.1} ate={c.a_faixa - 0.4} x={540} y={620} texto="VIROU PROMESSA QUEBRADA" tom="vermelho" size={34} />
        <Pilula t={t} at={c.a_tres - 0.1} ate={c.a_encurta - 0.3} x={540} y={620} texto="DE 3 A 6 MESES (EXEMPLO)" tom="verde" size={36} />
        <Pilula t={t} at={c.a_encurta - 0.1} ate={c.d_mostra - 0.4} x={300} y={640} texto="ENCURTA: PREÇO CERTO" tom="verde" size={28} />
        <Pilula t={t} at={c.a_alonga - 0.1} ate={c.d_mostra - 0.4} x={690} y={735} texto="ALONGA: DOCUMENTO PENDENTE" tom="branco" size={27} />
      </CamNoir>
      <TituloNoir t={t} at={ini + 0.3} ate={c.v_quarto - 0.4} linhas={[{ texto: "PRAZO DE VENDA", size: 62 }, { texto: "É PREVISÃO", cor: "verde", size: 88 }]} top={280} respiro={20} />
      <TituloNoir t={t} at={c.v_quarto - 0.15} ate={c.a_faixa - 0.6} linhas={[{ texto: "NO QUARTO MÊS,", size: 62 }, { texto: "A COBRANÇA", cor: "vermelho", size: 84 }]} top={280} respiro={20} />
      <TituloNoir t={t} at={c.a_faixa - 0.35} ate={c.a_avise - 0.4} linhas={[{ texto: "RESPONDA COM", size: 62 }, { texto: "UMA FAIXA", cor: "verde", size: 92 }]} top={280} respiro={20} />
      <TituloNoir t={t} at={c.a_avise - 0.15} ate={c.d_mostra - 0.4} linhas={[{ texto: "MUDOU?", size: 62 }, { texto: "AVISE O DONO", cor: "verde", size: 84 }]} top={280} respiro={20} />
      <TituloNoir t={t} at={c.d_mostra - 0.15} ate={c.cta_quer - 0.2} linhas={[{ texto: "A FAIXA NO COMEÇO", size: 58 }, { texto: "EVITA A COBRANÇA", cor: "verde", size: 72 }]} top={280} respiro={20} />
    </div>
  );
};
