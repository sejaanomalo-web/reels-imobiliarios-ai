import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { C, DS, type AtmosferaNome } from "../../../theme";
import {
  Bloco, Boneco, Casa, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, sp, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0103-15 — "Os aviões que voltaram" (grade 03/01/2027 · 15h · FORA DA BOLHA · Maquete 3D).
 * Um só mundo: o avião de argila com furos nas asas → só os que voltaram → o motor sem marca e o avião que não voltou → travelling: a casa,
 * três visitantes na luz e a fila escura de quem nem veio → o corretor vai até a fila, cinco acendem → a resposta que se repete é o ponto fraco.
 * Fonte: Wikipedia (Survivorship bias; memorandos de Abraham Wald, 1943). Furos e respostas ilustrativos; sem insígnia, bandeira ou arma.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const R: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: C.warn }}>{children}</span>;
const CTA_BASE: V3 = [30, 0, -12];
const VENDA: V3 = [14, 0, 0];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "memoria", chip: "SEGUNDA GUERRA", titulo: <>Onde está <R>o perigo?</R></> },
  { de: ini(tl, "wald") + 0.1, atm: "dados", chip: "ABRAHAM WALD", titulo: <>Só os que <G>voltaram</G></> },
  { de: ini(tl, "motor") + 0.1, atm: "tensao", chip: "O QUE FALTAVA", titulo: <>Motor <R>sem marca</R></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "A VIRADA", titulo: <>E quem <R>nem veio?</R></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "O MÉTODO", titulo: <>Pergunte <G>a cinco</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "O RESULTADO", titulo: <>Silêncio <G>é dado</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d: number, ay: number): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, ay + 0.46 * d, d], alvo: [x, ay, 0] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 12.6, 1.2), fov: 40 },
  { t: c.h_furos, ...est(0, 11.9, 1.15), fov: 40, e: ease.inOut },
  { t: c.h_perigo + 1.2, ...est(0, 11.4, 1.1), fov: 40, e: ease.inOut },
  { t: c.t_wald, ...est(0, 12.4, 1.15), fov: 40, e: ease.inOut },
  { t: c.t_asa, ...est(0, 12.0, 1.1), fov: 40, e: ease.inOut },
  { t: c.p_motor, ...est(0, 11.4, 1.1), fov: 40, e: ease.inOut },
  { t: c.p_voltava, ...est(0, 12.6, 1.2), fov: 40, e: ease.inOut },
  { t: c.v_anuncio - 0.9, ...est(0, 12.6, 1.2), fov: 40 },
  { t: c.v_anuncio + 0.5, ...est(VENDA[0], 12.8, 1.1), fov: 40, e: ease.inOut },
  { t: c.v_visitou, ...est(VENDA[0], 12.2, 1.1), fov: 40, e: ease.inOut },
  { t: c.v_veio, ...est(VENDA[0], 12.9, 1.1), fov: 40, e: ease.inOut },
  { t: c.a_faltou, ...est(VENDA[0], 12.1, 1.1), fov: 40, e: ease.inOut },
  { t: c.a_fraco, ...est(VENDA[0], 12.7, 1.1), fov: 40, e: ease.inOut },
  { t: c.cta_quer - 0.3, ...est(VENDA[0], 12.2, 1.1), fov: 40 },
  { t: c.cta_quer + 0.9, pos: [CTA_BASE[0], 9.0, CTA_BASE[2] + 13.5], alvo: [CTA_BASE[0], 2.1, CTA_BASE[2] - 0.8], fov: 38, e: ease.inOut },
  { t: c.cta_comment - 0.2, pos: [CTA_BASE[0], 9.2, CTA_BASE[2] + 13.8], alvo: [CTA_BASE[0], 2.2, CTA_BASE[2] - 0.8], fov: 38 },
  { t: c.cta_comment + 0.5, pos: [CTA_BASE[0], 10.0, CTA_BASE[2] + 15.0], alvo: [CTA_BASE[0], 3.2, CTA_BASE[2] - 1.0], fov: 38, e: ease.inOut },
  { t: tl.duration, pos: [CTA_BASE[0] + 0.6, 10.4, CTA_BASE[2] + 15.8], alvo: [CTA_BASE[0], 3.2, CTA_BASE[2] - 1.0], fov: 38 },
]));

export const clima = (t: number, c: Record<string, number>, tl: Timeline) => {
  const caps = capitulos(c, tl);
  const i = caps.reduce((acc, k, j) => (t >= k.de ? j : acc), 0);
  const ant = caps[Math.max(0, i - 1)].atm;
  return { atm: ant, atmPara: caps[i].atm, atmK: i === 0 ? 1 : prog(t, caps[i].de, 0.6, ease.inOut) };
};

const Cor: React.FC<{ cor: string; brilho?: number }> = ({ cor, brilho = 0 }) => <meshStandardMaterial color={cor} roughness={0.92} emissive={cor} emissiveIntensity={brilho} />;
/** pontos de furo: [x, z] na asa e na fuselagem (y calculado) */
const FUROS: [number, number, number][] = [[-1.75, 0.17, 0.1], [-1.5, 0.17, 0.3], [-1.3, 0.17, -0.05], [-1.95, 0.17, 0.32], [1.4, 0.17, 0.28], [1.65, 0.17, 0.02], [1.9, 0.17, 0.25], [1.28, 0.17, -0.02], [0.08, 0.36, -0.7], [-0.1, 0.36, -1.0], [0.06, 0.38, 0.2], [-0.42, 0.17, 0.05], [0.42, 0.17, 0.2]];
/** Avião antigo de argila: nariz para a câmera, inclinado para mostrar as asas. `furos` revela as marcas; `motor` acende os motores. */
export const Aviao: React.FC<{ pos: V3; s?: number; furos?: number; motor?: number; pulso?: number; giro?: number; escuro?: boolean; rola?: number; incl?: number }> = ({ pos, s = 1, furos = 0, motor = 0, pulso = 0, giro = 0, escuro = false, rola = 0, incl = 0.62 }) => {
  if (s < 0.01) return null;
  const base = escuro ? "#2A2E37" : "#B9B3A7", det = escuro ? "#1E2129" : "#8C939F";
  const m = motor > 0.02 ? DS.cor.alerta.fundo : det;
  return (
    <group position={pos} rotation={[incl, 0, rola]} scale={[s, s, s]}>
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow><capsuleGeometry args={[0.34, 2.3, 10, 24]} /><Cor cor={base} /></mesh>
      <mesh position={[0, 0.27, 0.72]} castShadow><sphereGeometry args={[0.23, 20, 14]} /><Cor cor={det} /></mesh>
      <mesh position={[0, 0.06, 0.12]} castShadow><boxGeometry args={[4.5, 0.12, 0.86]} /><Cor cor={base} /></mesh>
      {[-2.25, 2.25].map((x) => <mesh key={x} position={[x, 0.06, 0.12]} castShadow><cylinderGeometry args={[0.43, 0.43, 0.12, 24]} /><Cor cor={base} /></mesh>)}
      <mesh position={[0, 0.1, -1.32]} castShadow><boxGeometry args={[1.7, 0.1, 0.46]} /><Cor cor={base} /></mesh>
      <mesh position={[0, 0.48, -1.38]} castShadow><boxGeometry args={[0.1, 0.72, 0.5]} /><Cor cor={base} /></mesh>
      {[-0.92, 0.92].map((x) => (
        <group key={x} position={[x, 0.04, 0.62]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[0.24, 0.2, 0.74, 24]} /><Cor cor={m} brilho={0.55 * motor} /></mesh>
          <group position={[0, 0, 0.42]} rotation={[0, 0, giro]}>{[0, 1, 2].map((i) => <mesh key={i} rotation={[0, 0, (i * Math.PI * 2) / 3]} position={[0, 0, 0]}><boxGeometry args={[0.07, 0.94, 0.03]} /><Cor cor={escuro ? "#3A3F4A" : "#59606E"} /></mesh>)}<mesh><sphereGeometry args={[0.09, 14, 10]} /><Cor cor={base} /></mesh></group>
        </group>
      ))}
      {FUROS.map(([x, y, z], i) => { const k = prog(furos * 1.5, i * 0.07, 0.12); return k > 0.02 ? <mesh key={i} position={[x, y - 0.03, z]} scale={[k, 0.4 * k, k]}><sphereGeometry args={[0.095 * (1 + 0.35 * pulso), 14, 10]} /><Cor cor={DS.cor.alerta.fundo} brilho={0.5 + 0.5 * pulso} /></mesh> : null; })}
    </group>
  );
};
/** quem nem veio: posições da fila escura */
const FILA: V3[] = [[0.5, 0, 1.15], [1.05, 0, 0.75], [1.5, 0, 1.2], [1.95, 0, 0.7], [2.3, 0, 1.25], [0.75, 0, 0.15], [1.45, 0, 0.05], [2.15, 0, 0.05]];
const CINCO = [0, 1, 2, 3, 4];

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const s = (at: number, d = 0.35) => sp(t, at - d, { damping: 12, stiffness: 170 });
  const cena = 1 - prog(t, c.cta_quer + 0.4, 0.5);
  const campo = 1 - prog(t, c.v_anuncio - 0.3, 0.4);
  const X = VENDA[0];
  const pouso = prog(t, -0.6, 1.9, ease.out);
  const motor = prog(t, c.h_perigo + 0.3, 0.4) * (1 - prog(t, c.t_wald - 0.8, 0.4)) + prog(t, c.p_motor - 0.15, 0.35);
  const cai = prog(t, c.p_tiro - 0.5, 1.5, ease.in);
  const voa = 1 - prog(t, 1.2, 1.2);
  const fila = (i: number) => s(c.v_veio - 0.75 + i * 0.05, 0.3);
  const acende = (i: number) => (CINCO.includes(i) ? prog(t, c.a_cinco - 0.1 + i * 0.16, 0.3) : 0.55 * prog(t, c.d_perguntar - 0.4, 0.5));
  const luzVis = prog(t, c.v_visitou - 0.4, 0.4) * (1 - 0.7 * prog(t, c.v_veio - 0.6, 0.5));
  const anda = prog(t, c.a_cinco + 0.6, 1.2, ease.inOut);
  const cor: V3 = [X - 1.9 + 1.55 * anda, 0.04, 1.75];
  const forte = prog(t, c.a_fraco - 0.4, 0.4);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={18} />
      {campo > 0.001 ? (
        <>
          <Bloco pos={[0, 0, 0.35]} tam={[5.5, 0.04, 4.9]} surge={s(0.02, 0.3) * campo} mat="grafite" />
          {[-2, -1, 0, 1, 2].map((k) => <Bloco key={k} pos={[k * 1.05, 0.04, 2.45]} tam={[0.55, 0.012, 0.09]} surge={campo} />)}
          <Bloco pos={[0, 0.04, 0.1]} tam={[0.16, 0.75, 0.16]} surge={s(0.9, 0.3) * campo} mat="grafite" />
          <Aviao pos={[0, 3.0 - 1.85 * pouso + 0.03 * Math.sin(t * 1.7), -1.6 * (1 - pouso) + 0.1]} s={0.84 * campo} furos={prog(t, c.h_furos - 0.6, 0.9)} motor={motor} pulso={prog(t, c.t_asa - 0.2, 0.3) * (1 - prog(t, c.p_motor - 0.5, 0.3)) * (0.5 + 0.5 * Math.sin(t * 7))} giro={t * (4 + 22 * voa)} rola={0.12 * Math.sin(t * 0.9)} />
          {/* o estatístico, à frente */}
          <Boneco pos={[-1.95, 0.04, 1.75]} rot={0.7} escala={0.72} surge={s(c.t_wald - 0.1, 0.35) * campo} pose="aponta" />
          <Bloco pos={[-1.35, 0.04, 2.05]} tam={[0.55, 0.42, 0.34]} surge={s(c.t_wald + 0.15, 0.35) * campo} />
          {/* o que não voltou: cai atrás e some */}
          {cai > 0.001 && cai < 0.999 ? <Aviao pos={[1.75 + 0.25 * cai, 2.55 - 2.65 * cai, -2.4]} s={0.44 * campo * (1 - prog(cai, 0.86, 0.14))} motor={1} giro={t * 5} escuro rola={-0.35 - 0.5 * cai} incl={0.5 + 0.9 * cai} /> : null}
          <ConeLuz pos={[0, 0, 0.1]} alt={6} raio={1.9} p={0.45 * campo} />
        </>
      ) : null}
      {t > c.v_anuncio - 1.2 ? (
        <>
          <Bloco pos={[X, 0, 0.35]} tam={[5.5, 0.04, 4.9]} surge={cena} mat="grafite" />
          <Casa pos={[X - 1.15, 0.04, -1.05]} escala={1.0} duasAguas surge={s(c.v_anuncio, 0.4) * cena} acende={0.5 * forte} />
          {/* quem visitou, na luz */}
          {[-1.95, -1.35, -0.75].map((x, i) => <Boneco key={x} pos={[X + x, 0.04, 0.35 + (i % 2) * 0.25]} rot={0.2 * (1 - i)} escala={0.6} surge={s(c.v_visitou - 0.3 + i * 0.12, 0.3) * cena} acende={0} />)}
          <ConeLuz pos={[X - 1.35, 0, 0.45]} alt={5.5} raio={1.05} p={0.85 * luzVis * cena} />
          {/* quem nem veio, no escuro */}
          {FILA.map((q, i) => { const a = acende(i); return <Boneco key={i} pos={[X + q[0], 0.04, q[2]]} rot={-0.35} escala={0.6} surge={fila(i) * cena} mat={a > 0.3 ? "argila" : "grafite"} acende={a > 0.3 ? (forte > 0.5 && i < 3 ? 0.9 : 0.25) : 0} pose={forte > 0.5 && i < 3 ? "bracos" : "pe"} />; })}
          <ConeLuz pos={[X + 1.45, 0, 0.95]} alt={5.5} raio={1.25} p={0.8 * prog(t, c.a_cinco - 0.2, 0.6) * cena} verde={forte} />
          {/* o corretor vai até eles */}
          <Boneco pos={cor} rot={0.9} escala={0.74} surge={s(c.a_cinco - 0.6, 0.35) * cena} gravata acende={0.3} pose={t > c.a_pergunta - 0.3 && t < c.a_resposta ? "aponta" : "pe"} />
        </>
      ) : null}
      <ModulosSistema t={t} tl={tl} segPergunta="s7" segComente="s7" base={CTA_BASE} />
      <ConeLuz pos={CTA_BASE} alt={6.5} raio={2.6} p={prog(t, c.cta_quer + 0.3, 0.8)} verde={prog(t, c.cta_comment, 0.6)} />
    </>
  );
};

export const holofote = (t: number, c: Record<string, number>, _tl: Timeline) => {
  if (t >= c.cta_quer) return { pos: [CTA_BASE[0] + 0.4, 7.5, CTA_BASE[2] + 2.4] as V3, alvo: CTA_BASE, intensidade: prog(t, c.cta_quer + 0.3, 0.8) };
  if (t >= c.v_anuncio - 0.4) return { pos: [VENDA[0], 8, 5] as V3, alvo: VENDA, intensidade: 0.55 * prog(t, c.v_anuncio - 0.4, 0.6) };
  return { pos: [0, 9, 6] as V3, alvo: [0, 0.6, 0] as V3, intensidade: 0.5 * prog(t, 0.0, 0.4) * (1 - prog(t, c.v_anuncio - 0.9, 0.4)) };
};

export const placas = (t: number, c: Record<string, number>, _tl: Timeline): PlacaDef[] => {
  const ate = (de: number, fim: number) => prog(t, de, 0.35) * (1 - prog(t, fim, 0.3));
  const X = VENDA[0];
  return [
    { id: "fu", pos: [0, 2.35, -1.0], texto: "FUROS NAS ASAS", tom: "alerta", p: ate(c.h_furos - 0.1, c.h_perigo - 0.1) },
    { id: "pe", pos: [0, 2.35, -1.0], texto: "PERIGO: ONDE NÃO HAVIA", tom: "alerta", p: ate(c.h_perigo + 0.2, c.t_wald - 0.8) },
    { id: "vo", pos: [0, 2.35, -1.0], texto: "SÓ OS QUE VOLTARAM", tom: "neutra", p: ate(c.t_voltaram - 0.3, c.t_asa - 0.35) },
    { id: "as", pos: [0, 2.35, -1.0], texto: "FURO NA ASA: AGUENTA", tom: "neutra", p: ate(c.t_asa - 0.05, c.p_motor - 0.4) },
    { id: "mo", pos: [-0.4, 2.35, -1.0], texto: "MOTOR QUASE SEM MARCA", tom: "alerta", p: ate(c.p_motor - 0.1, c.p_tiro - 0.3) },
    { id: "nv", pos: [0, 2.35, -1.0], texto: "ESSE NÃO VOLTOU", tom: "alerta", p: ate(c.p_voltava - 0.3, c.v_anuncio - 0.9) },
    { id: "vi", pos: [X - 1.2, 2.3, -0.6], texto: "QUEM VISITOU", tom: "neutra", p: ate(c.v_visitou - 0.1, c.a_cinco - 0.4) },
    { id: "nm", pos: [X + 1.3, 1.6, 0.1], texto: "QUEM NEM VEIO", tom: "alerta", p: ate(c.v_veio - 0.25, c.a_cinco - 0.4) },
    { id: "ci", pos: [X + 0.9, 2.05, 0.1], texto: "5 QUE NÃO MARCARAM", tom: "acento", p: ate(c.a_cinco, c.a_pergunta - 0.5) },
    { id: "pg", pos: [X, 2.35, -0.6], texto: "“O QUE FALTOU PARA VIR?”", tom: "acento", p: ate(c.a_pergunta - 0.2, c.a_resposta - 0.3) },
    { id: "rp", pos: [X, 2.35, -0.6], texto: "3 DE 5: “NÃO VI A PLANTA”", tom: "neutra", p: ate(c.a_resposta, c.a_fraco - 0.5) },
    { id: "fr", pos: [X, 2.35, -0.6], texto: "O PONTO FRACO DO ANÚNCIO", tom: "acento", p: ate(c.a_fraco - 0.2, c.d_silencio + 0.5) },
    { id: "va", pos: [X, 2.35, -0.6], texto: "VÁ PERGUNTAR", tom: "acento", p: ate(c.d_perguntar - 0.4, c.cta_quer) },
    { id: "ex", pos: [X + 0.75, 1.95, -0.6], texto: "RESPOSTA DE EXEMPLO", tom: "neutra", p: ate(c.a_resposta, c.a_fraco - 0.5) },
  ];
};
