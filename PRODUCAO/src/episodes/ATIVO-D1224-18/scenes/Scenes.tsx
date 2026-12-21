import React from "react";
import type { Timeline } from "../../types";
import { F } from "../../../theme";
import {
  A, aa, CamNoir, Figura, Halo, Holofote, Icone, NOIR, Pilula, TituloNoir, ease, luz, prog,
} from "../../../estilos/pictograma";

/**
 * ATIVO-D1224-18 — "A árvore de 1882" (grade 24/12/2026 · 18h · HISTÓRIA QUE ENSINA · Pictograma).
 * Sem corte seco: uma rua de casas apagadas (1882, quase ninguém com luz elétrica) → o contorno de uma árvore se desenha;
 * o fio enrola e 80 pontos acendem um a um (Edward H. Johnson, empresa de Edison) → um jornalista anota → travelling:
 * EXPLICAR (o papel apaga) × MOSTRAR (a árvore acesa) → três diferenciais de imóvel que só convencem ligados (água quente
 * do aquecedor solar, brisa da janela, luz do fim da tarde) → a visita e o celular gravando 5 s → PROMESSA × PROVA.
 * Fontes: Guinness World Records; History.com; IEEE (árvore de Johnson, 22/12/1882, 80 lâmpadas feitas à mão, relato de
 * W. A. Croffut). As cores das lâmpadas são ditas na fala; no desenho, os pontos ficam brancos (paleta do modelo).
 */
const CHAO = 1240;
type P = { t: number; tl: Timeline };
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>;
const Chao: React.FC = () => <line x1={-400} y1={CHAO} x2={1480} y2={CHAO} stroke="rgba(244,244,242,0.3)" strokeWidth={2} strokeDasharray="3 9" />;
const L = "rgba(244,244,242,0.75)";

/* a árvore: triângulo com o fio em zigue-zague e 80 pontos ao longo dele */
const TOPO = 560, BASE = 1120, CX = 540, LARG = 440;
const borda = (y: number) => ((y - TOPO) / (BASE - TOPO)) * (LARG / 2);
const FIO: [number, number][] = (() => {
  const pts: [number, number][] = [];
  const n = 6;
  for (let i = 0; i <= n; i++) {
    const y = TOPO + 70 + ((BASE - 40 - (TOPO + 70)) / n) * i;
    const b = borda(y) - 14;
    pts.push(i % 2 ? [CX + b, y] : [CX - b, y]);
  }
  return pts;
})();
const segs = FIO.slice(1).map((p, i) => Math.hypot(p[0] - FIO[i][0], p[1] - FIO[i][1]));
const TOTAL = segs.reduce((a, b) => a + b, 0);
const noFio = (u: number): [number, number] => {
  let d = u * TOTAL;
  for (let i = 0; i < segs.length; i++) {
    if (d <= segs[i] || i === segs.length - 1) {
      const k = Math.min(1, d / segs[i]);
      return [FIO[i][0] + (FIO[i + 1][0] - FIO[i][0]) * k, FIO[i][1] + (FIO[i + 1][1] - FIO[i][1]) * k];
    }
    d -= segs[i];
  }
  return FIO[FIO.length - 1];
};
const PONTOS = Array.from({ length: 80 }, (_, i) => noFio((i + 0.5) / 80));

const Arvore: React.FC<{ contorno: number; fio: number; acesas: number; verde?: number }> = ({ contorno, fio, acesas, verde = 0 }) => {
  const cor = verde > 0.5 ? A.hex : NOIR.branco;
  return (
    <g>
      <path d={`M${CX} ${TOPO} L${CX + LARG / 2} ${BASE} L${CX - LARG / 2} ${BASE} Z`} fill="none" stroke={L} strokeWidth={4} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - contorno} />
      <rect x={CX - 30} y={BASE} width={60} height={(CHAO - BASE) * contorno} fill="none" stroke={L} strokeWidth={4} />
      <polyline points={FIO.map((p) => p.join(",")).join(" ")} fill="none" stroke="rgba(244,244,242,0.4)" strokeWidth={2} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - fio} />
      {PONTOS.map(([x, y], i) => {
        const k = Math.max(0, Math.min(1, acesas * 80 - i));
        if (k <= 0) return null;
        return <circle key={i} cx={x} cy={y} r={7} fill={cor} opacity={k} style={{ filter: `drop-shadow(0 0 8px ${verde > 0.5 ? aa(0.8) : "rgba(255,255,255,0.8)"})` }} />;
      })}
      <path d={`M${CX} ${TOPO - 34} l9 22 l24 2 l-18 15 l6 23 l-21 -12 l-21 12 l6 -23 l-18 -15 l24 -2 Z`} fill={acesas > 0.99 ? cor : "none"} stroke={L} strokeWidth={3} opacity={contorno} />
    </g>
  );
};

/* ------------------------------------------------------------ 1 · 1882 ------------------------------------------------------------ */
export const Arvore1882: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = 1 - prog(t, c.v_explicou - 0.8, 0.5);
  if (on <= 0.001) return null;
  const cena = luz(t, 0.05, 99, 0.6);
  const casas = prog(t, c.h_ninguem - 0.3, 0.6) * (1 - prog(t, c.h_arvore - 0.3, 0.6));
  const contorno = prog(t, c.h_acendeu - 0.2, 1.0, ease.inOut);
  const fio = prog(t, c.j_enrolou - 0.2, 1.0, ease.inOut);
  const acesas = prog(t, c.j_oitenta - 0.3, 1.6, ease.linear);
  const jorn = prog(t, c.j_jornalista - 0.2, 0.5);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.004} keys={[{ t: 0, s: 1.08, y: 40 }, { t: c.h_acendeu, s: 1.0, e: ease.inOut }, { t: c.j_oitenta, s: 1.06, y: -30, e: ease.inOut }, { t: c.j_jornalista, s: 1.0, e: ease.inOut }]}>
        <Svg>
          <Chao />
          <Holofote x={540} chao={CHAO} w={760} p={0.45 * cena + 0.35 * acesas} />
          {acesas > 0.01 ? <Halo x={CX} y={860} r={380} p={0.3 * acesas} /> : null}
          {/* a rua apagada */}
          <g opacity={casas}>
            {[0, 1, 2, 3, 4].map((i) => <Icone key={i} nome="casa" x={140 + i * 200} y={960} r={64} tom="cinza" p={1} />)}
          </g>
          <Arvore contorno={contorno} fio={fio} acesas={acesas} />
          <Figura t={t} x={190} y={CHAO} s={0.6} pose={acesas > 0.1 ? "apontando" : "pe"} tom="luz" p={prog(t, c.h_executivo - 0.3, 0.5)} />
          <Figura t={t} x={880} y={CHAO} s={0.56} pose="pe" tom={jorn > 0.5 ? "luz" : "cinza"} flip p={jorn} />
          {jorn > 0.01 ? <Icone nome="documento" x={880} y={980} r={42} tom="branco" p={prog(t, c.j_escreveu - 0.2, 0.4)} /> : null}
        </Svg>
        <Pilula t={t} at={c.h_edison - 0.2} ate={c.j_enrolou - 0.2} x={540} y={470} texto="EMPRESA DE THOMAS EDISON" tom="branco" size={26} />
        <Pilula t={t} at={c.j_johnson - 0.2} ate={c.j_mao - 0.3} x={540} y={470} texto="EDWARD H. JOHNSON · NOVA YORK" tom="branco" size={26} />
        <Pilula t={t} at={c.j_vermelhas - 0.2} ate={c.j_jornalista - 0.3} x={540} y={1300} texto="VERMELHAS · BRANCAS · AZUIS" tom="branco" size={26} />
        <Pilula t={t} at={c.j_mao - 0.2} ate={c.v_explicou - 0.8} x={540} y={470} texto="FEITAS À MÃO" tom="verde" size={28} cheia />
        <Pilula t={t} at={c.j_escreveu - 0.15} ate={c.v_explicou - 0.8} x={780} y={1300} texto="UM JORNALISTA ESCREVEU" tom="branco" size={24} />
      </CamNoir>
      <TituloNoir t={t} at={0.05} ate={c.h_acendeu - 0.3} linhas={[{ texto: "1882", size: 100 }, { texto: "QUASE NINGUÉM TINHA LUZ", size: 56 }]} top={290} />
      <TituloNoir t={t} at={c.h_acendeu - 0.15} ate={c.j_oitenta - 0.3} linhas={[{ texto: "ENTÃO ACENDERAM", size: 60 }, { texto: "UMA ÁRVORE", cor: "verde", size: 86 }]} top={290} />
      <TituloNoir t={t} at={c.j_oitenta - 0.15} ate={c.v_explicou - 0.8} linhas={[{ texto: "80 LÂMPADAS", cor: "verde", size: 88 }, { texto: "EM 22/12/1882", size: 56 }]} top={290} />
    </div>
  );
};

/* ------------------------------------------------------------ 2 · mostrar funcionando ------------------------------------------------------------ */
const DIF = [
  { x: 210, cue: "i_agua", texto: "ÁGUA QUENTE" },
  { x: 540, cue: "i_brisa", texto: "BRISA" },
  { x: 870, cue: "i_luz", texto: "LUZ DA TARDE" },
];
const Vinheta: React.FC<{ i: number; x: number; y: number; t: number; k: number }> = ({ i, x, y, t, k }) => {
  const cor = A.hex;
  const anda = (t * 0.9) % 1;
  return (
    <g transform={`translate(${x} ${y})`} opacity={k}>
      <circle r={120} fill="rgba(8,8,8,0.88)" stroke={cor} strokeWidth={4} style={{ filter: `drop-shadow(0 0 12px ${aa(0.5)})` }} />
      {i === 0 ? (
        <g stroke={NOIR.branco} strokeWidth={4} fill="none" strokeLinecap="round">
          {/* placa solar + chuveiro com gotas caindo */}
          <path d="M-70 -50 L-10 -50 L-24 -20 L-84 -20 Z" />
          <line x1={-47} y1={-50} x2={-61} y2={-20} />
          <path d="M30 -60 L30 -40 L10 -30 L50 -30 Z" />
          {[0, 1, 2].map((j) => <line key={j} x1={18 + j * 12} y1={-14 + ((anda + j * 0.3) % 1) * 60} x2={18 + j * 12} y2={-4 + ((anda + j * 0.3) % 1) * 60} stroke={cor} />)}
          <path d="M-60 40 q8 -14 0 -28 M-40 40 q8 -14 0 -28" stroke={cor} />
        </g>
      ) : i === 1 ? (
        <g stroke={NOIR.branco} strokeWidth={4} fill="none" strokeLinecap="round">
          {/* janela aberta + vento */}
          <rect x={-60} y={-60} width={70} height={110} />
          <path d="M10 -60 L40 -50 L40 60 L10 50" />
          {[0, 1, 2].map((j) => <path key={j} d={`M${-90 + ((anda + j * 0.33) % 1) * 60} ${-20 + j * 28} q20 -10 40 0`} stroke={cor} />)}
        </g>
      ) : (
        <g stroke={NOIR.branco} strokeWidth={4} fill="none" strokeLinecap="round">
          {/* sol baixo entrando pela janela */}
          <circle cx={-40} cy={10} r={26} stroke={cor} />
          {[0, 1, 2, 3, 4].map((j) => <line key={j} x1={-40 + Math.cos((j * 45 - 180) * Math.PI / 180) * 38} y1={10 + Math.sin((j * 45 - 180) * Math.PI / 180) * 38} x2={-40 + Math.cos((j * 45 - 180) * Math.PI / 180) * 52} y2={10 + Math.sin((j * 45 - 180) * Math.PI / 180) * 52} stroke={cor} />)}
          <rect x={20} y={-50} width={60} height={90} />
          <line x1={-10} y1={40} x2={80} y2={60} stroke={cor} opacity={0.6} />
        </g>
      )}
    </g>
  );
};

export const Prova: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_explicou - 0.8;
  const on = luz(t, ini, c.cta_quer - 0.2, 0.6, 0.45);
  if (on <= 0.001) return null;
  const exp = prog(t, c.v_explicou - 0.1, 0.4);
  const apaga = prog(t, c.v_mostrou - 0.2, 0.5);
  const mostra = prog(t, c.v_mostrou - 0.1, 0.5);
  const sai1 = prog(t, c.i_diferencial - 0.5, 0.5);
  const dif = DIF.map((d) => prog(t, c[d.cue] - 0.2, 0.5, ease.out));
  const sai2 = prog(t, c.a_visita - 0.4, 0.5);
  const visita = prog(t, c.a_visita - 0.2, 0.5);
  const grava = prog(t, c.a_grave - 0.2, 0.4);
  const fim = prog(t, c.d_funcionando - 0.2, 0.6);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} t0={ini} push={0.005} keys={[{ t: ini, s: 1.08, x: 100 }, { t: c.v_mostrou, s: 1.0, e: ease.inOut }, { t: c.i_agua, s: 1.03, y: -20, e: ease.inOut }, { t: c.a_visita, s: 1.0, e: ease.inOut }]}>
        <Svg>
          <Chao />
          <Holofote x={540} chao={CHAO} w={860} p={0.7} cor={fim > 0.5 ? A.hex : "#FFFFFF"} />
          {fim > 0.01 ? <Halo x={540} y={820} r={360} p={0.26 * fim} cor={A.hex} /> : null}
          {/* explicar × mostrar */}
          <g opacity={1 - sai1}>
            <g opacity={exp * (1 - 0.65 * apaga)}>
              <Icone nome="documento" x={290} y={860} r={90} tom={apaga > 0.5 ? "cinza" : "branco"} p={1} />
              <text x={290} y={1020} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={36} fill={apaga > 0.5 ? NOIR.cinza : NOIR.branco}>EXPLICAR</text>
            </g>
            <g opacity={mostra} transform="translate(790 880) scale(0.5) translate(-540 -880)">
              <Arvore contorno={1} fio={1} acesas={1} verde={1} />
            </g>
            <text x={790} y={1020} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={36} fill={A.hex} opacity={mostra}>MOSTRAR</text>
          </g>
          {/* os diferenciais */}
          <g opacity={sai1 * (1 - sai2)}>
            {DIF.map((d, i) => (
              <g key={d.texto}>
                <Vinheta i={i} x={d.x} y={820} t={t} k={dif[i]} />
                <text x={d.x} y={1000} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={32} fill={NOIR.branco} opacity={dif[i]}>{d.texto}</text>
              </g>
            ))}
          </g>
          {/* a visita e o celular */}
          <Figura t={t} x={300} y={CHAO} s={0.62} pose={grava > 0.5 ? "celular" : "apontando"} tom={fim > 0.5 ? "verde" : "luz"} item={grava > 0.5 ? "celular" : undefined} p={visita} />
          <Figura t={t} x={780} y={CHAO} s={0.58} pose={fim > 0.5 ? "comemorando" : "pe"} tom="luz" flip p={visita} />
          {visita > 0.01 ? <Vinheta i={2} x={540} y={820} t={t} k={visita} /> : null}
          {grava > 0.01 ? <circle cx={410} cy={1000} r={14} fill={NOIR.vermelho} opacity={grava * (0.6 + 0.4 * Math.sin(t * 8))} /> : null}
        </Svg>
        <Pilula t={t} at={c.i_agua - 0.1} ate={c.a_visita - 0.4} x={210} y={1070} texto="AQUECEDOR SOLAR" tom="cinza" size={24} />
        <Pilula t={t} at={c.i_brisa - 0.1} ate={c.a_visita - 0.4} x={540} y={1070} texto="JANELA ABERTA" tom="cinza" size={24} />
        <Pilula t={t} at={c.i_luz - 0.1} ate={c.a_visita - 0.4} x={870 - 30} y={1070} texto="FIM DA TARDE" tom="cinza" size={24} />
        <Pilula t={t} at={c.a_grave - 0.1} ate={c.cta_quer - 0.3} x={540} y={1060} texto="GRAVE EM 5 SEGUNDOS" tom="verde" size={28} cheia />
      </CamNoir>
      <TituloNoir t={t} at={ini + 0.2} ate={c.i_diferencial - 0.4} linhas={[{ texto: "NÃO EXPLICOU", size: 64 }, { texto: "MOSTROU FUNCIONANDO", cor: "verde", size: 66 }]} top={290} />
      <TituloNoir t={t} at={c.i_diferencial - 0.25} ate={c.a_visita - 0.4} linhas={[{ texto: "O DIFERENCIAL", size: 62 }, { texto: "SÓ CONVENCE LIGADO", cor: "verde", size: 70 }]} top={290} />
      <TituloNoir t={t} at={c.a_visita - 0.25} ate={c.d_explicado - 0.4} linhas={[{ texto: "NA VISITA", size: 60 }, { texto: "DEIXE ACONTECER", cor: "verde", size: 74 }]} top={290} />
      <TituloNoir t={t} at={c.d_explicado - 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "EXPLICADO: PROMESSA", size: 60 }, { texto: "FUNCIONANDO: PROVA", cor: "verde", size: 68 }]} top={290} />
    </div>
  );
};
