import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0206-12 — "E se você só pudesse perguntar?" (grade 06/02/2027 · 12h · E SE…? · Maquete 3D).
 * A sala vazia → a frase vira pergunta e o móvel dele brota → ele começa a se mudar → avalia ou mora → sofá, cama e domingo → a sala dele.
 * Hipótese autoral.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>Só <G>perguntas</G></> },
  { de: ini(tl, "troca") + 0.1, atm: "dilema", chip: "SEM AFIRMAR NADA", titulo: <>Troque a <G>frase</G></> },
  { de: ini(tl, "muda") + 0.1, atm: "dilema", chip: "E AÍ", titulo: <>Ele <G>se muda</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "tensao", chip: "REPARE", titulo: <>Avalia ou <G>mora</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "dados", chip: "NA PRÓXIMA VISITA", titulo: <>Três <G>perguntas</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "NO FIM", titulo: <>A sala <G>dele</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d: number, ay: number): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, ay + 0.46 * d, d], alvo: [x, ay, 0] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 12.4, 1.35), fov: 40 },
  { t: c.h_perguntas, ...est(0.1, 11.7, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_sala, ...est(0, 12.2, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_colocaria, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_cozinha, ...est(0.1, 11.7, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_agonia, ...est(0, 12.2, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_mudar, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_afirma, ...est(0.1, 11.7, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_pergunta, ...est(0, 12.2, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_troque, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_sofa, ...est(0.1, 11.7, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_cama, ...est(0, 12.2, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_varanda, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_espere, ...est(0.1, 11.7, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_anota, ...est(0, 12.2, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_proposta, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_ampla, ...est(0.1, 11.7, 1.3), fov: 40, e: ease.inOut },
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


const PAPEL = "#E9E5DB", ESCURO = "#22252C";
const Mt: React.FC<{ cor: string; b?: number }> = ({ cor, b = 0 }) => <meshStandardMaterial color={cor} roughness={0.88} emissive={cor} emissiveIntensity={b} />;
const Cb: React.FC<{ p: V3; a: V3; cor: string; b?: number; r?: V3 }> = ({ p, a, cor, b = 0, r = [0, 0, 0] }) => <mesh position={p} rotation={r} castShadow receiveShadow><boxGeometry args={a} /><Mt cor={cor} b={b} /></mesh>;
/** Interrogação de pé (centro no ponto). */
export const Interro3: React.FC<{ pos: V3; s?: number; giro?: number }> = ({ pos, s = 1, giro = 0 }) => s < 0.02 ? null : <group position={pos} rotation={[0, giro, 0]} scale={s}><mesh position={[0, 1.05, 0]} rotation={[0, 0, -Math.PI / 2]}><torusGeometry args={[0.3, 0.1, 14, 40, Math.PI * 1.5]} /><meshStandardMaterial color={A.hex} emissive={A.hex} emissiveIntensity={0.55} /></mesh><Cb p={[0, 0.58, 0]} a={[0.2, 0.36, 0.2]} cor={A.hex} b={0.55} /><mesh position={[0, 0.18, 0]}><sphereGeometry args={[0.13, 20, 20]} /><meshStandardMaterial color={A.hex} emissive={A.hex} emissiveIntensity={0.55} /></mesh></group>;
/** Sala vazia em corte. */
export const Oca: React.FC = () => <group><Cb p={[0, 0.03, 0]} a={[4.3, 0.06, 3.0]} cor="#59606E" /><Cb p={[0, 1.0, -1.45]} a={[4.3, 1.95, 0.1]} cor="#3A4A60" /><Cb p={[-2.1, 1.0, -0.4]} a={[0.1, 1.95, 2.0]} cor="#3A4A60" /><Cb p={[0.9, 1.15, -1.38]} a={[1.1, 0.9, 0.06]} cor={PAPEL} b={0.35} /><Cb p={[0.9, 1.15, -1.34]} a={[0.05, 0.9, 0.05]} cor="#59606E" /></group>;
/** Sofá, cama, fogão e rede: `p` faz brotar, `dele` acende. */
export const Sofa3: React.FC<{ pos: V3; p: number; dele?: number; rot?: number }> = ({ pos, p, dele = 0, rot = 0 }) => { const cor = dele > 0.5 ? A.hex : PAPEL, b = 0.15 + 0.2 * dele; return p < 0.02 ? null : <group position={pos} rotation={[0, rot, 0]} scale={[p, p, p]}><Cb p={[0, 0.2, 0]} a={[1.35, 0.26, 0.56]} cor={cor} b={b} /><Cb p={[0, 0.48, -0.24]} a={[1.35, 0.5, 0.16]} cor={cor} b={b} /><Cb p={[-0.66, 0.32, 0.02]} a={[0.16, 0.42, 0.6]} cor={cor} b={b} /><Cb p={[0.66, 0.32, 0.02]} a={[0.16, 0.42, 0.6]} cor={cor} b={b} /></group>; };
export const Cama3: React.FC<{ pos: V3; p: number; dele?: number }> = ({ pos, p, dele = 0 }) => p < 0.02 ? null : <group position={pos} scale={[p, p, p]}><Cb p={[0, 0.2, 0]} a={[0.95, 0.26, 1.3]} cor={dele > 0.5 ? A.hex : PAPEL} b={0.15 + 0.2 * dele} /><Cb p={[0, 0.42, -0.66]} a={[0.95, 0.72, 0.1]} cor="#8E9096" /><Cb p={[0, 0.38, -0.42]} a={[0.7, 0.12, 0.3]} cor={PAPEL} b={0.5} /></group>;
export const Fogao3: React.FC<{ pos: V3; p: number; dele?: number }> = ({ pos, p, dele = 0 }) => p < 0.02 ? null : <group position={pos} scale={[p, p, p]}><Cb p={[0, 0.34, 0]} a={[1.1, 0.62, 0.5]} cor={dele > 0.5 ? A.hex : PAPEL} b={0.15 + 0.2 * dele} /><Cb p={[0, 0.68, 0]} a={[1.16, 0.06, 0.56]} cor="#8E9096" /><mesh position={[0.2, 0.82, 0]}><cylinderGeometry args={[0.17, 0.17, 0.22, 24]} /><meshStandardMaterial color="#22252C" /></mesh></group>;
export const Rede3: React.FC<{ pos: V3; p: number; t: number }> = ({ pos, p, t }) => p < 0.02 ? null : <group position={pos} scale={[p, p, p]}><Cb p={[-0.72, 0.6, 0]} a={[0.09, 1.2, 0.09]} cor="#8E9096" /><Cb p={[0.72, 0.6, 0]} a={[0.09, 1.2, 0.09]} cor="#8E9096" /><group position={[0, 1.05, 0]} rotation={[0.12 * Math.sin(t * 2), 0, 0]}><mesh rotation={[0, 0, Math.PI]} scale={[1, 0.95, 4.2]}><torusGeometry args={[0.7, 0.055, 10, 40, Math.PI]} /><meshStandardMaterial color={A.hex} emissive={A.hex} emissiveIntensity={0.4} /></mesh></group></group>;
/** A proposta com as palavras dele. */
const Prop3: React.FC<{ p: number }> = ({ p }) => p < 0.02 ? null : <group position={[0, 1.0, 1.35]} scale={[p, p, 1]}><Cb p={[0, 0, 0]} a={[1.15, 1.35, 0.08]} cor={PAPEL} b={0.45} />{[0.42, 0.2, -0.02, -0.24].map((y, i) => <Cb key={y} p={[-0.08 * (i % 2), y, 0.06]} a={[0.86 - 0.16 * (i % 2), 0.08, 0.03]} cor={A.hex} b={0.5} />)}<Cb p={[0.1, -0.48, 0.06]} a={[0.6, 0.05, 0.03]} cor={ESCURO} /></group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4), w = (a: number, b: number) => prog(t, a, 0.3, ease.out) * (1 - prog(t, b, 0.25)), so = c.d_ampla + 1.6;
  const inter = w(0.2, c.t_sala - 0.2) + w(c.t_colocaria - 0.5, c.t_colocaria + 0.9), q2 = c.t_cozinha + 1.4;
  const v1 = c.v_afirma - 0.5, v2 = c.v_pergunta - 0.3, ac = c.a_troque - 0.5, fim = c.d_ampla - 0.7;
  const sofa = w(c.t_colocaria - 0.1, v1) + w(v2, ac), fog = w(q2 - 0.2, v1) + w(v2, ac), mudou = t > c.p_mudar - 0.3 ? 1 : 0;
  const sentado = (t > c.p_mudar - 0.2 && t < v1 + 0.1) || (t > v2 + 0.2 && t < ac) || t > so;
  const s3 = w(c.a_sofa - 0.4, c.a_proposta - 0.9) + w(so - 0.3, 99), c3 = w(c.a_cama - 0.4, c.a_proposta - 0.9) + w(so - 0.15, 99), r3 = w(c.a_domingo - 1.3, c.a_proposta - 0.9) + w(so, 99);
  const vai = prog(t, c.a_parede - 0.8, 0.6, ease.inOut), tres = t > ac && t < fim, final = t >= fim;
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Oca />
        <Interro3 pos={[-0.95, 0.06, 0.1]} s={Math.min(1, inter) * (1 - prog(t, c.t_colocaria - 0.1, 0.25))} giro={0.35 * Math.sin(t * 1.8)} />
        <Sofa3 pos={[-0.95, 0.06, -0.5]} p={sofa} dele={mudou} />
        <Fogao3 pos={[0.95, 0.06, -0.95]} p={fog} dele={mudou} />
        {fog > 0.02 ? <Boneco pos={[1.35, 0.06, -0.35]} rot={3.4} escala={0.62 * fog} surge={1} acende={0.3} mat={mudou ? "aceso" : "argila"} /> : null}
        <Sofa3 pos={[-1.2, 0.06, -0.45]} p={s3} dele={1} /><Cama3 pos={[0.15, 0.06, -0.55]} p={c3} dele={1} /><Rede3 pos={[1.4, 0.06, -0.1]} p={r3} t={t} />
        {sentado && !tres ? <Boneco pos={[t > so ? -1.2 : -0.95, 0.26, t > so ? -0.12 : -0.18]} escala={0.74} surge={1} acende={0.4} mat="aceso" pose="bracos" /> : <Boneco pos={[tres ? 0.1 - 1.75 * vai : t > fim ? -0.2 : -0.1, 0.06, tres ? 1.1 : 0.65]} rot={tres ? 0.3 : 0} escala={tres ? 0.68 : 0.84} surge={1} acende={0.3} />}
        <Boneco pos={[tres ? 0.75 - 1.75 * vai : final ? 0.6 : 1.55, 0.06, tres ? 1.1 : final ? 1.0 : 0.8]} rot={tres ? 0.5 * vai - 0.45 * (1 - vai) : -0.45} escala={tres ? 0.7 : 0.86} surge={prog(t, 0.1, 0.3)} gravata acende={0.55} mat="aceso" pose="aponta" />
        <Interro3 pos={[0.42 - 1.75 * vai, 1.45, 1.1]} s={0.4 * (w(c.a_sofa - 0.4, c.a_espere + 0.9))} giro={0.35 * Math.sin(t * 1.8)} />
        <Prop3 p={w(c.a_proposta - 0.7, fim)} />
        <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.5} p={0.45} verde={0.6 * prog(t, so, 0.4)} />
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
  const T: V3 = [0.0, 3.0, -0.6], q2 = c.t_cozinha + 1.4;
  return [
    { id: "so", pos: T, texto: "NENHUMA AFIRMAÇÃO", tom: "acento", p: ate(c.h_perguntas - 0.2, c.t_sala - 0.9) },
    { id: "am", pos: T, texto: "“QUE SALA AMPLA!”", tom: "alerta", p: ate(c.t_sala - 0.4, c.t_colocaria - 0.9) },
    { id: "co", pos: T, texto: "O QUE VOCÊ COLOCARIA?", tom: "acento", p: ate(c.t_colocaria - 0.4, c.t_cozinha - 0.5) },
    { id: "cz", pos: T, texto: "“COZINHA ÓTIMA!”", tom: "alerta", p: ate(c.t_cozinha - 0.2, q2 - 0.4) },
    { id: "qc", pos: T, texto: "QUEM COZINHA?", tom: "acento", p: ate(q2 - 0.1, c.p_agonia - 0.8) },
    { id: "ag", pos: T, texto: "DÁ AGONIA…", tom: "neutra", p: ate(c.p_agonia - 0.3, c.p_estranha - 0.6) },
    { id: "mu", pos: T, texto: "ELE COMEÇA A SE MUDAR", tom: "acento", p: ate(c.p_mudar - 0.6, c.v_afirma - 0.5) },
    { id: "av", pos: T, texto: "VOCÊ AFIRMA: ELE AVALIA", tom: "alerta", p: ate(c.v_afirma - 0.2, c.v_pergunta - 0.4) },
    { id: "mo", pos: T, texto: "VOCÊ PERGUNTA: ELE MORA", tom: "acento", p: ate(c.v_pergunta - 0.1, c.a_troque - 0.6) },
    { id: "tr", pos: T, texto: "TROQUE 3 FRASES", tom: "neutra", p: ate(c.a_troque - 0.2, c.a_sofa - 0.8) },
    { id: "q1", pos: T, texto: "ONDE FICA O SOFÁ?", tom: "acento", p: ate(c.a_sofa - 0.5, c.a_parede - 0.5) },
    { id: "qb", pos: T, texto: "EM QUE PAREDE, A CAMA?", tom: "acento", p: ate(c.a_parede - 0.2, c.a_varanda - 0.2) },
    { id: "q3", pos: T, texto: "E AQUI, NUM DOMINGO?", tom: "acento", p: ate(c.a_varanda + 0.1, c.a_espere - 0.6) },
    { id: "es", pos: T, texto: "ESPERE", tom: "neutra", p: ate(c.a_espere - 0.3, c.a_anota - 0.6) },
    { id: "an", pos: T, texto: "ANOTE COMO ELE FALOU", tom: "acento", p: ate(c.a_anota - 0.3, c.a_proposta - 0.6) },
    { id: "pr", pos: T, texto: "VAI PARA A PROPOSTA", tom: "acento", p: ate(c.a_proposta - 0.3, c.d_ampla - 0.8) },
    { id: "da", pos: T, texto: "SALA AMPLA", tom: "neutra", p: ate(c.d_ampla - 0.4, c.d_ampla + 1.2) },
    { id: "dd", pos: T, texto: "A SALA DELE", tom: "acento", p: ate(c.d_ampla + 1.5, c.cta_quer - 0.2) },
  ];
};
