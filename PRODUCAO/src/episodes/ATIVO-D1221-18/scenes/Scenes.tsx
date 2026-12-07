import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Chamada, Comodo, Contorno, CotaV, LINHA, Prancha, SeloPlanta, TRACO, TituloFolha, clamp01, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D1221-18 — "O andar nobre" (grade 21/12/2026 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: corte (elevação) de um prédio de Paris do século XIX, seis pavimentos e sótão. O 2º andar acende (varanda,
 * pé-direito cotado, enfeites) → ANDAR NOBRE; sem elevador, só a escada. A câmera sobe ao sótão: os quartinhos.
 * Virada: o poço do elevador se desenha, a cabine sobe, o último andar acende com luz e vista → O MAIS DESEJADO.
 * Mergulho no último andar → Folha 2: a placa do número se apaga, a janela acende; chamadas LUZ · VISTA · SILÊNCIO.
 * Prédio e apartamento ilustrativos.
 */
const M = "JetBrains Mono";
const TOP = 380;
const fade = (p: number) => clamp01(p * 1.5);
const TELA = { x: 120, y: 120, w: 840, h: 640 };
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const Rot: React.FC<{ x: number; y: number; texto: string; p: number; cor?: string; size?: number; anchor?: "middle" | "end" | "start" }> = ({ x, y, texto, p, cor = C.muted, size = 26, anchor = "middle" }) => (
  <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily={M} fontWeight={700} fontSize={size} letterSpacing="0.12em" opacity={fade(p)}>{texto}</text>
);

/* geometria do prédio (coordenadas da prancha) */
const BX = 330;
const BW = 420;
const CHAO = 760;
const H = [88, 80, 108, 80, 74, 68];
const BASE = H.map((_, i) => CHAO - H.slice(0, i).reduce((a, b) => a + b, 0));
const TOPO = BASE.map((b, i) => b - H[i]);
const TELHADO = 180;
const NOMES = ["TÉRREO", "1º", "2º", "3º", "4º", "5º"];
const JAN = [0.07, 0.29, 0.51];
const verde = (ac: number) => `rgba(${Math.round(244 + (A.rgb[0] - 244) * ac)},${Math.round(245 + (A.rgb[1] - 245) * ac)},${Math.round(247 + (A.rgb[2] - 247) * ac)},1)`;

const Andar: React.FC<{ i: number; q: number; ac: number }> = ({ i, q, ac }) => {
  if (q <= 0) return null;
  const y = TOPO[i];
  const h = H[i];
  const cor = ac > 0.02 ? verde(ac) : LINHA;
  return (
    <g opacity={fade(q)}>
      <rect x={BX} y={y + h * (1 - q)} width={BW} height={h * q} fill={ac > 0 ? aa(0.14 * ac) : "rgba(255,255,255,0.025)"} stroke={cor} strokeWidth={TRACO} />
      {ac > 0.05 ? <rect x={BX} y={y} width={BW} height={h} fill="none" stroke={aa(0.35 * ac)} strokeWidth={14} style={{ filter: "blur(10px)" }} /> : null}
      {JAN.map((f) => (
        <rect key={f} x={BX + BW * f} y={y + h * 0.24} width={BW * 0.14} height={h * 0.56 * q} fill={ac > 0.3 ? aa(0.18 * ac) : "none"} stroke={ac > 0.3 ? A.hex : C.muted} strokeWidth={TRACO * 0.67} />
      ))}
    </g>
  );
};

/* ------------------------------------------------ 1 · o prédio de Paris ------------------------------------------------ */
export const Predio: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const mg = prog(t, c.a_numero - 1.3, 0.8, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, { x: BX, y: TOPO[5], w: BW, h: H[5] }, TELA);
  const sobe = prog(t, -0.1, 1.8, ease.out);
  const q = (i: number) => clamp01(sobe * 7 - i);
  const ac2 = prog(t, c.h_segundo - 0.2, 0.5) * (1 - 0.85 * prog(t, c.v_ultimo - 0.2, 0.6));
  const ac5 = prog(t, c.v_ultimo - 0.2, 0.5);
  const esc = prog(t, c.n_elevador - 0.2, 1.2, ease.out);
  const semEl = prog(t, c.n_elevador - 0.15, 0.4) * (1 - prog(t, c.v_elevador - 0.3, 0.3));
  const var_ = prog(t, c.n_varanda - 0.2, 0.6, ease.out);
  const pe = prog(t, c.n_pe - 0.2, 0.6, ease.out);
  const orn = prog(t, c.n_enfeites - 0.2, 0.6, ease.out);
  const nobre = prog(t, c.n_nobre - 0.25, 0.6) * (1 - prog(t, c.s_cima - 0.4, 0.3));
  const telh = prog(t, c.s_telhado - 0.2, 0.5);
  const quart = prog(t, c.s_quartinhos - 0.2, 0.5);
  const qCham = prog(t, c.s_quartinhos - 0.1, 0.6) * (1 - prog(t, c.v_elevador - 0.4, 0.3));
  const poco = prog(t, c.v_elevador - 0.25, 0.6, ease.out);
  const cab = prog(t, c.v_elevador + 0.2, c.v_ultimo - c.v_elevador + 0.2, ease.inOut);
  const luz = prog(t, c.v_luz - 0.2, 0.5);
  const vista = prog(t, c.v_vista - 0.2, 0.7, ease.out);
  const desej = prog(t, c.v_desejado - 0.25, 0.6);
  const rotulo = prog(t, 0.3, 0.5) * (1 - prog(t, c.s_cima - 0.6, 0.3));
  const SX0 = BX + BW * 0.72;
  const SX1 = BX + BW * 0.94;
  const escada = BASE.map((b, i) => `M${SX0} ${b} L${SX1} ${TOPO[i] + 6} L${SX0} ${TOPO[i] + 6}`).join(" ");
  const cabY = (CHAO - 56) + (TOPO[5] + 8 - (CHAO - 56)) * cab;
  const b2 = BASE[2];
  const t2 = TOPO[2];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[
        { t: 0, s: 1.05, y: -10 },
        { t: c.h_segundo, s: 1.02, y: 10, e: ease.out },
        { t: c.n_nobre, s: 1.06, y: 30, e: ease.inOut },
        { t: c.s_cima, s: 1.1, y: -110, e: ease.inOut },
        { t: c.v_elevador, s: 1.0, y: 0, e: ease.inOut },
        { t: c.v_desejado, s: 1.04, y: -30, e: ease.out },
      ]}>
        <Prancha top={TOP} h={900}>
          <g transform={m.transform} opacity={m.opacity}>
            <g opacity={m.outros}>
              <Rot x={540} y={120} texto="PARIS · SÉCULO XIX · CORTE ILUSTRATIVO" p={rotulo} size={24} />
              <line x1={BX - 70} y1={CHAO} x2={BX + BW + 70} y2={CHAO} stroke={LINHA} strokeWidth={TRACO} strokeLinecap="round" opacity={fade(sobe * 4)} />
              {[0, 1, 2, 3, 4].map((i) => <Andar key={i} i={i} q={q(i)} ac={i === 2 ? ac2 : 0} />)}
              {NOMES.map((n, i) => (
                <text key={n} x={BX - 22} y={TOPO[i] + H[i] / 2 + 9} textAnchor="end" fill={(i === 2 && ac2 > 0.5) || (i === 5 && ac5 > 0.5) ? A.hex : C.muted} fontFamily={M} fontWeight={700} fontSize={24} opacity={fade(q(i))}>{n}</text>
              ))}
              {/* telhado em mansarda e o sótão */}
              <g opacity={fade(q(6))}>
                <path d={`M${BX - 12} ${TOPO[5]} L${BX + 34} ${TELHADO} L${BX + BW - 34} ${TELHADO} L${BX + BW + 12} ${TOPO[5]}`} fill={telh > 0 ? `rgba(255,255,255,${0.03 + 0.04 * telh})` : "rgba(255,255,255,0.025)"} stroke={LINHA} strokeWidth={TRACO} strokeLinejoin="round" />
                {[0, 1, 2, 3].map((k) => {
                  const x = BX + 62 + k * 82;
                  return (
                    <g key={k}>
                      <path d={`M${x} ${TOPO[5] - 14} L${x} ${TELHADO + 34} L${x + 22} ${TELHADO + 18} L${x + 44} ${TELHADO + 34} L${x + 44} ${TOPO[5] - 14} Z`} fill={quart > 0 ? `rgba(255,255,255,${0.1 * quart})` : "none"} stroke={quart > 0.5 ? C.text : C.muted} strokeWidth={TRACO * 0.67} />
                    </g>
                  );
                })}
                <text x={BX - 22} y={TOPO[5] - 30} textAnchor="end" fill={C.muted} fontFamily={M} fontWeight={700} fontSize={24}>SÓTÃO</text>
              </g>
              {/* a escada em ziguezague (antes do elevador) */}
              <path d={escada} fill="none" stroke={LINHA} strokeWidth={TRACO * 0.8} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - esc} opacity={esc > 0 ? 0.85 * (1 - 0.6 * poco) : 0} />
              <Rot x={872} y={706} texto="SEM ELEVADOR" p={semEl} cor={C.warn} size={24} />
              <Rot x={872} y={736} texto="SÓ ESCADA" p={semEl} cor={C.muted} size={24} />
              {/* 2º andar: varanda, pé-direito, enfeites */}
              <g opacity={fade(var_)} stroke={ac2 > 0.5 ? A.hex : LINHA} strokeWidth={TRACO * 0.8} strokeLinecap="round">
                <line x1={BX - 18} y1={b2} x2={BX - 18 + (BW + 36) * var_} y2={b2} strokeWidth={TRACO * 1.4} />
                <line x1={BX - 18} y1={b2 - 28} x2={BX - 18 + (BW + 36) * var_} y2={b2 - 28} />
                {Array.from({ length: 21 }).map((_, k) => (k / 20 <= var_ ? <line key={k} x1={BX - 18 + k * ((BW + 36) / 20)} y1={b2 - 28} x2={BX - 18 + k * ((BW + 36) / 20)} y2={b2} strokeWidth={TRACO * 0.5} /> : null))}
              </g>
              <CotaV x={BX + BW + 26} y1={b2} y2={t2} texto="" p={pe * (1 - prog(t, c.s_cima - 0.4, 0.3))} cor={A.hex} />
              <Rot x={872} y={t2 + 50} texto="PÉ-DIREITO" p={pe * (1 - prog(t, c.s_cima - 0.4, 0.3))} cor={A.hex} size={24} />
              <Rot x={872} y={t2 + 80} texto="MAIS ALTO" p={pe * (1 - prog(t, c.s_cima - 0.4, 0.3))} cor={A.hex} size={24} />
              <g opacity={fade(orn) * (ac2 > 0.5 ? 1 : 0.8)} fill="none" stroke={ac2 > 0.5 ? A.hex : LINHA} strokeWidth={TRACO * 0.67} strokeLinejoin="round">
                {JAN.map((f) => {
                  const x0 = BX + BW * f - 8;
                  const x1 = BX + BW * (f + 0.14) + 8;
                  const y0 = t2 + 108 * 0.24 - 6;
                  return <path key={f} d={`M${x0} ${y0} L${(x0 + x1) / 2} ${y0 - 18 * orn} L${x1} ${y0} Z`} />;
                })}
                <line x1={BX - 10} y1={t2 - 4} x2={BX + BW + 10} y2={t2 - 4} strokeWidth={TRACO} />
              </g>
              <Chamada x={BX + BW * 0.36} y={(b2 + t2) / 2} bx={330} by={790} bw={420} texto="ANDAR NOBRE" p={nobre} tone="accent" />
              <Chamada x={BX + BW / 2} y={TELHADO + 40} bx={250} by={34} bw={580} texto="QUARTINHOS DOS EMPREGADOS" p={qCham} tone="linha" />
              {/* virada: o poço do elevador e a cabine */}
              <g opacity={fade(poco)}>
                <rect x={SX0 + 14} y={TOPO[5]} width={58} height={(CHAO - TOPO[5]) * poco} fill={aa(0.06)} stroke={A.hex} strokeWidth={TRACO * 0.8} strokeDasharray="10 8" />
                {poco > 0.9 ? <rect x={SX0 + 18} y={cabY} width={50} height={48} rx={4} fill={aa(0.35)} stroke={A.hex} strokeWidth={TRACO} /> : null}
                <Rot x={872} y={CHAO - 30} texto="ELEVADOR" p={poco * (1 - desej)} cor={A.hex} size={24} />
              </g>
              {/* luz e vista */}
              <g opacity={fade(luz)}>
                <circle cx={900} cy={150} r={30} fill={aa(0.12)} stroke={LINHA} strokeWidth={TRACO} />
                {Array.from({ length: 8 }).map((_, k) => {
                  const a = (k / 8) * Math.PI * 2;
                  return <line key={k} x1={900 + Math.cos(a) * 42} y1={150 + Math.sin(a) * 42} x2={900 + Math.cos(a) * (42 + 16 * luz)} y2={150 + Math.sin(a) * (42 + 16 * luz)} stroke={LINHA} strokeWidth={TRACO * 0.8} strokeLinecap="round" />;
                })}
                <line x1={872} y1={176} x2={BX + BW * 0.6} y2={TOPO[5] + 20} stroke={LINHA} strokeWidth={TRACO * 0.67} strokeDasharray="8 10" opacity={0.7} />
                <Rot x={900} y={226} texto="LUZ" p={luz} cor={A.hex} size={24} />
              </g>
              <g opacity={fade(vista)}>
                <path d="M60 150 L90 150 L90 128 L120 128 L120 150 L150 150 L150 120 L166 104 L182 120 L182 150 L230 150 L230 134 L262 134 L262 150" fill="none" stroke={C.muted} strokeWidth={TRACO * 0.67} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - vista} />
                <line x1={BX + BW * 0.15} y1={TOPO[5] + 30} x2={170} y2={170} stroke={LINHA} strokeWidth={TRACO * 0.67} strokeDasharray="8 10" opacity={0.7} />
                <Rot x={166} y={204} texto="VISTA" p={vista} cor={A.hex} size={24} />
              </g>
              <Chamada x={BX + BW * 0.36} y={TOPO[5] + 34} bx={300} by={790} bw={480} texto="O MAIS DESEJADO" p={desej} tone="accent" />
            </g>
            {/* o último andar fica fora de `outros`: é o alvo do mergulho */}
            <Andar i={5} q={q(5)} ac={ac5} />
          </g>
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, 0, 0.4) * (1 - prog(t, c.h_segundo - 0.4, 0.2))} size={58}>PARIS, SÉCULO XIX</TituloFolha>
      <TituloFolha p={prog(t, c.h_segundo - 0.2, 0.35) * (1 - prog(t, c.n_varanda - 0.4, 0.2))} size={56}>O MELHOR ERA <G>O SEGUNDO</G></TituloFolha>
      <TituloFolha p={prog(t, c.n_varanda - 0.2, 0.35) * (1 - prog(t, c.s_cima - 0.4, 0.2))} size={56}>O <G>ANDAR NOBRE</G></TituloFolha>
      <TituloFolha p={prog(t, c.s_cima - 0.2, 0.35) * (1 - prog(t, c.v_elevador - 0.4, 0.2))} size={54}>DEBAIXO DO TELHADO</TituloFolha>
      <TituloFolha p={prog(t, c.v_elevador - 0.2, 0.35) * (1 - prog(t, c.a_numero - 0.85, 0.25))} size={52}>O ELEVADOR <G>INVERTE A ORDEM</G></TituloFolha>
      <SeloPlanta texto="PRÉDIO ILUSTRATIVO" p={prog(t, 0.4, 0.4) * (1 - prog(t, c.n_nobre - 0.6, 0.3))} />
    </div>
  );
};

/* ------------------------------------------------ 2 · o que o andar entrega ------------------------------------------------ */
export const Janela: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_numero - 0.55;
  if (t < ini - 0.05 || t > c.cta_quer + 0.4) return null;
  const sai = prog(t, c.cta_quer - 0.2, 0.5);
  const placa = prog(t, ini + 0.15, 0.5, ease.out);
  const apaga = prog(t, c.a_numero + 0.2, 0.5);
  const risca = prog(t, c.a_numero + 0.05, 0.4);
  const jan = prog(t, c.a_entrega - 0.7, 0.9, ease.out);
  const mostre = prog(t, c.a_mostre - 0.2, 0.5);
  const luz = prog(t, c.a_luz - 0.25, 0.6);
  const vista = prog(t, c.a_vista - 0.25, 0.6);
  const sil = prog(t, c.a_silencio - 0.25, 0.6);
  const ve = prog(t, c.d_ve - 0.25, 0.6, ease.out);
  const numero = prog(t, c.d_numero - 0.2, 0.4) * (1 - prog(t, c.d_ve - 0.3, 0.4));
  const ac = Math.max(mostre * 0.55, ve);
  const JX = 300, JY = 300, JW = 480, JH = 290;
  const cor = ac > 0.5 ? A.hex : LINHA;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.3), 1 - sai) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_mostre, s: 1.02, y: -4, e: ease.out }, { t: c.a_silencio, s: 1.0, e: ease.inOut }, { t: c.d_janela, s: 1.06, y: -14, e: ease.out }]}>
        <Prancha top={TOP} h={900}>
          <Contorno {...TELA} p={prog(t, ini, 0.6, ease.out)} tom={ac > 0.5 ? "accent" : "linha"} />
          <Rot x={540} y={168} texto="5º ANDAR · APARTAMENTO ILUSTRATIVO" p={prog(t, ini + 0.2, 0.5)} size={24} />
          <g opacity={1 - 0.6 * apaga}>
            <Comodo x={390} y={192} w={300} h={84} p={placa} titulo="5º ANDAR" titleSize={34} tone={apaga > 0.5 ? "muted" : "linha"} />
          </g>
          <line x1={372} y1={234} x2={372 + 336 * risca} y2={234} stroke={C.muted} strokeWidth={5} strokeLinecap="round" opacity={fade(risca)} />
          {numero > 0 ? <rect x={386} y={188} width={308} height={92} rx={6} fill="none" stroke={C.muted} strokeWidth={8} opacity={0.35 * numero * (0.6 + 0.4 * Math.sin(t * 7))} style={{ filter: "blur(6px)" }} /> : null}
          {/* a janela */}
          <g opacity={jan > 0 ? 1 : 0}>
            {ac > 0.05 ? <rect x={JX} y={JY} width={JW} height={JH} fill="none" stroke={aa(0.4 * ac)} strokeWidth={18} style={{ filter: "blur(14px)" }} /> : null}
            <rect x={JX} y={JY} width={JW} height={JH} fill={aa(0.08 * ac)} stroke={cor} strokeWidth={TRACO * 1.3} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - jan} />
            <g opacity={fade(jan - 0.3)} stroke={cor} strokeWidth={TRACO * 0.8}>
              <line x1={JX + JW / 2} y1={JY} x2={JX + JW / 2} y2={JY + JH} />
              <line x1={JX} y1={JY + JH * 0.38} x2={JX + JW} y2={JY + JH * 0.38} />
              <line x1={JX - 20} y1={JY + JH + 12} x2={JX + JW + 20} y2={JY + JH + 12} strokeWidth={TRACO * 1.2} />
            </g>
            {/* sol (luz) */}
            <g opacity={fade(Math.max(jan - 0.5, luz))}>
              <circle cx={JX + 92} cy={JY + 66} r={26} fill={aa(0.1 + 0.2 * luz)} stroke={luz > 0.5 ? A.hex : LINHA} strokeWidth={TRACO} />
              {Array.from({ length: 8 }).map((_, k) => {
                const a = (k / 8) * Math.PI * 2;
                const r0 = 36, r1 = 36 + 14 * Math.max(0.3, luz);
                return <line key={k} x1={JX + 92 + Math.cos(a) * r0} y1={JY + 66 + Math.sin(a) * r0} x2={JX + 92 + Math.cos(a) * r1} y2={JY + 66 + Math.sin(a) * r1} stroke={luz > 0.5 ? A.hex : LINHA} strokeWidth={TRACO * 0.8} strokeLinecap="round" />;
              })}
            </g>
            {/* telhados ao longe (vista) */}
            <path d={`M${JX + 10} ${JY + 250} L${JX + 60} ${JY + 250} L${JX + 60} ${JY + 214} L${JX + 110} ${JY + 214} L${JX + 110} ${JY + 250} L${JX + 170} ${JY + 250} L${JX + 170} ${JY + 196} L${JX + 196} ${JY + 172} L${JX + 222} ${JY + 196} L${JX + 222} ${JY + 250} L${JX + 300} ${JY + 250} L${JX + 300} ${JY + 222} L${JX + 360} ${JY + 222} L${JX + 360} ${JY + 250} L${JX + 470} ${JY + 250}`} fill="none" stroke={vista > 0.5 ? A.hex : C.muted} strokeWidth={TRACO * 0.8} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - clamp01(Math.max(jan - 0.4, vista))} />
            {/* silêncio: ondas de som que se calam */}
            <g opacity={fade(sil)} stroke={sil > 0.5 ? A.hex : LINHA} strokeWidth={TRACO * 0.8} fill="none" strokeLinecap="round">
              {[0, 1, 2].map((k) => <path key={k} d={`M${JX + JW - 120 + k * 18} ${JY + 40} q 10 22 0 44`} opacity={1 - sil * 0.75 * (k / 2)} />)}
              <line x1={JX + JW - 132} y1={JY + 36} x2={JX + JW - 60} y2={JY + 92} />
            </g>
          </g>
          <Chamada x={JX + 92} y={JY + 66} bx={130} by={650} bw={240} texto="LUZ" p={luz} tone="accent" />
          <Chamada x={JX + 196} y={JY + 200} bx={420} by={650} bw={240} texto="VISTA" p={vista} tone="accent" />
          <Chamada x={JX + JW - 96} y={JY + 64} bx={710} by={650} bw={240} texto="SILÊNCIO" p={sil} tone="accent" />
          <Rot x={540} y={810} texto="O QUE SE VÊ DA JANELA" p={ve} cor={A.hex} size={30} />
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.35) * (1 - prog(t, c.a_entrega - 0.7, 0.2))} size={56}>NÃO É <G>O NÚMERO</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_entrega - 0.5, 0.35) * (1 - prog(t, c.a_mostre - 0.4, 0.2))} size={56}>É O QUE <G>ELE ENTREGA</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_mostre - 0.2, 0.35) * (1 - prog(t, c.d_numero - 0.4, 0.2))} size={56}>NA VISITA, <G>MOSTRE</G></TituloFolha>
      <TituloFolha p={prog(t, c.d_numero - 0.2, 0.35)} size={52}>COMPRA O QUE <G>VÊ DA JANELA</G></TituloFolha>
    </div>
  );
};
