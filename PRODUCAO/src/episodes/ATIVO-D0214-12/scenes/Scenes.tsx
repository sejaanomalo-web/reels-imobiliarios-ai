import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0214-12 — "E se a piscina cobrasse ingresso?" (grade 14/02/2027 · 12h · E SE…? · Maquete 3D).
 * Catraca em cada área → um treino no mês → a conta vem no condomínio → o que a família usou → dois condomínios lado a lado.
 * Hipótese autoral; prédio, valores e barras ilustrativos.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>Piscina com <G>ingresso</G></> },
  { de: ini(tl, "precos") + 0.1, atm: "explicacao", chip: "POR USO", titulo: <>Quanto <G>custaria?</G></> },
  { de: ini(tl, "conta") + 0.1, atm: "dilema", chip: "O CLIENTE PENSA", titulo: <>Quantas <G>vezes?</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "tensao", chip: "NA VIDA REAL", titulo: <>Usando <G>ou não</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "dados", chip: "PERGUNTE ANTES", titulo: <>O que <G>já usou?</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "LAZER BOM", titulo: <>O que <G>se usa</G></> },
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
  { t: c.h_piscina, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.h_ingresso, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
  { t: c.t_mergulho, ...est(0, 12.1, 1.35), fov: 40, e: ease.inOut },
  { t: c.t_treino, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.t_festas, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
  { t: c.p_treinei, ...est(0, 12.1, 1.35), fov: 40, e: ease.inOut },
  { t: c.p_uma, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.v_ninguem, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
  { t: c.v_condominio, ...est(0, 12.1, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_mostrar, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_familia, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_piscina, ...est(0, 12.1, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_quadra, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_nada, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_simples, ...est(0, 12.1, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_lado, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_semana, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_favor, ...est(0, 12.1, 1.35), fov: 40, e: ease.inOut },
  { t: c.d_usa, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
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
/** Área de lazer (1,3 × 0,95): 0 piscina, 1 academia, 2 salão, 3 quadra. `m` 1 acende em verde. */
export const Area: React.FC<{ k: number; m?: number }> = ({ k, m = 0 }) => { const on = m > 0.5, ch = on ? A.hex : "#3A4A60", b = on ? 0.45 : 0, W = PAPEL, G = "#8E9096"; return <group><Cb p={[0, 0.04, 0]} a={[1.34, 0.08, 1.0]} cor={ch} b={b} />
  {k === 0 ? <group><Cb p={[0, 0.09, 0.02]} a={[1.12, 0.06, 0.76]} cor={W} b={0.15} /><Cb p={[0, 0.115, 0.02]} a={[0.96, 0.03, 0.6]} cor={on ? A.hex : "#C9CDD4"} b={on ? 0.6 : 0.35} />{[-0.09, 0.09].map((x) => <Cb key={x} p={[0.44 + x, 0.24, -0.3]} a={[0.03, 0.3, 0.03]} cor={W} />)}<Cb p={[0.44, 0.26, -0.3]} a={[0.2, 0.03, 0.03]} cor={W} /></group> : k === 1 ? <group><Cb p={[-0.3, 0.16, 0.05]} a={[0.44, 0.1, 0.22]} cor={W} />{[-0.5, -0.1].map((x) => <Cb key={x} p={[x, 0.3, -0.22]} a={[0.05, 0.46, 0.05]} cor={G} />)}<Cb p={[-0.3, 0.52, -0.22]} a={[0.8, 0.04, 0.04]} cor={W} />{[-0.66, 0.06].map((x) => <Cb key={x} p={[x, 0.52, -0.22]} a={[0.07, 0.26, 0.26]} cor={G} />)}<Cb p={[0.42, 0.13, 0.08]} a={[0.3, 0.1, 0.62]} cor={G} /><Cb p={[0.42, 0.36, -0.24]} a={[0.3, 0.42, 0.05]} cor={W} /></group> : k === 2 ? <group><Cb p={[0, 0.25, 0.02]} a={[0.8, 0.05, 0.4]} cor={W} />{[-0.34, 0.34].map((x) => <Cb key={x} p={[x, 0.16, 0.02]} a={[0.05, 0.18, 0.3]} cor={G} />)}<Cb p={[0, 0.36, 0.02]} a={[0.26, 0.16, 0.22]} cor={on ? A.hex : G} b={b} />{[-0.6, 0.6].map((x) => <Cb key={x} p={[x, 0.42, -0.4]} a={[0.05, 0.7, 0.05]} cor={W} />)}{[-0.45, -0.22, 0, 0.22, 0.45].map((x) => <Cb key={x} p={[x, 0.7 - 0.07 * Math.cos(x * 2.6), -0.4]} a={[0.13, 0.11, 0.03]} cor={W} b={0.2} />)}</group> : <group><Cb p={[0, 0.09, 0]} a={[0.03, 0.02, 0.86]} cor={W} b={0.3} /><Cb p={[0, 0.09, 0.42]} a={[1.2, 0.02, 0.03]} cor={W} b={0.3} /><Cb p={[0, 0.09, -0.42]} a={[1.2, 0.02, 0.03]} cor={W} b={0.3} />{[-1, 1].map((d) => <group key={d}><Cb p={[0.56 * d, 0.36, 0]} a={[0.05, 0.56, 0.05]} cor={G} /><Cb p={[0.52 * d, 0.64, 0]} a={[0.04, 0.22, 0.34]} cor={W} /></group>)}</group>}</group>; };
/** Catraca (base em 0): `g` giro dos braços. */
export const Catr: React.FC<{ g: number; on?: boolean }> = ({ g, on = false }) => <group><Cb p={[0.2, 0.2, 0]} a={[0.16, 0.4, 0.26]} cor={on ? A.hex : PAPEL} b={on ? 0.5 : 0.1} /><group position={[0.1, 0.32, 0]} rotation={[g, 0, 0]}>{[0, 1, 2].map((i) => <group key={i} rotation={[(i * Math.PI * 2) / 3, 0, 0]}><Cb p={[-0.14, 0.1, 0]} a={[0.28, 0.04, 0.04]} cor="#C9CDD4" b={0.2} /></group>)}</group></group>;
/** Prédio (1,3 de largura, base em 0): `n` andares; `luz` acende janelas. */
export const Pred: React.FC<{ n: number; luz?: number }> = ({ n, luz = 0 }) => <group><Cb p={[0, 0.16 + n * 0.17, 0]} a={[1.3, n * 0.34 + 0.24, 0.7]} cor={PAPEL} b={0.08} />{Array.from({ length: n * 4 }, (_, i) => <Cb key={i} p={[-0.45 + (i % 4) * 0.3, 0.36 + Math.floor(i / 4) * 0.34, 0.355]} a={[0.17, 0.19, 0.03]} cor={luz > 0.5 && i % 3 === 0 ? A.hex : "#3A4A60"} b={luz > 0.5 && i % 3 === 0 ? 0.5 : 0} />)}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const cat = prog(t, -0.3, 0.3, ease.out) * (1 - prog(t, c.v_ninguem - 0.2, 0.4, ease.in)), bar = prog(t, c.v_condominio - 0.7, 0.8, ease.out);
  const duo = prog(t, c.a_simples - 0.75, 0.5, ease.inOut) * (1 - prog(t, c.d_usa - 1.5, 0.5, ease.inOut)), fim = prog(t, c.d_usa - 1.4, 0.5, ease.inOut), qd = t > c.a_mostrar - 0.7;
  const q = (a: number, b: number) => t > a - 0.3 && t < b - 0.3;
  const nada = q(c.a_nada, c.a_semana), sem = t > c.a_semana - 0.3;
  const m0 = q(c.h_piscina, c.t_treino) || q(c.a_piscina, c.a_quadra) || sem, m1 = q(c.t_treino, c.t_festas) || q(c.p_treinei - 1.6, c.v_ninguem) || (sem && fim < 0.5), m2 = q(c.t_festas, c.p_treinei - 1.6) || q(c.a_quadra, c.a_nada) || (sem && fim < 0.5);
  const gente = (d: number) => ((t * 0.45 + d) % 1);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0.0, 0]} a={[4.8, 0.06, 3.2]} cor="#59606E" />
        <group position={[-1.05 * duo, 0.03, 0.15 * duo]} scale={1 - 0.42 * duo}>
          <group position={[0, 0, -0.95]}><Pred n={5} luz={sem ? 1 : 0} /></group>
          {bar > 0.01 && fim < 0.98 ? <Cb p={[1.25, 1.0 * bar, -0.9]} a={[0.36, 2.0 * bar, 0.36]} cor={sem ? A.hex : DS.cor.alerta.hex} b={0.45 * (1 - fim)} /> : null}
          <group position={[-1.6 * (1 - fim), 0, 0.45 + 0.1 * fim]} scale={1 + 0.5 * fim}><Area k={0} m={m0 && !nada ? 1 : 0} />{t < c.v_ninguem ? <Boneco pos={[-0.12, 0.02, 0.05]} rot={0.3} escala={0.36} surge={prog(t, c.t_mergulho - 0.4, 0.3)} gravata={false} acende={0.3} mat="argila" pose="bracos" /> : null}{sem ? [-0.26, 0.22].map((x, i) => <Boneco key={x} pos={[x, 0.0 + 0.03 * Math.sin(t * 3 + i * 2), 0.04]} rot={0.2 - 0.4 * i} escala={0.36} surge={1} gravata={false} acende={0.5} mat="argila" pose="bracos" />) : null}</group>
          <group position={[0, 0, 0.45]} scale={Math.max(0.001, 1 - fim)}><Area k={1} m={m1 && !nada ? 1 : 0} />{t > c.p_treinei - 1.6 && t < c.v_ninguem ? <Boneco pos={[0.42, 0.18, 0.1]} rot={0} escala={0.34} surge={1} gravata={false} acende={0.5} mat="argila" pose="pe" /> : null}</group>
          <group position={[1.6, 0, 0.45]} scale={Math.max(0.001, 1 - fim)}><Area k={qd ? 3 : 2} m={m2 && !nada ? 1 : 0} />{sem && fim < 0.5 ? <Boneco pos={[0.1, 0.08, 0.1]} rot={-0.3} escala={0.36} surge={1} gravata={false} acende={0.5} mat="argila" pose="bracos" /> : null}</group>
          {cat > 0.01 ? [-1.6, 0, 1.6].map((x, i) => { const u = gente(i * 0.33), vai = i !== 1 || t < c.p_treinei - 1.6; return <group key={x} position={[x, 0.02 - 0.7 * (1 - cat), 1.2]}><Catr g={vai ? u * Math.PI * 2 : 0} on={i === 0 ? m0 : i === 1 ? m1 : m2} />{vai ? <Boneco pos={[-0.12, 0, 0.32 - 0.62 * u]} rot={Math.PI} escala={0.34 * Math.min(1, 5 * u, 5 * (1 - u)) + 0.001} surge={1} gravata={false} acende={0.3} mat="argila" pose="pe" /> : null}</group>; }) : null}
          {bar > 0.4 && t < c.a_simples - 0.6 ? <Boneco pos={[-0.05, 0.02, 1.25]} rot={0} escala={0.46} surge={1} gravata={qd} acende={0.5} mat={qd ? "aceso" : "argila"} pose={qd ? "aponta" : "pe"} /> : null}
        </group>
        {duo > 0.02 ? <group position={[1.15, 0.03, -0.3]} scale={Math.max(0.001, duo * 0.8)}><Pred n={4} /><Cb p={[1.0, 0.34 * prog(t, c.a_lado - 0.5, 0.4), 0.05]} a={[0.26, Math.max(0.01, 0.68 * prog(t, c.a_lado - 0.5, 0.4)), 0.26]} cor={PAPEL} b={0.3} /></group> : null}
        <ConeLuz pos={[0, 0.05, 0.2]} alt={6} raio={2.0} p={0.45} verde={0.6 * fim} />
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
    { id: "a1", pos: T, texto: "PAGOU, ENTROU", tom: "neutra", p: ate(c.h_ingresso - 0.6, c.t_mergulho - 1.2) },
    { id: "b1", pos: T, texto: "5 REAIS O MERGULHO", tom: "neutra", p: ate(c.t_mergulho - 0.8, c.t_treino - 0.55) },
    { id: "b2", pos: T, texto: "3 REAIS O TREINO", tom: "neutra", p: ate(c.t_treino - 0.35, c.t_festas - 0.6) },
    { id: "b3", pos: T, texto: "SALÃO: SÓ QUEM FAZ FESTA", tom: "neutra", p: ate(c.t_festas - 0.4, c.p_treinei - 2.2) },
    { id: "c1", pos: T, texto: "TREINOS NO MÊS: ?", tom: "neutra", p: ate(c.p_treinei - 1.6, c.p_uma - 0.25) },
    { id: "c2", pos: T, texto: "TREINOS NO MÊS: 1", tom: "alerta", p: ate(c.p_uma - 0.1, c.v_ninguem - 0.4) },
    { id: "v1", pos: T, texto: "SEM INGRESSO", tom: "neutra", p: ate(c.v_ninguem - 0.2, c.v_condominio - 0.5) },
    { id: "v2", pos: T, texto: "VEM NO CONDOMÍNIO", tom: "alerta", p: ate(c.v_condominio - 0.3, c.a_mostrar - 0.9) },
    { id: "d0", pos: T, texto: "PRÉDIO COM TUDO", tom: "neutra", p: ate(c.a_mostrar - 0.4, c.a_familia - 0.9) },
    { id: "d1", pos: T, texto: "O QUE USOU NO ÚLTIMO MÊS?", tom: "acento", p: ate(c.a_familia - 0.7, c.a_piscina - 0.4) },
    { id: "d2", pos: T, texto: "PISCINA?", tom: "acento", p: ate(c.a_piscina - 0.2, c.a_quadra - 0.3) },
    { id: "d3", pos: T, texto: "QUADRA?", tom: "acento", p: ate(c.a_quadra - 0.1, c.a_nada - 0.45) },
    { id: "d4", pos: T, texto: "QUASE NADA", tom: "alerta", p: ate(c.a_nada - 0.25, c.a_simples - 0.8) },
    { id: "d5", pos: T, texto: "MOSTRE UM SIMPLES", tom: "acento", p: ate(c.a_simples - 0.5, c.a_lado - 0.7) },
    { id: "d6", pos: T, texto: "OS 2 CONDOMÍNIOS", tom: "acento", p: ate(c.a_lado - 0.5, c.a_semana - 0.6) },
    { id: "d7", pos: T, texto: "USA TODA SEMANA", tom: "acento", p: ate(c.a_semana - 0.35, c.a_favor - 0.5) },
    { id: "d8", pos: T, texto: "CONTA A FAVOR", tom: "acento", p: ate(c.a_favor - 0.3, c.d_usa - 1.4) },
    { id: "e1", pos: T, texto: "O QUE A PESSOA USA", tom: "acento", p: ate(c.d_usa - 0.8, c.cta_quer - 0.2) },
  ];
};
