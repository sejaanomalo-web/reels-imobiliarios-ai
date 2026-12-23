import React from "react";
import * as THREE from "three";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { C, type AtmosferaNome } from "../../../theme";
import {
  Bloco, Boneco, Casa, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, sp, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0108-18 — "A dúvida do estudante" (grade 08/01/2027 · 18h · HISTÓRIA QUE ENSINA · Maquete 3D).
 * Um só mundo: a torre sobre quatro pilares no meio dos lados e o telefone do estudante → o engenheiro certo da conta → o vento na diagonal, as
 * emendas em vermelho e as soldas da noite → defender ou conferir → travelling até a casa: a pergunta repetida, o documento, a trena e o anúncio.
 * Fonte: Wikipedia (Citicorp Center engineering crisis). Maquete ilustrativa, proporções simplificadas, sem marca na fachada.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const R: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: C.warn }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const LOTE: V3 = [14, 0, 0];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "NOVA YORK, 1978", titulo: <>Uma dúvida <R>no telefone</R></> },
  { de: ini(tl, "torre") + 0.1, atm: "dados", chip: "A TORRE", titulo: <>Pilares <R>fora do canto</R></> },
  { de: ini(tl, "conta") + 0.1, atm: "tensao", chip: "A CONTA", titulo: <>O vento <R>na diagonal</R></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "A VIRADA", titulo: <>Defender ou <G>conferir</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "NO SEU IMÓVEL", titulo: <>A pergunta <G>que se repete</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "NO ATENDIMENTO", titulo: <>Revisor <G>de graça</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d: number, ay: number): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, ay + 0.46 * d, d], alvo: [x, ay, 0] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 12.2, 1.25), fov: 40 },
  { t: c.h_estudante, ...est(0, 13.0, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_pilares, ...est(0, 12.3, 1.2), fov: 40, e: ease.inOut },
  { t: c.t_certa, ...est(0, 12.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_vento, ...est(0, 13.2, 1.35), fov: 40, e: ease.inOut },
  { t: c.p_problema, ...est(0, 12.0, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_noite, ...est(0, 12.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.v_conferir, ...est(0, 12.1, 1.25), fov: 40, e: ease.inOut },
  { t: c.a_pergunta - 0.75, ...est(0, 12.3, 1.25), fov: 40 },
  { t: c.a_pergunta + 0.6, ...est(LOTE[0], 12.9, 1.15), fov: 40, e: ease.inOut },
  { t: c.a_automatico, ...est(LOTE[0], 12.2, 1.1), fov: 40, e: ease.inOut },
  { t: c.a_trena, ...est(LOTE[0], 12.8, 1.1), fov: 40, e: ease.inOut },
  { t: c.a_errada, ...est(LOTE[0], 12.2, 1.1), fov: 40, e: ease.inOut },
  { t: c.d_graca, ...est(LOTE[0], 12.7, 1.1), fov: 40, e: ease.inOut },
  { t: c.cta_quer - 0.3, ...est(LOTE[0], 12.5, 1.1), fov: 40 },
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

const Cor: React.FC<{ cor: string; brilho?: number }> = ({ cor, brilho = 0 }) => <meshStandardMaterial color={cor} roughness={0.8} emissive={cor} emissiveIntensity={brilho} />;
const Cx: React.FC<{ p: V3; a: V3; cor: string; b?: number }> = ({ p, a, cor, b = 0 }) => <mesh position={p} castShadow receiveShadow><boxGeometry args={a} /><Cor cor={cor} brilho={b} /></mesh>;
/** Folha em pé com linhas; `selo` acende o carimbo verde. */
const Folha: React.FC<{ pos: V3; s: number; selo?: number; cor?: string }> = ({ pos, s, selo = 0, cor = "#E9E5DB" }) => s < 0.02 ? null : (
  <group position={pos} scale={[s, s, s]} rotation={[-0.12, 0, 0]}><Cx p={[0, 0.42, 0]} a={[0.62, 0.84, 0.05]} cor={cor} />{[0.68, 0.56, 0.44, 0.32].map((y, i) => <mesh key={y} position={[i === 3 ? -0.09 : 0, y, 0.03]}><planeGeometry args={[i === 3 ? 0.28 : 0.46, 0.045]} /><meshBasicMaterial color="#59606E" /></mesh>)}{selo > 0.02 ? <mesh position={[0.17, 0.2, 0.032]} scale={selo}><circleGeometry args={[0.1, 24]} /><meshBasicMaterial color={A.hex} /></mesh> : null}</group>
);

const ALT = 2.05, LARG = 1.16, PIL = 0.62; /* corpo, largura e altura dos pilares */
const Barra: React.FC<{ de: V3; para: V3; cor: string; b?: number; e?: number }> = ({ de, para, cor, b = 0, e = 0.05 }) => { const a = new THREE.Vector3(...de), z = new THREE.Vector3(...para); const d = z.clone().sub(a); const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize()); const m = a.clone().add(z).multiplyScalar(0.5); return <mesh position={[m.x, m.y, m.z]} quaternion={q}><boxGeometry args={[e, d.length(), e]} /><Cor cor={cor} brilho={b} /></mesh>; };
/** Emendas das diagonais nas duas faces visíveis: [x, y, z]. */
const EMENDAS: V3[] = [0, 1, 2].flatMap((k) => { const y = PIL + 0.36 + k * 0.62; return ([[-0.3, y, LARG / 2 + 0.05], [0.3, y, LARG / 2 + 0.05], [LARG / 2 + 0.05, y, 0.3], [LARG / 2 + 0.05, y, -0.3]] as V3[]); });
/** Torre sobre quatro pilares no meio de cada lado, com topo inclinado; `raio` mostra as diagonais, `ruim` as emendas, `solda` 0→1 as reforça de baixo para cima. */
export const Torre: React.FC<{ surge: number; luz: number; raio?: number; ruim?: number; solda?: number; pil?: number; t?: number; treme?: number }> = ({ surge, luz, raio = 0, ruim = 0, solda = 0, pil = 0, t = 0, treme = 0 }) => surge < 0.02 ? null : (
  <group scale={[0.86, 0.8 * surge, 0.86]} rotation={[0.012 * treme * Math.sin(t * 7), -0.42, 0.016 * treme * Math.sin(t * 6.1)]}>
    {([[0, LARG / 2 - 0.1], [0, -LARG / 2 + 0.1], [LARG / 2 - 0.1, 0], [-LARG / 2 + 0.1, 0]] as [number, number][]).map(([x, z], i) => <Cx key={i} p={[x, PIL / 2, z]} a={[0.2, PIL, 0.2]} cor={pil > 0.5 ? A.hex : "#C4C8D0"} b={pil > 0.5 ? 0.45 : 0.05} />)}
    <Cx p={[0, PIL / 2, 0]} a={[0.3, PIL, 0.3]} cor="#59606E" /><Cx p={[0, PIL + ALT / 2, 0]} a={[LARG, ALT, LARG]} cor="#A9ADB6" />
    <mesh position={[0, PIL + ALT, 0]} castShadow><extrudeGeometry args={[(() => { const f = new THREE.Shape(); f.moveTo(-LARG / 2, 0); f.lineTo(LARG / 2, 0); f.lineTo(LARG / 2, 0.12); f.lineTo(-LARG / 2, 0.62); f.closePath(); return f; })(), { depth: LARG, bevelEnabled: false }]} /><Cor cor="#C4C8D0" /></mesh>
    {Array.from({ length: 12 }, (_, l) => [0, 1].map((f) => <group key={`${l}${f}`} rotation={[0, f ? Math.PI / 2 : 0, 0]} position={[0, PIL + 0.12 + l * 0.163, 0]}>{[0, 1, 2, 3, 4, 5].map((k) => { const on = ((l * 7 + k * 5 + f * 3) % 4) !== 0; return <mesh key={k} position={[-0.45 + k * 0.18, 0, LARG / 2 + 0.006]}><planeGeometry args={[0.13, 0.085]} /><meshBasicMaterial color={on && luz > 0.3 ? "#F4F1EA" : "#3A3F4A"} transparent opacity={(on ? 0.45 + 0.5 * luz : 0.9) * (1 - 0.55 * raio)} /></mesh>; })}</group>))}
    {raio > 0.02 ? [0, 1, 2].map((k) => { const y0 = PIL + 0.06 + k * 0.62, y1 = y0 + 0.6; const w = LARG / 2 - 0.04, z = LARG / 2 + 0.03; const cor = "#F4F4F2"; return <group key={k} scale={[1, 1, 1]} visible={raio > k * 0.3}><Barra de={[0, y0, z]} para={[-w, y1, z]} cor={cor} b={0.35} /><Barra de={[0, y0, z]} para={[w, y1, z]} cor={cor} b={0.35} /><Barra de={[z, y0, 0]} para={[z, y1, -w]} cor={cor} b={0.35} /><Barra de={[z, y0, 0]} para={[z, y1, w]} cor={cor} b={0.35} /></group>; }) : null}
    {EMENDAS.map((p, i) => { const k = Math.floor(i / 4); const v = solda * 3.4 > k + 0.4 + (i % 4) * 0.12; const s = Math.max(ruim, v ? 1 : 0); return s < 0.02 ? null : <mesh key={i} position={p} scale={s * (v ? 1 : 0.85 + 0.2 * Math.sin(t * 8 + i))}><sphereGeometry args={[0.092, 18, 12]} /><meshStandardMaterial color={v ? A.hex : C.warn} emissive={v ? A.hex : C.warn} emissiveIntensity={0.9} /></mesh>; })}
  </group>
);
/** Telefone de mesa; `toca` faz o gancho tremer e solta ondas. */
export const Telefone: React.FC<{ pos: V3; s: number; toca: number; t: number }> = ({ pos, s, toca, t }) => s < 0.02 ? null : (
  <group position={pos} scale={s}><Cx p={[0, 0.14, 0]} a={[0.78, 0.26, 0.6]} cor="#59606E" /><mesh position={[0, 0.28, 0.1]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[0.09, 0.19, 28]} /><meshBasicMaterial color="#F4F4F2" /></mesh>
    <group position={[0, 0.42 + 0.03 * toca * Math.abs(Math.sin(t * 30)), -0.12]} rotation={[0, 0, 0.09 * toca * Math.sin(t * 34)]}><Cx p={[0, 0, 0]} a={[0.86, 0.12, 0.17]} cor={toca > 0.3 ? A.hex : "#8C939F"} b={toca > 0.3 ? 0.5 : 0} />{[-0.37, 0.37].map((x) => <Cx key={x} p={[x, -0.08, 0]} a={[0.2, 0.15, 0.24]} cor={toca > 0.3 ? A.hex : "#8C939F"} b={toca > 0.3 ? 0.5 : 0} />)}</group>
    {toca > 0.05 ? [0, 1, 2].map((i) => { const k = (t * 1.1 + i / 3) % 1; return <mesh key={i} position={[0, 0.5 + 0.25 * k, 0]}><torusGeometry args={[0.4 + 0.55 * k, 0.016, 8, 40, Math.PI]} /><meshBasicMaterial color={A.hex} transparent opacity={toca * 0.85 * (1 - k)} depthWrite={false} /></mesh>; }) : null}</group>
);
/** Rajadas em seta; `diag` 0 = de frente para a face, 1 = pela quina. */
const Vento: React.FC<{ t: number; p: number; diag: number }> = ({ t, p, diag }) => p < 0.02 ? null : <group rotation={[0, -0.42 + 0.785 * diag, 0]}>{[0, 1, 2, 3, 4, 5].map((i) => { const k = (t * 0.75 + i * 0.29) % 1; const z = 3.0 - 1.95 * k; const cor = diag > 0.5 ? C.warn : "#C4C8D0"; const o = p * Math.min(1, k * 5) * (1 - Math.max(0, k - 0.8) * 5); return <group key={i} position={[(i % 2 ? 0.34 : -0.34), 0.95 + (i % 3) * 0.72, z]}><mesh rotation={[-Math.PI / 2, 0, 0]}><coneGeometry args={[0.13, 0.32, 18]} /><meshBasicMaterial color={cor} transparent opacity={o} /></mesh><mesh position={[0, 0, 0.42]}><boxGeometry args={[0.055, 0.055, 0.6]} /><meshBasicMaterial color={cor} transparent opacity={o * 0.8} /></mesh></group>; })}</group>;
/** Interrogação em relevo sobre a cabeça de quem pergunta. */
const Duvida: React.FC<{ pos: V3; s: number; ok?: number }> = ({ pos, s, ok = 0 }) => s < 0.02 ? null : <group position={pos} scale={s}><mesh><sphereGeometry args={[0.27, 28, 18]} /><Cor cor={ok > 0.5 ? A.hex : "#E9E5DB"} brilho={ok > 0.5 ? 0.5 : 0.15} /></mesh><group position={[0, 0, 0.275]}><mesh position={[0, 0.05, 0]} rotation={[0, 0, -0.75]}><torusGeometry args={[0.075, 0.025, 10, 28, Math.PI * 1.35]} /><meshBasicMaterial color="#16181D" /></mesh><mesh position={[0, -0.055, 0]}><boxGeometry args={[0.045, 0.08, 0.03]} /><meshBasicMaterial color="#16181D" /></mesh><mesh position={[0, -0.14, 0]}><sphereGeometry args={[0.03, 12, 8]} /><meshBasicMaterial color="#16181D" /></mesh></group></group>;
/** Trena esticada ao longo da frente da casa. */
const Trena: React.FC<{ p: number }> = ({ p }) => p < 0.02 ? null : <group position={[-1.2, 0.09, 1.12]}><mesh rotation={[Math.PI / 2, 0, 0]} position={[-0.14, 0.1, 0]} castShadow><cylinderGeometry args={[0.19, 0.19, 0.13, 28]} /><Cor cor="#59606E" /></mesh><mesh position={[1.2 * p, 0.03, 0]}><boxGeometry args={[2.4 * p, 0.03, 0.17]} /><Cor cor={A.hex} brilho={0.45} /></mesh>{Array.from({ length: 11 }, (_, i) => (i + 0.5) / 11 < p ? <mesh key={i} position={[0.12 + i * 0.218, 0.05, i % 2 ? 0.03 : 0]}><boxGeometry args={[0.022, 0.012, i % 2 ? 0.08 : 0.15]} /><meshBasicMaterial color="#01290B" /></mesh> : null)}</group>;
/** Placa de anúncio na frente da casa: linha da resposta em branco, vermelha ou verde. */
const Anuncio: React.FC<{ pos: V3; s: number; ok: number; ruim: number }> = ({ pos, s, ok, ruim }) => s < 0.02 ? null : <group position={pos} scale={s}>{[-0.42, 0.42].map((x) => <Cx key={x} p={[x, 0.28, -0.02]} a={[0.07, 0.56, 0.07]} cor="#59606E" />)}<Cx p={[0, 0.88, 0]} a={[1.16, 0.78, 0.07]} cor="#E9E5DB" />{[1.12, 0.98].map((y) => <mesh key={y} position={[y > 1 ? 0 : -0.12, y, 0.04]}><planeGeometry args={[y > 1 ? 0.9 : 0.66, 0.075]} /><meshBasicMaterial color="#59606E" /></mesh>)}<mesh position={[0, 0.72, 0.042]}><planeGeometry args={[0.98, 0.24]} /><meshBasicMaterial color={ruim > 0.5 ? C.warn : ok > 0.5 ? A.hex : "#B9BBC0"} /></mesh>{ok > 0.5 || ruim > 0.5 ? <mesh position={[0, 0.72, 0.046]}><planeGeometry args={[0.7, 0.06]} /><meshBasicMaterial color={ruim > 0.5 ? "#F4F4F2" : "#01290B"} /></mesh> : null}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const s = (at: number, d = 0.35) => sp(t, at - d, { damping: 12, stiffness: 170 });
  const cidade = 1 - prog(t, c.a_pergunta + 0.1, 0.4);
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const X = LOTE[0];
  const toca = prog(t, c.h_estudante - 0.3, 0.2) * (1 - prog(t, c.h_duvida + 0.55, 0.3));
  const diag = prog(t, c.p_vento + 0.35, 0.7, ease.inOut);
  const vento = prog(t, c.p_vento - 0.35, 0.3) * (1 - prog(t, c.p_soldadores - 0.7, 0.4));
  const raio = prog(t, c.p_refez - 0.2, 0.8), ruim = prog(t, c.p_problema - 0.3, 0.3);
  const solda = prog(t, c.p_soldadores - 0.25, c.p_noite - c.p_soldadores + 0.6, ease.linear);
  const conf = prog(t, c.v_conferir - 0.35, 0.35);
  const estud = s(c.h_estudante, 0.45) * (1 - prog(t, c.t_torre - 0.5, 0.35));
  const eng = s(c.t_certa - 1.6, 0.4);
  const cli = (i: number) => s(c.a_pergunta + 0.75 + i * 0.35, 0.35) * (1 - prog(t, c.a_confira - 0.6 + i * 0.08, 0.3)) + (i === 2 ? s(c.d_pergunta - 0.5, 0.4) : 0);
  const auto = prog(t, c.a_automatico - 0.5, 0.3) * (1 - prog(t, c.a_confira - 0.5, 0.3));
  const corre = prog(t, c.a_trena - 0.35, 0.55, ease.inOut), errada = prog(t, c.a_errada - 0.35, 0.25) * (1 - prog(t, c.a_errada + 0.75, 0.3));
  const okAn = prog(t, c.a_certa - 0.1, 0.3);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={18} />
      {cidade > 0.001 ? (
        <group scale={[1, Math.max(0.001, cidade), 1]}>
          <Bloco pos={[0, 0, 0.35]} tam={[5.5, 0.04, 4.9]} surge={s(0.02, 0.3)} mat="grafite" />
          <group position={[0, 0.04, -0.3]}><Torre surge={s(0.05, 0.5)} luz={prog(t, c.h_gente - 0.6, 0.5)} raio={raio} ruim={ruim} solda={solda} pil={prog(t, c.t_pilares - 0.3, 0.3) * (1 - prog(t, c.t_certa - 0.6, 0.3))} t={t} treme={vento * diag} /></group>
          {/* cantos vazios: marcas vermelhas no chão */}
          {(() => { const p = prog(t, c.t_cantos - 0.35, 0.3) * (1 - prog(t, c.t_certa - 0.9, 0.3)); return p > 0.02 ? <group position={[0, 0.07, -0.3]} rotation={[0, -0.42, 0]}>{[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, d], i) => <mesh key={i} position={[a * 0.48, 0, d * 0.48]} rotation={[-Math.PI / 2, 0, 0]} scale={p}><ringGeometry args={[0.13, 0.2, 28]} /><meshBasicMaterial color={C.warn} /></mesh>)}</group> : null; })()}
          {/* prédios baixos em volta */}
          {([[-1.95, -1.25, 0.8], [1.95, -1.3, 1.0], [-1.9, 0.35, 0.5]] as V3[]).map(([x, z, h], i) => <Bloco key={i} pos={[x, 0.04, z]} tam={[0.8, h, 0.8]} surge={s(0.12 + i * 0.08, 0.4)} mat="grafite" />)}
          {/* gente que já trabalha lá */}
          {[0, 1, 2, 3].map((i) => <Boneco key={i} pos={[-1.15 + i * 0.36 + 0.05 * Math.sin(t + i), 0.04, 1.05 + 0.12 * (i % 2)]} rot={0.3 * Math.sin(i * 2)} escala={0.42} surge={s(c.h_gente - 0.35 + i * 0.1, 0.3) * (1 - prog(t, c.h_estudante - 0.5, 0.35))} />)}
          <Telefone pos={[0.55, 0.04, 1.65]} s={1.05 * s(c.h_estudante - 0.1, 0.35) * (1 - prog(t, c.t_torre - 0.5, 0.35))} toca={toca} t={t} />
          {estud > 0.02 ? <><Boneco pos={[-0.75, 0.04, 1.6]} rot={0.35} escala={0.85} surge={estud} acende={0.3} pose="aponta" /><Duvida pos={[-0.75, 1.72, 1.6]} s={1.1 * s(c.h_duvida, 0.3) * (1 - prog(t, c.t_torre - 0.6, 0.3))} /></> : null}
          <Boneco pos={[1.55, 0.04, 1.35]} rot={-0.35 - 0.5 * raio * (1 - conf)} escala={0.85} gravata surge={eng} acende={0.35} pose={t > c.v_conferir - 0.3 || (t > c.p_refez - 0.3 && t < c.p_problema - 0.2) ? "aponta" : t > c.v_defendido - 0.4 ? "bracos" : "pe"} />
          <Folha pos={[0.75, 0.04, 1.65]} s={1.0 * s(c.p_refez - 0.1, 0.35)} selo={conf} />
          <group position={[0, 0, -0.3]}><Vento t={t} p={vento} diag={diag} /></group>
          {/* soldadores de noite */}
          {[0, 1].map((i) => { const p = prog(t, c.p_soldadores - 0.4 + i * 0.15, 0.3); const f = p * (t < c.v_defendido - 0.4 ? 1 : 0); return p > 0.02 ? <group key={i}><Boneco pos={[-1.55 + i * 0.62, 0.04, 1.2 + i * 0.35]} rot={0.9} escala={0.62} surge={p} pose="aponta" />{f > 0 && Math.sin(t * 23 + i * 2) > -0.2 ? <pointLight position={[-0.6 + i * 0.7, 1.0 + 1.5 * solda, 1.0]} color="#F4F4F2" intensity={2.6} distance={2.4} decay={1.6} /> : null}</group> : null; })}
          <ConeLuz pos={[1.35, 0, 1.4]} alt={6} raio={1.15} p={0.85 * prog(t, c.v_defendido - 0.4, 0.4)} verde={conf} />
          <ConeLuz pos={[0, 0, -0.1]} alt={6.5} raio={1.7} p={0.55 * (1 - ruim) * prog(t, 0, 0.4)} />
        </group>
      ) : null}
      {t > c.a_pergunta - 1.0 ? (
        <>
          <Bloco pos={[X, 0, 0.35]} tam={[5.5, 0.04, 4.9]} surge={cena} mat="grafite" />
          <Casa pos={[X - 0.15, 0.04, -0.75]} escala={1.35} duasAguas surge={cena} acende={0.15 + 0.3 * prog(t, c.d_pergunta - 0.4, 0.5)} />
          <group position={[X, 0, 0]} scale={[1, Math.max(0.001, cena), 1]}>
            <Trena p={corre} />
            <Folha pos={[-1.85, 0.04, 0.75]} s={1.2 * s(c.a_confira + 0.25, 0.35)} selo={prog(t, c.a_certa - 0.4, 0.3)} />
            <Anuncio pos={[1.62, 0.04, 0.55]} s={s(c.a_pergunta + 0.2, 0.4)} ok={errada > 0.4 ? 0 : okAn} ruim={errada} />
          </group>
          <Boneco pos={[X + 0.55, 0.04, 1.75]} rot={auto > 0.5 ? -0.7 : corre > 0.3 ? -0.5 : -0.2} escala={0.85} gravata surge={cena} acende={0.4} pose={auto > 0.4 ? "bracos" : t > c.a_confira - 0.2 && t < c.a_certa ? "aponta" : t > c.d_graca - 0.3 ? "bracos" : "pe"} />
          {[0, 1, 2].map((i) => { const v = Math.min(1, cli(i)); const x = X - 1.95 + i * 0.78; return v > 0.02 ? <group key={i}><Boneco pos={[x, 0.04, 1.55 + 0.25 * (i % 2)]} rot={0.6} escala={0.75} surge={v * cena} /><Duvida pos={[x, 1.52 + 0.04 * Math.sin(t * 3 + i), 1.55 + 0.25 * (i % 2)]} s={0.95 * v * cena} ok={i === 2 ? prog(t, c.d_graca - 0.3, 0.3) : 0} /></group> : null; })}
          <ConeLuz pos={[X + 0.3, 0, 1.2]} alt={6} raio={1.6} p={0.8 * prog(t, c.d_pergunta - 0.4, 0.4) * cena} verde={prog(t, c.d_graca - 0.4, 0.4)} />
        </>
      ) : null}
      <ModulosSistema t={t} tl={tl} segPergunta="s7" segComente="s7" base={CTA_BASE} />
      <ConeLuz pos={CTA_BASE} alt={6.5} raio={2.6} p={prog(t, c.cta_quer + 0.3, 0.8)} verde={prog(t, c.cta_comment, 0.6)} />
    </>
  );
};

export const holofote = (t: number, c: Record<string, number>, _tl: Timeline) => {
  if (t >= c.cta_quer) return { pos: [CTA_BASE[0] + 0.4, 7.5, CTA_BASE[2] + 2.4] as V3, alvo: CTA_BASE, intensidade: prog(t, c.cta_quer + 0.3, 0.8) };
  if (t >= c.a_pergunta - 0.4) return { pos: [LOTE[0], 8, 5] as V3, alvo: LOTE, intensidade: 0.4 * prog(t, c.a_pergunta - 0.4, 0.6) };
  return { pos: [0.6, 9, 6] as V3, alvo: [0, 0.8, 0] as V3, intensidade: 0.55 * prog(t, 0.0, 0.4) * (1 - prog(t, c.a_pergunta - 0.9, 0.4)) };
};

export const placas = (t: number, c: Record<string, number>, _tl: Timeline): PlacaDef[] => {
  const ate = (de: number, fim: number) => prog(t, de, 0.35) * (1 - prog(t, fim, 0.3));
  const X = LOTE[0]; const T: V3 = [0, 2.98, -0.3], U: V3 = [X, 2.72, -0.5];
  return [
    { id: "pr", pos: T, texto: "PRONTO E OCUPADO", tom: "neutra", p: ate(0.1, c.h_estudante - 0.45) },
    { id: "es", pos: T, texto: "UM ESTUDANTE LIGA", tom: "acento", p: ate(c.h_estudante - 0.1, c.t_torre - 0.7) },
    { id: "an", pos: T, texto: "59 ANDARES", tom: "neutra", p: ate(c.t_torre - 0.1, c.t_pilares - 0.45) },
    { id: "pi", pos: T, texto: "PILARES NO MEIO", tom: "acento", p: ate(c.t_pilares - 0.1, c.t_cantos - 0.45) },
    { id: "ca", pos: T, texto: "CANTOS VAZIOS", tom: "alerta", p: ate(c.t_cantos - 0.1, c.t_certa - 1.7) },
    { id: "ce", pos: T, texto: "“A CONTA ESTÁ CERTA”", tom: "neutra", p: ate(c.t_certa - 1.3, c.p_refez - 0.45) },
    { id: "re", pos: T, texto: "REFEZ A CONTA", tom: "acento", p: ate(c.p_refez - 0.1, c.p_vento - 0.45) },
    { id: "ve", pos: T, texto: "VENTO NA DIAGONAL", tom: "alerta", p: ate(c.p_vento - 0.1, c.p_problema - 0.45) },
    { id: "em", pos: T, texto: "EMENDAS FRACAS", tom: "alerta", p: ate(c.p_problema - 0.1, c.p_soldadores - 0.75) },
    { id: "so", pos: T, texto: "SOLDA À NOITE", tom: "acento", p: ate(c.p_soldadores - 0.4, c.v_defendido - 0.75) },
    { id: "de", pos: T, texto: "DEFENDER?", tom: "neutra", p: ate(c.v_defendido - 0.4, c.v_conferir - 0.55) },
    { id: "co", pos: T, texto: "CONFERIR", tom: "acento", p: ate(c.v_conferir - 0.25, c.a_pergunta - 0.55) },
    { id: "q", pos: U, texto: "TODOS PERGUNTAM ISSO", tom: "neutra", p: ate(c.a_pergunta + 0.75, c.a_automatico - 0.85) },
    { id: "au", pos: U, texto: "RESPOSTA AUTOMÁTICA", tom: "alerta", p: ate(c.a_automatico - 0.5, c.a_confira - 0.5) },
    { id: "cf", pos: U, texto: "CONFIRA NO DOCUMENTO", tom: "acento", p: ate(c.a_confira - 0.15, c.a_trena - 0.55) },
    { id: "tr", pos: U, texto: "OU COM A TRENA", tom: "acento", p: ate(c.a_trena - 0.2, c.a_certa - 0.45) },
    { id: "ok", pos: U, texto: "CERTA? VAI NO ANÚNCIO", tom: "acento", p: ate(c.a_certa - 0.1, c.a_errada - 0.55) },
    { id: "er", pos: U, texto: "ERRADA? ELE AJUDOU VOCÊ", tom: "alerta", p: ate(c.a_errada - 0.2, c.d_pergunta - 0.65) },
    { id: "qm", pos: U, texto: "QUEM PERGUNTA MUITO", tom: "neutra", p: ate(c.d_pergunta - 0.3, c.d_graca - 1.0) },
    { id: "gr", pos: U, texto: "REVISA DE GRAÇA", tom: "acento", p: ate(c.d_graca - 0.65, c.cta_quer - 0.1) },
  ];
};
