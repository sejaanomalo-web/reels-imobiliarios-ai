import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0211-12 — "E se um estagiário perguntasse por quê?" (grade 11/02/2027 · 12h · E SE…? · Maquete 3D).
 * A interrogação enorme → a tarefa com motivo → a esteira repetida → silêncio → três tarefas prontas → a interrogação vira sino.
 * Hipótese autoral; objetos ilustrativos.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>Um dia de <G>por quês</G></> },
  { de: ini(tl, "motivo") + 0.1, atm: "explicacao", chip: "TAREFA 1", titulo: <>Essa tem <G>motivo</G></> },
  { de: ini(tl, "repete") + 0.1, atm: "tensao", chip: "TAREFAS 2, 3 E 4", titulo: <>E essas <G>aqui?</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "memoria", chip: "SILÊNCIO", titulo: <>Sempre <G>fiz assim</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "dados", chip: "AMANHÃ", titulo: <>Tem <G>motivo?</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "O COSTUME", titulo: <>Não é motivo, <G>é aviso</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d: number, ay: number): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, ay + 0.46 * d, d], alvo: [x, ay, 0] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 12.3, 1.35), fov: 40 },
  { t: c.h_estagiario, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_perguntando, ...est(0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_liga, ...est(0, 12.1, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_faltou, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_boa, ...est(0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_digita, ...est(0, 12.1, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_procura, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_escreve, ...est(0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_silencio, ...est(0, 12.1, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_sempre, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_amanha, ...est(0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_tarefa, ...est(0, 12.1, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_continue, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_anote, ...est(0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_escolha, ...est(0, 12.1, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_texto, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_pasta, ...est(0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_lista, ...est(0, 12.1, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_sempre, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_aviso, ...est(0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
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
/** Interrogação em pé (altura ~2,3; base em 0). */
export const Inter3: React.FC<{ pos: V3; p: number; cor: string; b?: number; s?: number }> = ({ pos, p, cor, b = 0.35, s = 1 }) => p < 0.02 ? null : <group position={pos} scale={[s, s * p, s]}><mesh position={[0, 1.72, 0]} rotation={[0, 0, -Math.PI / 2]} castShadow><torusGeometry args={[0.46, 0.15, 18, 48, Math.PI * 1.5]} /><Mt cor={cor} b={b} /></mesh><mesh position={[-0.46, 1.72, 0]}><sphereGeometry args={[0.15, 20, 20]} /><Mt cor={cor} b={b} /></mesh><mesh position={[0, 0.98, 0]} castShadow><cylinderGeometry args={[0.15, 0.15, 0.56, 24]} /><Mt cor={cor} b={b} /></mesh><mesh position={[0, 0.3, 0]} castShadow><sphereGeometry args={[0.2, 24, 24]} /><Mt cor={cor} b={b} /></mesh></group>;
/** Sino de aviso (altura ~2,2; base em 0); balança com `t`. */
export const Sino3: React.FC<{ pos: V3; p: number; t: number; s?: number }> = ({ pos, p, t, s = 1 }) => p < 0.02 ? null : <group position={pos} scale={[s * p, s * p, s * p]}><group position={[0, 2.0, 0]} rotation={[0, 0, 0.26 * Math.sin(t * 9)]}><mesh position={[0, -0.12, 0]}><torusGeometry args={[0.14, 0.05, 12, 30]} /><Mt cor="#C9CDD4" /></mesh><mesh position={[0, -0.52, 0]} castShadow><sphereGeometry args={[0.46, 32, 20, 0, Math.PI * 2, 0, Math.PI / 2]} /><Mt cor={A.hex} b={0.45} /></mesh><mesh position={[0, -0.88, 0]} castShadow><cylinderGeometry args={[0.46, 0.7, 0.72, 40]} /><Mt cor={A.hex} b={0.45} /></mesh><mesh position={[0, -1.27, 0]}><cylinderGeometry args={[0.8, 0.8, 0.1, 40]} /><Mt cor={A.hex} b={0.6} /></mesh><mesh position={[0, -1.42, 0]}><sphereGeometry args={[0.15, 20, 20]} /><Mt cor="#C9CDD4" /></mesh></group></group>;
/** Tarefa em miniatura (~0,8 de altura, base em 0): 0 telefone, 1 placa de rua, 2 foto, 3 mensagem. */
const Tar: React.FC<{ k: number; m?: number }> = ({ k, m = 0 }) => { const c1 = m > 0.5 ? A.hex : m < -0.5 ? DS.cor.alerta.hex : PAPEL, b = Math.abs(m) > 0.5 ? 0.45 : 0.15; return k === 0 ? <group><Cb p={[0, 0.42, 0]} a={[0.44, 0.84, 0.1]} cor="#22252C" /><Cb p={[0, 0.44, 0.06]} a={[0.36, 0.64, 0.02]} cor={c1} b={b} /><Cb p={[0, 0.5, 0.08]} a={[0.07, 0.24, 0.03]} cor="#22252C" r={[0, 0, 0.5]} /><Cb p={[-0.09, 0.6, 0.08]} a={[0.13, 0.07, 0.03]} cor="#22252C" r={[0, 0, 0.5]} /><Cb p={[0.03, 0.38, 0.08]} a={[0.13, 0.07, 0.03]} cor="#22252C" r={[0, 0, 0.5]} /></group> : k === 1 ? <group><Cb p={[0, 0.34, 0]} a={[0.07, 0.68, 0.07]} cor="#8E9096" /><Cb p={[0, 0.68, 0.03]} a={[0.76, 0.32, 0.08]} cor={m === 0 ? "#3A4A60" : c1} b={m === 0 ? 0 : b} /><Cb p={[0, 0.72, 0.08]} a={[0.56, 0.06, 0.03]} cor={PAPEL} b={0.2} /><Cb p={[-0.08, 0.62, 0.08]} a={[0.4, 0.05, 0.03]} cor={PAPEL} b={0.2} /></group> : k === 2 ? <group><Cb p={[0, 0.42, 0]} a={[0.8, 0.64, 0.08]} cor={c1} b={b} /><Cb p={[0, 0.45, 0.05]} a={[0.66, 0.46, 0.02]} cor="#59606E" /><Cb p={[0, 0.36, 0.08]} a={[0.3, 0.22, 0.03]} cor={PAPEL} b={0.2} /><Cb p={[0, 0.5, 0.08]} a={[0.24, 0.24, 0.03]} cor="#3A4A60" r={[0, 0, Math.PI / 4]} /></group> : <group><Cb p={[0, 0.5, 0]} a={[0.82, 0.5, 0.1]} cor={c1} b={b} /><Cb p={[-0.26, 0.24, 0]} a={[0.18, 0.18, 0.09]} cor={c1} b={b} r={[0, 0, Math.PI / 4]} />{[0.62, 0.5, 0.38].map((y, i) => <Cb key={y} p={[-0.06 * i, y, 0.07]} a={[0.58 - 0.12 * i, 0.06, 0.03]} cor="#3A4A60" />)}</group>; };
/** Esteira (4 de largura); `k` tarefa repetida, `t` move; `v` velocidade. */
const Esteira: React.FC<{ p: number; k: number; t: number; m?: number }> = ({ p, k, t, m = 0 }) => p < 0.02 ? null : <group position={[0, 0.03, -0.5]} scale={[1, p, 1]}><Cb p={[0, 0.5, 0]} a={[4.0, 0.12, 0.8]} cor="#22252C" /><Cb p={[0, 0.42, 0.42]} a={[4.0, 0.2, 0.06]} cor="#3A4A60" />{[-1.7, -0.6, 0.6, 1.7].map((x) => <Cb key={x} p={[x, 0.2, 0]} a={[0.12, 0.42, 0.6]} cor="#3A4A60" />)}{[0, 1, 2, 3].map((i) => { const x = ((i * 1.0 + t * 0.62) % 4) - 2; return Math.abs(x) > 1.8 ? null : <group key={i} position={[x, 0.57, 0]} scale={1.12}><Tar k={k} m={m} /></group>; })}</group>;
/** Tarefa pronta num pedestal: 0 texto salvo, 1 pasta, 2 lista. */
const Pronta: React.FC<{ x: number; k: number; on: number }> = ({ x, k, on }) => { const cor = on > 0.5 ? A.hex : "#8E9096", b = on > 0.5 ? 0.45 : 0; return <group position={[x, 0.03, -0.55]}><Cb p={[0, 0.34, 0]} a={[0.94, 0.68, 0.8]} cor={on > 0.5 ? "#3A4A60" : "#22252C"} /><group position={[0, 0.7 + 0.06 * on, 0]}>{k === 1 ? <group><Cb p={[-0.2, 0.7, -0.03]} a={[0.36, 0.14, 0.06]} cor={cor} b={b} /><Cb p={[0, 0.36, 0]} a={[0.84, 0.62, 0.1]} cor={cor} b={b} /></group> : <group><Cb p={[0, 0.48, 0]} a={[0.7, 0.92, 0.07]} cor={PAPEL} b={0.2} />{[0, 1, 2].map((i) => <group key={i}>{k === 2 ? <Cb p={[-0.22, 0.72 - i * 0.24, 0.05]} a={[0.12, 0.12, 0.03]} cor={cor} b={b} /> : null}<Cb p={[k === 2 ? 0.08 : 0, 0.72 - i * 0.24, 0.05]} a={[k === 2 ? 0.36 : 0.5 - 0.1 * (i % 2), 0.07, 0.03]} cor={k === 2 ? "#3A4A60" : cor} b={k === 2 ? 0 : b} /></group>)}</group>}</group></group>; };

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4), w = (a: number, b: number) => prog(t, a, 0.3, ease.out) * (1 - prog(t, b, 0.25));
  const s1 = w(-0.5, c.t_liga - 0.7), s2 = w(c.t_liga - 0.5, c.p_digita - 0.8), s3 = w(c.p_digita - 0.6, c.v_silencio - 0.35), s4 = w(c.v_silencio - 0.15, c.a_amanha - 0.3), s5 = w(c.a_amanha - 0.1, c.a_escolha - 0.5), s6 = w(c.a_escolha - 0.3, c.d_sempre - 0.45), fim = prog(t, c.d_sempre - 0.25, 0.35, ease.out);
  const boa = prog(t, c.t_boa - 0.15, 0.2), kk = t > c.p_escreve - 0.25 ? 3 : t > c.p_procura - 0.25 ? 2 : 1, sino = prog(t, c.d_aviso - 0.4, 0.3, ease.out), m0 = prog(t, c.a_continue - 0.3, 0.2), m1 = prog(t, c.a_anote - 0.3, 0.2);
  const lado = s1 > 0.1 || s4 > 0.1 || fim > 0.1;
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0.0, 0]} a={[4.6, 0.06, 3.2]} cor="#59606E" />
        <Inter3 pos={[0, 0.03, -0.7]} p={s1} cor={t > c.h_perguntando - 0.3 ? A.hex : PAPEL} s={1.05 + 0.05 * Math.sin(t * 5) * prog(t, c.h_perguntando - 0.3, 0.3)} />
        {s2 > 0.02 ? <group position={[0, 0.03, -0.5]} scale={[2.3, 2.3 * s2, 2.3]}><Tar k={0} m={boa} /></group> : null}
        <Esteira p={s3} k={kk} t={t} m={0} />
        <Inter3 pos={[0, 0.03, -0.7]} p={s4} cor={DS.cor.alerta.hex} s={1.05} />
        {s5 > 0.02 ? <group position={[0, 0.03, -0.55]} scale={[1, s5, 1]}>{[0, 1].map((k) => <group key={k} position={[k ? 0.85 : -0.85, 0, 0]}><Cb p={[0, 0.2, 0]} a={[1.3, 0.4, 0.9]} cor="#3A4A60" /><group position={[0, 0.4, 0]} scale={1.7}><Tar k={k} m={k ? -m1 : m0} /></group></group>)}</group> : null}
        {s6 > 0.02 ? <group scale={[1, s6, 1]}>{[0, 1, 2].map((k) => <Pronta key={k} x={-1.3 + 1.3 * k} k={k} on={prog(t, [c.a_texto, c.a_pasta, c.a_lista][k] - 0.25, 0.2)} />)}</group> : null}
        <Inter3 pos={[0, 0.03, -0.7]} p={fim * (1 - sino)} cor={PAPEL} s={1.05} />
        <Sino3 pos={[0, 0.12, -0.6]} p={sino} t={t} s={1.05} />
        <Boneco pos={[lado ? -1.4 : -1.7, 0.03, lado ? 0.5 : 1.0]} rot={0.35} escala={lado ? 0.85 : 0.7} surge={1} gravata acende={0.55} mat="aceso" pose={s4 > 0.1 ? "bracos" : (s2 > 0.1 && boa > 0.5) || s6 > 0.1 ? "aponta" : "pe"} />
        <Boneco pos={[lado ? 1.4 : 1.7, 0.03, lado ? 0.5 : 1.0]} rot={-0.4} escala={lado ? 0.62 : 0.54} surge={1} acende={0.4} mat="argila" pose={s1 > 0.1 || s3 > 0.1 || s5 > 0.1 ? "aponta" : "pe"} />
        <ConeLuz pos={[0, 0.05, 0.1]} alt={6} raio={1.6} p={0.45 * Math.max(s1, s2, s3, s4, s5, s6, fim)} verde={0.6 * Math.max(boa * s2, s6, sino)} />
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
  const T: V3 = [0.0, 3.0, -0.6];
  return [
    { id: "a1", pos: T, texto: "ATRÁS DE VOCÊ O DIA TODO", tom: "neutra", p: ate(c.h_estagiario - 0.4, c.h_perguntando - 0.4) },
    { id: "a2", pos: T, texto: "“POR QUÊ?”", tom: "acento", p: ate(c.h_perguntando - 0.2, c.t_liga - 0.6) },
    { id: "b1", pos: T, texto: "LIGAR ANTES DA VISITA", tom: "neutra", p: ate(c.t_liga - 0.2, c.t_faltou - 0.5) },
    { id: "b2", pos: T, texto: "UM CLIENTE JÁ FALTOU", tom: "acento", p: ate(c.t_faltou - 0.25, c.p_digita - 0.7) },
    { id: "c1", pos: T, texto: "O MESMO ENDEREÇO", tom: "neutra", p: ate(c.p_digita - 0.2, c.p_procura - 0.4) },
    { id: "c2", pos: T, texto: "A MESMA FOTO", tom: "neutra", p: ate(c.p_procura - 0.2, c.p_escreve - 0.4) },
    { id: "c3", pos: T, texto: "A MESMA MENSAGEM", tom: "alerta", p: ate(c.p_escreve - 0.2, c.v_silencio - 0.3) },
    { id: "v1", pos: T, texto: "“PORQUE SEMPRE FIZ”", tom: "alerta", p: ate(c.v_sempre - 0.5, c.a_amanha - 0.3) },
    { id: "d1", pos: T, texto: "FAÇA O PAPEL DELE", tom: "neutra", p: ate(c.a_amanha - 0.05, c.a_tarefa - 0.3) },
    { id: "d2", pos: T, texto: "A CADA TAREFA", tom: "neutra", p: ate(c.a_tarefa - 0.1, c.a_continue - 0.4) },
    { id: "d3", pos: T, texto: "TEM MOTIVO: CONTINUE", tom: "acento", p: ate(c.a_continue - 0.2, c.a_anote - 0.4) },
    { id: "d4", pos: T, texto: "NÃO TEM: ANOTE", tom: "alerta", p: ate(c.a_anote - 0.2, c.a_escolha - 0.5) },
    { id: "d5", pos: T, texto: "ESCOLHA UMA SÓ", tom: "neutra", p: ate(c.a_escolha - 0.15, c.a_texto - 0.4) },
    { id: "d6", pos: T, texto: "TEXTO SALVO", tom: "acento", p: ate(c.a_texto - 0.2, c.a_pasta - 0.3) },
    { id: "d7", pos: T, texto: "PASTA", tom: "acento", p: ate(c.a_pasta - 0.1, c.a_lista - 0.3) },
    { id: "d8", pos: T, texto: "LISTA", tom: "acento", p: ate(c.a_lista - 0.1, c.d_sempre - 0.35) },
    { id: "e1", pos: T, texto: "“SEMPRE FIZ ASSIM”", tom: "neutra", p: ate(c.d_sempre - 0.1, c.d_aviso - 0.5) },
    { id: "e2", pos: T, texto: "É AVISO", tom: "acento", p: ate(c.d_aviso - 0.25, c.cta_quer - 0.2) },
  ];
};
