import React from "react";
import type { Timeline } from "../../types";
import { F } from "../../../theme";
import {
  A, aa, Bolha, CamNoir, Figura, Halo, Holofote, Icone, NOIR, Pilula, TituloNoir, ease, luz, prog,
} from "../../../estilos/pictograma";

/**
 * ATIVO-D1222-12 — "Os dezoito segundos" (grade 22/12/2026 · 12h · FORA DA BOLHA · Pictograma).
 * Sem corte seco: no consultório noir o paciente começa a falar e a fala sai como uma linha de traços; o cronômetro corre
 * até 18 S e a linha é cortada; o que ficou dentro dele brilha fraco → travelling: o médico vira o corretor e o paciente
 * vira o cliente; a linha é cortada de novo quando o corretor pula para o imóvel; DEIXE TERMINAR: a linha vai até o fim;
 * TEM MAIS ALGUMA COISA? e um último traço verde traz o detalhe. Personagens ilustrativos; estudo de 1984 (Beckman & Frankel).
 */
const CHAO = 1230;
const XP = 790; // paciente / cliente (fala)
const XO = 290; // médico / corretor (ouve)
const YF = 1050; // altura da fala
type P = { t: number; tl: Timeline };
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>;
const Chao: React.FC = () => <line x1={-400} y1={CHAO} x2={1480} y2={CHAO} stroke="rgba(244,244,242,0.3)" strokeWidth={2} strokeDasharray="3 9" />;

/** A fala: traços de tamanhos variados saindo de x0 para a esquerda até x1; `p` = quanto já foi dito (0–1). */
const TRACOS = [64, 30, 92, 40, 54, 26, 78, 46, 34, 70, 28, 52];
const Fala: React.FC<{ x0: number; x1: number; y: number; p: number; cor?: string; ate?: number; w?: number }> = ({ x0, x1, y, p, cor = NOIR.branco, ate = 1, w = 7 }) => {
  const tot = TRACOS.reduce((s, v) => s + v + 14, 0);
  const esc = (x0 - x1) / tot;
  const lim = Math.min(p, ate) * (x0 - x1);
  let x = x0;
  const out: React.ReactNode[] = [];
  TRACOS.forEach((v, i) => {
    const len = v * esc, ini = x0 - x;
    if (ini < lim) {
      const l = Math.min(len, lim - ini);
      out.push(<line key={i} x1={x} y1={y} x2={x - l} y2={y} stroke={cor} strokeWidth={w} strokeLinecap="round" />);
    }
    x -= len + 14 * esc;
  });
  return <g style={{ filter: cor === A.hex ? `drop-shadow(0 0 10px ${aa(0.6)})` : "drop-shadow(0 0 8px rgba(255,255,255,0.35))" }}>{out}</g>;
};

/** Corte da fala: tesoura em X vermelho na ponta. */
const Corte: React.FC<{ x: number; y: number; p: number }> = ({ x, y, p }) => (
  <g transform={`translate(${x} ${y}) scale(${0.6 + 0.4 * p})`} opacity={p}>
    <line x1={-18} y1={-18} x2={18} y2={18} stroke={NOIR.vermelho} strokeWidth={7} strokeLinecap="round" />
    <line x1={18} y1={-18} x2={-18} y2={18} stroke={NOIR.vermelho} strokeWidth={7} strokeLinecap="round" />
  </g>
);

/** O que ficou sem ser dito: pontos fracos no peito de quem fala. */
const Guardado: React.FC<{ t: number; x: number; p: number; brilho: number }> = ({ t, x, p, brilho }) => (
  <g opacity={p}>
    {[[-14, -92], [10, -104], [-4, -78], [16, -84], [-12, -112]].map(([dx, dy], i) => (
      <circle key={i} cx={x + dx} cy={CHAO + dy} r={5 + 2 * brilho} fill={NOIR.branco} opacity={0.25 + 0.5 * brilho * (0.6 + 0.4 * Math.sin(t * 5 + i))} />
    ))}
  </g>
);

/** Cronômetro em linha fina, número em JetBrains Mono. */
const Cronometro: React.FC<{ t: number; x: number; y: number; seg: number; alerta: number; p: number }> = ({ x, y, seg, alerta, p }) => {
  const cor = alerta > 0.5 ? NOIR.vermelho : NOIR.branco;
  const ang = (seg / 60) * Math.PI * 2;
  return (
    <g transform={`translate(${x} ${y}) scale(${0.85 + 0.15 * p})`} opacity={p}>
      <circle r={118} fill="rgba(8,8,8,0.88)" stroke={cor} strokeWidth={5} />
      <rect x={-18} y={-146} width={36} height={20} rx={4} fill="none" stroke={cor} strokeWidth={4} />
      {Array.from({ length: 12 }).map((_, i) => { const a = (i / 12) * Math.PI * 2; return <line key={i} x1={100 * Math.sin(a)} y1={-100 * Math.cos(a)} x2={110 * Math.sin(a)} y2={-110 * Math.cos(a)} stroke="rgba(244,244,242,0.5)" strokeWidth={3} />; })}
      <line x1={0} y1={0} x2={78 * Math.sin(ang)} y2={-78 * Math.cos(ang)} stroke={cor} strokeWidth={5} strokeLinecap="round" />
      <text x={0} y={52} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={56} fill={cor}>{`${Math.floor(seg)} S`}</text>
    </g>
  );
};

/* ---------------------------------------------------------------- 1 · a consulta de 1984 ---------------------------------------------------------------- */
export const Consulta: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = 1 - prog(t, c.v_primeira - 0.8, 0.5);
  if (on <= 0.001) return null;
  const cena = luz(t, 0.05, 99, 0.6);
  const fala = prog(t, c.h_paciente - 0.1, c.h_interrompido - c.h_paciente + 0.1, ease.linear);
  const corte = prog(t, c.h_interrompido - 0.05, 0.3, ease.out);
  const seg = 18 * prog(t, c.h_paciente - 0.1, c.h_dezoito - c.h_paciente + 0.25, ease.linear);
  const alerta = prog(t, c.h_dezoito - 0.05, 0.2);
  const crono = prog(t, c.h_cronometraram - 0.2, 0.5);
  const guarda = prog(t, c.f_maioria - 0.3, 0.6);
  const brilho = prog(t, c.l_importava - 0.3, 0.6);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.004} keys={[{ t: 0, s: 1.08, y: -10 }, { t: c.h_paciente, s: 1.0, e: ease.out }, { t: c.h_dezoito, s: 1.06, y: -30, e: ease.inOut }, { t: c.f_maioria, s: 1.1, x: -60, y: -60, e: ease.inOut }, { t: c.l_autores, s: 1.02, e: ease.inOut }]}>
        <Svg>
          <Chao />
          <Holofote x={540} chao={CHAO} w={760} p={0.7 * cena} />
          {brilho > 0.01 ? <Halo x={XP} y={CHAO - 100} r={170} p={0.3 * brilho} /> : null}
          <line x1={430} y1={CHAO - 92} x2={650} y2={CHAO - 92} stroke="rgba(244,244,242,0.45)" strokeWidth={4} opacity={cena} />
          <line x1={450} y1={CHAO - 92} x2={450} y2={CHAO} stroke="rgba(244,244,242,0.35)" strokeWidth={4} opacity={cena} />
          <line x1={630} y1={CHAO - 92} x2={630} y2={CHAO} stroke="rgba(244,244,242,0.35)" strokeWidth={4} opacity={cena} />
          <Figura t={t} x={XO} y={CHAO} s={0.62} pose="sentado" tom="cinza" p={cena} flip />
          <Figura t={t} x={XP} y={CHAO} s={0.62} pose={corte > 0.5 ? "cabisbaixo" : "pe"} tom="luz" p={cena} />
          <Fala x0={XP - 40} x1={XO + 40} y={YF} p={fala} ate={0.55} />
          {corte > 0.01 ? <Corte x={XP - 40 - 0.55 * (XP - XO - 80) - 30} y={YF} p={corte} /> : null}
          <Guardado t={t} x={XP} p={guarda} brilho={brilho} />
          <Cronometro t={t} x={540} y={760} seg={seg} alerta={alerta} p={crono * (1 - prog(t, c.l_autores - 0.3, 0.5))} />
        </Svg>
        <Pilula t={t} at={c.h_pesquisadores - 0.1} ate={c.h_paciente - 0.2} x={540} y={960} texto="CONSULTAS CRONOMETRADAS" tom="branco" size={26} />
      </CamNoir>
      <TituloNoir t={t} at={0.05} ate={c.h_interrompido - 0.3} linhas={[{ texto: "1984", cor: "verde", size: 110 }, { texto: "DOIS PESQUISADORES", size: 52 }]} top={290} />
      <TituloNoir t={t} at={c.h_interrompido - 0.15} ate={c.f_maioria - 0.4} linhas={[{ texto: "INTERROMPIDO", size: 70 }, { texto: "AOS 18 SEGUNDOS", cor: "vermelho", size: 74 }]} top={300} />
      <TituloNoir t={t} at={c.f_maioria - 0.25} ate={c.l_autores - 0.4} linhas={[{ texto: "A MAIORIA", size: 70 }, { texto: "NÃO TERMINOU A FALA", cor: "vermelho", size: 62 }]} top={300} />
      <TituloNoir t={t} at={c.l_autores - 0.25} ate={c.v_primeira - 0.8} linhas={[{ texto: "O QUE IMPORTAVA", size: 66 }, { texto: "FICOU SEM SER DITO", cor: "vermelho", size: 64 }]} top={300} />
      <Pilula t={t} at={c.h_dezoito + 0.2} ate={c.v_primeira - 0.8} x={540} y={1490} texto="ESTUDO DE 1984 · EM MÉDIA" tom="cinza" size={24} />
    </div>
  );
};

/* ---------------------------------------------------------------- 2 · a primeira conversa com o cliente ---------------------------------------------------------------- */
export const Conversa: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_primeira - 0.8;
  const on = luz(t, ini, c.cta_quer - 0.2, 0.6, 0.45);
  if (on <= 0.001) return null;
  // 1ª tentativa: a fala é cortada quando "a gente já pula para o imóvel"
  const fala1 = prog(t, c.a_contar - 0.1, c.a_pula - c.a_contar + 0.1, ease.linear);
  const corte = prog(t, c.a_pula - 0.05, 0.3, ease.out) * (1 - prog(t, c.a_terminar - 0.2, 0.4));
  // "deixe terminar": a linha segue até o fim
  const fala2 = prog(t, c.a_terminar - 0.1, c.a_pergunte - c.a_terminar - 0.2, ease.inOut);
  const falaP = Math.max(fala1 * 0.5, 0.5 + 0.5 * fala2) * (fala1 > 0 ? 1 : 0);
  const ate = t < c.a_terminar - 0.1 ? 0.5 : 1;
  const extra = prog(t, c.a_coisa - 0.1, 1.0, ease.out);
  const ok = prog(t, c.d_detalhe - 0.3, 0.6);
  const casa = prog(t, c.a_pula - 0.15, 0.35) * (1 - prog(t, c.a_terminar - 0.3, 0.4));
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} t0={ini} push={0.005} keys={[{ t: ini, s: 1.12, x: 120 }, { t: c.v_primeira + 0.4, s: 1.0, e: ease.inOut }, { t: c.a_pula, s: 1.06, x: 40, e: ease.out }, { t: c.a_terminar, s: 1.0, e: ease.inOut }, { t: c.a_coisa, s: 1.08, x: -30, y: 20, e: ease.inOut }, { t: c.d_fim, s: 1.0, e: ease.inOut }]}>
        <Svg>
          <Chao />
          <Holofote x={540} chao={CHAO} w={820} p={0.75} cor={ok > 0.5 ? A.hex : "#FFFFFF"} />
          {ok > 0.01 ? <Halo x={540} y={CHAO - 140} r={300} p={0.28 * ok} cor={A.hex} /> : null}
          <Figura t={t} x={XO} y={CHAO} s={0.62} pose={casa > 0.5 ? "apontando" : "pe"} tom={ok > 0.5 ? "verde" : "luz"} item="pasta" p={prog(t, ini + 0.2, 0.5)} />
          <Figura t={t} x={XP} y={CHAO} s={0.62} pose={corte > 0.5 ? "cabisbaixo" : "pe"} tom={ok > 0.5 ? "verde" : "luz"} flip p={prog(t, ini + 0.3, 0.5)} />
          <Fala x0={XP - 40} x1={XO + 40} y={YF} p={falaP} ate={ate} />
          {corte > 0.01 ? <Corte x={XP - 40 - 0.5 * (XP - XO - 80) - 30} y={YF} p={corte} /> : null}
          {casa > 0.01 ? <g transform={`translate(${XO + 70} ${YF - 150})`}><Icone nome="casa" x={0} y={0} r={46} tom="branco" p={casa} /></g> : null}
          <Fala x0={XP - 40} x1={XO + 40} y={YF - 70} p={extra} ate={0.32} cor={A.hex} w={9} />
          {extra > 0.3 ? <Icone nome="lampada" x={XP - 40 - 0.32 * (XP - XO - 80) - 60} y={YF - 70} r={40} tom="verde" p={prog(t, c.a_coisa + 0.4, 0.4)} brilho t={t} /> : null}
        </Svg>
        <Pilula t={t} at={c.v_cliente - 0.1} ate={c.a_contar - 0.3} x={540} y={900} texto="PRIMEIRA CONVERSA" tom="branco" size={26} />
        <Pilula t={t} at={c.a_terminar - 0.1} ate={c.a_pergunte - 0.3} x={540} y={900} texto="DEIXE TERMINAR" tom="verde" size={28} cheia />
      </CamNoir>
      <TituloNoir t={t} at={ini + 0.2} ate={c.a_contar - 0.4} linhas={[{ texto: "COM O CLIENTE", size: 60 }, { texto: "A MESMA COISA", cor: "vermelho", size: 84 }]} top={300} />
      <TituloNoir t={t} at={c.a_contar - 0.25} ate={c.a_terminar - 0.4} linhas={[{ texto: "ELE CONTA O QUE PROCURA", size: 48 }, { texto: "E A GENTE PULA", cor: "vermelho", size: 80 }]} top={300} />
      <TituloNoir t={t} at={c.a_terminar - 0.25} ate={c.a_pergunte - 0.4} linhas={[{ texto: "DEIXE", size: 70 }, { texto: "TERMINAR", cor: "verde", size: 104 }]} top={300} />
      <Bolha t={t} at={c.a_pergunte - 0.1} ate={c.d_detalhe - 0.4} x={XO + 30} y={800} texto="TEM MAIS ALGUMA COISA?" tom="verde" size={34} />
      <TituloNoir t={t} at={c.d_detalhe - 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "O DETALHE QUE DECIDE", size: 56 }, { texto: "VEM NO FIM", cor: "verde", size: 100 }]} top={300} />
    </div>
  );
};
