import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0125-12 — "E se o prédio tivesse uma caixa-preta?" (grade 25/01/2027 · 12h · E SE…? · Maquete 3D).
 * Um só mundo: o prédio em corte e a caixa no chão → elevador parado, mancha na garagem, andaime → a caixa se abre em livro de atas →
 * a taxa extra antes do boleto → três atas e três marcas → abrir antes. Hipótese autoral; sem imagem de acidente.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dados", chip: "HIPÓTESE", titulo: <>A <G>caixa-preta</G> do prédio</> },
  { de: ini(tl, "guarda") + 0.1, atm: "explicacao", chip: "O QUE ELA GUARDARIA", titulo: <>Tudo o que <G>aconteceu</G></> },
  { de: ini(tl, "nome") + 0.1, atm: "explicacao", chip: "ELA EXISTE", titulo: <>Pouca gente <G>abre</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "REPARE", titulo: <>Antes do <G>boleto</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "dados", chip: "ANTES DA PROPOSTA", titulo: <>Peça as <G>três últimas</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "DÁ PARA ABRIR JÁ", titulo: <>Abra <G>antes</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d: number, ay: number): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, ay + 0.46 * d, d], alvo: [x, ay, 0] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0.1, 12.6, 1.3), fov: 40 },
  { t: c.h_aviao, ...est(0.2, 12.0, 1.25), fov: 40, e: ease.inOut },
  { t: c.t_elevador, ...est(0.1, 12.3, 1.35), fov: 40, e: ease.inOut },
  { t: c.t_garagem, ...est(0.15, 11.9, 1.25), fov: 40, e: ease.inOut },
  { t: c.t_obra, ...est(0.2, 12.4, 1.35), fov: 40, e: ease.inOut },
  { t: c.p_existe, ...est(0.25, 11.8, 1.25), fov: 40, e: ease.inOut },
  { t: c.p_abre, ...est(0.1, 12.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_taxa, ...est(0.25, 11.9, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_boleto, ...est(0.1, 12.2, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_tres, ...est(0.1, 11.9, 1.25), fov: 40, e: ease.inOut },
  { t: c.a_assunto, ...est(0.15, 11.7, 1.25), fov: 40, e: ease.inOut },
  { t: c.a_conte, ...est(0, 12.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_depois, ...est(0.1, 12.0, 1.25), fov: 40, e: ease.inOut },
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


const PAPEL = "#E9E5DB", ACO = "#7A8390", MADEIRA = "#8A6448";
const Mt: React.FC<{ cor: string; b?: number }> = ({ cor, b = 0 }) => <meshStandardMaterial color={cor} roughness={0.88} emissive={cor} emissiveIntensity={b} />;
const Cb: React.FC<{ p: V3; a: V3; cor: string; b?: number; r?: V3 }> = ({ p, a, cor, b = 0, r = [0, 0, 0] }) => <mesh position={p} rotation={r} castShadow receiveShadow><boxGeometry args={a} /><Mt cor={cor} b={b} /></mesh>;
const FY = [0.42, 1.0, 1.58], BX: V3 = [1.42, 0.03, 1.0];
/** Prédio em corte: três andares sobre a garagem, poço do elevador no meio. `el`, `ga`, `ob` acendem cada registro. */
export const Predio3: React.FC<{ t: number; el: number; ga: number; ob: number }> = ({ t, el, ga, ob }) => <group position={[0.35, 0, -0.75]}>
  <Cb p={[0, 1.1, -0.42]} a={[2.5, 2.2, 0.08]} cor="#8E9096" b={0.1} />
  {[0.03, ...FY, 2.18].map((y) => <Cb key={y} p={[0, y, 0]} a={[2.5, 0.07, 0.9]} cor={PAPEL} b={0.12} />)}
  {[-1.22, -0.72, -0.22, 1.22].map((x, i) => <Cb key={x} p={[x, 1.1, 0]} a={[0.07, 2.2, i === 0 || i === 3 ? 0.9 : 0.6]} cor={PAPEL} b={0.1} />)}
  {FY.map((y, i) => <group key={y}><Cb p={[0.5, y + 0.17, -0.1]} a={[0.42, 0.22, 0.3]} cor={i === 1 ? "#59606E" : MADEIRA} b={0.12} /><Cb p={[0.98, y + 0.27, -0.2]} a={[0.2, 0.42, 0.2]} cor={i === 1 ? MADEIRA : ACO} b={0.12} /><Cb p={[-0.97, y + 0.17, -0.1]} a={[0.3, 0.22, 0.3]} cor={ACO} b={0.12} /></group>)}
  <Cb p={[-0.47, 0.98 + 0.012 * Math.sin(t * 34) * el, 0.1]} a={[0.38, 0.46, 0.4]} cor={el > 0.4 ? A.hex : ACO} b={0.15 + 0.8 * el} /><Cb p={[-0.47, 1.78, 0.1]} a={[0.03, 1.1, 0.03]} cor="#22252C" />
  <mesh position={[0.52, 0.075, 0.12]} scale={[1, 1, 0.55]}><cylinderGeometry args={[0.5, 0.5, 0.02, 36]} /><Mt cor={ga > 0.4 ? A.hex : "#59606E"} b={0.1 + 0.7 * ga} /></mesh><mesh position={[0.52, 0.34 - 0.24 * ((t * 1.3) % 1) , 0.12]} scale={ga > 0.05 ? 1 : 0.001}><sphereGeometry args={[0.035, 12, 10]} /><Mt cor={A.hex} b={0.9} /></mesh>
  {ob > 0.02 ? <group position={[1.42, 0, 0.12]} scale={[1, ob, 1]}>{[-0.13, 0.17].map((x) => [-0.3, 0.3].map((z) => <Cb key={`${x}${z}`} p={[x, 1.1, z]} a={[0.045, 2.2, 0.045]} cor={ob > 0.4 ? A.hex : ACO} b={0.6} />))}{[0.55, 1.15, 1.75].map((y) => <Cb key={y} p={[0.02, y, 0]} a={[0.38, 0.05, 0.68]} cor={MADEIRA} b={0.25} />)}</group> : null}
</group>;
/** Caixa com faixa; `ab` levanta a tampa, `liv` faz subir o livro aberto. */
export const Caixa: React.FC<{ ab: number; liv: number; luz?: number }> = ({ ab, liv, luz = 0 }) => <group><Cb p={[0, 0.24, 0]} a={[0.86, 0.48, 0.6]} cor="#22252C" b={0.25} /><Cb p={[0, 0.24, 0.305]} a={[0.88, 0.1, 0.02]} cor={A.hex} b={0.5 + 0.4 * luz} />
  <group position={[0, 0.49, -0.3]} rotation={[-1.9 * ab, 0, 0]}><Cb p={[0, 0.04, 0.3]} a={[0.9, 0.08, 0.62]} cor="#3A4A60" b={0.25} /></group>
  {liv > 0.02 ? <group position={[0, 0.5 + 0.42 * liv, 0.05]} rotation={[0.75, 0, 0]} scale={liv}>{[-1, 1].map((k) => <group key={k} rotation={[0, 0, k * 0.16]}><Cb p={[k * 0.29, 0, 0]} a={[0.56, 0.05, 0.7]} cor={PAPEL} b={0.55} />{[-0.2, -0.05, 0.1].map((z, i) => <Cb key={z} p={[k * 0.29, 0.035, z]} a={[0.4 - 0.08 * i, 0.015, 0.045]} cor={i === 1 && k === 1 ? A.hex : "#59606E"} b={i === 1 && k === 1 ? 0.8 : 0.1} />)}</group>)}</group> : null}</group>;
/** Uma ata em pé; `k` acende a marca. */
const Ata: React.FC<{ x: number; p: number; k: number }> = ({ x, p, k }) => p < 0.02 ? null : <group position={[x, 0.04, 1.15]} scale={p} rotation={[-0.18, 0, 0]}><Cb p={[0, 0.55, 0]} a={[0.72, 1.0, 0.05]} cor={PAPEL} b={0.35} />{[0.86, 0.7, 0.54].map((y, i) => <Cb key={y} p={[-0.04 * i, y, 0.035]} a={[0.5 - 0.08 * i, 0.055, 0.02]} cor="#59606E" b={0.05} />)}<mesh position={[0, 0.27, 0.045]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.13, 0.13, 0.04, 28]} /><Mt cor={k > 0.4 ? A.hex : "#B9BEC8"} b={0.1 + 0.8 * k} /></mesh></group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const dur = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b, 0.3)), fim = prog(t, c.d_antes - 0.4, 0.4);
  const el = Math.min(1, dur(c.t_elevador - 0.25, c.p_existe - 0.6) + fim), ga = Math.min(1, dur(c.t_garagem - 0.3, c.p_existe - 0.6) + fim), ob = prog(t, c.t_obra - 0.2, 0.45, ease.out);
  const sai = prog(t, c.a_proposta - 0.1, 0.35) * (1 - prog(t, c.d_depois - 0.7, 0.35)), cx = prog(t, c.h_predio + 0.35, 0.4, ease.out) * (1 - sai);
  const ab = prog(t, c.p_existe - 0.2, 0.5, ease.out) * (1 - prog(t, c.a_proposta, 0.2)) + prog(t, c.d_antes - 0.45, 0.4, ease.out), liv = prog(t, c.p_ata - 0.35, 0.45, ease.out) * (1 - prog(t, c.a_proposta - 0.1, 0.3)) + prog(t, c.d_antes - 0.25, 0.4, ease.out);
  const at = (i: number) => prog(t, c.a_tres - 0.35 + 0.18 * i, 0.3, ease.out) * (1 - prog(t, c.a_conte - 0.45, 0.3)), tx = dur(c.v_taxa - 0.25, c.a_proposta - 0.2);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <mesh position={[0, 0.0, 0.1]} receiveShadow><boxGeometry args={[6.0, 0.05, 4.6]} /><Mt cor="#59606E" /></mesh>
        <Predio3 t={t} el={el} ga={ga} ob={ob} />
        {cx > 0.02 ? <group position={BX} rotation={[0, -0.18, 0]} scale={cx}><Caixa ab={Math.min(1, ab)} liv={Math.min(1, liv)} luz={0.5 + 0.5 * Math.sin(t * 5)} /></group> : null}
        {tx > 0.02 ? <group position={[BX[0], 1.35 + 0.45 * prog(t, c.v_taxa - 0.25, 0.5, ease.out), BX[2] + 0.1]} rotation={[0, 0, 0.12 * Math.sin(t * 2)]} scale={tx}><Cb p={[0, 0, 0]} a={[0.62, 0.34, 0.05]} cor={A.hex} b={0.7} /><mesh position={[-0.22, 0, 0.03]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.05, 0.05, 0.03, 18]} /><Mt cor="#22252C" /></mesh></group> : null}
        <Ata x={-0.15} p={at(0)} k={prog(t, c.a_obra - 0.2, 0.25)} /><Ata x={0.72} p={at(1)} k={prog(t, c.a_taxa - 0.2, 0.25)} /><Ata x={1.59} p={at(2)} k={prog(t, c.a_assunto - 0.2, 0.25)} />
        <Boneco pos={[-1.75, 0.03, 0.95]} rot={0.5} escala={0.95} surge={1} gravata acende={0.2 + 0.4 * at(1) + 0.3 * fim} pose={t > c.a_tres - 0.3 && t < c.a_conte - 0.5 ? "aponta" : t > c.a_conte - 0.3 && t < c.d_depois - 0.6 ? "bracos" : "pe"} />
        <Boneco pos={[-1.0, 0.03, 1.15]} rot={t > c.a_conte - 0.4 && t < c.d_depois - 0.6 ? -0.9 : 0.3} escala={0.95} surge={1} acende={0.12 + 0.5 * fim} pose="pe" />
        <ConeLuz pos={[0.3, 0.05, 0.3]} alt={6} raio={2.0} p={0.6 * prog(t, 0.1, 0.4)} verde={Math.min(1, fim)} />
      </group>
      <ModulosSistema t={t} tl={tl} segPergunta="s7" segComente="s7" base={CTA_BASE} />
      <ConeLuz pos={CTA_BASE} alt={6.5} raio={2.6} p={prog(t, c.cta_quer + 0.3, 0.8)} verde={prog(t, c.cta_comment, 0.6)} />
    </>
  );
};

export const holofote = (t: number, c: Record<string, number>, _tl: Timeline) => {
  if (t >= c.cta_quer) return { pos: [CTA_BASE[0] + 0.4, 7.5, CTA_BASE[2] + 2.4] as V3, alvo: CTA_BASE, intensidade: prog(t, c.cta_quer + 0.3, 0.8) };
  return { pos: [0.6, 8, 6] as V3, alvo: [0.2, 0.9, 0] as V3, intensidade: 0.6 * prog(t, 0.0, 0.4) };
};

export const placas = (t: number, c: Record<string, number>, _tl: Timeline): PlacaDef[] => {
  const ate = (de: number, fim: number) => prog(t, de, 0.25) * (1 - prog(t, fim, 0.2));
  const T: V3 = [0.1, 2.85, -0.5];
  return [
    { id: "cx", pos: T, texto: "A CAIXA-PRETA", tom: "acento", p: ate(c.h_predio + 0.5, c.t_elevador - 0.8) },
    { id: "el", pos: T, texto: "ELEVADOR PARADO", tom: "acento", p: ate(c.t_elevador - 0.25, c.t_garagem - 0.75) },
    { id: "ga", pos: T, texto: "INFILTRAÇÃO", tom: "acento", p: ate(c.t_garagem - 0.5, c.t_obra - 0.3) },
    { id: "ob", pos: T, texto: "OBRA QUE VEM AÍ", tom: "acento", p: ate(c.t_obra - 0.05, c.p_existe - 0.5) },
    { id: "at", pos: T, texto: "ATA DE ASSEMBLEIA", tom: "acento", p: ate(c.p_ata - 0.25, c.v_taxa - 1.0) },
    { id: "tx", pos: T, texto: "TAXA EXTRA APROVADA", tom: "alerta", p: ate(c.v_taxa - 0.25, c.v_boleto - 0.65) },
    { id: "bo", pos: T, texto: "NO BOLETO: AINDA NÃO", tom: "alerta", p: ate(c.v_boleto - 0.4, c.a_proposta - 0.1) },
    { id: "do", pos: T, texto: "PEÇA AO DONO", tom: "neutra", p: ate(c.a_proposta + 0.15, c.a_tres - 0.45) },
    { id: "tr", pos: T, texto: "AS 3 ÚLTIMAS", tom: "acento", p: ate(c.a_tres - 0.2, c.a_obra - 0.45) },
    { id: "m1", pos: T, texto: "1 · OBRA APROVADA", tom: "acento", p: ate(c.a_obra - 0.2, c.a_taxa - 0.4) },
    { id: "m2", pos: T, texto: "2 · TAXA EXTRA", tom: "acento", p: ate(c.a_taxa - 0.15, c.a_assunto - 0.5) },
    { id: "m3", pos: T, texto: "3 · ASSUNTO QUE VOLTA", tom: "acento", p: ate(c.a_assunto - 0.25, c.a_conte - 0.6) },
    { id: "co", pos: T, texto: "CONTE AO CLIENTE", tom: "acento", p: ate(c.a_conte - 0.3, c.a_valor - 0.45) },
    { id: "va", pos: T, texto: "VALOR E DATA FINAL", tom: "acento", p: ate(c.a_valor - 0.2, c.d_depois - 0.9) },
    { id: "an", pos: T, texto: "ABRA ANTES DE COMPRAR", tom: "acento", p: ate(c.d_antes - 0.45, c.cta_quer - 0.1) },
  ];
};
