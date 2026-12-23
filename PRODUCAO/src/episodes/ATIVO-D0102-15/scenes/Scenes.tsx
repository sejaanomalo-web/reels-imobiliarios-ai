import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { C, type AtmosferaNome } from "../../../theme";
import {
  Bloco, Boneco, Casa, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, sp, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0102-15 — "O goleiro que pula" (grade 02/01/2027 · 15h · FORA DA BOLHA · Maquete 3D).
 * Um só mundo: o gol em miniatura; o goleiro pula e a bola entra no meio → cem bolas, 94 pulos → três barras de defesa, a do meio
 * maior → parado × tentando → travelling até a casa: o corretor também pula e a placa de preço cai → três portões (anúncio, visita,
 * proposta) mostram onde travou → ele espera a bola em pé. Fonte: Bar-Eli e colegas, 2007. Preços ilustrativos; sem clube ou jogador real.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const R: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: C.warn }}>{children}</span>;
const CTA_BASE: V3 = [30, 0, -12];
const VENDA: V3 = [14, 0, 0];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "memoria", chip: "NO PÊNALTI", titulo: <>O goleiro <G>pula</G></> },
  { de: c.h_parado - 1.2, atm: "explicacao", chip: "NO PÊNALTI", titulo: <>E se <G>ficasse parado?</G></> },
  { de: ini(tl, "estudo") + 0.1, atm: "dados", chip: "O ESTUDO", titulo: <>286 <G>pênaltis</G></> },
  { de: c.t_lado + 0.7, atm: "explicacao", chip: "O ESTUDO", titulo: <>No meio, <G>defendeu mais</G></> },
  { de: ini(tl, "motivo") + 0.1, atm: "dilema", chip: "O MOTIVO", titulo: <>Parado <R>parece pior</R></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "A VIRADA", titulo: <>O corretor <R>também pula</R></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "O MÉTODO", titulo: <>Onde <G>travou?</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "O RESULTADO", titulo: <>Decisão, <G>não reflexo</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d: number, ay: number): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, ay + 0.46 * d, d], alvo: [x, ay, 0] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 11.9, 1.05), fov: 40 },
  { t: c.h_pula, ...est(0, 11.2, 1.00), fov: 40, e: ease.inOut },
  { t: c.h_parado, ...est(0, 12.2, 1.05), fov: 40, e: ease.inOut },
  { t: c.t_noventa, ...est(0, 13.0, 1.00), fov: 40, e: ease.inOut },
  { t: c.t_meio, ...est(0, 11.8, 1.05), fov: 40, e: ease.inOut },
  { t: c.p_parado, ...est(0, 12.2, 1.05), fov: 40, e: ease.inOut },
  { t: c.v_encalhado - 1.2, ...est(0, 12.2, 1.05), fov: 40 },
  { t: c.v_encalhado + 0.1, ...est(VENDA[0], 12.4, 1.1), fov: 40, e: ease.inOut },
  { t: c.v_preco, ...est(VENDA[0], 11.8, 1.1), fov: 40, e: ease.inOut },
  { t: c.a_travou, ...est(VENDA[0], 12.9, 1.1), fov: 40, e: ease.inOut },
  { t: c.a_proposta, ...est(VENDA[0], 12.3, 1.1), fov: 40, e: ease.inOut },
  { t: c.d_reflexo, ...est(VENDA[0], 12.0, 1.1), fov: 40, e: ease.inOut },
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

/** Gol em miniatura: traves, travessão e rede. */
export const Gol: React.FC<{ s?: number; x?: number }> = ({ s = 1, x = 0 }) => (
  <group position={[x, 0, -1.0]}>
    {[-1.95, 1.95].map((k) => <Bloco key={k} pos={[k, 0.04, 0]} tam={[0.12, 1.75, 0.12]} surge={s} />)}
    {s > 0.6 ? <mesh position={[0, 1.79, 0]} castShadow><boxGeometry args={[4.02 * Math.min(1, (s - 0.6) * 2.5), 0.12, 0.12]} /><meshStandardMaterial color="#E9E4DA" roughness={0.9} /></mesh> : null}
    {s > 0.8 ? <>
      {Array.from({ length: 14 }, (_, i) => <mesh key={`v${i}`} position={[-1.95 + i * 0.3, 0.9, -0.62]}><boxGeometry args={[0.018, 1.72, 0.018]} /><meshStandardMaterial color="#8C939F" /></mesh>)}
      {Array.from({ length: 7 }, (_, i) => <mesh key={`h${i}`} position={[0, 0.08 + i * 0.28, -0.62]}><boxGeometry args={[3.9, 0.018, 0.018]} /><meshStandardMaterial color="#8C939F" /></mesh>)}
      {[-1.95, 1.95].map((k) => <mesh key={`p${k}`} position={[k, 1.76, -0.31]}><boxGeometry args={[0.03, 0.03, 0.62]} /><meshStandardMaterial color="#8C939F" /></mesh>)}
    </> : null}
  </group>
);
/** Goleiro: boneco que mergulha para o lado (`d` 0..1, `lado` ±1). */
export const Goleiro: React.FC<{ x?: number; z?: number; d: number; lado?: number; s?: number; acende?: number; gravata?: boolean; bracos?: boolean }> = ({ x = 0, z = -0.65, d, lado = 1, s = 1, acende = 0, gravata = false, bracos = true }) => (
  <group position={[x + lado * 0.55 * d, 0.04 + 0.55 * Math.sin(Math.PI * Math.min(1, d)) + 0.18 * d, z]} rotation={[0, 0, -lado * 1.32 * d]}>
    <Boneco pos={[0, 0, 0]} escala={0.82} surge={s} pose={bracos ? "bracos" : "pe"} acende={acende} gravata={gravata} />
  </group>
);
/** Bola: esfera clara com faixas escuras. */
export const Bola: React.FC<{ pos: V3; gira?: number; r?: number; s?: number }> = ({ pos, gira = 0, r = 0.17, s = 1 }) => s < 0.02 ? null : (
  <group position={pos} rotation={[gira, gira * 0.4, 0]} scale={[s, s, s]}>
    <mesh castShadow><sphereGeometry args={[r, 24, 16]} /><meshStandardMaterial color="#F1EEE7" roughness={0.6} /></mesh>
    {[[0, 0, 1], [0, 1, 0], [1, 0, 0], [0, 0, -1], [0, -1, 0], [-1, 0, 0]].map((v, i) => <mesh key={i} position={[v[0] * r * 0.86, v[1] * r * 0.86, v[2] * r * 0.86]}><sphereGeometry args={[r * 0.34, 12, 8]} /><meshStandardMaterial color="#23262D" roughness={0.8} /></mesh>)}
  </group>
);
/** Portão de passagem (etapa). */
const Portao: React.FC<{ x: number; s: number; acende: number; alerta: number }> = ({ x, s, acende, alerta }) => (
  <group position={[x, 0.04, 0.1]}>
    {[-0.48, 0.48].map((k) => <Bloco key={k} pos={[k, 0, 0]} tam={[0.14, 1.5, 0.2]} surge={s} mat={alerta > 0.5 ? "alerta" : "argila"} acende={acende} />)}
    <Bloco pos={[0, 1.5 * Math.min(1, s), 0]} tam={[1.12, 0.2, 0.24]} surge={s} mat={alerta > 0.5 ? "alerta" : "argila"} acende={acende} />
  </group>
);

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const s = (at: number, d = 0.35) => sp(t, at - d, { damping: 12, stiffness: 170 });
  const cena = 1 - prog(t, c.cta_quer + 0.4, 0.5);
  const campo = 1 - prog(t, c.v_encalhado - 0.5, 0.4);
  /* cobranças: [instante, lado do pulo (0 = fica), destino x da bola] */
  const L: [number, number, number][] = [[c.h_pula, 1, 0], [c.h_parado, 0, 0], [c.t_pulou, -1, 0.9]];
  const at = L.reduce((a, q, i) => (t > q[0] - 1.0 ? i : a), 0);
  const [tq, lado, alvo] = L[at];
  const chute = prog(t, tq - 0.35, 0.5, ease.inOut);
  const volta = at < 2 ? prog(t, Math.min(tq + 1.15, L[at + 1][0] - 1.35), 0.3) : 0;
  const pulo = lado === 0 ? 0 : prog(t, tq - 0.3, 0.45, ease.out) * (1 - volta);
  const barras = prog(t, c.t_lado + 1.0, 0.4) * (1 - prog(t, c.p_pular - 0.3, 0.35));
  const cem = prog(t, c.t_duzentas - 0.3, 0.8) * (1 - prog(t, c.t_lado + 0.8, 0.35));
  const dupla = prog(t, c.p_pular - 0.1, 0.4);
  const jogo = campo * (1 - barras) * (1 - prog(t, c.t_lado + 1.0, 0.3));
  const bx = lado === 0 ? 0 : alvo * chute, bz = at === 2 ? 0.45 - 1.75 * chute : 2.0 - (lado === 0 ? 2.35 : 3.3) * chute, by = 0.21 + 0.55 * Math.sin(Math.PI * 0.62 * chute) * (chute > 0 ? 1 : 0);
  const X = VENDA[0];
  const cai = prog(t, c.v_preco - 0.2, 0.45, ease.inOut) * (1 - prog(t, c.a_mexer - 0.5, 0.4));
  const pulaC = prog(t, c.v_pula - 0.3, 0.45, ease.out) * (1 - prog(t, c.a_mexer - 0.8, 0.5));
  const met = prog(t, c.a_travou - 0.7, 0.4) * (1 - prog(t, c.d_preco - 0.5, 0.4));
  const G3: [number, number][] = [[-1.5, c.a_anuncio], [0, c.a_marcou], [1.5, c.a_proposta]];
  const anda = -1.5 + 1.5 * prog(t, c.a_marcou - 0.5, 0.6, ease.inOut) + 1.5 * prog(t, c.a_proposta - 0.7, 0.7, ease.inOut);
  const rola = prog(t, c.d_solucao - 0.2, 1.6, ease.out);
  const calmo = prog(t, c.d_reflexo - 0.3, 0.5);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={18} />
      {campo > 0.001 ? (
        <>
          <Bloco pos={[0, 0, 0.35]} tam={[5.5, 0.04, 4.9]} surge={s(0.02, 0.3) * campo} mat="grafite" />
          {/* linhas da área */}
          {[[0, -0.99, 4.6, 0.05], [0, 2.45, 4.6, 0.05]].map(([x, z, w, d], i) => <Bloco key={i} pos={[x, 0.04, z]} tam={[w, 0.012, d]} surge={campo} />)}
          {[-2.28, 2.28].map((x) => <Bloco key={x} pos={[x, 0.04, 0.73]} tam={[0.05, 0.012, 3.45]} surge={campo} />)}
          <Gol s={s(0.05, 0.4) * campo} />
          <Goleiro d={pulo} lado={lado || 1} s={s(0.12, 0.4) * jogo} acende={lado === 0 ? 0.8 * prog(t, c.h_parado - 0.1, 0.4) * (1 - volta) : 0} />
          {jogo > 0.02 ? <Bola pos={[bx, by, bz]} gira={-9 * chute} s={jogo * (at === 0 ? s(0.2, 0.4) : 1) * (volta > 0 ? 1 - volta : 1)} /> : null}
          <ConeLuz pos={[0, 0, -0.65]} alt={5.5} raio={1.1} p={0.7 * jogo * (at < 2 ? 1 : 0)} verde={at === 1 ? prog(t, c.h_parado - 0.1, 0.4) : 0} />
          {/* 100 bolas: 94 escuras (pulou), 6 verdes (ficou) */}
          {cem > 0.01 ? Array.from({ length: 100 }, (_, i) => {
            const k = prog(t, c.t_duzentas - 0.3 + (i % 20) * 0.03 + Math.floor(i / 20) * 0.05, 0.3) * cem; if (k < 0.03) return null;
            const fica = i >= 94; const q = prog(t, c.t_noventa - 0.15 + (i % 20) * 0.015, 0.25);
            return <mesh key={i} position={[-1.9 + (i % 20) * 0.2, 0.12, 0.75 + Math.floor(i / 20) * 0.27]} scale={[k, k, k]}><sphereGeometry args={[0.078, 12, 8]} /><meshStandardMaterial color={fica && q > 0.5 ? A.hex : "#E9E4DA"} emissive={fica && q > 0.5 ? A.hex : "#000000"} emissiveIntensity={0.6} roughness={0.8} /></mesh>;
          }) : null}
          {/* as três barras de defesa: 14, 33 e 13 em cada 100 */}
          {[[-1.3, 0.142], [0, 0.333], [1.3, 0.126]].map(([x, v], i) => <Bloco key={i} pos={[x, 0.04, -0.4]} tam={[0.8, 0.15 + 4.2 * v, 0.5]} surge={prog(t, c.t_lado + 1.1 + (i === 1 ? 0.5 : 0), 0.5) * barras} mat={i === 1 ? "aceso" : "argila"} acende={i === 1 ? 0.5 : 0} />)}
          {/* parado × tentando */}
          {dupla > 0.01 ? (
            <>
              <Goleiro x={-1.05} d={0} s={dupla * campo} bracos={false} /><Goleiro x={0.75} d={prog(t, c.p_tentando - 0.5, 0.45, ease.out)} lado={1} s={dupla * campo} />
              <Bola pos={[-1.5, 0.21 + 0.5 * (1 - prog(t, c.p_parado - 0.1, 0.4)), 1.9 - 3.1 * prog(t, c.p_parado - 0.45, 0.45)]} s={dupla * campo} /><Bola pos={[0.55, 0.21, 1.9 - 3.1 * prog(t, c.p_tentando - 0.45, 0.45)]} s={dupla * campo} />
              <ConeLuz pos={[-1.05, 0, -0.65]} alt={5} raio={0.9} p={0.8 * prog(t, c.p_parado - 0.2, 0.4) * campo * (1 - prog(t, c.p_tentando - 0.4, 0.3))} />
            </>
          ) : null}
        </>
      ) : null}
      {/* o imóvel encalhado */}
      {t > c.v_encalhado - 1.7 ? (
        <>
          <Bloco pos={[X, 0, 0.35]} tam={[5.5, 0.04, 4.9]} surge={cena} mat="grafite" />
          <Casa pos={[X + 0.75, 0.04, -1.15]} escala={0.95} duasAguas surge={s(c.v_encalhado - 0.6, 0.4) * cena} acende={0.5 * calmo} />
          {/* poste da placa de preço */}
          <Bloco pos={[X + 0.95, 0.04, 0.85]} tam={[0.08, 1.75, 0.08]} surge={s(c.v_encalhado - 0.3, 0.4) * cena * (1 - met)} mat="grafite" />
          <Bloco pos={[X + 0.95, 1.2 - 0.75 * cai, 0.92]} tam={[1.15, 0.5, 0.08]} surge={s(c.v_encalhado - 0.2, 0.4) * cena * (1 - met)} mat={cai > 0.3 ? "alerta" : "argila"} />
          {/* o corretor */}
          <Goleiro x={X - 0.4 - 1.55 * met} z={0.75 + 1.15 * met} d={pulaC} lado={-1} s={s(c.v_encalhado, 0.4) * cena} gravata bracos={pulaC > 0.05} acende={0.12 + 0.6 * calmo} />
          {/* três portões */}
          {G3.map(([x, q], i) => { const on = prog(t, q - 0.25, 0.3); const prox = i < 2 ? prog(t, G3[i + 1][1] - 0.35, 0.3) : prog(t, c.a_diferente - 1.4, 0.3); return <Portao key={i} x={X + x} s={prog(t, c.a_travou - 0.5 + i * 0.12, 0.4, ease.out) * met * cena} alerta={on * (1 - prox)} acende={0.6 * prog(t, c.a_diferente - 1.2 + i * 0.25, 0.3)} />; })}
          <Boneco pos={[X + anda, 0.04, 0.72]} rot={1.1} escala={0.66} surge={met * cena} />
          {/* ele espera a bola */}
          {rola > 0.001 ? <Bola pos={[X + 0.75 - 0.85 * rola, 0.21, 2.4 - 1.25 * rola]} gira={-7 * rola} s={cena} /> : null}
          <ConeLuz pos={[X - 0.4, 0, 0.75]} alt={5.5} raio={1.0} p={0.8 * calmo * cena} verde={calmo} />
        </>
      ) : null}
      <ModulosSistema t={t} tl={tl} segPergunta="s7" segComente="s7" base={CTA_BASE} />
      <ConeLuz pos={CTA_BASE} alt={6.5} raio={2.6} p={prog(t, c.cta_quer + 0.3, 0.8)} verde={prog(t, c.cta_comment, 0.6)} />
    </>
  );
};

export const holofote = (t: number, c: Record<string, number>, _tl: Timeline) => {
  if (t >= c.cta_quer) return { pos: [CTA_BASE[0] + 0.4, 7.5, CTA_BASE[2] + 2.4] as V3, alvo: CTA_BASE, intensidade: prog(t, c.cta_quer + 0.3, 0.8) };
  if (t >= c.v_encalhado - 0.6) return { pos: [VENDA[0], 8, 5] as V3, alvo: VENDA, intensidade: 0.6 * prog(t, c.v_encalhado - 0.6, 0.6) };
  return { pos: [0, 9, 6] as V3, alvo: [0, 0, 0] as V3, intensidade: 0.65 * prog(t, 0.0, 0.4) * (1 - prog(t, c.v_encalhado - 1.0, 0.4)) };
};

export const placas = (t: number, c: Record<string, number>, _tl: Timeline): PlacaDef[] => {
  const ate = (de: number, fim: number) => prog(t, de, 0.35) * (1 - prog(t, fim, 0.3));
  const X = VENDA[0];
  const fimB = c.p_pular - 0.5;
  return [
    { id: "gol", pos: [0, 2.25, -1.0], texto: "PULOU. GOL.", tom: "alerta", p: ate(c.h_pula + 0.1, c.h_parado - 1.4) },
    { id: "def", pos: [0, 2.25, -1.0], texto: "PARADO: DEFENDEU", tom: "acento", p: ate(c.h_parado, c.t_duzentas - 0.6) },
    { id: "286", pos: [0, 2.25, -1.0], texto: "286 COBRANÇAS", tom: "neutra", p: ate(c.t_duzentas - 0.1, c.t_noventa - 0.4) },
    { id: "94", pos: [0, 2.25, -1.0], texto: "94 EM CADA 100: PULOU", tom: "alerta", p: ate(c.t_noventa - 0.1, c.t_lado + 0.7) },
    { id: "b1", pos: [-1.45, 1.2, -0.4], texto: "14%", tom: "neutra", p: ate(c.t_lado + 1.4, fimB) },
    { id: "b2", pos: [0, 2.05, -0.4], texto: "MEIO: 33%", tom: "acento", p: ate(c.t_lado + 1.9, fimB) },
    { id: "b3", pos: [1.45, 1.15, -0.4], texto: "13%", tom: "neutra", p: ate(c.t_lado + 1.4, fimB) },
    { id: "par", pos: [-0.9, 2.25, -1.0], texto: "PARADO: “ERRO”", tom: "alerta", p: ate(c.p_parado - 0.1, c.p_tentando - 0.6) },
    { id: "ten", pos: [0.8, 2.25, -1.0], texto: "TENTANDO: “AZAR”", tom: "neutra", p: ate(c.p_tentando - 0.25, c.v_encalhado - 1.1) },
    { id: "enc", pos: [X, 2.35, -0.6], texto: "IMÓVEL ENCALHADO", tom: "neutra", p: ate(c.v_encalhado - 0.1, c.v_preco - 0.5) },
    { id: "cai", pos: [X, 2.35, -0.6], texto: "PREÇO CAI NO SUSTO", tom: "alerta", p: ate(c.v_preco - 0.1, c.a_mexer - 0.4) },
    { id: "pr", pos: [X + 0.95, 1.12 - 0.75 * prog(t, c.v_preco - 0.2, 0.45, ease.inOut) * (1 - prog(t, c.a_mexer - 0.5, 0.4)), 1.0], texto: t > c.v_preco && t < c.a_mexer - 0.3 ? "R$ 450 MIL" : "R$ 500 MIL", tom: t > c.v_preco && t < c.a_mexer - 0.3 ? "alerta" : "neutra", p: Math.max(ate(c.v_encalhado, c.a_travou - 0.8), ate(c.d_preco - 0.2, c.cta_quer)) },
    { id: "ant", pos: [X, 2.35, -0.6], texto: "ANTES DO PREÇO…", tom: "neutra", p: ate(c.a_mexer, c.a_travou - 0.5) },
    { id: "p1", pos: [X - 1.2, 2.05, 0.1], texto: "1. VIU O ANÚNCIO?", tom: "alerta", p: ate(c.a_anuncio - 0.2, c.a_marcou - 0.35) },
    { id: "p2", pos: [X, 2.05, 0.1], texto: "2. MARCOU VISITA?", tom: "alerta", p: ate(c.a_marcou - 0.05, c.a_proposta - 0.55) },
    { id: "p3", pos: [X + 1.2, 2.05, 0.1], texto: "3. FEZ PROPOSTA?", tom: "alerta", p: ate(c.a_proposta - 0.25, c.a_diferente - 1.5) },
    { id: "dif", pos: [X, 2.05, 0.1], texto: "CADA UMA PEDE UMA MUDANÇA", tom: "acento", p: ate(c.a_diferente - 1.2, c.d_preco - 0.5) },
    { id: "sol", pos: [X, 2.35, -0.6], texto: "PREÇO: SÓ COM MOTIVO", tom: "acento", p: ate(c.d_solucao - 0.2, c.cta_quer) },
  ];
};
