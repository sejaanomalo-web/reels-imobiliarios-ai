import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, Casa, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0223-12 — "E se você tivesse 24 horas para vender?" (grade 23/02/2027 · 12h · E SE…? · Maquete 3D).
 * Casa e relógio → comprador pronto → três travas na porta → o imóvel não estava pronto → quatro perguntas no caminho → a casa aberta.
 * Hipótese; personagens e horas de exemplo.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>Só <G>24 horas</G></> },
  { de: ini(tl, "travas") + 0.1, atm: "tensao", chip: "O RELÓGIO ANDA", titulo: <>Três travas <G>na porta</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dados", chip: "QUEM ATRASOU?", titulo: <>O <G>imóvel</G> atrasou</> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "TESTE HOJE", titulo: <>Quatro <G>perguntas</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "ANTES DELE", titulo: <>Deixe a casa <G>pronta</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d: number, ay: number): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, ay + 0.46 * d, d], alvo: [x, ay, 0] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 12.0, 1.3), fov: 40 },
  { t: c.h_quatro, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_vender, ...est(0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_comprador, ...est(0, 12.0, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_cidade, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_relogio, ...est(0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_chave, ...est(0, 12.0, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_vizinho, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_matricula, ...est(0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_irma, ...est(0, 12.0, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_pronto, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_imovel, ...est(0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_teste, ...est(0, 12.0, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_perguntas, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_abre, ...est(0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_matricula, ...est(0, 12.0, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_assinar, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_proposta, ...est(0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_tarefa, ...est(0, 12.0, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_avisa, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_pronta, ...est(0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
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
/** Relógio em pé (~1,3 de altura): `h` horas passadas, `on` 0–1 aro aceso em vermelho. */
export const Rlj: React.FC<{ h: number; on?: number }> = ({ h, on = 0 }) => <group><Cb p={[0, 0.35, 0]} a={[0.12, 0.7, 0.12]} cor="#59606E" /><Cb p={[0, 0.03, 0]} a={[0.6, 0.06, 0.4]} cor="#59606E" /><group position={[0, 1.2, 0]}><mesh rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[0.66, 0.66, 0.14, 40]} /><Mt cor={on > 0.5 ? DS.cor.alerta.hex : "#59606E"} b={on > 0.5 ? 0.5 : 0} /></mesh><mesh position={[0, 0, 0.03]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.56, 0.56, 0.12, 40]} /><Mt cor={PAPEL} b={0.3} /></mesh>{Array.from({ length: 12 }, (_, i) => <group key={i} rotation={[0, 0, (-i * Math.PI) / 6]}><Cb p={[0, 0.46, 0.1]} a={[0.04, 0.1, 0.02]} cor="#3A4A60" /></group>)}<group rotation={[0, 0, (-h * Math.PI) / 6]}><Cb p={[0, 0.14, 0.11]} a={[0.08, 0.3, 0.03]} cor="#1B2433" /></group><group rotation={[0, 0, -h * Math.PI * 2]}><Cb p={[0, 0.2, 0.13]} a={[0.05, 0.42, 0.03]} cor="#1B2433" /></group></group></group>;
/** Barreira na porta: `n` travas 0–3. */
export const Tvs: React.FC<{ n: number }> = ({ n }) => <group>{[-0.62, 0.62].map((x) => <Cb key={x} p={[x, 0.55, 0]} a={[0.1, 1.1, 0.1]} cor="#59606E" />)}{[0, 1, 2].map((i) => { const q = Math.max(0, Math.min(1, n - i)); return q < 0.03 ? null : <Cb key={i} p={[-0.62 + 0.62 * q, 0.25 + i * 0.32, 0.07]} a={[1.3 * q, 0.17, 0.08]} cor={DS.cor.alerta.hex} b={0.5} />; })}</group>;
/** Caminho de quatro lajes até a porta: `n` acesas, `u` 0–1 última pendente em vermelho. */
const Cam4: React.FC<{ n: number; e: number; u: number }> = ({ n, e, u }) => <group>{[0, 1, 2, 3].map((i) => { const q = Math.max(0, Math.min(1, e * 4 - i)), on = n > i, pend = i === 3 && u > 0.5; return q < 0.03 ? null : <group key={i} position={[-1.35 + i * 0.52, 0.09, 1.25 - i * 0.12]} scale={q}><Cb p={[0, 0, 0]} a={[0.46, 0.18, 0.62]} cor={pend ? DS.cor.alerta.hex : on ? A.hex : "#8E9096"} b={pend || on ? 0.55 : 0.05} /></group>; })}</group>;
/** Mala. */
const Mla: React.FC = () => <group><Cb p={[0, 0.24, 0]} a={[0.42, 0.42, 0.18]} cor="#8E9096" /><Cb p={[0, 0.5, 0]} a={[0.18, 0.05, 0.06]} cor="#3A4A60" /></group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const h = prog(t, 0.2, 2.4, ease.linear) * 0.35 + (t > c.t_relogio - 0.3 ? 0.65 * prog(t, c.t_relogio - 0.3, 1.2, ease.linear) : 0) + 2 * prog(t, c.p_matricula - 1.6, 1.2, ease.inOut) + 7 * prog(t, c.p_irma - 2.2, 1.6, ease.inOut);
  const iA = c.a_teste - 1.2, iD = c.d_avisa - 1.6;
  const tv = (prog(t, c.p_chave - 0.3, 0.3) + prog(t, c.p_matricula - 0.3, 0.3) + prog(t, c.p_irma - 0.3, 0.3)) * (1 - prog(t, iA, 0.4));
  const cp = prog(t, c.t_comprador - 0.6, 0.7, ease.out), pr = t > c.v_pronto - 0.3 && t < iA ? 1 : 0;
  const n4 = (t > c.a_abre - 0.25 ? 1 : 0) + (t > c.a_matricula - 0.4 ? 1 : 0) + (t > c.a_assinar - 0.25 ? 1 : 0) + (t > iD ? 1 : 0);
  const anda = prog(t, c.d_pronta - 1.4, 1.3, ease.inOut), fim = prog(t, iD + 0.2, 0.4);
  const foraRelogio = 1 - prog(t, iA, 0.3);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, -0.02, 0]} a={[4.9, 0.05, 3.6]} cor="#59606E" />
        <group position={[0.85, 0, -0.45]}><Casa pos={[0, 0, 0]} escala={1.55} surge={1} acende={fim > 0.5 ? 0.9 : t < c.p_chave - 0.3 ? 0.35 : 0.05} mat={fim > 0.5 ? "aceso" : "argila"} duasAguas />{tv > 0.02 ? <group position={[0, 0, 1.0]}><Tvs n={tv} /></group> : null}{fim > 0.02 ? <group position={[0, 0, 0.8]}><Cb p={[0, 0.42, 0]} a={[0.42, 0.8, 0.03]} cor={PAPEL} b={0.9 * fim} /><group position={[-0.21, 0, 0]} rotation={[0, -1.9 * fim, 0]}><Cb p={[0.2, 0.42, 0]} a={[0.4, 0.8, 0.04]} cor="#3A4A60" /></group></group> : null}</group>
        {foraRelogio > 0.02 ? <group position={[-1.35, 0, -0.75]} scale={[1, foraRelogio, 1]}><group scale={1.25}><Rlj h={h} on={t > c.p_chave - 0.3 && t < c.v_pronto - 0.6 ? 1 : 0} /></group></group> : null}
        {cp > 0.02 ? <group position={[-1.0 + 0.0 * cp + 1.55 * anda, 0.03, 1.0 - 0.25 * anda]}><Boneco pos={[-0.8 * (1 - cp) - (t > iA ? 0.68 * (1 - anda) * prog(t, iA, 0.4) : 0), 0, 0]} rot={0.5} escala={0.92} surge={cp} gravata={false} acende={pr ? 0.7 : 0.5} mat={pr || fim > 0.5 ? "aceso" : "argila"} pose={pr ? "bracos" : "pe"} />{t < iA ? <group position={[-0.45 - 0.8 * (1 - cp), 0, 0.15]}><Mla /></group> : null}</group> : null}
        <Cam4 n={n4} e={prog(t, iA + 0.2, 0.8, ease.linear)} u={t > c.a_proposta - 0.3 && t < iD ? 1 : 0} />
        {prog(t, iA + 0.3, 0.4) > 0.02 && fim < 0.98 ? <group position={[-0.55, 0, -0.35]} scale={[1, prog(t, iA + 0.3, 0.4) * (1 - fim), 1]}><Boneco pos={[0, 0.03, 0]} rot={0.6} escala={0.95} surge={1} gravata acende={0.5} mat="aceso" pose="aponta" /></group> : null}
        <ConeLuz pos={[0, 0.05, 0.2]} alt={6} raio={2.0} p={0.4} verde={t > iA ? 0.6 : 0} />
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
  const T: V3 = [0.0, 2.95, -0.6];
  return [
    { id: "a1", pos: T, texto: "O RELÓGIO ESTÁ LIGADO", tom: "neutra", p: ate(0.1, c.t_comprador - 0.8) },
    { id: "a2", pos: T, texto: "COMPRADOR PRONTO", tom: "acento", p: ate(c.t_comprador - 0.4, c.p_chave - 1.7) },
    { id: "b1", pos: T, texto: "1ª HORA: CHAVE COM O VIZINHO", tom: "alerta", p: ate(c.p_chave - 1.2, c.p_matricula - 2.0) },
    { id: "b2", pos: T, texto: "3ª HORA: CADÊ A MATRÍCULA?", tom: "alerta", p: ate(c.p_matricula - 1.6, c.p_irma - 1.5) },
    { id: "b3", pos: T, texto: "10ª HORA: FALTA A IRMÃ", tom: "alerta", p: ate(c.p_irma - 1.1, c.v_pronto - 1.4) },
    { id: "v1", pos: T, texto: "ELE ESTAVA PRONTO", tom: "acento", p: ate(c.v_pronto - 0.9, c.v_imovel - 0.35) },
    { id: "v2", pos: T, texto: "A CASA, NÃO", tom: "alerta", p: ate(c.v_imovel - 0.05, c.a_teste - 1.0) },
    { id: "d0", pos: T, texto: "ESCOLHA UM IMÓVEL SEU", tom: "neutra", p: ate(c.a_teste - 0.5, c.a_abre - 0.9) },
    { id: "d1", pos: T, texto: "1. QUEM ABRE A PORTA?", tom: "acento", p: ate(c.a_abre - 0.5, c.a_matricula - 1.5) },
    { id: "d2", pos: T, texto: "2. ONDE ESTÁ A MATRÍCULA?", tom: "acento", p: ate(c.a_matricula - 1.1, c.a_assinar - 0.9) },
    { id: "d3", pos: T, texto: "3. QUEM PRECISA ASSINAR?", tom: "acento", p: ate(c.a_assinar - 0.5, c.a_proposta - 2.1) },
    { id: "d4", pos: T, texto: "4. E SE VIER MENOR?", tom: "alerta", p: ate(c.a_proposta - 1.7, c.a_tarefa - 1.7) },
    { id: "d5", pos: T, texto: "SEM RESPOSTA = TAREFA", tom: "alerta", p: ate(c.a_tarefa - 1.3, c.d_avisa - 1.8) },
    { id: "e1", pos: T, texto: "PORTA ABERTA", tom: "acento", p: ate(c.d_avisa - 1.2, c.cta_quer - 0.2) },
  ];
};
