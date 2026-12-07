import React from "react";
import type { Timeline } from "../../types";
import {
  A, aa, CamNoir, Figura, Halo, Holofote, IconeTraco, NOIR, Pilula, TituloNoir, ease, luz, prog,
} from "../../../estilos/pictograma";

/**
 * ATIVO-D1221-12 — "O imóvel diferente" (grade 21/12/2026 · 12h · FORA DA BOLHA · Pictograma).
 * Sem corte seco: um quadro com uma lista de itens iguais em linha fina e um só diferente, em verde; a pesquisadora
 * (1933) aponta; os iguais apagam e o diferente fica (efeito Von Restorff) → o quadro vira a rua do sábado: cinco casas
 * iguais; à noite elas deslizam e se fundem numa só → no resumo, as cinco voltam, cada uma com uma marca própria (sol da
 * tarde, árvore do parque…); o cliente escolhe a que lembra. Ilustrativo.
 */
const CHAO = 1230;
type P = { t: number; tl: Timeline };
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>;
const Chao: React.FC = () => <line x1={-400} y1={CHAO} x2={1480} y2={CHAO} stroke="rgba(244,244,242,0.3)" strokeWidth={2} strokeDasharray="3 9" />;

/** Casinha em linha fina (base no chão). */
const CasaLinha: React.FC<{ x: number; y: number; s?: number; cor?: string; p?: number }> = ({ x, y, s = 1, cor = NOIR.branco, p = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={p}>
    <path d="M-60 0 L-60 -90 L0 -140 L60 -90 L60 0 Z" fill="rgba(8,8,8,0.9)" stroke={cor} strokeWidth={4} strokeLinejoin="round" />
    <rect x={-16} y={-46} width={32} height={46} fill="none" stroke={cor} strokeWidth={3} />
    <rect x={-44} y={-80} width={22} height={20} fill="none" stroke={cor} strokeWidth={3} />
    <rect x={22} y={-80} width={22} height={20} fill="none" stroke={cor} strokeWidth={3} />
  </g>
);
const Sol: React.FC<{ x: number; y: number; p: number }> = ({ x, y, p }) => (
  <g transform={`translate(${x} ${y}) scale(${0.6 + 0.4 * p})`} opacity={p}>
    <circle r={22} fill="none" stroke={A.hex} strokeWidth={4} />
    {Array.from({ length: 8 }).map((_, i) => { const a = (i / 8) * Math.PI * 2; return <line key={i} x1={32 * Math.cos(a)} y1={32 * Math.sin(a)} x2={44 * Math.cos(a)} y2={44 * Math.sin(a)} stroke={A.hex} strokeWidth={4} strokeLinecap="round" />; })}
  </g>
);
const Arvore: React.FC<{ x: number; y: number; p: number }> = ({ x, y, p }) => (
  <g transform={`translate(${x} ${y}) scale(${0.6 + 0.4 * p})`} opacity={p}>
    <circle cx={0} cy={-62} r={36} fill="none" stroke={A.hex} strokeWidth={4} />
    <line x1={0} y1={-26} x2={0} y2={0} stroke={A.hex} strokeWidth={5} strokeLinecap="round" />
  </g>
);

/* ---------------------------------------------------------------- 1 · a lista ---------------------------------------------------------------- */
export const Lista: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = 1 - prog(t, c.v_cinco - 0.8, 0.45);
  if (on <= 0.001) return null;
  const quadro = luz(t, 0.05, 99, 0.6);
  const itens = 7, alvo = 4;
  const dif = prog(t, c.h_diferente - 0.2, 0.5, ease.out);
  const apaga = prog(t, c.l_memoria - 0.3, 0.8);
  const fig = prog(t, c.h_pesquisadora - 0.3, 0.5);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.004} keys={[{ t: 0, s: 1.08, y: -10 }, { t: c.h_lista, s: 1.0, e: ease.out }, { t: c.l_memoria, s: 1.12, x: -40, y: -40, e: ease.inOut }, { t: c.n_efeito, s: 1.0, e: ease.inOut }]}>
        <Svg>
          <Chao />
          <Holofote x={620} chao={CHAO} w={640} p={0.7 * quadro} />
          {dif > 0.01 ? <Halo x={640} y={640 + alvo * 70} r={200} p={0.35 * dif} cor={A.hex} /> : null}
          <g opacity={quadro}>
            <rect x={400} y={560} width={480} height={570} rx={10} fill="rgba(10,10,10,0.92)" stroke={NOIR.branco} strokeWidth={3} />
            {Array.from({ length: itens }).map((_, i) => {
              const y = 610 + i * 70;
              const e = i === alvo;
              const op = e ? 1 : 1 - 0.85 * apaga;
              return (
                <g key={i} opacity={op}>
                  {e && dif > 0.5
                    ? <circle cx={455} cy={y + 12} r={16} fill={aa(0.2)} stroke={A.hex} strokeWidth={4} />
                    : <rect x={441} y={y} width={28} height={24} rx={3} fill="none" stroke="rgba(244,244,242,0.7)" strokeWidth={3} />}
                  <line x1={495} y1={y + 12} x2={e ? 800 : 760 - (i % 3) * 40} y2={y + 12} stroke={e && dif > 0.5 ? A.hex : "rgba(244,244,242,0.55)"} strokeWidth={e && dif > 0.5 ? 7 : 4} strokeLinecap="round" />
                </g>
              );
            })}
          </g>
          <Figura t={t} x={250} y={CHAO} s={0.5} pose={t > c.l_diferente - 0.3 ? "apontando" : "pe"} tom={apaga > 0.5 ? "verde" : "luz"} p={fig} />
        </Svg>
        <Pilula t={t} at={c.l_memoria - 0.1} ate={c.v_cinco - 0.8} x={640} y={1180} texto="O DIFERENTE FICA NA MEMÓRIA" tom="verde" size={26} cheia />
      </CamNoir>
      <TituloNoir t={t} at={0.05} ate={c.l_hedwig - 0.4} linhas={[{ texto: "1933", cor: "verde", size: 110 }, { texto: "UMA PESQUISADORA ALEMÃ", size: 48 }]} top={290} />
      <TituloNoir t={t} at={c.l_hedwig - 0.25} ate={c.n_nome - 0.4} linhas={[{ texto: "HEDWIG", size: 64 }, { texto: "VON RESTORFF", cor: "verde", size: 92 }]} top={300} />
      <TituloNoir t={t} at={c.n_nome - 0.25} ate={c.v_cinco - 0.8} linhas={[{ texto: "EFEITO", size: 64 }, { texto: "VON RESTORFF", cor: "verde", size: 92 }]} top={300} />
    </div>
  );
};

const XS = [170, 355, 540, 725, 910];

/* ---------------------------------------------------------------- 2 · cinco visitas, uma lembrança ---------------------------------------------------------------- */
export const Cinco: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_cinco - 0.8;
  const on = luz(t, ini, c.a_resumo - 0.5, 0.5, 0.45);
  if (on <= 0.001) return null;
  const funde = prog(t, c.v_noite + 0.3, 1.4, ease.inOut);
  const noite = prog(t, c.v_noite - 0.3, 0.6);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} t0={ini} push={0.005} keys={[{ t: ini, s: 1.05 }, { t: c.v_cinco, s: 1.0, e: ease.out }, { t: c.v_so, s: 1.1, y: 30, e: ease.inOut }]}>
        <Svg>
          <Chao />
          <Holofote x={540} chao={CHAO} w={760} p={0.6 * (1 - 0.5 * noite)} />
          {XS.map((x, i) => (
            <CasaLinha key={i} x={x + (540 - x) * funde} y={1000} s={0.95} p={prog(t, ini + 0.15 + i * 0.1, 0.35) * (i === 2 ? 1 : 1 - 0.9 * funde)} cor={NOIR.branco} />
          ))}
          <Figura t={t} x={540} y={CHAO} s={0.42} pose={noite > 0.5 ? "cabisbaixo" : "pe"} tom={noite > 0.5 ? "cinza" : "luz"} p={prog(t, ini + 0.3, 0.5)} />
          {noite > 0.01 ? <circle cx={880} cy={640} r={34} fill="none" stroke="rgba(244,244,242,0.7)" strokeWidth={3} opacity={noite} /> : null}
        </Svg>
        <Pilula t={t} at={c.v_sabado - 0.1} ate={c.v_noite - 0.2} x={540} y={790} texto="5 VISITAS NO SÁBADO" tom="branco" size={26} />
        <Pilula t={t} at={c.v_so - 0.2} ate={c.a_resumo - 0.5} x={540} y={790} texto="QUAL ERA QUAL?" tom="vermelho" size={26} />
      </CamNoir>
      <TituloNoir t={t} at={ini + 0.1} ate={c.v_noite - 0.4} linhas={[{ texto: "AGORA, O SEU", size: 60 }, { texto: "CLIENTE", cor: "verde", size: 100 }]} top={300} />
      <TituloNoir t={t} at={c.v_noite - 0.25} ate={c.a_resumo - 0.5} linhas={[{ texto: "À NOITE,", size: 60 }, { texto: "VIRARAM UM SÓ", cor: "vermelho", size: 84 }]} top={300} />
    </div>
  );
};

/* ---------------------------------------------------------------- 3 · uma marca por imóvel ---------------------------------------------------------------- */
export const Marca: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_resumo - 0.6;
  const on = luz(t, ini, c.cta_quer - 0.2, 0.5, 0.45);
  if (on <= 0.001) return null;
  const abre = prog(t, c.a_resumo - 0.3, 0.9, ease.out);
  const sol = prog(t, c.a_varanda - 0.2, 0.5);
  const arv = prog(t, c.a_parque - 0.2, 0.5);
  const demais = prog(t, c.a_uma - 0.1, 0.8);
  const ok = prog(t, c.d_lembrar - 0.3, 0.5);
  const icones: ("lampada" | "chave" | "relogio")[] = ["lampada", "chave", "relogio"];
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} t0={ini} push={0.005} keys={[{ t: ini, s: 1.05 }, { t: c.a_resumo, s: 1.0, e: ease.out }, { t: c.a_varanda, s: 1.06, y: 20, e: ease.out }, { t: c.a_dez, s: 1.0, e: ease.inOut }, { t: c.d_escolhe, s: 1.05, y: -10 }]}>
        <Svg>
          <Chao />
          <Holofote x={540} chao={CHAO} w={880} p={0.8} cor={ok > 0.5 ? A.hex : "#FFFFFF"} />
          {ok > 0.01 ? <Halo x={XS[1]} y={920} r={180} p={0.3 * ok} cor={A.hex} /> : null}
          {XS.map((x, i) => (
            <CasaLinha key={i} x={540 + (x - 540) * abre} y={1000} s={0.95} p={abre} cor={(i === 1 && ok > 0.5) ? A.hex : NOIR.branco} />
          ))}
          <Sol x={XS[1] + 0} y={780} p={sol} />
          <Arvore x={XS[3]} y={830} p={arv} />
          {[0, 2, 4].map((xi, k) => (
            <g key={xi} transform={`translate(${XS[xi]} 800) scale(1.5)`} opacity={demais}><IconeTraco nome={icones[k]} cor={A.hex} w={4} /></g>
          ))}
          <Figura t={t} x={XS[1]} y={CHAO} s={0.4} pose={ok > 0.5 ? "comemorando" : "pe"} tom={ok > 0.5 ? "verde" : "luz"} p={prog(t, c.d_escolhe - 0.4, 0.5)} />
        </Svg>
        <Pilula t={t} at={c.a_varanda - 0.1} ate={c.a_dez - 0.3} x={XS[1] + 40} y={680} texto="VARANDA COM SOL DA TARDE" tom="verde" size={24} />
        <Pilula t={t} at={c.a_parque - 0.1} ate={c.a_dez - 0.3} x={XS[3] - 40} y={1110} texto="DO LADO DO PARQUE" tom="verde" size={24} />
        <Pilula t={t} at={c.a_dez - 0.2} ate={c.d_escolhe - 0.3} x={540} y={1170} texto="UMA MARCA POR IMÓVEL" tom="verde" size={26} cheia />
      </CamNoir>
      <TituloNoir t={t} at={ini + 0.2} ate={c.d_escolhe - 0.4} linhas={[{ texto: "NO RESUMO DA VISITA", size: 54 }, { texto: "UMA MARCA", cor: "verde", size: 104 }]} top={300} />
      <TituloNoir t={t} at={c.d_escolhe - 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "O CLIENTE ESCOLHE", size: 56 }, { texto: "O QUE LEMBRA", cor: "verde", size: 96 }]} top={300} />
    </div>
  );
};
