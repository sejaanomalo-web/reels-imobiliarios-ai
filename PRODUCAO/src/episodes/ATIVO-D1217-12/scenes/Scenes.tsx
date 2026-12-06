import React from "react";
import type { Timeline } from "../../types";
import {
  A, CamNoir, Figura, Halo, Holofote, Icone, Pilula, TituloNoir, ease, luz, prog,
} from "../../../estilos/pictograma";

/**
 * ATIVO-D1217-12 — "O lead que todos viram" (grade 17/12/2026 · 12h · FORA DA BOLHA · Pictograma).
 * Sem corte seco: 1968, uma figura sozinha ouve um pedido pelo interfone e se levanta (85%) → ao lado, quatro figuras-
 * fantasma (as gravações) e a mesma figura parada (31%) → quando todos veem, cada um espera o outro → travelling para o
 * grupo da equipe: um lead chega, cinco figuras olham o celular, ninguém responde → o holofote escolhe uma: UM NOME →
 * responsabilidade dividida por todos fica com ninguém → CtaNoir. Darley & Latané (1968).
 */
const CHAO = 1180;
type P = { t: number; tl: Timeline };
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>;
const Chao: React.FC = () => <line x1={-400} y1={CHAO} x2={1480} y2={CHAO} stroke="rgba(244,244,242,0.3)" strokeWidth={2} strokeDasharray="3 9" />;
const XS = [200, 370, 540, 710, 880];

/** Cabine em linha fina (o lugar de cada participante). */
const Cabine: React.FC<{ x: number; p: number; cor?: string }> = ({ x, p, cor = "rgba(244,244,242,0.45)" }) => (
  <g opacity={p}><path d={`M${x - 120} ${CHAO} V${CHAO - 300} H${x + 120} V${CHAO}`} fill="none" stroke={cor} strokeWidth={2.5} /></g>
);

/* ---------------------------------------------------------------- 1 · o experimento ---------------------------------------------------------------- */
export const Experimento: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = 1 - prog(t, c.v_grupo - 0.6, 0.45);
  if (on <= 0.001) return null;
  const dois = prog(t, c.n_quatro - 0.4, 0.6, ease.inOut);
  const xa = 540 - 270 * dois;
  const levanta = t > c.h_ajudou - 0.15;
  const todos = prog(t, c.e_todos - 0.3, 0.5);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.004} keys={[{ t: 0, s: 1.08, y: -14 }, { t: c.h_ajudou, s: 1.0, e: ease.out }, { t: c.n_quatro, s: 1.02, y: -6 }, { t: c.e_espera, s: 1.05, y: -10, e: ease.out }]}>
        <Svg>
          <Chao />
          <Holofote x={xa} chao={CHAO} w={420} p={prog(t, 0, 0.6) * 0.9} />
          <Holofote x={810} chao={CHAO} w={520} p={dois * 0.7} cor={t > c.n_trinta - 0.2 ? "#FFD9D4" : "#FFFFFF"} />
          {t > c.n_oitenta - 0.2 ? <Halo x={xa} y={900} r={220} p={0.35 * prog(t, c.n_oitenta - 0.2, 0.4)} cor={A.hex} /> : null}
          <Cabine x={xa} p={prog(t, 0.1, 0.5) * (1 - todos)} />
          <Icone t={t} nome="audio" x={xa} y={800} r={40} tom={t > c.h_sozinho - 0.2 ? "verde" : "branco"} p={prog(t, 0.2, 0.4) * (1 - todos)} />
          <Figura t={t} x={levanta ? xa + 60 : xa} y={CHAO} s={0.6} pose={levanta ? "andando" : "sentado"} tom={levanta && t < c.n_quatro ? "verde" : "luz"} p={1 - todos} />
          {/* a mesma situação, com quatro "outros" que eram gravações */}
          <Cabine x={810} p={dois * (1 - todos)} />
          <Icone t={t} nome="audio" x={810} y={800} r={40} tom="branco" p={dois * (1 - todos)} />
          <Figura t={t} x={810} y={CHAO} s={0.6} pose="sentado" tom="luz" p={dois * (1 - todos)} />
          {[0, 1, 2, 3].map((i) => <Figura key={i} t={t} x={690 + i * 80} y={CHAO - 360} s={0.28} pose="pe" tom="fantasma" fase={i} p={prog(t, c.n_quatro - 0.2 + i * 0.12, 0.3) * (1 - todos)} />)}
          {/* quando todos veem */}
          {XS.map((x, i) => <Figura key={x} t={t} x={x} y={CHAO} s={0.5} pose="pe" tom="luz" fase={i} p={todos * prog(t, c.e_todos - 0.3 + i * 0.08, 0.3)} flip={i % 2 === 1} />)}
        </Svg>
        <Pilula t={t} at={c.h_sozinho - 0.1} ate={c.h_ajudou - 0.2} x={540} y={590} texto="SOZINHO" tom="branco" size={28} />
        <Pilula t={t} at={c.h_ajudou - 0.1} ate={c.n_oitenta - 0.3} x={540} y={590} texto="AJUDOU" tom="verde" size={30} />
        <Pilula t={t} at={c.n_oitenta - 0.1} ate={c.e_todos - 0.4} x={xa} y={590} texto="SOZINHO: 85%" tom="verde" size={28} />
        <Pilula t={t} at={c.n_quatro - 0.1} ate={c.n_trinta - 0.2} x={810} y={590} texto="+ 4 OUVINDO" tom="cinza" size={24} />
        <Pilula t={t} at={c.n_trinta - 0.1} ate={c.e_todos - 0.4} x={810} y={590} texto="COM 4: 31%" tom="vermelho" size={28} />
        <Pilula t={t} at={c.e_espera - 0.1} ate={c.v_grupo - 0.6} x={540} y={1000} texto="CADA UM ESPERA O OUTRO" tom="vermelho" size={26} />
      </CamNoir>
      <TituloNoir t={t} at={0.05} ate={c.n_oitenta - 0.4} linhas={[{ texto: "UM EXPERIMENTO", size: 60 }, { texto: "DE 1968", cor: "verde", size: 104 }]} top={300} />
      <TituloNoir t={t} at={c.n_oitenta - 0.25} ate={c.e_todos - 0.4} linhas={[{ texto: "EM 1 MINUTO", size: 60 }, { texto: "85% × 31%", cor: "verde", size: 104 }]} top={300} />
      <TituloNoir t={t} at={c.e_todos - 0.25} ate={c.v_grupo - 0.6} linhas={[{ texto: "QUANDO TODOS VEEM,", size: 60 }, { texto: "NINGUÉM AGE", cor: "verde", size: 96 }]} top={300} />
    </div>
  );
};

/* ---------------------------------------------------------------- 2 · o grupo da equipe ---------------------------------------------------------------- */
export const Grupo: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, c.v_grupo - 0.7, c.cta_quer - 0.2, 0.5, 0.45);
  if (on <= 0.001) return null;
  const nome = prog(t, c.a_nome - 0.2, 0.5, ease.out);
  const ninguem = prog(t, c.v_ninguem - 0.2, 0.4) * (1 - nome);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} t0={c.v_grupo - 0.7} push={0.005} keys={[{ t: c.v_grupo - 0.7, s: 1.06 }, { t: c.v_grupo, s: 1.0, e: ease.out }, { t: c.a_nome, s: 1.04, y: -8 }, { t: c.d_ninguem + 0.4, s: 1.07, y: -12, e: ease.out }]}>
        <Svg>
          <Chao />
          <Holofote x={540} chao={CHAO} w={900} p={0.7 * (1 - nome)} cor={ninguem > 0.5 ? "#FFD9D4" : "#FFFFFF"} />
          <Holofote x={540} chao={CHAO} w={380} p={nome * 0.95} cor={A.hex} />
          {nome > 0 ? <Halo x={540} y={1000} r={240} p={0.35 * nome} cor={A.hex} /> : null}
          <Icone t={t} nome="chat" x={540} y={760} r={110} tom={nome > 0.5 ? "verde" : ninguem > 0.5 ? "vermelho" : "branco"} brilho={nome > 0.5} p={prog(t, c.v_grupo - 0.4, 0.4)} />
          <Icone t={t} nome="pessoa" x={540} y={748} r={44} tom={nome > 0.5 ? "verde" : "branco"} p={prog(t, c.v_grupo, 0.3)} />
          {XS.map((x, i) => {
            const eu = i === 2;
            return <Figura key={x} t={t} x={x} y={CHAO} s={0.5} fase={i} flip={i % 2 === 1}
              pose={eu && nome > 0.5 ? "apontando" : t > c.v_ve - 0.2 ? "celular" : "pe"}
              tom={eu && nome > 0.5 ? "verde" : nome > 0.5 ? "cinza" : "luz"} />;
          })}
        </Svg>
        <Pilula t={t} at={c.v_grupo - 0.1} ate={c.v_ve - 0.2} x={540} y={590} texto="LEAD NOVO NO GRUPO" tom="branco" size={26} />
        <Pilula t={t} at={c.v_ve - 0.1} ate={c.a_lead - 0.3} x={540} y={590} texto="TODO MUNDO VÊ" tom="branco" size={28} />
        <Pilula t={t} at={c.v_ninguem - 0.1} ate={c.a_lead - 0.3} x={540} y={925} texto="NINGUÉM RESPONDE" tom="vermelho" size={30} />
        <Pilula t={t} at={c.a_lead - 0.1} ate={c.d_todos - 0.3} x={540} y={590} texto="TODO LEAD QUE CHEGA" tom="branco" size={26} />
        <Pilula t={t} at={c.a_nome - 0.1} ate={c.d_todos - 0.3} x={540} y={925} texto="SAI COM UM NOME" tom="verde" size={30} />
        <Pilula t={t} at={c.d_todos - 0.1} ate={c.d_ninguem - 0.2} x={540} y={925} texto="DIVIDIDA POR TODOS" tom="cinza" size={28} />
        <Pilula t={t} at={c.d_ninguem - 0.1} x={540} y={925} texto="= DE NINGUÉM" tom="vermelho" size={30} />
      </CamNoir>
      <TituloNoir t={t} at={c.v_grupo - 0.35} ate={c.a_lead - 0.4} linhas={[{ texto: "NO GRUPO", size: 64 }, { texto: "É IGUAL", cor: "verde", size: 104 }]} top={300} />
      <TituloNoir t={t} at={c.a_lead - 0.25} ate={c.d_todos - 0.4} linhas={[{ texto: "UM LEAD,", size: 64 }, { texto: "UM NOME", cor: "verde", size: 104 }]} top={300} />
      <TituloNoir t={t} at={c.d_todos - 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "RESPONSABILIDADE", size: 60 }, { texto: "TEM DONO", cor: "verde", size: 104 }]} top={300} />
    </div>
  );
};
