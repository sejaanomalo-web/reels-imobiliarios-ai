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
 * ATIVO-D0107-12 — "E se você tivesse que comprar?" (grade 07/01/2027 · 12h · E SE…? · Maquete 3D).
 * Um só mundo: o corretor cercado pelas casas que não vendeu → travelling até uma casa aberta: quadro de luz, condomínio, matrícula, preço e a
 * conta na hora → as três perguntas em pedestais → o ponto que faria você desistir é onde o cliente também para. Hipótese; valores ilustrativos.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const R: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: C.warn }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const SALA: V3 = [14, 0, 0];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "E SE…?", titulo: <>Não vendeu? <R>É seu</R></> },
  { de: ini(tl, "olhar") + 0.1, atm: "dados", chip: "NA CAPTAÇÃO", titulo: <>Você ia <G>olhar tudo</G></> },
  { de: ini(tl, "conta") + 0.1, atm: "tensao", chip: "O PREÇO", titulo: <>A conta <R>na hora</R></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "A VIRADA", titulo: <>O olhar é <G>de graça</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "ANTES DE ASSINAR", titulo: <>Três <G>perguntas</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "tensao", chip: "NA VISITA", titulo: <>O cliente <R>para aqui</R></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d: number, ay: number): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, ay + 0.46 * d, d], alvo: [x, ay, 0] });
const LUZ = 0.95;
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 11.9, 1.05), fov: 40 },
  { t: c.h_imovel, ...est(0, 12.9, 1.1), fov: 40, e: ease.inOut },
  { t: c.h_vender, ...est(0, 12.0, 1.05), fov: 40, e: ease.inOut },
  { t: c.t_captacao - 0.85, ...est(0, 12.2, 1.1), fov: 40 },
  { t: c.t_captacao + 0.5, ...est(SALA[0], 12.8, 1.1), fov: 40, e: ease.inOut },
  { t: c.t_condominio, ...est(SALA[0], 12.3, 1.1), fov: 40, e: ease.inOut },
  { t: c.p_preco, ...est(SALA[0], 12.7, 1.1), fov: 40, e: ease.inOut },
  { t: c.v_olhar, ...est(SALA[0], 12.2, 1.1), fov: 40, e: ease.inOut },
  { t: c.a_tres, ...est(SALA[0], 12.9, 1.1), fov: 40, e: ease.inOut },
  { t: c.a_desistir, ...est(SALA[0], 12.4, 1.05), fov: 40, e: ease.inOut },
  { t: c.a_resposta, ...est(SALA[0], 12.8, 1.1), fov: 40, e: ease.inOut },
  { t: c.d_cliente, ...est(SALA[0], 12.1, 1.05), fov: 40, e: ease.inOut },
  { t: c.cta_quer - 0.3, ...est(SALA[0], 12.4, 1.1), fov: 40 },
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
/**
 * Casa aberta (corte de casa de boneca): sala com janela, pendente, interruptor, sofá e pia. `cort` 1 = cortina fechada; `luz` = pendente aceso;
 * `agua` = torneira; `som` = ondas entrando pela janela.
 */
export const SalaAberta: React.FC<{ pos: V3; surge: number; cort: number; luz: number; agua: number; som: number; t: number; botao?: number }> = ({ pos, surge, cort, luz, agua, som, t, botao = 0 }) => surge < 0.02 ? null : (
  <group position={pos} scale={[1, surge, 1]}>
    <Cx p={[0, 0.06, 0]} a={[4.7, 0.12, 2.7]} cor="#59606E" />
    {/* parede do fundo com vão da janela (x −1.6 a −0.5, y 0.75 a 1.65) */}
    <Cx p={[-2.0, 1.07, -1.25]} a={[0.7, 1.9, 0.12]} cor="#8F8A80" /><Cx p={[0.92, 1.07, -1.25]} a={[2.86, 1.9, 0.12]} cor="#8F8A80" />
    <Cx p={[-1.08, 0.44, -1.25]} a={[1.14, 0.64, 0.12]} cor="#8F8A80" /><Cx p={[-1.08, 1.85, -1.25]} a={[1.14, 0.34, 0.12]} cor="#8F8A80" />
    <Cx p={[-2.32, 1.07, -0.35]} a={[0.1, 1.9, 1.9]} cor="#A49E92" /><Cx p={[2.32, 1.07, -0.35]} a={[0.1, 1.9, 1.9]} cor="#A49E92" />
    {/* janela: luz de fora e cortinas que abrem */}
    <mesh position={[-1.08, 1.22, -1.3]}><planeGeometry args={[1.14, 0.96]} /><meshBasicMaterial color={cort > 0.6 ? "#2A2E37" : "#C9CDD4"} /></mesh>
    <Cx p={[-1.08, 1.22, -1.24]} a={[0.05, 0.92, 0.06]} cor="#59606E" /><Cx p={[-1.08, 1.72, -1.12]} a={[1.5, 0.05, 0.05]} cor="#59606E" />
    {[-1, 1].map((l) => { const w = 0.2 + 0.4 * cort; return <Cx key={l} p={[-1.08 + l * (0.68 - w / 2), 1.2, -1.12]} a={[w, 1.0, 0.07]} cor="#6E7480" />; })}
    {cort < 0.6 ? <mesh position={[-0.82, 0.135, -0.35]} rotation={[-Math.PI / 2, 0, -0.35]}><planeGeometry args={[1.0, 1.25]} /><meshBasicMaterial color="#F4F4F2" transparent opacity={0.3 * (1 - cort)} depthWrite={false} /></mesh> : null}
    {/* viga e pendente */}
    <Cx p={[0, 2.0, -0.35]} a={[4.7, 0.08, 0.1]} cor="#59606E" /><Cx p={[0.35, 1.84, -0.35]} a={[0.03, 0.28, 0.03]} cor="#2A2E37" />
    <mesh position={[0.35, 1.64, -0.35]} castShadow><coneGeometry args={[0.26, 0.24, 28, 1, true]} /><meshStandardMaterial color="#8C939F" side={THREE.DoubleSide} roughness={0.8} /></mesh>
    <mesh position={[0.35, 1.56, -0.35]}><sphereGeometry args={[0.11, 18, 12]} /><Cor cor={luz > 0.5 ? "#F4F4F2" : "#2A2E37"} brilho={luz > 0.5 ? 1.1 : 0} /></mesh>
    {luz > 0.02 ? <pointLight position={[0.35, 1.4, -0.1]} color="#F4F1EA" intensity={2.8 * luz} distance={4.5} decay={1.6} /> : null}
    {/* interruptor */}
    <Cx p={[1.16, 1.08, -1.17]} a={[0.16, 0.22, 0.04]} cor={botao > 0.5 ? A.hex : "#D9D3C6"} b={botao > 0.5 ? 0.6 : 0.1} />
    {/* sofá */}
    <Cx p={[0.2, 0.3, -0.72]} a={[1.3, 0.32, 0.56]} cor="#6E7480" /><Cx p={[0.2, 0.62, -0.98]} a={[1.3, 0.5, 0.16]} cor="#6E7480" />{[-0.52, 0.92].map((x) => <Cx key={x} p={[x, 0.42, -0.72]} a={[0.16, 0.5, 0.6]} cor="#5B616D" />)}
    {/* pia e torneira */}
    <Cx p={[1.82, 0.46, -0.7]} a={[0.76, 0.7, 0.8]} cor="#8C939F" /><Cx p={[1.82, 0.84, -0.7]} a={[0.86, 0.07, 0.9]} cor="#D9D3C6" />
    <Cx p={[1.82, 1.08, -0.92]} a={[0.06, 0.42, 0.06]} cor="#C4C8D0" b={0.15} /><Cx p={[1.82, 1.28, -0.76]} a={[0.06, 0.06, 0.34]} cor="#C4C8D0" b={0.15} />
    {agua > 0.02 ? <mesh position={[1.82, 1.25 - 0.19 * agua, -0.62]}><cylinderGeometry args={[0.035, 0.035, 0.38 * agua, 12]} /><meshBasicMaterial color="#C9DCE8" /></mesh> : null}
    {som > 0.02 ? [0, 1, 2].map((i) => { const k = (t * 0.7 + i / 3) % 1; return <mesh key={i} position={[-1.08 + 0.5 * k, 1.2, -1.0 + 0.75 * k]} rotation={[0, 0.55, 0]}><torusGeometry args={[0.16 + 0.4 * k, 0.018, 8, 36, Math.PI * 2]} /><meshBasicMaterial color="#F4F4F2" transparent opacity={som * 0.8 * (1 - k)} depthWrite={false} /></mesh>; }) : null}
  </group>
);

/** Quadro de luz na parede: a porta abre e mostra os disjuntores; `ruim` pinta um deles. */
const Quadro: React.FC<{ abre: number; ruim: number }> = ({ abre, ruim }) => (
  <group position={[1.62, 1.42, -1.14]}><Cx p={[0, 0, 0]} a={[0.56, 0.62, 0.06]} cor="#2A2E37" />{[0, 1, 2, 3, 4, 5].map((i) => <Cx key={i} p={[-0.13 + (i % 2) * 0.26, 0.19 - Math.floor(i / 2) * 0.19, 0.05]} a={[0.16, 0.11, 0.05]} cor={i === 3 && ruim > 0.5 ? C.warn : "#D9D3C6"} b={i === 3 && ruim > 0.5 ? 0.6 : 0.15} />)}
    <group position={[0.28, 0, 0.05]} rotation={[0, 1.9 * abre, 0]}><Cx p={[-0.28, 0, 0.02]} a={[0.56, 0.62, 0.04]} cor="#C4C8D0" /></group></group>
);
/** Folha em pé com linhas; `selo` acende o carimbo verde. */
const Folha: React.FC<{ pos: V3; s: number; selo?: number; cor?: string }> = ({ pos, s, selo = 0, cor = "#E9E5DB" }) => s < 0.02 ? null : (
  <group position={pos} scale={[s, s, s]} rotation={[-0.12, 0, 0]}><Cx p={[0, 0.42, 0]} a={[0.62, 0.84, 0.05]} cor={cor} />{[0.68, 0.56, 0.44, 0.32].map((y, i) => <mesh key={y} position={[i === 3 ? -0.09 : 0, y, 0.03]}><planeGeometry args={[i === 3 ? 0.28 : 0.46, 0.045]} /><meshBasicMaterial color="#59606E" /></mesh>)}{selo > 0.02 ? <mesh position={[0.17, 0.2, 0.032]} scale={selo}><circleGeometry args={[0.1, 24]} /><meshBasicMaterial color={A.hex} /></mesh> : null}</group>
);
const Moedas: React.FC<{ pos: V3; n: number }> = ({ pos, n }) => <group position={pos}>{Array.from({ length: Math.ceil(n) }, (_, i) => <mesh key={i} position={[0, 0.05 + i * 0.085, 0]} scale={[1, Math.min(1, n - i), 1]} castShadow><cylinderGeometry args={[0.19, 0.19, 0.075, 24]} /><Cor cor={i % 2 ? "#8C939F" : "#C4C8D0"} brilho={0.1} /></mesh>)}</group>;
/** Pedestal numerado das perguntas: os pontos no topo dizem qual é. */
const Pedestal: React.FC<{ x: number; s: number; n: number; on: number }> = ({ x, s, n, on }) => s < 0.02 ? null : (
  <group position={[x, 0.04, 1.62]} scale={[1, s, 1]}><Cx p={[0, 0.26, 0]} a={[0.86, 0.52, 0.6]} cor={on > 0.5 ? A.hex : "#8C939F"} b={on > 0.5 ? 0.32 : 0.05} />{Array.from({ length: n }, (_, i) => <mesh key={i} position={[(i - (n - 1) / 2) * 0.24, 0.28, 0.305]}><circleGeometry args={[0.085, 24]} /><meshBasicMaterial color={on > 0.5 ? "#01290B" : "#F4F4F2"} /></mesh>)}</group>
);

/** As casas que não venderam, em volta do corretor. */
export const Encalhe: React.FC<{ s: (i: number) => number; fecha?: number }> = ({ s, fecha = 0 }) => <>{([[-1.7, -1.2, 0.35], [0, -1.55, 0], [1.7, -1.2, -0.35], [-2.0, 0.75, 0.9], [2.0, 0.75, -0.9]] as V3[]).map(([x, z, r], i) => <Casa key={i} pos={[x * (1 - 0.13 * fecha), 0.04, z * (1 - 0.13 * fecha)]} escala={0.78} rot={r} duasAguas surge={s(i)} />)}</>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const s = (at: number, d = 0.35) => sp(t, at - d, { damping: 12, stiffness: 170 });
  const campo = 1 - prog(t, c.t_captacao - 0.05, 0.4);
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const X = SALA[0];
  const fecha = prog(t, c.h_vender - 0.3, 0.5, ease.inOut);
  const dono = prog(t, c.p_dono - 0.45, 0.4) * (1 - prog(t, c.v_obrigar - 0.5, 0.35)) + prog(t, c.a_resposta - 0.45, 0.35) * (1 - prog(t, c.d_desistir - 1.5, 0.3));
  const cli = prog(t, c.d_desistir - 0.7, 0.4);
  const cliX = -1.7 + 2.25 * prog(t, c.d_desistir - 0.5, 1.5, ease.inOut);
  const pts: [number, number, number, number][] = [ /* t, x, z, rot */
    [c.t_captacao - 1, -1.1, 0.7, 0.6], [c.t_luz - 1.0, -1.1, 0.7, 0.9], [c.t_luz - 0.15, 1.0, -0.35, 2.6], [c.t_condominio - 0.5, 1.0, -0.35, 2.6], [c.t_condominio + 0.25, 0.1, 0.35, 0.3], [c.t_matricula - 0.6, 0.1, 0.35, -0.2],
    [c.t_matricula, -0.5, 0.4, -0.4], [c.p_dono, -0.5, 0.4, -0.9], [c.v_olhar - 0.4, -0.5, 0.4, -0.6], [c.v_olhar + 0.3, 0, 0.5, 0], [c.a_resposta - 0.3, 0, 0.5, 0], [c.a_resposta + 0.2, 0.2, 0.5, -0.9], [c.d_desistir - 1.5, 0.2, 0.5, -0.9], [c.d_desistir - 0.8, 1.45, 0.25, -0.7], [99, 1.45, 0.25, -0.7],
  ];
  let k = 0; while (k < pts.length - 2 && t > pts[k + 1][0]) k++;
  const u = ease.inOut(Math.min(1, Math.max(0, (t - pts[k][0]) / (pts[k + 1][0] - pts[k][0])))); const mv = (j: 1 | 2 | 3) => pts[k][j] + (pts[k + 1][j] - pts[k][j]) * u;
  const anda = Math.abs(pts[k + 1][1] - pts[k][1]) > 0.1 && u > 0.02 && u < 0.98 ? 0.045 * Math.abs(Math.sin(t * 11)) : 0;
  const mao = (t > c.t_luz - 0.2 && t < c.t_condominio - 0.5) || (t > c.p_dono + 0.4 && t < c.v_obrigar - 0.6) || (t > c.a_compraria - 0.4 && t < c.a_resposta - 0.5);
  const ruim = prog(t, c.d_desistir - 0.4, 0.3);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={18} />
      {campo > 0.001 ? (
        <group scale={[1, Math.max(0.001, campo), 1]}>
          <Bloco pos={[0, 0, 0.35]} tam={[5.5, 0.04, 4.9]} surge={s(0.02, 0.3)} mat="grafite" />
          <Encalhe s={(i) => i === 1 ? s(0.05, 0.5) : s(c.h_imovel - 0.5 + (i > 1 ? i - 1 : i) * 0.22, 0.3)} fecha={fecha} />
          <Boneco pos={[0, 0.04, 0.85]} rot={0.35 * Math.sin(t * 2.2) * (1 - fecha)} escala={1.0} gravata surge={s(0.1, 0.4)} acende={0.35} pose={t > c.h_vender - 0.2 ? "bracos" : "pe"} />
          <ConeLuz pos={[0, 0, 0.75]} alt={6} raio={1.5 - 0.3 * fecha} p={0.85} />
        </group>
      ) : null}
      {t > c.t_captacao - 1.1 ? (
        <>
          <Bloco pos={[X, 0, 0.35]} tam={[5.5, 0.04, 4.9]} surge={cena} mat="grafite" />
          <SalaAberta pos={[X, 0.04, -0.2]} surge={cena} cort={0} luz={LUZ} agua={0} som={0} t={t} botao={0} />
          <group position={[X, 0.04, -0.2]} scale={[1, Math.max(0.001, cena), 1]}><Quadro abre={prog(t, c.t_luz - 0.2, 0.4) } ruim={ruim} /></group>
          {/* condomínio atrasado: pilha de boletos; matrícula: folha */}
          <group visible={cena > 0.5}>
            {[0, 1, 2, 3].map((i) => <group key={i} position={[X + 0.25 + 0.05 * i, 0.62 + 0.05 * i, -0.86]} rotation={[-Math.PI / 2 + 0.3, 0, 0.15 * (i - 1.5)]} scale={s(c.t_condominio - 0.1 + i * 0.09, 0.3)}><Cx p={[0, 0, 0]} a={[0.5, 0.66, 0.03]} cor={i === 3 ? C.warn : "#E9E5DB"} b={i === 3 ? 0.25 : 0} /></group>)}
            <Folha pos={[X - 1.25, 0.16, 0.2]} s={1.15 * s(c.t_matricula - 0.1, 0.35)} selo={prog(t, c.a_documento - 0.1, 0.3)} />
            {t > c.p_preco - 0.3 ? <><Moedas pos={[X + 0.75, 0.16, 0.75]} n={0.01 + 6 * prog(t, c.p_preco - 0.2, 0.6)} /><Moedas pos={[X + 1.2, 0.16, 0.8]} n={0.01 + 4 * prog(t, c.p_conta - 0.4, 0.5)} /></> : null}
          </group>
          <Boneco pos={[X + mv(1), 0.16 + anda, -0.2 + mv(2)]} rot={mv(3)} escala={0.78} gravata surge={cena} acende={0.4} pose={mao ? "aponta" : "pe"} />
          {dono > 0.02 ? <Boneco pos={[X - 1.85, 0.16, 0.95]} rot={0.8} escala={0.78} surge={dono * cena} pose={t > c.p_preco - 0.3 && t < c.v_obrigar ? "aponta" : "pe"} /> : null}
          {/* o cliente para no mesmo ponto */}
          {cli > 0.02 ? <Boneco pos={[X + cliX, 0.16 + 0.045 * Math.abs(Math.sin(t * 11)) * (t < c.d_desistir + 0.95 ? 1 : 0), 0.45]} rot={1.2} escala={0.78} surge={cli * cena} pose={t > c.d_cliente - 0.2 ? "bracos" : "pe"} /> : null}
          {ruim > 0.02 ? <mesh position={[X + 1.0, 0.18, 0.2]} rotation={[-Math.PI / 2, 0, 0]} scale={ruim * cena}><ringGeometry args={[0.92, 1.03, 48]} /><meshBasicMaterial color={C.warn} /></mesh> : null}
          {[c.a_compraria, c.a_desistir, c.a_documento].map((at, i) => <Pedestal key={i} x={X - 1.25 + i * 1.25} n={i + 1} s={s(c.a_tres - 0.05 + i * 0.12, 0.35) * cena * (1 - prog(t, c.d_desistir - 1.2, 0.35))} on={prog(t, at - 0.35, 0.3)} />)}
          <ConeLuz pos={[X + mv(1), 0, 0.1 + mv(2)]} alt={6} raio={1.25} p={0.7 * prog(t, c.v_olhar - 0.3, 0.4) * (1 - ruim) * cena} verde={1} />
        </>
      ) : null}
      <ModulosSistema t={t} tl={tl} segPergunta="s7" segComente="s7" base={CTA_BASE} />
      <ConeLuz pos={CTA_BASE} alt={6.5} raio={2.6} p={prog(t, c.cta_quer + 0.3, 0.8)} verde={prog(t, c.cta_comment, 0.6)} />
    </>
  );
};

export const holofote = (t: number, c: Record<string, number>, _tl: Timeline) => {
  if (t >= c.cta_quer) return { pos: [CTA_BASE[0] + 0.4, 7.5, CTA_BASE[2] + 2.4] as V3, alvo: CTA_BASE, intensidade: prog(t, c.cta_quer + 0.3, 0.8) };
  if (t >= c.t_captacao - 0.5) return { pos: [SALA[0], 8, 5] as V3, alvo: SALA, intensidade: 0.2 * prog(t, c.t_captacao - 0.5, 0.6) };
  return { pos: [0, 9, 6] as V3, alvo: [0, 0.5, 0.4] as V3, intensidade: 0.5 * prog(t, 0.0, 0.4) * (1 - prog(t, c.t_captacao - 1.0, 0.4)) };
};

export const placas = (t: number, c: Record<string, number>, _tl: Timeline): PlacaDef[] => {
  const ate = (de: number, fim: number) => prog(t, de, 0.35) * (1 - prog(t, fim, 0.3));
  const X = SALA[0]; const T: V3 = [0, 2.6, -0.8], U: V3 = [X, 2.72, -0.5];
  return [
    { id: "hs", pos: T, texto: "SE NÃO VENDER…", tom: "neutra", p: ate(0.1, c.h_vender - 0.75) },
    { id: "hc", pos: T, texto: "VOCÊ COMPRA", tom: "alerta", p: ate(c.h_vender - 0.4, c.t_captacao - 1.0) },
    { id: "ql", pos: U, texto: "QUADRO DE LUZ", tom: "neutra", p: ate(c.t_luz - 0.3, c.t_condominio - 0.5) },
    { id: "co", pos: U, texto: "CONDOMÍNIO ATRASADO?", tom: "alerta", p: ate(c.t_condominio - 0.2, c.t_matricula - 0.55) },
    { id: "ma", pos: U, texto: "MATRÍCULA", tom: "neutra", p: ate(c.t_matricula - 0.25, c.p_dono - 0.35) },
    { id: "pr", pos: U, texto: "QUANTO O DONO PEDE", tom: "neutra", p: ate(c.p_preco - 0.3, c.p_conta - 0.4) },
    { id: "va", pos: U, texto: "VALE MESMO?", tom: "alerta", p: ate(c.p_conta - 0.1, c.v_obrigar - 0.75) },
    { id: "nn", pos: U, texto: "NÃO PRECISA COMPRAR", tom: "neutra", p: ate(c.v_obrigar - 0.3, c.v_olhar - 0.55) },
    { id: "ol", pos: U, texto: "OLHE COMO QUEM COMPRA", tom: "acento", p: ate(c.v_olhar - 0.2, c.a_captacao - 0.7) },
    { id: "as", pos: U, texto: "ANTES DE ASSINAR", tom: "acento", p: ate(c.a_captacao, c.a_compraria - 0.75) },
    { id: "p1", pos: U, texto: "EU COMPRARIA POR ESTE PREÇO?", tom: "acento", p: ate(c.a_compraria - 0.4, c.a_desistir - 0.75) },
    { id: "p2", pos: U, texto: "O QUE ME FARIA DESISTIR?", tom: "acento", p: ate(c.a_desistir - 0.4, c.a_documento - 0.45) },
    { id: "p3", pos: U, texto: "QUE DOCUMENTO EU PEDIRIA?", tom: "acento", p: ate(c.a_documento - 0.1, c.a_resposta - 0.55) },
    { id: "cv", pos: U, texto: "CONVERSE COM O DONO", tom: "acento", p: ate(c.a_resposta - 0.2, c.d_desistir - 1.1) },
    { id: "de", pos: U, texto: "ONDE VOCÊ DESISTIRIA", tom: "alerta", p: ate(c.d_desistir - 0.3, c.d_cliente - 0.45) },
    { id: "cl", pos: U, texto: "ELE TAMBÉM PARA", tom: "alerta", p: ate(c.d_cliente - 0.15, c.cta_quer - 0.1) },
  ];
};
