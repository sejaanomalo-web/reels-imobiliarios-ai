import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0218-12 — "E se toda proposta viesse com um porquê?" (grade 18/02/2027 · 12h · E SE…? · Maquete 3D).
 * O valor seco chega à mesa → vira muro → o mesmo valor em cima de dois motivos → três perguntas viram base → ponte entre comprador e dono.
 * Hipótese autoral; valores ilustrativos.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>Com um <G>porquê</G></> },
  { de: ini(tl, "numero") + 0.1, atm: "explicacao", chip: "HOJE É ASSIM", titulo: <>Só <G>o número</G></> },
  { de: ini(tl, "ofensa") + 0.1, atm: "tensao", chip: "O DONO OUVE", titulo: <>Virou <G>ofensa</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dados", chip: "MESMO VALOR", titulo: <>Agora <G>com motivo</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "ANTES DE LEVAR", titulo: <>Três <G>perguntas</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "NO FIM", titulo: <>Vira <G>conversa</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d: number, ay: number): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, ay + 0.46 * d, d], alvo: [x, ay, 0] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 12.1, 1.35), fov: 40 },
  { t: c.h_proposta, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.h_porque, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
  { t: c.t_quinhentos, ...est(0, 12.1, 1.35), fov: 40, e: ease.inOut },
  { t: c.t_cinquenta, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.p_numero, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
  { t: c.p_ofensa, ...est(0, 12.1, 1.35), fov: 40, e: ease.inOut },
  { t: c.v_mesma, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.v_vista, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
  { t: c.v_reforma, ...est(0, 12.1, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_recusar, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_perguntas, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_saiu, ...est(0, 12.1, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_paga, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_escreva, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_palpite, ...est(0, 12.1, 1.35), fov: 40, e: ease.inOut },
  { t: c.d_sozinho, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.d_conversa, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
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
/** Barra de valor em pé (~0,6 de largura, altura `h`): `on` verde, `al` vermelha. */
export const Val: React.FC<{ h: number; on?: boolean; al?: boolean }> = ({ h, on = false, al = false }) => <group><Cb p={[0, h / 2, 0]} a={[0.62, h, 0.5]} cor={on ? A.hex : al ? DS.cor.alerta.hex : PAPEL} b={on ? 0.6 : al ? 0.5 : 0.15} /><Cb p={[0, h - 0.16, 0.26]} a={[0.4, 0.12, 0.02]} cor="#1B2433" /><Cb p={[0, h - 0.36, 0.26]} a={[0.28, 0.08, 0.02]} cor="#3A4A60" /></group>;
/** Base de motivos: `n` blocos (0–3) empilhados, 0,3 cada, com símbolo na frente. */
export const Base: React.FC<{ n: number[]; }> = ({ n }) => <group>{n.map((q, i) => q > 0.01 ? <group key={i} position={[0, 0.15 + i * 0.32, 0]} scale={[q, q, q]}><Cb p={[0, 0, 0]} a={[1.5 - i * 0.14, 0.29, 0.86]} cor={A.hex} b={0.5} />{i === 0 ? [-0.24, 0, 0.24].map((x) => <mesh key={x} position={[x, 0, 0.45]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.09, 0.09, 0.05, 28]} /><meshStandardMaterial color="#1B2433" /></mesh>) : i === 1 ? <group>{[-0.22, 0.22].map((x) => <Cb key={x} p={[x, 0, 0.44]} a={[0.32, 0.19, 0.03]} cor="#1B2433" />)}</group> : <group><Cb p={[0, 0, 0.44]} a={[0.6, 0.06, 0.03]} cor="#1B2433" /><Cb p={[0.22, 0, 0.44]} a={[0.06, 0.18, 0.03]} cor="#1B2433" /></group>}</group> : null)}</group>;
/** Muro de tijolos entre as duas pontas: `h` 0–1 altura. */
export const Mur: React.FC<{ h: number }> = ({ h }) => <group>{Array.from({ length: 6 }, (_, i) => h * 6 > i + 0.05 ? <group key={i} position={[0, 0.15 + i * 0.29 - 0.2 * (1 - Math.min(1, h * 6 - i)), 0]}>{[-0.72, 0, 0.72].map((z, k) => <Cb key={k} p={[0, 0, z * 0.96 + (i % 2 ? 0.18 : -0.18)]} a={[0.32, 0.26, 0.64]} cor={DS.cor.alerta.hex} b={0.2} />)}</group> : null)}</group>;
/** Ponte de blocos entre dois apoios: `p` 0–1. */
export const Pte: React.FC<{ p: number }> = ({ p }) => <group>{[-1.45, 1.45].map((x) => <Cb key={x} p={[x, 0.35, 0]} a={[1.2, 0.7, 1.4]} cor="#59606E" />)}{[0, 1, 2, 3].map((i) => { const q = Math.max(0.001, Math.min(1, p * 4 - i)); return <group key={i} position={[-0.66 + i * 0.44, 0.6 + 0.8 * (1 - q), 0]} scale={q}><Cb p={[0, 0, 0]} a={[0.42, 0.2, 1.0]} cor={A.hex} b={0.55} /></group>; })}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const g = (a: number, b: number) => prog(t, a, 0.35, ease.out) * (1 - prog(t, b - 0.2, 0.25));
  const iN = c.t_quinhentos - 1.2, iO = c.p_numero - 1.3, iV = c.v_mesma - 1.0, iA = c.a_recusar - 1.1, iD = c.d_sozinho - 0.5;
  const s1 = 1 - prog(t, iN - 0.2, 0.25), s2 = g(iN, iO), s3 = g(iO, iV), s4 = g(iV, iA), s5 = g(iA, iD), s6 = prog(t, iD, 0.4, ease.out);
  const pq = prog(t, c.h_porque - 0.4, 0.5, ease.out), ch = prog(t, c.t_cinquenta - 0.7, 0.6, ease.inOut), mu = prog(t, c.p_ofensa - 0.5, 0.6, ease.out);
  const vi = prog(t, c.v_vista - 0.35, 0.35, ease.out), rf = prog(t, c.v_reforma - 0.35, 0.35, ease.out);
  const q = [c.a_saiu, c.a_paga, c.a_paga + 1.1].map((x) => prog(t, x - 0.35, 0.35, ease.out)), alt = 0.32 * (q[0] + q[1] + q[2]), pal = prog(t, c.a_palpite - 0.9, 0.5, ease.inOut);
  const Par = ({ d, k, dono, esp }: { d: number; k: number; dono: "pe" | "aponta" | "bracos"; esp: "pe" | "aponta" | "bracos" }) => <group><Boneco pos={[-d, k, 0.3]} rot={0.7} escala={0.74} surge={1} gravata acende={0.5} mat="aceso" pose={esp} /><Boneco pos={[d, k, 0.3]} rot={-0.7} escala={0.74} surge={1} gravata={false} acende={0.5} mat="argila" pose={dono} /></group>;
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0.0, 0]} a={[4.8, 0.06, 3.4]} cor="#59606E" />
        {s1 > 0.01 ? <group scale={[1, s1, 1]}><Par d={1.65} k={0.03} dono="pe" esp="aponta" /><group position={[0, 0.03, -0.2]}><Base n={[pq, prog(t, c.h_porque - 0.2, 0.4, ease.out)]} /><group position={[0, 0.64 * pq, 0]}><Val h={1.35} on={pq > 0.5} /></group></group></group> : null}
        {s2 > 0.01 ? <group scale={[1, s2, 1]}><Par d={1.8} k={0.03} dono="pe" esp="aponta" /><group position={[0.55, 0.03, -0.2]}><Val h={2.0} on /></group>{ch > 0.01 ? <group position={[-1.3 + 0.8 * ch, 0.03, -0.2]} scale={ch}><Val h={1.65} /></group> : null}</group> : null}
        {s3 > 0.01 ? <group scale={[1, s3, 1]}><Par d={1.65} k={0.03} dono="bracos" esp="pe" /><group position={[-0.72, 0.03, -0.35]}><Val h={1.65} al={mu > 0.3} /></group><group position={[0.35, 0.03, -0.1]}><Mur h={mu} /></group></group> : null}
        {s4 > 0.01 ? <group scale={[1, s4, 1]}><Par d={1.75} k={0.03} dono={rf > 0.5 ? "aponta" : "pe"} esp="aponta" /><group position={[0, 0.03, -0.25]}><Base n={[vi, rf]} /><group position={[0, 0.32 * (vi + rf), 0]}><Val h={1.65} on={vi > 0.5} /></group></group></group> : null}
        {s5 > 0.01 ? <group scale={[1, s5, 1]}><Par d={1.8} k={0.03} dono="pe" esp={t > c.a_perguntas - 0.4 ? "aponta" : "pe"} />{1 - q[0] > 0.02 && t < c.a_perguntas ? <group position={[0.85, 0.03, -0.1]}><Mur h={0.5 * (1 - prog(t, c.a_perguntas - 0.5, 0.4))} /></group> : null}<group position={[-0.05 - 0.5 * pal, 0.03, -0.25]}><Base n={q} /><group position={[0, alt, 0]}><Val h={1.2} on={q[2] > 0.5} /></group></group>{pal > 0.01 ? <group position={[0.75, 0.03, -0.1]} rotation={[0, 0, -1.2 * prog(t, c.a_palpite - 0.15, 0.45, ease.in)]} scale={pal}><Val h={1.2} al /></group> : null}</group> : null}
        {s6 > 0.01 ? <group scale={[1, s6, 1]}><group position={[0, 0.03, -0.1]}><Pte p={prog(t, c.d_conversa - 0.9, 0.8, ease.inOut)} /></group><Par d={1.45 - 0.55 * prog(t, c.d_conversa - 0.3, 0.7, ease.inOut)} k={0.74} dono="aponta" esp="aponta" /></group> : null}
        <ConeLuz pos={[0, 0.05, 0.2]} alt={6} raio={2.0} p={0.4} verde={s6 > 0.5 ? 0.6 : 0} />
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
  const T: V3 = [0.0, 3.05, -0.6];
  return [
    { id: "a1", pos: T, texto: "UMA PROPOSTA", tom: "neutra", p: ate(0.1, c.h_porque - 0.6) },
    { id: "a2", pos: T, texto: "E O PORQUÊ EMBAIXO", tom: "acento", p: ate(c.h_porque - 0.4, c.t_quinhentos - 1.4) },
    { id: "b1", pos: T, texto: "PEDIDO: 500 MIL", tom: "neutra", p: ate(c.t_quinhentos - 0.9, c.t_cinquenta - 0.9) },
    { id: "b2", pos: T, texto: "OFERTA: 450 MIL. SÓ ISSO.", tom: "alerta", p: ate(c.t_cinquenta - 0.7, c.p_numero - 1.5) },
    { id: "c1", pos: T, texto: "NÃO É SÓ UM NÚMERO", tom: "neutra", p: ate(c.p_numero - 1.0, c.p_ofensa - 0.7) },
    { id: "c2", pos: T, texto: "SOBE UM MURO: NÃO", tom: "alerta", p: ate(c.p_ofensa - 0.5, c.v_mesma - 1.2) },
    { id: "v1", pos: T, texto: "OS MESMOS 450 MIL", tom: "neutra", p: ate(c.v_mesma - 0.7, c.v_vista - 0.6) },
    { id: "v2", pos: T, texto: "PAGA À VISTA", tom: "acento", p: ate(c.v_vista - 0.4, c.v_reforma - 0.55) },
    { id: "v3", pos: T, texto: "ORÇAMENTO DA COZINHA", tom: "acento", p: ate(c.v_reforma - 0.35, c.a_recusar - 1.3) },
    { id: "d0", pos: T, texto: "ELE AINDA PODE RECUSAR", tom: "neutra", p: ate(c.a_recusar - 0.7, c.a_perguntas - 0.7) },
    { id: "d1", pos: T, texto: "PERGUNTE AO COMPRADOR", tom: "acento", p: ate(c.a_perguntas - 0.5, c.a_saiu - 0.6) },
    { id: "d2", pos: T, texto: "1. DE ONDE SAIU?", tom: "acento", p: ate(c.a_saiu - 0.4, c.a_paga - 0.55) },
    { id: "d3", pos: T, texto: "2. COMO PAGA?", tom: "acento", p: ate(c.a_paga - 0.35, c.a_paga + 0.65) },
    { id: "d4", pos: T, texto: "3. EM QUANTO TEMPO?", tom: "acento", p: ate(c.a_paga + 0.85, c.a_escreva + 0.6) },
    { id: "d5", pos: T, texto: "TUDO EMBAIXO DO PREÇO", tom: "neutra", p: ate(c.a_escreva + 0.8, c.a_palpite - 1.1) },
    { id: "d6", pos: T, texto: "SEM RESPOSTA? PALPITE", tom: "alerta", p: ate(c.a_palpite - 0.9, c.d_sozinho - 0.9) },
    { id: "e1", pos: T, texto: "COM O PORQUÊ, CONVERSA", tom: "acento", p: ate(c.d_conversa - 0.8, c.cta_quer - 0.2) },
  ];
};
