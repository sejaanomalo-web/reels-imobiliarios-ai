import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0124-12 — "E se você só tivesse trinta palavras?" (grade 24/01/2027 · 12h · E SE…? · Maquete 3D).
 * Um só mundo: o apartamento em corte, com sala, cozinha e quarto → o contador que cai enquanto ele aponta o óbvio → a parede que
 * fica transparente → cano trocado, sol da tarde e gás do condomínio → as três linhas → o cliente anda sozinho. Hipótese autoral.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dados", chip: "HIPÓTESE", titulo: <>Só <G>30 palavras</G></> },
  { de: ini(tl, "doze") + 0.1, atm: "explicacao", chip: "A VISITA DE SEMPRE", titulo: <>Olha o <G>contador</G></> },
  { de: ini(tl, "gastou") + 0.1, atm: "dilema", chip: "GASTOU À TOA", titulo: <>Ele já <G>estava vendo</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "REPARE", titulo: <>O que o olho <G>não alcança</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "dados", chip: "ISSO VALE A FALA", titulo: <>Três coisas <G>escondidas</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "DIVIDA O TRABALHO", titulo: <>Conte o que ele <G>não vê</G></> },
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
  { t: c.h_trinta, ...est(0, 12.1, 1.2), fov: 40, e: ease.inOut },
  { t: c.t_sala, ...est(-0.2, 12.0, 1.2), fov: 40, e: ease.inOut },
  { t: c.t_cozinha, ...est(0, 12.0, 1.2), fov: 40, e: ease.inOut },
  { t: c.t_quarto, ...est(0.2, 12.0, 1.2), fov: 40, e: ease.inOut },
  { t: c.t_doze, ...est(0, 12.5, 1.2), fov: 40, e: ease.inOut },
  { t: c.p_vendo, ...est(0, 12.0, 1.2), fov: 40, e: ease.inOut },
  { t: c.v_guarde, ...est(0, 12.6, 1.2), fov: 40, e: ease.inOut },
  { t: c.v_olho, ...est(0, 11.9, 1.2), fov: 40, e: ease.inOut },
  { t: c.a_encanamento, ...est(0.05, 11.8, 1.2), fov: 40, e: ease.inOut },
  { t: c.a_sol, ...est(-0.1, 12.4, 1.25), fov: 40, e: ease.inOut },
  { t: c.a_gas, ...est(0.15, 12.0, 1.2), fov: 40, e: ease.inOut },
  { t: c.a_escreva, ...est(0, 12.4, 1.2), fov: 40, e: ease.inOut },
  { t: c.a_tres, ...est(0, 11.9, 1.2), fov: 40, e: ease.inOut },
  { t: c.a_fale, ...est(0, 12.4, 1.2), fov: 40, e: ease.inOut },
  { t: c.a_olhar, ...est(0, 12.0, 1.2), fov: 40, e: ease.inOut },
  { t: c.d_descobre, ...est(-0.1, 12.4, 1.2), fov: 40, e: ease.inOut },
  { t: c.d_conte, ...est(0, 12.0, 1.2), fov: 40, e: ease.inOut },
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


const PAPEL = "#E9E5DB", ACO = "#7A8390", MESA = "#3A4152", MADEIRA = "#8A6448";
const Mt: React.FC<{ cor: string; b?: number }> = ({ cor, b = 0 }) => <meshStandardMaterial color={cor} roughness={0.88} emissive={cor} emissiveIntensity={b} />;
const Cb: React.FC<{ p: V3; a: V3; cor: string; b?: number; r?: V3 }> = ({ p, a, cor, b = 0, r = [0, 0, 0] }) => <mesh position={p} rotation={r} castShadow receiveShadow><boxGeometry args={a} /><Mt cor={cor} b={b} /></mesh>;
const SX = [-1.3, 0, 1.3], ZP = -0.75, HP = 1.5;
/** Apartamento em corte. `acesa` = sala, cozinha e quarto; `raio` deixa a parede transparente; `cano`, `sol` e `gas` acendem o que não se vê. */
export const Apto: React.FC<{ acesa: number[]; raio: number; cano: number; sol: number; gas: number }> = ({ acesa, raio, cano, sol, gas }) => <group>
  <Cb p={[0, 0.04, -0.05]} a={[3.96, 0.08, 1.6]} cor="#8E9096" b={0.06} />
  {SX.map((x, i) => <Cb key={x} p={[x, 0.095, -0.05]} a={[1.24, 0.03, 1.5]} cor={MADEIRA} b={0.08 + 0.5 * acesa[i]} />)}
  <Cb p={[0, HP / 2, ZP - 0.12]} a={[3.96, HP, 0.06]} cor="#22252C" b={0.1} />
  <mesh position={[0, HP / 2, ZP]}><boxGeometry args={[3.96, HP, 0.05]} /><meshStandardMaterial color={PAPEL} roughness={0.9} transparent opacity={1 - 0.86 * raio} emissive={PAPEL} emissiveIntensity={0.1} /></mesh>
  {[-1.98, -0.65, 0.65, 1.98].map((x) => <Cb key={x} p={[x, 0.62, -0.42]} a={[0.07, 1.24, 0.7]} cor={PAPEL} b={0.1} />)}
  <group>{([[[-0.3, 0.75, ZP - 0.06], [0.07, 1.3, 0.07]], [[0.12, 1.36, ZP - 0.06], [0.9, 0.07, 0.07]], [[0.54, 0.98, ZP - 0.06], [0.07, 0.8, 0.07]], [[-0.62, 0.3, ZP - 0.06], [0.7, 0.07, 0.07]]] as [V3, V3][]).map(([p, a], i) => <Cb key={i} p={p} a={a} cor={cano > 0.4 ? A.hex : ACO} b={0.15 + 0.75 * cano} />)}</group>
  <Cb p={[-1.35, 0.27, -0.45]} a={[0.86, 0.26, 0.32]} cor="#59606E" b={0.12 + 0.3 * acesa[0]} /><Cb p={[-1.35, 0.5, -0.58]} a={[0.86, 0.3, 0.1]} cor="#59606E" b={0.12 + 0.3 * acesa[0]} />
  <Cb p={[-1.35, 1.05, ZP + 0.035]} a={[0.62, 0.5, 0.02]} cor={sol > 0.3 ? "#F4F4F2" : MESA} b={0.15 + 1.1 * sol} />
  <Cb p={[0, 0.36, -0.5]} a={[0.98, 0.5, 0.36]} cor={ACO} b={0.1 + 0.3 * acesa[1]} /><Cb p={[0, 0.63, -0.5]} a={[1.02, 0.05, 0.4]} cor={PAPEL} b={0.15} />
  {[-0.16, 0.14].map((x) => <mesh key={x} position={[x, 0.68, -0.47]}><cylinderGeometry args={[0.09, 0.09, 0.05, 20]} /><Mt cor={gas > 0.4 ? A.hex : "#22252C"} b={0.1 + 0.9 * gas} /></mesh>)}
  <Cb p={[1.32, 0.24, -0.35]} a={[0.8, 0.24, 0.72]} cor="#C9CDD4" b={0.1 + 0.3 * acesa[2]} /><Cb p={[1.32, 0.5, -0.7]} a={[0.8, 0.5, 0.07]} cor={MADEIRA} b={0.1 + 0.3 * acesa[2]} /><Cb p={[1.32, 0.4, -0.58]} a={[0.5, 0.1, 0.18]} cor={PAPEL} b={0.2} />
</group>;
/** Medidor de gás do prédio, do lado de fora. */
const Gas: React.FC<{ p: number }> = ({ p }) => <group position={[2.2, 0, 0.1]} scale={0.86}><Cb p={[0, 0.5, 0]} a={[0.42, 0.62, 0.3]} cor={ACO} b={0.15} /><mesh position={[0, 0.58, 0.17]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.14, 0.14, 0.04, 28]} /><Mt cor={p > 0.4 ? A.hex : PAPEL} b={0.2 + 0.7 * p} /></mesh><Cb p={[-0.24, 0.16, 0]} a={[0.5, 0.07, 0.07]} cor={p > 0.4 ? A.hex : ACO} b={0.15 + 0.6 * p} /></group>;
/** Prancheta com três linhas que se escrevem. */
const Prancheta: React.FC<{ l: number[] }> = ({ l }) => <group><Cb p={[0, 0.85, 0]} a={[1.7, 1.55, 0.07]} cor={MADEIRA} b={0.2} /><Cb p={[0, 0.82, 0.045]} a={[1.52, 1.36, 0.02]} cor={PAPEL} b={0.35} /><Cb p={[0, 1.6, 0.05]} a={[0.5, 0.12, 0.08]} cor={ACO} b={0.2} />
  {l.map((k, i) => <group key={i} position={[0, 1.22 - i * 0.4, 0.075]}><mesh position={[-0.56, 0, 0]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.1, 0.1, 0.04, 24]} /><Mt cor={k > 0.4 ? A.hex : "#B9BEC8"} b={0.1 + 0.6 * k} /></mesh>{k > 0.02 ? <Cb p={[-0.36 + 0.48 * k, 0, 0]} a={[0.96 * k, 0.09, 0.03]} cor="#22252C" b={0.05} /> : null}</group>)}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const dur = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b, 0.3));
  const livre = prog(t, c.a_olhar - 0.3, 0.3);
  const acesa = [dur(c.t_sala - 0.3, c.t_cozinha - 0.3), dur(c.t_cozinha - 0.3, c.t_quarto - 0.3), dur(c.t_quarto - 0.3, c.t_doze - 0.2)].map((v, i) => Math.max(v, livre * (0.35 + 0.35 * Math.sin(t * 1.6 - i * 1.2) ** 2)));
  const raio = prog(t, c.v_olho - 0.7, 0.8) * (1 - prog(t, c.a_sol - 0.5, 0.4)) + prog(t, c.d_conte - 0.3, 0.4);
  const cano = dur(c.a_encanamento - 0.3, c.a_escreva - 0.6) + prog(t, c.d_conte - 0.2, 0.3), sol = dur(c.a_sol + 0.4, c.a_escreva - 0.6) + prog(t, c.d_conte, 0.3), gas = dur(c.a_gas - 0.25, c.a_escreva - 0.6) + prog(t, c.d_conte + 0.2, 0.3);
  const anda = -1.55 + 1.2 * prog(t, c.t_cozinha - 0.5, 0.5, ease.inOut) + 1.2 * prog(t, c.t_quarto - 0.5, 0.5, ease.inOut);
  const xc = anda * (1 - prog(t, c.v_guarde - 0.4, 0.8, ease.inOut)) - 1.15 * prog(t, c.v_guarde - 0.4, 0.8, ease.inOut);
  const cli = xc + 0.62 * (1 - livre) + livre * (0.7 + 1.9 * (0.5 - 0.5 * Math.cos((t - c.a_olhar) * 0.9)));
  const tela = prog(t, c.a_escreva - 0.45, 0.4, ease.out) * (1 - prog(t, c.a_fale - 0.35, 0.3)), arco = prog(t, c.a_sol - 0.4, 1.3, ease.inOut), ang = Math.PI * (0.1 + 0.62 * arco);
  const aponta = t > c.t_sala - 0.4 && t < c.t_doze ? 1 : 0;
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <mesh position={[0, 0.0, 0]} receiveShadow><boxGeometry args={[6.0, 0.05, 4.6]} /><Mt cor="#59606E" /></mesh>
        <Apto acesa={acesa} raio={Math.min(1, raio)} cano={Math.min(1, cano)} sol={Math.min(1, sol)} gas={Math.min(1, gas)} />
        <Gas p={Math.min(1, gas)} />
        {arco > 0.01 && t < c.a_escreva ? <mesh position={[2.0 * Math.cos(ang), 0.95 + 1.05 * Math.sin(ang), -1.15]} scale={1 - prog(t, c.a_escreva - 0.6, 0.3)}><sphereGeometry args={[0.24, 28, 20]} /><Mt cor="#F4F4F2" b={0.9} /></mesh> : null}
        <Boneco pos={[xc, 0.1, 0.72]} rot={aponta ? 2.6 : 0.35} escala={0.92} surge={1} gravata acende={0.25 + 0.35 * tela} pose={aponta ? "aponta" : t > c.a_encanamento - 0.3 && t < c.a_escreva - 0.5 ? "bracos" : "pe"} />
        <Boneco pos={[Math.min(1.7, cli), 0.1, 0.72 - 0.35 * livre]} rot={livre > 0.5 ? 2.9 : -0.3} escala={0.92} surge={1} acende={0.12 + 0.4 * livre} pose="pe" />
        {tela > 0.02 ? <group position={[0.75, 0.05, 1.1]} scale={tela}><Prancheta l={[0, 1, 2].map((i) => prog(t, c.a_tres - 0.1 + 0.45 * i, 0.4, ease.out))} /></group> : null}
        <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.9} p={0.6 * prog(t, 0.1, 0.4)} verde={Math.min(1, prog(t, c.d_conte - 0.2, 0.4))} />
      </group>
      <ModulosSistema t={t} tl={tl} segPergunta="s7" segComente="s7" base={CTA_BASE} />
      <ConeLuz pos={CTA_BASE} alt={6.5} raio={2.6} p={prog(t, c.cta_quer + 0.3, 0.8)} verde={prog(t, c.cta_comment, 0.6)} />
    </>
  );
};

export const holofote = (t: number, c: Record<string, number>, _tl: Timeline) => {
  if (t >= c.cta_quer) return { pos: [CTA_BASE[0] + 0.4, 7.5, CTA_BASE[2] + 2.4] as V3, alvo: CTA_BASE, intensidade: prog(t, c.cta_quer + 0.3, 0.8) };
  return { pos: [0.6, 8, 6] as V3, alvo: [0, 0.8, 0] as V3, intensidade: 0.6 * prog(t, 0.0, 0.4) };
};

export const placas = (t: number, c: Record<string, number>, _tl: Timeline): PlacaDef[] => {
  const ate = (de: number, fim: number) => prog(t, de, 0.25) * (1 - prog(t, fim, 0.2));
  const T: V3 = [0, 2.75, -0.4], N = (x: number): V3 => [x, 2.2, -0.4];
  return [
    { id: "n30", pos: T, texto: "30 PALAVRAS", tom: "acento", p: ate(c.h_trinta - 0.3, c.t_sala + 0.05) },
    { id: "n26", pos: T, texto: "SOBRAM 26", tom: "neutra", p: ate(c.t_sala + 0.3, c.t_cozinha + 0.1) },
    { id: "n22", pos: T, texto: "SOBRAM 22", tom: "neutra", p: ate(c.t_cozinha + 0.35, c.t_quarto + 0.1) },
    { id: "n18", pos: T, texto: "SOBRAM 18", tom: "alerta", p: ate(c.t_quarto + 0.35, c.p_gastou - 0.35) },
    { id: "sa", pos: N(-1.2), texto: "SALA", tom: "neutra", p: ate(c.t_sala - 0.2, c.t_cozinha - 0.3) },
    { id: "co", pos: N(0), texto: "COZINHA", tom: "neutra", p: ate(c.t_cozinha - 0.2, c.t_quarto - 0.3) },
    { id: "qu", pos: N(1.2), texto: "QUARTO", tom: "neutra", p: ate(c.t_quarto - 0.2, c.t_doze - 0.1) },
    { id: "ja", pos: T, texto: "ELE JÁ ESTAVA VENDO", tom: "alerta", p: ate(c.p_gastou - 0.05, c.v_guarde - 0.55) },
    { id: "gu", pos: T, texto: "GUARDE A FALA PARA ISTO", tom: "acento", p: ate(c.v_guarde - 0.25, c.a_encanamento - 0.55) },
    { id: "ca", pos: T, texto: "CANO TROCADO", tom: "acento", p: ate(c.a_encanamento - 0.25, c.a_sol - 0.55) },
    { id: "so", pos: T, texto: "SOL SÓ DE TARDE", tom: "acento", p: ate(c.a_sol - 0.25, c.a_gas - 0.55) },
    { id: "ga", pos: T, texto: "GÁS JÁ INCLUÍDO", tom: "acento", p: ate(c.a_gas - 0.25, c.a_escreva - 1.0) },
    { id: "es", pos: T, texto: "ESCREVA AS 3 ANTES", tom: "acento", p: ate(c.a_escreva - 0.4, c.a_fale - 0.5) },
    { id: "fa", pos: T, texto: "FALE SÓ ESSAS", tom: "acento", p: ate(c.a_fale - 0.2, c.a_olhar - 0.45) },
    { id: "ol", pos: T, texto: "O RESTO ELE OLHA", tom: "neutra", p: ate(c.a_olhar - 0.2, c.d_conte - 0.6) },
    { id: "nv", pos: T, texto: "O QUE ELE NÃO VÊ", tom: "acento", p: ate(c.d_conte - 0.3, c.cta_quer - 0.2) },
  ];
};
