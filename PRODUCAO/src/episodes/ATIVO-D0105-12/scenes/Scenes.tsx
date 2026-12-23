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
 * ATIVO-D0105-12 — "A nota que o imóvel daria" (grade 05/01/2027 · 12h · E SE…? · Maquete 3D).
 * Um só mundo: a casa com cinco estrelas na frente e a avaliação que ela escreveria → travelling até a mesma casa aberta por dentro: o corretor
 * procura o interruptor com o cliente esperando → sozinho, sem cliente: janela, luz, torneira, sofá → as cinco estrelas acendem.
 * Premissa hipotética; casa e bonecos ilustrativos.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const R: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: C.warn }}>{children}</span>;
const CTA_BASE: V3 = [30, 0, -12];
const SALA: V3 = [14, 0, 0];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "E SE…?", titulo: <>A nota que <G>a casa</G> daria</> },
  { de: ini(tl, "avaliacao") + 0.1, atm: "tensao", chip: "A AVALIAÇÃO", titulo: <><R>Uma</R> estrela</> },
  { de: ini(tl, "vexame") + 0.1, atm: "tensao", chip: "NA VISITA", titulo: <>Cadê o <R>interruptor?</R></> },
  { de: ini(tl, "virada") + 0.1, atm: "dados", chip: "A VIRADA", titulo: <>O cliente <R>percebe</R></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "O MÉTODO", titulo: <>Visite <G>sem cliente</G></> },
  { de: c.a_nova - 0.6, atm: "explicacao", chip: "O MÉTODO", titulo: <>Ache <G>uma coisa nova</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "O RESULTADO", titulo: <>Você <G>conhece</G> a casa</> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d: number, ay: number): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, ay + 0.46 * d, d], alvo: [x, ay, 0] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 11.6, 1.05), fov: 40 },
  { t: c.h_estrelas, ...est(0, 12.6, 1.1), fov: 40, e: ease.inOut },
  { t: c.t_escreveria, ...est(0, 12.0, 1.1), fov: 40, e: ease.inOut },
  { t: c.t_fotos, ...est(0, 12.8, 1.1), fov: 40, e: ease.inOut },
  { t: c.p_visita - 0.95, ...est(0, 12.4, 1.1), fov: 40 },
  { t: c.p_visita + 0.45, ...est(SALA[0], 12.6, 1.1), fov: 40, e: ease.inOut },
  { t: c.p_luz + 0.3, ...est(SALA[0], 11.7, 1.1), fov: 40, e: ease.inOut },
  { t: c.v_percebe, ...est(SALA[0], 12.6, 1.1), fov: 40, e: ease.inOut },
  { t: c.a_cliente, ...est(SALA[0], 12.9, 1.1), fov: 40, e: ease.inOut },
  { t: c.a_janelas, ...est(SALA[0], 11.9, 1.1), fov: 40, e: ease.inOut },
  { t: c.a_escute, ...est(SALA[0], 11.6, 1.05), fov: 40, e: ease.inOut },
  { t: c.d_conhece, ...est(SALA[0], 12.7, 1.1), fov: 40, e: ease.inOut },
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
const FORMA = (() => { const f = new THREE.Shape(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 0.19 : 0.44, a = Math.PI / 2 + (i * Math.PI) / 5; const x = r * Math.cos(a), y = r * Math.sin(a); if (i) f.lineTo(x, y); else f.moveTo(x, y); } f.closePath(); return f; })();
/** Estrela de avaliação em pé, apoiada no chão. `tom` pinta quando acesa. */
export const Estrela: React.FC<{ pos: V3; s?: number; on: number; tom?: "verde" | "branco" | "vermelho" }> = ({ pos, s = 1, on, tom = "verde" }) => {
  if (s < 0.02) return null;
  const cor = on > 0.5 ? (tom === "verde" ? A.hex : tom === "branco" ? "#E9E5DB" : C.warn) : "#59606E";
  return <group position={[pos[0], pos[1] + 0.4 * s, pos[2]]} scale={[s, s, s]}><mesh castShadow><extrudeGeometry args={[FORMA, { depth: 0.12, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2 }]} /><Cor cor={cor} brilho={on > 0.5 ? 0.45 : 0.08} /></mesh></group>;
};
/**
 * Casa aberta (corte de casa de boneca): sala com janela, pendente, interruptor, sofá e pia. `cort` 1 = cortina fechada; `luz` = pendente aceso;
 * `agua` = torneira; `som` = ondas entrando pela janela.
 */
export const SalaAberta: React.FC<{ pos: V3; surge: number; cort: number; luz: number; agua: number; som: number; t: number; botao?: number }> = ({ pos, surge, cort, luz, agua, som, t, botao = 0 }) => surge < 0.02 ? null : (
  <group position={pos} scale={[1, surge, 1]}>
    <Cx p={[0, 0.06, 0]} a={[4.7, 0.12, 2.7]} cor="#59606E" />
    {/* parede do fundo com vão da janela (x −1.6 a −0.5, y 0.75 a 1.65) */}
    <Cx p={[-2.0, 1.07, -1.25]} a={[0.7, 1.9, 0.12]} cor="#B9B3A7" /><Cx p={[0.92, 1.07, -1.25]} a={[2.86, 1.9, 0.12]} cor="#B9B3A7" />
    <Cx p={[-1.08, 0.44, -1.25]} a={[1.14, 0.64, 0.12]} cor="#B9B3A7" /><Cx p={[-1.08, 1.85, -1.25]} a={[1.14, 0.34, 0.12]} cor="#B9B3A7" />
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
    {luz > 0.02 ? <pointLight position={[0.35, 1.4, -0.1]} color="#F4F1EA" intensity={5 * luz} distance={4.5} decay={1.6} /> : null}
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

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const s = (at: number, d = 0.35) => sp(t, at - d, { damping: 12, stiffness: 170 });
  const campo = 1 - prog(t, c.p_visita - 0.05, 0.4);
  const cena = 1 - prog(t, c.cta_quer + 0.4, 0.5);
  const X = SALA[0];
  /* gancho: as estrelas acendem e apagam em onda; depois sobra uma */
  const onda = (i: number) => (t < c.h_estrelas ? 0 : t < c.t_escreveria - 0.3 ? (Math.sin((t - c.h_estrelas) * 5 - i * 0.8) > -0.2 ? 1 : 0) : i === 0 ? 1 : 0);
  const some = prog(t, c.t_voltou - 0.7, 0.8, ease.inOut);
  /* sala */
  const so = prog(t, c.a_cliente - 0.35, 0.4), volta = prog(t, c.d_conhece - 0.3, 0.45);
  const cort = 1 - prog(t, c.a_janelas - 0.15, 0.5, ease.inOut), luz = prog(t, c.a_luzes - 0.05, 0.2), agua = prog(t, c.a_torneiras - 0.1, 0.25) * (1 - prog(t, c.a_escute - 0.9, 0.25));
  const som = prog(t, c.a_escute - 0.35, 0.3) * (1 - prog(t, c.a_nova - 0.3, 0.3)), nova = prog(t, c.a_nova - 0.3, 0.35), fim = prog(t, c.d_conhece - 0.1, 0.4);
  const pts: [number, number, number, number][] = [ /* t, x, z, rot */
    [c.p_visita - 1, 0.55, 0.35, 2.6], [c.p_luz - 1.0, 0.2, 0.3, 2.9], [c.p_luz - 0.2, 0.75, 0.25, 2.4], [c.v_avaliacao, 0.75, 0.3, -0.5], [c.a_cliente - 0.2, 0.75, 0.3, -0.5],
    [c.a_vinte, -0.1, 0.55, 0], [c.a_janelas - 0.35, -0.75, -0.25, -2.7], [c.a_janelas + 0.5, -0.75, -0.25, -2.7], [c.a_luzes - 0.15, 1.0, -0.15, 2.9], [c.a_luzes + 0.35, 1.0, -0.15, 2.9],
    [c.a_torneiras - 0.1, 1.25, 0.05, 2.0], [c.a_escute - 1.25, 1.25, 0.05, 2.0], [c.a_escute - 0.55, 0.2, -0.42, 0], [c.a_nova - 0.45, 0.2, -0.42, 0], [c.a_nova + 0.15, -0.35, 0.6, 0.2], [99, -0.35, 0.6, 0.2],
  ];
  let k = 0; while (k < pts.length - 2 && t > pts[k + 1][0]) k++;
  const u = ease.inOut(Math.min(1, Math.max(0, (t - pts[k][0]) / (pts[k + 1][0] - pts[k][0])))); const mv = (j: 1 | 2 | 3) => pts[k][j] + (pts[k + 1][j] - pts[k][j]) * u;
  const anda = Math.abs(pts[k + 1][1] - pts[k][1]) > 0.1 && u > 0.02 && u < 0.98 ? 0.045 * Math.abs(Math.sin(t * 11)) : 0;
  const sentado = prog(t, c.a_escute - 0.85, 0.3) * (1 - prog(t, c.a_nova - 0.4, 0.25));
  const mao = (t > c.p_luz - 1.3 && t < c.v_avaliacao - 0.4) || (t > c.a_janelas - 0.35 && t < c.a_janelas + 0.5) || (t > c.a_luzes - 0.2 && t < c.a_luzes + 0.35) || (t > c.a_torneiras - 0.2 && t < c.a_escute - 1.25);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={18} />
      {campo > 0.001 ? (
        <>
          <Bloco pos={[0, 0, 0.35]} tam={[5.5, 0.04, 4.9]} surge={s(0.02, 0.3) * campo} mat="grafite" />
          <Casa pos={[0, 0.04, -0.35]} escala={1.32} duasAguas surge={campo} acende={t > c.h_estrelas && t < c.t_escreveria - 0.3 ? 0.25 : 0} />
          <ConeLuz pos={[0, 0, 0]} alt={6} raio={2.1} p={0.85 * campo} />
          {[0, 1, 2, 3, 4].map((i) => <Estrela key={i} pos={[-1.8 + i * 0.9, 0.04, 1.65]} s={0.95 * s(c.h_estrelas - 0.75 + i * 0.1, 0.3) * campo} on={onda(i)} tom={t < c.t_escreveria - 0.3 ? "branco" : "vermelho"} />)}
          {/* o corretor que veio uma vez e foi embora */}
          <Boneco pos={[1.65 + 1.1 * some, 0.04, 0.55 + 0.03 * Math.abs(Math.sin(t * 10)) * some]} rot={-0.7 + 2.3 * prog(t, c.t_voltou - 0.9, 0.3)} escala={0.72} gravata surge={s(c.t_uma - 0.1, 0.35) * campo * (1 - prog(t, c.t_voltou + 0.05, 0.3))} pose={t > c.t_fotos - 0.3 && t < c.t_voltou - 1 ? "aponta" : "pe"} />
          {t > c.t_fotos - 0.2 && t < c.t_voltou - 0.9 ? <Cx p={[1.28, 0.98, 0.98]} a={[0.24, 0.16, 0.12]} cor="#2A2E37" b={0.1} /> : null}
          {t > c.t_fotos - 0.2 && t < c.t_voltou - 0.9 && (t * 4) % 1 < 0.3 ? <mesh position={[1.1, 1.0, 1.05]}><sphereGeometry args={[0.13, 14, 10]} /><meshBasicMaterial color="#F4F4F2" /></mesh> : null}
        </>
      ) : null}
      {t > c.p_visita - 1.1 ? (
        <>
          <Bloco pos={[X, 0, 0.35]} tam={[5.5, 0.04, 4.9]} surge={cena} mat="grafite" />
          <SalaAberta pos={[X, 0.04, -0.2]} surge={cena} cort={cort} luz={luz} agua={agua} som={som} t={t} botao={luz} />
          <Boneco pos={[X + mv(1), 0.16 + anda - 0.24 * sentado, -0.2 + mv(2) + 0.0]} rot={mv(3)} escala={0.76} gravata surge={cena} acende={0.35 + 0.3 * fim} pose={mao ? "aponta" : fim > 0.6 ? "bracos" : "pe"} />
          <Boneco pos={[X - 0.95, 0.16, 0.45]} rot={t > c.v_percebe - 0.3 && so < 0.5 ? 0.9 * Math.sin((t - c.v_percebe) * 2.6) : 0.6} escala={0.76} surge={Math.max(1 - so, volta) * cena} acende={0.5 * fim} pose={fim > 0.7 ? "bracos" : "pe"} mat={volta > 0 ? "argila" : "argila"} />
          {/* a descoberta: marcador verde na janela do sol */}
          {nova > 0.02 ? <group position={[X - 0.8, 0.2, -0.45]} scale={[nova, nova, nova]}><mesh rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[0.36, 0.45, 40]} /><meshBasicMaterial color={A.hex} /></mesh></group> : null}
          {[0, 1, 2, 3, 4].map((i) => <Estrela key={i} pos={[X - 1.8 + i * 0.9, 0.04, 1.85]} s={0.95 * s(c.d_conhece - 0.35 + i * 0.05, 0.3) * cena} on={t > c.d_conhece + 0.05 + i * 0.22 ? 1 : 0} />)}
          <ConeLuz pos={[X, 0, 0.3]} alt={6} raio={2.0} p={0.7 * fim * cena} verde={fim} />
        </>
      ) : null}
      <ModulosSistema t={t} tl={tl} segPergunta="s7" segComente="s7" base={CTA_BASE} />
      <ConeLuz pos={CTA_BASE} alt={6.5} raio={2.6} p={prog(t, c.cta_quer + 0.3, 0.8)} verde={prog(t, c.cta_comment, 0.6)} />
    </>
  );
};

export const holofote = (t: number, c: Record<string, number>, _tl: Timeline) => {
  if (t >= c.cta_quer) return { pos: [CTA_BASE[0] + 0.4, 7.5, CTA_BASE[2] + 2.4] as V3, alvo: CTA_BASE, intensidade: prog(t, c.cta_quer + 0.3, 0.8) };
  if (t >= c.p_visita - 0.5) return { pos: [SALA[0], 8, 5] as V3, alvo: SALA, intensidade: (0.16 + 0.34 * prog(t, c.a_janelas - 0.1, 0.5)) * prog(t, c.p_visita - 0.5, 0.6) };
  return { pos: [0, 9, 6] as V3, alvo: [0, 0.5, 0.4] as V3, intensidade: 0.55 * prog(t, 0.0, 0.4) * (1 - prog(t, c.p_visita - 1.0, 0.4)) };
};

export const placas = (t: number, c: Record<string, number>, _tl: Timeline): PlacaDef[] => {
  const ate = (de: number, fim: number) => prog(t, de, 0.35) * (1 - prog(t, fim, 0.3));
  const X = SALA[0]; const T: V3 = [0, 2.72, -0.3], U: V3 = [X, 2.62, -0.5];
  return [
    { id: "im", pos: T, texto: "O IMÓVEL", tom: "neutra", p: ate(0.1, c.h_estrelas - 0.6) },
    { id: "qt", pos: T, texto: "QUANTAS ESTRELAS?", tom: "neutra", p: ate(c.h_estrelas - 0.2, c.t_uma - 0.55) },
    { id: "um", pos: T, texto: "VEIO UMA VEZ", tom: "alerta", p: ate(c.t_uma - 0.15, c.t_fotos - 0.5) },
    { id: "ft", pos: T, texto: "12 FOTOS, CORTINA FECHADA", tom: "alerta", p: ate(c.t_fotos - 0.15, c.t_voltou - 0.65) },
    { id: "vo", pos: T, texto: "NUNCA MAIS VOLTOU", tom: "alerta", p: ate(c.t_voltou - 0.3, c.p_visita - 0.6) },
    { id: "in", pos: U, texto: "ONDE ACENDE?", tom: "alerta", p: ate(c.p_luz - 0.5, c.v_avaliacao - 0.7) },
    { id: "ll", pos: U, texto: "ELE NÃO LÊ A AVALIAÇÃO", tom: "neutra", p: ate(c.v_avaliacao - 0.3, c.v_percebe - 0.5) },
    { id: "pe", pos: U, texto: "MAS PERCEBE TUDO", tom: "alerta", p: ate(c.v_percebe - 0.15, c.a_cliente - 0.7) },
    { id: "mes", pos: U, texto: "1 VEZ POR MÊS", tom: "acento", p: ate(c.a_cliente + 0.35, c.a_vinte - 0.35) },
    { id: "vi", pos: U, texto: "20 MINUTOS", tom: "acento", p: ate(c.a_vinte - 0.1, c.a_janelas - 0.6) },
    { id: "ja", pos: U, texto: "ABRA AS JANELAS", tom: "neutra", p: ate(c.a_janelas - 0.3, c.a_luzes - 0.45) },
    { id: "lu", pos: U, texto: "ACENDA AS LUZES", tom: "neutra", p: ate(c.a_luzes - 0.2, c.a_torneiras - 0.45) },
    { id: "to", pos: U, texto: "TESTE AS TORNEIRAS", tom: "neutra", p: ate(c.a_torneiras - 0.2, c.a_escute - 1.15) },
    { id: "es", pos: U, texto: "SENTE E ESCUTE", tom: "neutra", p: ate(c.a_escute - 0.85, c.a_nova - 0.7) },
    { id: "no", pos: U, texto: "SOL NO CHÃO DA SALA", tom: "acento", p: ate(c.a_nova - 0.25, c.a_anuncio - 0.6) },
    { id: "an", pos: U, texto: "ATUALIZE O ANÚNCIO", tom: "acento", p: ate(c.a_anuncio - 0.3, c.d_conhece - 0.35) },
    { id: "de", pos: U, texto: "NÃO PRECISA DECORAR", tom: "acento", p: ate(c.d_decorar - 0.6, c.cta_quer) },
  ];
};
