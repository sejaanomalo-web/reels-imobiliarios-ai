import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { C, type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, sp, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0122-18 — "A mala que ninguém quis vender" (grade 22/01/2027 · 18h · HISTÓRIA QUE ENSINA · Maquete 3D).
 * Um só mundo: a mala de rodinhas diante das lojas fechadas → o aeroporto e a máquina sobre rodas → loja por loja, não → a fila de viajantes
 * e a porta que abre → travelling até hoje: o imóvel atrás das costas do corretor vai para a mesa, com a vaga que falta à vista.
 * Sem marca de loja nem rosto real. Fontes: Wikipedia (Suitcase) e Hagley Museum.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const HOJE: V3 = [14, 0, 0];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "memoria", chip: "ORIGEM", titulo: <>A mala <G>recusada</G></> },
  { de: ini(tl, "aeroporto") + 0.1, atm: "memoria", chip: "1970", titulo: <>Uma ideia no <G>aeroporto</G></> },
  { de: ini(tl, "lojas") + 0.1, atm: "dilema", chip: "NAS LOJAS", titulo: <>E ninguém <G>quis</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dados", chip: "REPARE", titulo: <>Quem disse <G>não</G>?</> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "HOJE", titulo: <>O imóvel <G>escondido</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "NO SEU ENVIO", titulo: <>Deixe ele <G>dizer</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d: number, ay: number): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, ay + 0.46 * d, d], alvo: [x, ay, 0] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0.1, 12.0, 1.25), fov: 40 },
  { t: c.h_rodinhas, ...est(0.1, 11.6, 1.2), fov: 40, e: ease.inOut },
  { t: c.t_setenta, ...est(0, 12.5, 1.2), fov: 40, e: ease.inOut },
  { t: c.t_maquina, ...est(0, 11.9, 1.2), fov: 40, e: ease.inOut },
  { t: c.t_casa, ...est(0.2, 12.2, 1.2), fov: 40, e: ease.inOut },
  { t: c.p_loja, ...est(0, 12.6, 1.25), fov: 40, e: ease.inOut },
  { t: c.p_nao, ...est(0, 12.1, 1.25), fov: 40, e: ease.inOut },
  { t: c.p_homem, ...est(0.2, 11.8, 1.2), fov: 40, e: ease.inOut },
  { t: c.v_viajante, ...est(0, 12.5, 1.25), fov: 40, e: ease.inOut },
  { t: c.v_achava, ...est(0, 12.1, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_topou, ...est(0, 11.8, 1.25), fov: 40, e: ease.inOut },
  { t: c.a_olha, ...est(HOJE[0], 12.6, 1.2), fov: 40, e: ease.inOut },
  { t: c.a_gostar, ...est(HOJE[0] - 0.2, 12.0, 1.2), fov: 40, e: ease.inOut },
  { t: c.a_mande, ...est(HOJE[0], 12.4, 1.2), fov: 40, e: ease.inOut },
  { t: c.a_vaga, ...est(HOJE[0], 11.9, 1.2), fov: 40, e: ease.inOut },
  { t: c.a_ver, ...est(HOJE[0], 12.4, 1.2), fov: 40, e: ease.inOut },
  { t: c.d_seu, ...est(HOJE[0], 12.0, 1.2), fov: 40, e: ease.inOut },
  { t: c.cta_quer - 0.3, ...est(HOJE[0], 12.3, 1.1), fov: 40 },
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


const PAPEL = "#E9E5DB", ACO = "#7A8390", MESA = "#3A4152", MADEIRA = "#8A6448";
const Mt: React.FC<{ cor: string; b?: number }> = ({ cor, b = 0 }) => <meshStandardMaterial color={cor} roughness={0.88} emissive={cor} emissiveIntensity={b} />;
const Cb: React.FC<{ p: V3; a: V3; cor: string; b?: number; r?: V3 }> = ({ p, a, cor, b = 0, r = [0, 0, 0] }) => <mesh position={p} rotation={r} castShadow receiveShadow><boxGeometry args={a} /><Mt cor={cor} b={b} /></mesh>;
const Cl: React.FC<{ p: V3; r: number; h: number; cor: string; b?: number; r2?: number }> = ({ p, r, h, cor, b = 0, r2 }) => <mesh position={p} castShadow receiveShadow><cylinderGeometry args={[r2 ?? r, r, h, 32]} /><Mt cor={cor} b={b} /></mesh>;
/** Mala com alça; `r` = rodinhas que aparecem. */
export const Mala: React.FC<{ r?: number; e?: number; cor?: string }> = ({ r = 0, e = 1, cor = MADEIRA }) => <group scale={e}><group position={[0, 0.14 * r, 0]}>
  <Cb p={[0, 0.36, 0]} a={[0.92, 0.66, 0.34]} cor={cor} b={0.16} />{[-0.26, 0.26].map((x) => <Cb key={x} p={[x, 0.36, 0]} a={[0.07, 0.68, 0.36]} cor={PAPEL} b={0.2} />)}
  <Cb p={[0, 0.8, 0]} a={[0.36, 0.06, 0.08]} cor={ACO} b={0.15} />{[-0.16, 0.16].map((x) => <Cb key={x} p={[x, 0.74, 0]} a={[0.05, 0.12, 0.07]} cor={ACO} b={0.15} />)}</group>
  {r > 0.02 ? [-0.34, 0.34].map((x) => [-0.14, 0.14].map((z) => <group key={`${x}${z}`} position={[x, 0.09, z]} rotation={[Math.PI / 2, 0, 0]} scale={r}><Cl p={[0, 0, 0]} r={0.1} h={0.08} cor={A.hex} b={0.75} /></group>)) : null}</group>;
/** Loja: `nao` fecha a porta com uma trava vermelha; `sim` acende. */
export const Loja: React.FC<{ nao?: number; sim?: number }> = ({ nao = 0, sim = 0 }) => <group><Cb p={[0, 0.85, 0]} a={[1.18, 1.7, 0.7]} cor={PAPEL} b={0.16} /><Cb p={[0, 1.42, 0.42]} a={[1.24, 0.14, 0.34]} cor={sim > 0.5 ? A.hex : ACO} b={sim > 0.5 ? 0.6 : 0.14} />
  <Cb p={[0, 0.52, 0.36]} a={[0.5, 0.98, 0.06]} cor={sim > 0.5 ? A.hex : "#22252C"} b={sim > 0.5 ? 0.6 : 0.08} />{[-0.42, 0.42].map((x) => <Cb key={x} p={[x, 0.78, 0.36]} a={[0.24, 0.5, 0.05]} cor={MESA} b={0.14} />)}
  {nao > 0.02 && sim < 0.5 ? <group position={[0, 0.6, 0.46]} scale={nao}><Cb p={[0, 0, 0]} a={[0.86, 0.13, 0.08]} cor={C.warn} b={0.55} r={[0, 0, 0.5]} /><Cb p={[0, 0, 0]} a={[0.86, 0.13, 0.08]} cor={C.warn} b={0.55} r={[0, 0, -0.5]} /></group> : null}</group>;
/** Máquina pesada sobre plataforma com rodas. */
const Maquina: React.FC = () => <group><Cb p={[0, 0.18, 0]} a={[1.1, 0.1, 0.6]} cor={ACO} b={0.15} /><Cb p={[0.05, 0.6, 0]} a={[0.8, 0.74, 0.5]} cor={MESA} b={0.16} /><Cl p={[-0.1, 0.68, 0.27]} r={0.02} h={0.02} cor={PAPEL} /><Cb p={[0.05, 0.72, 0.27]} a={[0.44, 0.2, 0.04]} cor={PAPEL} b={0.25} /><Cb p={[-0.56, 0.6, 0]} a={[0.06, 0.8, 0.5]} cor={ACO} b={0.14} />{[-0.4, 0.4].map((x) => [-0.24, 0.24].map((z) => <group key={`${x}${z}`} position={[x, 0.09, z]} rotation={[Math.PI / 2, 0, 0]}><Cl p={[0, 0, 0]} r={0.1} h={0.08} cor={A.hex} b={0.5} /></group>))}</group>;
const Torre: React.FC = () => <group><Cl p={[0, 0.8, 0]} r={0.2} h={1.6} cor={PAPEL} b={0.16} r2={0.28} /><Cl p={[0, 1.72, 0]} r={0.44} h={0.34} cor={MESA} b={0.2} r2={0.32} /><Cl p={[0, 1.93, 0]} r={0.48} h={0.08} cor={PAPEL} b={0.18} /></group>;
/** Casa com o lugar da vaga ao lado; `falta` acende o contorno da vaga vazia. */
const Imovel: React.FC<{ falta: number; e?: number }> = ({ falta, e = 1 }) => <group scale={e}><Cb p={[0, 0.03, 0]} a={[1.5, 0.05, 0.9]} cor={ACO} b={0.12} /><Cb p={[-0.25, 0.38, 0]} a={[0.8, 0.66, 0.6]} cor={PAPEL} b={0.25} /><mesh position={[-0.25, 0.9, 0]} rotation={[0, Math.PI / 4, 0]}><coneGeometry args={[0.66, 0.42, 4]} /><Mt cor={A.hex} b={0.45} /></mesh><Cb p={[-0.25, 0.26, 0.32]} a={[0.18, 0.4, 0.04]} cor="#22252C" b={0.08} />{[-0.5, 0].map((x) => <Cb key={x} p={[x, 0.46, 0.32]} a={[0.15, 0.17, 0.04]} cor={MESA} b={0.16} />)}
  {([[0.46, -0.32, 0.4, 0.05], [0.46, 0.32, 0.4, 0.05], [0.28, 0, 0.05, 0.66], [0.64, 0, 0.05, 0.66]] as number[][]).map(([x, z, a, d], i) => <Cb key={i} p={[x, 0.07, z]} a={[a, 0.03, d]} cor={falta > 0.5 ? C.warn : PAPEL} b={0.25 + 0.5 * falta} />)}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const s = (at: number, d = 0.35) => sp(t, at - d, { damping: 12, stiffness: 170 });
  const X = HOJE[0];
  const mundo = 1 - prog(t, c.a_olha - 1.15, 0.25), cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const aero = prog(t, c.t_setenta - 0.8, 0.3) * (1 - prog(t, c.p_loja - 0.75, 0.3)), lojas = 1 - prog(t, c.t_setenta - 0.95, 0.3) + prog(t, c.p_loja - 0.6, 0.35);
  const roda = t < c.t_setenta - 0.8 ? 1 : prog(t, c.t_casa + 0.1, 0.35), vira = prog(t, c.v_viajante - 0.6, 0.35), sim = prog(t, c.v_topou - 0.2, 0.25);
  const mx = -3.4 + 3.0 * prog(t, c.t_aeroporto - 0.4, c.t_rodas - c.t_aeroporto + 0.3, ease.out);
  const nao = (i: number) => t < c.t_setenta - 0.9 ? prog(t, 0.1 + 0.18 * i, 0.2) : prog(t, (i === 0 ? c.p_loja + 0.05 : i === 1 ? c.p_nao - 0.25 : c.p_nao + 0.05), 0.2);
  const vendedor = -1.55 + 1.55 * prog(t, c.p_loja, 0.7, ease.inOut) + 1.3 * prog(t, c.p_nao - 0.2, 0.7, ease.inOut), forte = s(c.p_homem - 0.1, 0.4) * (1 - vira);
  // hoje
  const pessoas = s(c.a_olha - 0.5, 0.4), manda = prog(t, c.a_mande - 0.2, 0.7, ease.inOut), falta = prog(t, c.a_vaga - 0.2, 0.25), viu = prog(t, c.a_ver - 0.1, 0.3), vai = prog(t, c.d_cliente - 0.3, 0.7, ease.inOut);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      {mundo > 0.001 ? (
        <group scale={[1, Math.max(0.001, mundo), 1]}>
          <mesh position={[0, 0.0, 0]} receiveShadow><boxGeometry args={[6.0, 0.05, 4.6]} /><Mt cor="#59606E" /></mesh>
          {lojas > 0.02 ? [-1.36, 0, 1.36].map((x, i) => <group key={x} position={[x, 0.03, -1.1]} scale={[1, Math.min(1, lojas), 1]}><Loja nao={nao(i)} sim={i === 1 ? sim : 0} /></group>) : null}
          {/* a mala do gancho */}
          {t < c.t_setenta - 0.5 ? <group position={[0, 0.03, 0.75]} rotation={[0, -0.35 + 0.1 * Math.sin(t * 1.6), 0]} scale={1 - prog(t, c.t_setenta - 0.9, 0.3)}><Mala r={1} e={1.35} /></group> : null}
          {/* o aeroporto */}
          {aero > 0.02 ? <group scale={[1, aero, 1]}>
            <group position={[-1.5, 0.03, -1.3]}><Torre /></group>
            <group position={[mx, 0.03, 0.05]}><Maquina /><Boneco pos={[-0.95, 0, 0]} rot={1.5} escala={0.86} surge={1} acende={0.15} pose="aponta" /></group>
            <group position={[1.25, 0.03, 0.45]}><Boneco pos={[0, 0, 0]} rot={-0.7} escala={0.94} surge={1} gravata acende={0.2 + 0.3 * prog(t, c.t_rodas - 0.2, 0.3)} pose="pe" /><group position={[-0.62, 0, 0.35]} rotation={[0, 0.3, 0]}><Mala r={roda} e={0.72} /></group></group>
          </group> : null}
          {/* de loja em loja */}
          {t > c.p_loja - 0.7 && vira < 0.98 ? <group position={[vendedor, 0.03, 0.35]} scale={1 - vira}><Boneco pos={[0, 0, 0]} rot={2.6} escala={0.86} surge={1} gravata acende={0.2} pose="pe" /><group position={[0.55, 0, 0.15]} rotation={[0, 0.4, 0]}><Mala r={1} e={0.62} /></group></group> : null}
          {forte > 0.02 ? <group position={[-1.2, 0.03, 0.95]} scale={forte}><Boneco pos={[0, 0, 0]} rot={0.3} escala={1.05} surge={1} acende={0.1} pose="bracos" /><group position={[0, 1.72 + 0.03 * Math.sin(t * 8), 0]}><Mala e={0.8} /></group></group> : null}
          {/* a fila de viajantes */}
          {vira > 0.02 ? [-1.5, -0.75, 0.75, 1.5].map((x, i) => <group key={x} position={[x * (1 - 0.12 * sim), 0.03, 0.55 + 0.25 * (i % 2)]} scale={vira}><Boneco pos={[0, 0, 0]} rot={sim > 0.5 ? (x < 0 ? 2.4 : -2.4) : (x < 0 ? 0.4 : -0.4)} escala={0.82} surge={1} acende={0.12 + 0.35 * sim} pose={sim > 0.5 ? "bracos" : "pe"} /></group>) : null}
          {vira > 0.02 ? <group position={[0, 0.03, 0.75 - 0.75 * sim]} scale={vira}><Mala r={1} e={0.85} /></group> : null}
          <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.7} p={0.6 * prog(t, 0.1, 0.4)} verde={sim} />
        </group>
      ) : null}
      {t > c.a_olha - 1.6 ? (
        <>
          <group scale={[1, Math.max(0.001, cena), 1]}>
            <mesh position={[X, 0.02, 0.2]} receiveShadow><boxGeometry args={[5.4, 0.05, 4.6]} /><Mt cor="#59606E" /></mesh>
            <group position={[X, 0.04, 0]} scale={[1, Math.max(0.001, pessoas), 1]}>
              <group position={[-1.05, 0, 0.35]}><Boneco pos={[0, 0, 0]} rot={0.5} escala={1.0} surge={1} gravata acende={0.2 + 0.25 * manda} pose={manda > 0.4 ? "aponta" : "pe"} /></group>
              <group position={[1.4, 0, 0.35]}><Boneco pos={[0, 0, 0]} rot={-0.6} escala={0.96} surge={1} acende={0.15 + 0.3 * Math.max(viu, vai)} pose={vai > 0.5 ? "bracos" : "pe"} /></group>
              {/* o imóvel escondido atrás e depois na mesa */}
              <group position={[-1.35 + 1.6 * manda + 0.1 * vai, 0.02 + 0.5 * Math.sin(Math.PI * manda), -0.95 + 1.75 * manda]} rotation={[0, 0.15, 0]}><Imovel falta={falta * (1 - vai)} e={0.8 + 0.14 * manda} /></group>
              {manda < 0.5 ? <Cb p={[-0.45, 0.6 * (1 - manda), -0.5]} a={[1.9, 1.1 * (1 - manda) + 0.02, 0.06]} cor={MESA} b={0.12} /> : null}
            </group>
          </group>
          <ConeLuz pos={[X, 0.1, 0.4]} alt={6} raio={1.5} p={0.6 * prog(t, c.a_olha - 0.5, 0.4) * cena} verde={Math.max(viu, vai)} />
        </>
      ) : null}
      <ModulosSistema t={t} tl={tl} segPergunta="s7" segComente="s7" base={CTA_BASE} />
      <ConeLuz pos={CTA_BASE} alt={6.5} raio={2.6} p={prog(t, c.cta_quer + 0.3, 0.8)} verde={prog(t, c.cta_comment, 0.6)} />
    </>
  );
};

export const holofote = (t: number, c: Record<string, number>, _tl: Timeline) => {
  if (t >= c.cta_quer) return { pos: [CTA_BASE[0] + 0.4, 7.5, CTA_BASE[2] + 2.4] as V3, alvo: CTA_BASE, intensidade: prog(t, c.cta_quer + 0.3, 0.8) };
  if (t >= c.a_olha - 1.4) return { pos: [HOJE[0], 8, 5] as V3, alvo: HOJE, intensidade: 0.5 * prog(t, c.a_olha - 1.4, 0.6) };
  return { pos: [0.6, 8, 6] as V3, alvo: [0, 0.8, 0] as V3, intensidade: 0.65 * prog(t, 0.0, 0.4) * (1 - prog(t, c.a_olha - 1.8, 0.35)) };
};

export const placas = (t: number, c: Record<string, number>, _tl: Timeline): PlacaDef[] => {
  const ate = (de: number, fim: number) => prog(t, de, 0.35) * (1 - prog(t, fim, 0.3));
  const X = HOJE[0]; const T: V3 = [0, 2.85, -0.4], U: V3 = [X, 2.75, -0.4];
  return [
    { id: "re", pos: T, texto: "MALA DE RODINHAS", tom: "acento", p: ate(0.1, c.t_setenta - 1.1) },
    { id: "bs", pos: T, texto: "BERNARD SADOW", tom: "neutra", p: ate(c.t_aeroporto + 0.35, c.t_maquina - 0.75) },
    { id: "ma", pos: T, texto: "PESADA, MAS ROLA", tom: "neutra", p: ate(c.t_maquina - 0.4, c.t_casa - 0.55) },
    { id: "ro", pos: T, texto: "PÔS RODINHAS", tom: "acento", p: ate(c.t_casa + 0.05, c.p_loja - 0.85) },
    { id: "lo", pos: T, texto: "LOJA EM LOJA", tom: "neutra", p: ate(c.p_loja - 0.3, c.p_nao - 0.5) },
    { id: "na", pos: T, texto: "NÃO", tom: "alerta", p: ate(c.p_nao - 0.1, c.p_homem - 0.6) },
    { id: "ho", pos: T, texto: "“HOMEM CARREGA”", tom: "neutra", p: ate(c.p_homem - 0.2, c.v_viajante - 1.1) },
    { id: "vi", pos: T, texto: "NÃO FOI O VIAJANTE", tom: "neutra", p: ate(c.v_viajante - 0.5, c.v_achava - 0.65) },
    { id: "ac", pos: T, texto: "FOI QUEM ACHAVA", tom: "alerta", p: ate(c.v_achava - 0.25, c.v_topou - 0.95) },
    { id: "to", pos: T, texto: "UMA LOJA TOPOU", tom: "acento", p: ate(c.v_topou - 0.4, c.a_olha - 1.3) },
    { id: "go", pos: U, texto: "“ELE NÃO VAI GOSTAR”", tom: "alerta", p: ate(c.a_gostar - 0.5, c.a_mande - 0.7) },
    { id: "me", pos: U, texto: "MANDE E DIGA", tom: "acento", p: ate(c.a_mande - 0.3, c.a_tudo - 0.6) },
    { id: "tu", pos: U, texto: "TEM TUDO", tom: "acento", p: ate(c.a_tudo - 0.2, c.a_vaga - 0.6) },
    { id: "vg", pos: U, texto: "MENOS A VAGA", tom: "alerta", p: ate(c.a_vaga - 0.25, c.a_ver - 0.45) },
    { id: "qv", pos: U, texto: "QUER VER MESMO ASSIM?", tom: "neutra", p: ate(c.a_ver - 0.1, c.d_cliente - 0.75) },
    { id: "nd", pos: U, texto: "O NÃO É DELE", tom: "acento", p: ate(c.d_cliente - 0.35, c.d_seu - 0.7) },
    { id: "ns", pos: U, texto: "OU ERA SÓ SEU", tom: "neutra", p: ate(c.d_seu - 0.35, c.cta_quer - 0.2) },
  ];
};
