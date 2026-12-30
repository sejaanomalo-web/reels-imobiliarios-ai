import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, Casa, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0312-12 — "E se a casa fosse sua por uma semana?" (grade 12/03/2027 · 12h · E SE…? · Maquete 3D).
 * Casa na praia e 52 semanas no chão, uma acesa → vários donos, cada um com o seu tempo → sete dias no mínimo → matrícula por pedaço, vender, herdar → taxa o ano inteiro → fixa ou muda, taxa, alugar, sair → matrícula da semana → taxa e hotel lado a lado → a taxa ocupa o ano.
 * Hipótese ilustrativa. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "explicacao", chip: "HIPÓTESE", titulo: <>Só <G>uma semana</G></> },
  { de: ini(tl, "donos") + 0.1, atm: "neutra", chip: "MULTIPROPRIEDADE", titulo: <>Vários <G>donos</G></> },
  { de: ini(tl, "papel") + 0.1, atm: "solucao", chip: "NO CARTÓRIO", titulo: <>É <G>imóvel</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "tensao", chip: "A CONTA", titulo: <>O ano <G>inteiro</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "PERGUNTE 1", titulo: <>Fixa ou <G>muda?</G></> },
  { de: c.a_taxa - 1.05, atm: "dilema", chip: "PERGUNTE 2", titulo: <>Quanto é <G>a taxa?</G></> },
  { de: c.a_alugar - 0.15, atm: "explicacao", chip: "PERGUNTE 3", titulo: <>Posso <G>alugar?</G></> },
  { de: c.a_sair - 1.0, atm: "dilema", chip: "PERGUNTE 4", titulo: <>E se eu <G>sair?</G></> },
  { de: c.a_matricula - 1.3, atm: "solucao", chip: "PEÇA O PAPEL", titulo: <>Daquela <G>semana</G></> },
  { de: c.a_some - 0.7, atm: "neutra", chip: "FAÇA A CONTA", titulo: <>Taxa ou <G>hotel?</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "dilema", chip: "NO FIM", titulo: <>Semana <G>e ano</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d: number, ay: number): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, ay + 0.46 * d, d], alvo: [x, ay, 0] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 11.7, 1.3), fov: 40 },
  { t: c.h_praia, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_semana, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_donos, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_sete, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_matricula, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_vender, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_heranca, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_conta, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_inteiro, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_fixa, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_taxa, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_alugar, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_sair, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_matricula, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_some, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_hotel, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_casa, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_ano, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.cta_quer - 0.3, ...est(0, 12.4, 1.15), fov: 40 },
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


const PAPEL = "#E9E5DB";
const Mt: React.FC<{ cor: string; b?: number }> = ({ cor, b = 0 }) => <meshStandardMaterial color={cor} roughness={0.88} emissive={cor} emissiveIntensity={b} />;
const Cb: React.FC<{ p: V3; a: V3; cor: string; b?: number; r?: V3 }> = ({ p, a, cor, b = 0, r = [0, 0, 0] }) => <mesh position={p} rotation={r} castShadow receiveShadow><boxGeometry args={a} /><Mt cor={cor} b={b} /></mesh>;
const AL = DS.cor.alerta.hex;
/** As 52 semanas do ano no chão (13 × 4 blocos, 2,9 × 0,9): `on` acende a semana `k`, `tx` 0–1 cobre o resto com a taxa. */
export const Sem: React.FC<{ k?: number; on?: number; tx?: number }> = ({ k = 32, on = 1, tx = 0 }) => <group>{Array.from({ length: 52 }, (_, i) => { const x = (i % 13 - 6) * 0.225, z = (Math.floor(i / 13) - 1.5) * 0.225, me = i === k, t2 = !me && tx * 52 > i; return <Cb key={i} p={[x, me ? 0.09 + 0.16 * on : 0.08, z]} a={[0.18, me ? 0.18 + 0.32 * on : 0.16, 0.18]} cor={me && on > 0.3 ? A.hex : t2 ? AL : "#8E9096"} b={me && on > 0.3 ? 1 : t2 ? 0.75 : 0.2} />; })}</group>;
/** Guarda-sol (0,9 de largura × 1,1 de altura). */
export const Gds: React.FC<{ cor?: string }> = ({ cor = PAPEL }) => <group><Cb p={[0, 0.5, 0]} a={[0.05, 1.0, 0.05]} cor="#8E9096" b={0.3} /><mesh position={[0, 1.02, 0]}><coneGeometry args={[0.48, 0.3, 10]} /><Mt cor={cor} b={0.6} /></mesh></group>;
/** Pilha de moedas: `n` quantas. */
const Moe: React.FC<{ n: number; cor?: string }> = ({ n, cor = A.hex }) => <group>{Array.from({ length: Math.max(0, Math.floor(n)) }, (_, i) => <mesh key={i} position={[0.03 * ((i % 3) - 1), 0.07 + i * 0.13, 0]}><cylinderGeometry args={[0.3, 0.3, 0.1, 34]} /><Mt cor={cor} b={0.85} /></mesh>)}</group>;
/** Matrícula em pé (1 × 1,35): `on` acende o selo da semana. */
const Mtr: React.FC<{ on: number }> = ({ on }) => <group><Cb p={[0, 0.69, 0]} a={[1.0, 1.36, 0.07]} cor={PAPEL} b={0.55} /><Cb p={[0, 1.22, 0.045]} a={[1.0, 0.27, 0.03]} cor={on > 0.5 ? A.hex : "#8E9096"} b={0.2 + 0.7 * on} />{[0.94, 0.78].map((y) => <Cb key={y} p={[0, y, 0.045]} a={[0.72, 0.06, 0.02]} cor="#8E9096" b={0.2} />)}<Cb p={[0, 0.4, 0.05]} a={[0.38, 0.38, 0.05]} cor={on > 0.5 ? A.hex : "#C9CDD4"} b={0.2 + 0.8 * on} /></group>;
/** Chave deitada de frente (~0,9). */
const Chv: React.FC<{ cor: string }> = ({ cor }) => <group scale={0.55}><mesh position={[-0.55, 0, 0]}><torusGeometry args={[0.3, 0.1, 18, 40]} /><Mt cor={cor} b={0.8} /></mesh><Cb p={[0.3, 0, 0]} a={[1.15, 0.16, 0.16]} cor={cor} b={0.8} />{[0.55, 0.8].map((x) => <Cb key={x} p={[x, -0.2, 0]} a={[0.13, 0.28, 0.14]} cor={cor} b={0.8} />)}</group>;
/** Hotel (1,1 × 1,7) com janelas: `n` andares acesos. */
const Htl: React.FC<{ n: number }> = ({ n }) => <group><Cb p={[0, 0.86, 0]} a={[1.1, 1.72, 0.7]} cor="#C9CDD4" b={0.4} />{Array.from({ length: 12 }, (_, i) => <Cb key={i} p={[-0.34 + (i % 3) * 0.34, 0.42 + Math.floor(i / 3) * 0.36, 0.36]} a={[0.2, 0.22, 0.03]} cor={n > Math.floor(i / 3) ? A.hex : "#59606E"} b={n > Math.floor(i / 3) ? 0.95 : 0.15} />)}<Cb p={[0, 1.78, 0]} a={[1.24, 0.12, 0.84]} cor="#8E9096" b={0.3} /></group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iD = ini(tl, "donos") - 0.05, iP = ini(tl, "papel") - 0.05, iV = ini(tl, "virada") - 0.05, iA = ini(tl, "acao") - 0.05, iT = c.a_taxa - 1.1, iL = c.a_alugar - 0.2, iS = c.a_sair - 1.05, iM = c.a_matricula - 1.35, iH = c.a_some - 0.75, iF = ini(tl, "desfecho") - 0.05;
  const pula = (k: number) => prog(t, k - 0.35, 0.35, ease.out);
  const X5 = [-1.5, -0.75, 0, 0.75, 1.5];
  const gira = prog(t, c.a_fixa + 0.45, 1.6, ease.inOut), ano = prog(t, c.v_conta - 0.2, Math.max(1.5, c.v_inteiro - c.v_conta + 0.3), ease.linear), passa = prog(t, c.a_alugar + 0.15, 0.6, ease.inOut), foge = prog(t, c.a_sair - 0.4, 0.7, ease.inOut), vende = prog(t, c.p_vender - 0.35, 0.5, ease.inOut);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0]} a={[4.0, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {t < iD ? <>
          <Casa pos={[-0.55, 0.08, -0.6]} escala={1.2} surge={1} acende={0.4 + 0.5 * pula(c.h_praia)} mat="argila" duasAguas />
          <group position={[1.05, 0.08, -0.45]}><Gds cor={A.hex} /></group>
          <group position={[0, 0.08, 0.75]} scale={1.15}><Sem on={pula(c.h_semana)} /></group>
        </> : null}
        {t > iD && t < iP ? <>
          <Casa pos={[0, 0.08, -0.85]} escala={1.05} surge={1} acende={0.7} mat="argila" duasAguas />
          {X5.map((x, i) => { const q = pula(c.t_donos - 0.7 + i * 0.2); return <group key={x}><Boneco pos={[x, 0.08, 0.35]} escala={0.72 * (0.6 + 0.4 * q)} surge={1} acende={0.2 + 0.5 * q} mat={q > 0.5 ? "aceso" : "grafite"} /></group>; })}
          {t < c.t_sete - 0.4 ? X5.map((x, i) => <Cb key={x} p={[x, 0.17, 1.0]} a={[0.44, 0.18, 0.44]} cor={pula(c.t_donos - 0.3 + i * 0.2) > 0.5 ? A.hex : "#8E9096"} b={0.7} />) : Array.from({ length: 7 }, (_, i) => <Cb key={i} p={[-1.26 + i * 0.42, 0.19, 1.0]} a={[0.32, 0.24, 0.32]} cor={t > c.t_sete - 0.35 + i * 0.09 ? A.hex : "#8E9096"} b={0.9} />)}
        </> : null}
        {t > iP && t < iV ? <>
          {[-1.25, 0, 1.25].map((x, i) => <group key={x} position={[x, 0.08, -0.35]} scale={0.95}><Mtr on={pula(c.p_matricula - 0.2 + i * 0.25)} /></group>)}
          {t > c.p_vender - 0.6 ? <><Boneco pos={[-1.25, 0.08, 0.75]} rot={0.9} escala={0.72} surge={1} acende={0.5} mat="grafite" pose="aponta" /><Boneco pos={[-0.3, 0.08, 0.75]} rot={-0.9} escala={0.72} surge={1} acende={0.6} mat="aceso" /><group position={[-1.02 + 0.5 * vende, 0.62, 1.05]}><Chv cor={A.hex} /></group></> : null}
          {pula(c.p_heranca) > 0.03 ? <><Boneco pos={[0.85, 0.08, 0.75]} rot={0.5} escala={0.72 * pula(c.p_heranca)} surge={1} acende={0.5} mat="argila" /><Boneco pos={[1.45, 0.08, 0.8]} rot={-0.4} escala={0.48 * pula(c.p_heranca)} surge={1} gravata={false} acende={0.7} mat="aceso" /></> : null}
        </> : null}
        {t > iV && t < iA ? <>
          {Array.from({ length: 12 }, (_, i) => { const x = -1.5 + (i % 6) * 0.6, z = i < 6 ? -0.55 : 0.65, paga = ano * 12 > i; return <group key={i} position={[x, 0.08, z]}><Cb p={[0, 0.06, 0]} a={[0.5, 0.12, 0.5]} cor={i === 6 ? A.hex : "#8E9096"} b={i === 6 ? 0.95 : 0.2} />{paga ? <group position={[0, 0.12, 0]} scale={0.72}><Moe n={3} cor={AL} /></group> : null}</group>; })}
          <Boneco pos={[-1.5, 0.2, 0.65]} escala={0.62} surge={1} acende={0.7} mat="aceso" />
        </> : null}
        {t > iA && t < iT ? <>
          {Array.from({ length: 9 }, (_, i) => <Cb key={i} p={[-1.6 + i * 0.4, 0.2, 0.1]} a={[0.33, 0.24, 0.9]} cor="#8E9096" b={0.2} />)}
          <Cb p={[-0.8 + 2.0 * gira, 0.5, 0.1]} a={[0.36, 0.4, 0.94]} cor={A.hex} b={1} />
          <Boneco pos={[-0.8 + 2.0 * gira, 0.68, 0.1]} escala={0.62} surge={1} acende={0.7} mat="argila" />
        </> : null}
        {t > iT && t < iL ? <>
          <group position={[0.55, 0.08, 0.1]} scale={1.35}><Moe n={2 + 6 * prog(t, c.a_taxa - 0.7, 0.6, ease.linear)} cor={AL} /></group>
          <Boneco pos={[-0.8, 0.08, 0.2]} rot={0.7} escala={1.15} surge={1} acende={0.6} mat="aceso" pose="aponta" />
        </> : null}
        {t > iL && t < iS ? <>
          <Casa pos={[0, 0.08, -0.8]} escala={1.1} surge={1} acende={0.7} mat="argila" duasAguas />
          <Boneco pos={[-1.2, 0.08, 0.6]} rot={0.9} escala={0.95} surge={1} acende={0.6} mat="aceso" pose="aponta" /><Boneco pos={[1.2, 0.08, 0.6]} rot={-0.9} escala={0.95} surge={1} gravata={false} acende={0.6} mat="argila" pose={passa > 0.6 ? "bracos" : "pe"} />
          <group position={[-0.55 + 1.1 * passa, 0.95 + 0.25 * Math.sin(passa * Math.PI), 0.85]}><Chv cor={A.hex} /></group>
        </> : null}
        {t > iS && t < iM ? <>
          <group position={[-0.45, 0.08, -0.1]} scale={1.15}><Mtr on={0.9} /></group>
          <Boneco pos={[-1.4 - 0.15 * foge, 0.08, 0.5]} rot={-1.1 * foge} escala={1.0} surge={1} acende={0.4} mat="grafite" />
          <group position={[1.15, 0.08, 0.4]}><mesh position={[0, 0.03, 0]}><cylinderGeometry args={[0.5, 0.5, 0.06, 40]} /><Mt cor={AL} b={0.4 + 0.4 * foge} /></mesh>{foge > 0.4 ? <><Cb p={[0, 0.72, 0]} a={[0.13, 0.8, 0.13]} cor={AL} b={1} r={[0, 0, 0.75]} /><Cb p={[0, 0.72, 0]} a={[0.13, 0.8, 0.13]} cor={AL} b={1} r={[0, 0, -0.75]} /></> : null}</group>
        </> : null}
        {t > iM && t < iH ? <>
          <group position={[0.1, 0.08, 0]} scale={1.4}><Mtr on={pula(c.a_matricula)} /></group>
          <Boneco pos={[-1.35, 0.08, 0.35]} rot={0.6} escala={1.05} surge={1} acende={0.6} mat="aceso" pose="aponta" />
        </> : null}
        {t > iH && t < iF ? <>
          <group position={[-0.95, 0.08, 0.15]} scale={1.3}><Moe n={2 + 8 * prog(t, c.a_some - 0.3, 1.0, ease.linear)} cor={AL} /></group>
          <group position={[0.95, 0.08, 0]} scale={0.6 + 0.4 * pula(c.a_hotel - 0.6)}><Htl n={4 * prog(t, c.a_hotel - 0.4, 0.5, ease.linear)} /></group>
        </> : null}
        {t > iF ? <>
          <Casa pos={[0, 0.08, -0.65]} escala={1.15} surge={1} acende={0.4 + 0.5 * pula(c.d_casa)} mat="argila" duasAguas />
          <group position={[0, 0.08, 0.75]} scale={1.15}><Sem on={1} tx={prog(t, c.d_ano - 1.0, 1.1, ease.linear)} /></group>
        </> : null}
        <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.8} p={0.5} verde={(t > iP && t < iV) || (t > iM && t < iH) ? 0.5 : 0} />
      </group>
      <ModulosSistema t={t} tl={tl} segPergunta="s7" segComente="s7" base={CTA_BASE} />
      <ConeLuz pos={CTA_BASE} alt={6.5} raio={2.6} p={prog(t, c.cta_quer + 0.3, 0.8)} verde={prog(t, c.cta_comment, 0.6)} />
    </>
  );
};

export const holofote = (t: number, c: Record<string, number>, _tl: Timeline) => {
  if (t >= c.cta_quer) return { pos: [CTA_BASE[0] + 0.4, 7.5, CTA_BASE[2] + 2.4] as V3, alvo: CTA_BASE, intensidade: prog(t, c.cta_quer + 0.3, 0.8) };
  return { pos: [0.6, 8, 6] as V3, alvo: [0, 0.9, 0] as V3, intensidade: 0.6 * prog(t, 0.0, 0.4) };
};

export const placas = (t: number, c: Record<string, number>, _tl: Timeline): PlacaDef[] => {
  const ate = (de: number, fim: number) => prog(t, de, 0.25) * (1 - prog(t, fim, 0.2));
  const T: V3 = [0.0, 2.75, -0.4];
  return [
    { id: "a1", pos: T, texto: "UMA CASA NA PRAIA", tom: "neutra", p: ate(0.2, c.h_semana - 0.75) },
    { id: "a2", pos: T, texto: "7 DE 365 DIAS", tom: "acento", p: ate(c.h_semana - 0.3, c.t_donos - 3.4) },
    { id: "b1", pos: T, texto: "CADA UM TEM O SEU TEMPO", tom: "neutra", p: ate(c.t_donos - 0.5, c.t_sete - 0.9) },
    { id: "b2", pos: T, texto: "MÍNIMO: 7 DIAS POR ANO", tom: "acento", p: ate(c.t_sete - 0.4, c.p_matricula - 3.0) },
    { id: "p1", pos: T, texto: "UMA MATRÍCULA PARA CADA", tom: "acento", p: ate(c.p_matricula - 0.3, c.p_vender - 0.8) },
    { id: "p2", pos: T, texto: "DÁ PARA VENDER", tom: "neutra", p: ate(c.p_vender - 0.3, c.p_heranca - 0.75) },
    { id: "p3", pos: T, texto: "E DEIXAR DE HERANÇA", tom: "neutra", p: ate(c.p_heranca - 0.3, c.v_conta - 0.95) },
    { id: "v1", pos: T, texto: "A CONTA TAMBÉM VEM", tom: "alerta", p: ate(c.v_conta - 0.2, c.v_inteiro - 1.0) },
    { id: "v2", pos: T, texto: "PAGA O ANO INTEIRO", tom: "alerta", p: ate(c.v_inteiro - 0.6, c.a_fixa - 2.4) },
    { id: "d1", pos: T, texto: "MUDA TODO ANO?", tom: "neutra", p: ate(c.a_fixa + 0.4, c.a_taxa - 1.0) },
    { id: "d2", pos: T, texto: "POR ANO, EM REAIS", tom: "alerta", p: ate(c.a_taxa - 0.5, c.a_alugar - 0.3) },
    { id: "d3", pos: T, texto: "OS MEUS DIAS", tom: "acento", p: ate(c.a_alugar + 0.1, c.a_sair - 1.2) },
    { id: "d4", pos: T, texto: "QUEM COMPRA?", tom: "alerta", p: ate(c.a_sair + 0.1, c.a_matricula - 1.5) },
    { id: "d5", pos: T, texto: "PEÇA A MATRÍCULA", tom: "acento", p: ate(c.a_matricula - 0.3, c.a_some - 0.9) },
    { id: "d6", pos: T, texto: "A TAXA DE UM ANO", tom: "alerta", p: ate(c.a_some - 0.2, c.a_hotel - 1.1) },
    { id: "d7", pos: T, texto: "7 DIAS DE HOTEL", tom: "neutra", p: ate(c.a_hotel - 0.6, c.d_casa - 0.75) },
    { id: "e1", pos: T, texto: "A CASA: UMA SEMANA", tom: "acento", p: ate(c.d_casa - 0.1, c.d_ano - 1.3) },
    { id: "e2", pos: T, texto: "A TAXA: O ANO", tom: "alerta", p: ate(c.d_ano - 0.9, c.cta_quer - 0.1) },
  ];
};
