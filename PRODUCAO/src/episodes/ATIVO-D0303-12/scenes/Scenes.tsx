import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, Casa, ConeLuz, Instituicao, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0303-12 — "E se a rua sumisse toda terça?" (grade 03/03/2027 · 12h · E SE…? · Maquete 3D).
 * Rua some debaixo das barracas → barraca na garagem → carro preso e mudança barrada → visita foi num sábado → só um dia mostrado → a semana da rua → prefeitura confirma → anúncio com o lado bom → casa e semana.
 * Hipótese; horários ilustrativos. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>Cadê <G>a rua</G>?</> },
  { de: ini(tl, "feira") + 0.1, atm: "tensao", chip: "SEIS DA MANHÃ", titulo: <>É dia <G>de feira</G></> },
  { de: ini(tl, "preso") + 0.1, atm: "tensao", chip: "NINGUÉM PASSA", titulo: <>Carro <G>preso</G></> },
  { de: c.p_sabado - 1.0, atm: "neutra", chip: "NO SÁBADO", titulo: <>Rua <G>vazia</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "SETE DIAS", titulo: <>Só mostrou <G>um</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "PERGUNTE", titulo: <>A semana <G>da rua</G></> },
  { de: c.a_prefeitura - 1.0, atm: "dados", chip: "CONFIRME", titulo: <>Na <G>prefeitura</G></> },
  { de: c.a_anuncio - 1.0, atm: "solucao", chip: "ESCREVA", titulo: <>Com o lado <G>bom</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "MOSTRE TUDO", titulo: <>Casa e <G>semana</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d: number, ay: number): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, ay + 0.46 * d, d], alvo: [x, ay, 0] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 11.8, 1.3), fov: 40 },
  { t: c.h_terca, ...est(-0.08, 11.7, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_rua, ...est(0.08, 11.5, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_barraca, ...est(0, 11.9, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_feira, ...est(-0.08, 11.7, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_carro, ...est(0.08, 11.5, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_caminhao, ...est(0, 11.9, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_sabado, ...est(-0.08, 11.7, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_muda, ...est(0.08, 11.5, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_um, ...est(0, 11.9, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_semana, ...est(-0.08, 11.7, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_mora, ...est(0.08, 11.5, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_terca, ...est(0, 11.9, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_domingo, ...est(-0.08, 11.7, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_feira, ...est(0.08, 11.5, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_culto, ...est(0, 11.9, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_jogo, ...est(-0.08, 11.7, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_lixo, ...est(0.08, 11.5, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_prefeitura, ...est(0, 11.9, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_anuncio, ...est(-0.08, 11.7, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_tres, ...est(0.08, 11.5, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_foge, ...est(0, 11.9, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_pastel, ...est(-0.08, 11.7, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_casa, ...est(0.08, 11.5, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_semana, ...est(0, 11.9, 1.3), fov: 40, e: ease.inOut },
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
const AL = DS.cor.alerta.hex;
/** Bolinha de argila. */
const Bl: React.FC<{ p: [number, number, number]; r: number; cor: string; b?: number }> = ({ p, r, cor, b = 0.5 }) => <mesh position={p}><sphereGeometry args={[r, 20, 16]} /><Mt cor={cor} b={b} /></mesh>;
/** Barraca de feira (~0,86 de largura, 1,2 de altura): toldo listrado e bancada com frutas. */
export const Brr: React.FC<{ on?: boolean }> = ({ on = true }) => <group>{[-0.38, 0.38].map((x) => [-0.24, 0.24].map((z) => <Cb key={`${x}${z}`} p={[x, 0.5, z]} a={[0.05, 1.0, 0.05]} cor="#8E9096" b={0.3} />))}<group position={[0, 1.06, 0.04]} rotation={[0.24, 0, 0]}>{[0, 1, 2, 3, 4].map((i) => <Cb key={i} p={[-0.36 + i * 0.18, 0, 0]} a={[0.178, 0.06, 0.74]} cor={i % 2 ? PAPEL : on ? A.hex : "#8E9096"} b={i % 2 ? 0.6 : on ? 0.7 : 0.25} />)}</group><Cb p={[0, 0.42, 0.06]} a={[0.82, 0.1, 0.48]} cor="#C9CDD4" b={0.35} /><Cb p={[0, 0.21, 0.24]} a={[0.8, 0.34, 0.04]} cor="#59606E" b={0.2} />{[-0.27, -0.09, 0.09, 0.27].map((x, i) => <Bl key={x} p={[x, 0.54, 0.12]} r={0.085} cor={i % 2 ? PAPEL : A.hex} b={0.7} />)}</group>;
/** Carro de argila (~0,95 de comprimento, de lado). */
export const Crr: React.FC<{ cor?: string; b?: number }> = ({ cor = "#C9CDD4", b = 0.4 }) => <group><Cb p={[0, 0.24, 0]} a={[0.95, 0.24, 0.46]} cor={cor} b={b} /><Cb p={[-0.04, 0.44, 0]} a={[0.52, 0.2, 0.42]} cor={cor} b={b} /><Cb p={[-0.04, 0.44, 0.215]} a={[0.42, 0.13, 0.01]} cor="#262C38" b={0.2} />{[-0.28, 0.28].map((x) => <mesh key={x} position={[x, 0.12, 0.22]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.12, 0.12, 0.08, 22]} /><Mt cor="#262C38" b={0.2} /></mesh>)}</group>;
/** Caminhão de mudança (~1,5 de comprimento, de lado). */
export const Cmm: React.FC = () => <group><Cb p={[0.22, 0.56, 0]} a={[1.0, 0.8, 0.56]} cor={PAPEL} b={0.5} /><Cb p={[0.22, 0.56, 0.29]} a={[0.34, 0.3, 0.02]} cor="#8E9096" b={0.3} /><Cb p={[-0.5, 0.42, 0]} a={[0.36, 0.5, 0.52]} cor="#C9CDD4" b={0.4} /><Cb p={[-0.56, 0.52, 0.27]} a={[0.2, 0.18, 0.01]} cor="#262C38" b={0.2} />{[-0.48, 0.05, 0.5].map((x) => <mesh key={x} position={[x, 0.13, 0.27]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.13, 0.13, 0.08, 22]} /><Mt cor="#262C38" b={0.2} /></mesh>)}</group>;
/** Rua: faixa de asfalto com tracejado. */
const Rua: React.FC<{ z?: number }> = ({ z = 0.62 }) => <group><Cb p={[0, 0.095, z]} a={[3.9, 0.03, 0.9]} cor="#262C38" b={0.12} />{[-1.5, -0.75, 0, 0.75, 1.5].map((x) => <Cb key={x} p={[x, 0.115, z]} a={[0.36, 0.012, 0.05]} cor={PAPEL} b={0.5} />)}</group>;
/** Sete plaquinhas da semana (segunda a domingo): `on(i)` 0–1 acende. */
export const Sem7: React.FC<{ on: (i: number) => number; children?: React.ReactNode }> = ({ on, children }) => <group>{Array.from({ length: 7 }, (_, i) => { const q = on(i), x = -1.68 + i * 0.56; return <group key={i} position={[x, 0, 0]}><Cb p={[0, 0.2, 0]} a={[0.06, 0.4, 0.06]} cor="#8E9096" b={0.25} /><Cb p={[0, 0.6, 0]} a={[0.46, 0.46, 0.08]} cor={q > 0.5 ? A.hex : "#8E9096"} b={q > 0.5 ? 0.85 : 0.22} /><Cb p={[0, 0.76, 0.045]} a={[0.46, 0.1, 0.02]} cor={q > 0.5 ? PAPEL : "#59606E"} b={q > 0.5 ? 0.6 : 0.2} />{Array.from({ length: i + 1 }, (_, k) => <Cb key={k} p={[-0.15 + (k % 4) * 0.1, 0.62 - Math.floor(k / 4) * 0.12, 0.05]} a={[0.055, 0.055, 0.02]} cor="#262C38" b={0.1} />)}</group>; })}{children}</group>;
/** Placa de anúncio em pé: `n` linhas verdes escritas. */
export const Anu: React.FC<{ n: number; e?: number }> = ({ n, e = 1 }) => <group scale={[e, e, e]}>{[-0.55, 0.55].map((x) => <Cb key={x} p={[x, 0.3, -0.03]} a={[0.09, 0.62, 0.09]} cor="#8E9096" b={0.25} />)}<Cb p={[0, 1.15, 0]} a={[1.6, 1.4, 0.09]} cor={PAPEL} b={0.55} /><Cb p={[0, 1.46, 0.06]} a={[1.36, 0.62, 0.04]} cor="#59606E" b={0.2} /><Cb p={[0, 1.38, 0.1]} a={[0.4, 0.3, 0.05]} cor="#C9CDD4" b={0.5} /><Cb p={[0, 1.57, 0.1]} a={[0.3, 0.3, 0.05]} cor="#C9CDD4" b={0.5} r={[0, 0, Math.PI / 4]} />{[0, 1, 2].map((i) => { const on = n > i; return <Cb key={i} p={[i === 2 ? -0.2 : 0, 1.0 - i * 0.18, 0.06]} a={[i === 2 ? 0.9 : 1.3, 0.09, 0.03]} cor={on ? A.hex : "#8E9096"} b={on ? 0.9 : 0.25} />; })}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iF = ini(tl, "feira") - 0.1, iP = ini(tl, "preso") - 0.1, iS = c.p_sabado - 1.0, iV = ini(tl, "virada") - 0.1, iC = ini(tl, "acao") - 0.05, iR = c.a_prefeitura - 1.1, iE = c.a_anuncio - 1.1, iD = ini(tl, "desfecho") - 0.05;
  const pula = (k: number) => prog(t, k - 0.35, 0.35, ease.out);
  const bar = (x: number, k: number, z = 0.62, e = 1) => { const q = pula(k); return q < 0.03 ? null : <group key={x} position={[x, 0.08 + 0.9 * (1 - q), z]} scale={[e, e * q, e]}><Brr /></group>; };
  const vai = prog(t, c.a_foge - 0.2, 1.4, ease.inOut);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0.1]} a={[4.0, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {t < iF ? <>
          <Rua />
          <Casa pos={[0, 0.08, -0.6]} escala={1.1} surge={1} acende={0.4} mat="argila" />
          {t < c.h_rua + 0.5 ? <group position={[-1.1 + 0.5 * t, 0.1, 0.62]}><Crr /></group> : null}
          {[-1.45, -0.48, 0.48, 1.45].map((x, i) => bar(x, c.h_rua + 0.7 + i * 0.3, 0.66, 1.08))}
        </> : null}
        {t > iF && t < iP ? <>
          <Rua z={0.95} />
          <Casa pos={[-0.9, 0.08, -0.55]} escala={1.15} surge={1} acende={0.35} mat="argila" />
          <group position={[0.75, 0.08, -0.6]}><Cb p={[0, 0.55, 0]} a={[1.5, 1.1, 0.8]} cor="#C9CDD4" b={0.3} /><Cb p={[0, 1.14, 0]} a={[1.62, 0.1, 0.92]} cor="#59606E" b={0.2} /><Cb p={[0, 0.42, 0.41]} a={[1.12, 0.8, 0.03]} cor="#262C38" b={0.15} /><group position={[0, 0, 0.42]}><Crr cor={PAPEL} b={0.55} /></group></group>
          {bar(0.75, c.t_barraca - 0.1, 0.75, 1.2)}
          {bar(-0.55, c.t_feira - 0.35, 0.8, 1.05)}
        </> : null}
        {t > iP && t < iS ? <>
          <Rua z={0.5} />
          <Casa pos={[-1.15, 0.08, -0.75]} escala={0.95} surge={1} acende={0.3} mat="argila" />
          <group position={[-1.2 + 0.1 * Math.sin(t * 5) * (t < c.p_caminhao - 0.4 ? 1 : 0), 0.1, 0.35]}><Crr cor={t > c.p_carro - 0.3 ? AL : PAPEL} b={0.65} /></group>
          {[-0.28, 0.48].map((x) => <group key={x} position={[x, 0.08, 0.5]} scale={[0.92, 1, 1]}><Brr /></group>)}
          <group position={[1.6 + 1.2 * (1 - pula(c.p_caminhao)), 0.1, 0.45]} scale={[0.86, 0.86, 0.86]}>{pula(c.p_caminhao) > 0.03 ? <Cmm /> : null}</group>
          {pula(c.p_caminhao + 0.7) > 0.03 ? <group position={[1.05, 0.08, 1.12]} scale={[1, pula(c.p_caminhao + 0.7), 1]}>{[-0.3, 0.3].map((q) => <Cb key={q} p={[q, 0.2, 0]} a={[0.07, 0.4, 0.07]} cor={PAPEL} b={0.45} />)}<Cb p={[0, 0.36, 0]} a={[0.8, 0.14, 0.08]} cor={AL} b={0.8} /></group> : null}
        </> : null}
        {t > iS && t < iV ? <>
          <Rua />
          <Casa pos={[0.55, 0.08, -0.6]} escala={1.15} surge={1} acende={0.7} mat="argila" />
          <Boneco pos={[-0.55, 0.12, 0.6]} rot={0.5} escala={0.9} surge={1} acende={0.6} mat="aceso" pose="aponta" />
          <Boneco pos={[-1.35, 0.12, 0.7]} rot={0.5} escala={0.86} surge={1} gravata={false} acende={0.5} mat="argila" pose="pe" />
        </> : null}
        {t > iV && t < iC ? <>
          <Casa pos={[0, 0.08, -0.75]} escala={0.95} surge={1} acende={0.3} mat="grafite" />
          <group position={[0, 0.08, 0.55]}><Sem7 on={(i) => (t < c.v_um - 0.5 ? (Math.floor((t - iV) * 5) % 7 === i ? 1 : 0) : i === 5 ? 1 : 0)} /></group>
        </> : null}
        {t > iC && t < iR ? <>
          <group position={[0, 0.08, 0.5]}><Sem7 on={(i) => i === 1 ? pula(c.a_terca) : i === 6 ? pula(c.a_domingo) : i === 2 ? pula(c.a_jogo) : i === 3 ? pula(c.a_lixo) : 0}>
            {pula(c.a_feira) > 0.03 ? <group position={[-1.12, 0.86, 0]} scale={[0.6 * pula(c.a_feira), 0.6 * pula(c.a_feira), 0.6]}><Brr /></group> : null}
            {pula(c.a_culto) > 0.03 ? <group position={[1.68, 0.86, 0]} scale={[1, pula(c.a_culto), 1]}><Cb p={[0, 0.2, 0]} a={[0.36, 0.4, 0.3]} cor={PAPEL} b={0.5} /><mesh position={[0, 0.56, 0]}><coneGeometry args={[0.2, 0.36, 4]} /><Mt cor="#C9CDD4" b={0.5} /></mesh><Cb p={[0, 0.13, 0.16]} a={[0.12, 0.24, 0.02]} cor="#262C38" b={0.2} /></group> : null}
            {pula(c.a_jogo) > 0.03 ? <Bl p={[-0.56, 0.86 + 0.24 + 0.5 * (1 - pula(c.a_jogo)), 0]} r={0.22} cor={PAPEL} b={0.7} /> : null}
            {pula(c.a_lixo) > 0.03 ? <group position={[0, 0.86, 0]} scale={[1, pula(c.a_lixo), 1]}><Bl p={[0, 0.2, 0]} r={0.21} cor="#262C38" b={0.3} /><Cb p={[0, 0.43, 0]} a={[0.12, 0.12, 0.12]} cor="#8E9096" b={0.3} /></group> : null}
          </Sem7></group>
          <Boneco pos={[0.72, 0.08, -0.62]} rot={-0.4} escala={1.02} surge={1} acende={0.5} mat="aceso" pose="aponta" />
          <Boneco pos={[1.35, 0.08, -0.7]} rot={-0.5} escala={0.98} surge={1} gravata={false} acende={0.5} mat="argila" pose="pe" />
        </> : null}
        {t > iR && t < iE ? <>
          <Instituicao pos={[-0.65, 0.08, -0.45]} escala={0.95} surge={1} acende={0.6} />
          <group position={[1.25, 0.08, 0.35]} scale={[1, 0.15 + 0.85 * pula(c.a_prefeitura), 1]}><Cb p={[0, 0.85, 0]} a={[0.98, 1.5, 0.07]} cor={PAPEL} b={0.6} />{[0, 1, 2, 3].map((i) => { const on = pula(c.a_prefeitura + 0.5 + i * 0.3) > 0.5; return <group key={i}><Cb p={[-0.34, 1.36 - i * 0.32, 0.05]} a={[0.13, 0.13, 0.03]} cor={on ? A.hex : "#8E9096"} b={on ? 0.9 : 0.25} /><Cb p={[0.1, 1.36 - i * 0.32, 0.05]} a={[0.56, 0.08, 0.02]} cor="#8E9096" b={0.25} /></group>; })}</group>
        </> : null}
        {t > iE && t < iD ? <>
          <group position={[-0.95, 0.08, -0.35]}><Anu n={(t > c.a_anuncio - 0.1 ? 1 : 0) + (t > c.a_tres - 1.9 ? 1 : 0) + (t > c.a_tres - 0.3 ? 1 : 0)} e={1.08} /></group>
          <group position={[0.75, 0.08, 0.1]} scale={[1.15, 1.15, 1.15]}><Brr /></group>
          <Boneco pos={[0.0 - 1.5 * vai, 0.08, 0.95]} rot={vai > 0.02 ? -1.3 : 0.4} escala={0.78} surge={vai > 0.98 ? 0 : 1} gravata={false} acende={0.4} mat="grafite" pose="pe" />
          {pula(c.a_foge + 0.9) > 0.03 ? <Boneco pos={[1.55, 0.08, 0.75]} rot={-0.6} escala={0.88} surge={pula(c.a_foge + 0.9)} gravata={false} acende={0.6} mat="aceso" pose={t > c.a_pastel - 0.4 ? "bracos" : "pe"} /> : null}
        </> : null}
        {t > iD ? <>
          <Rua z={0.35} />
          <Casa pos={[-0.95, 0.08, -0.65]} escala={1.15} surge={1} acende={1} mat="aceso" />
          <group position={[0.35, 0.08, -0.35]} scale={[1.05, 1.05, 1.05]}><Brr /></group><group position={[1.35, 0.08, -0.35]} scale={[1.05, 1.05, 1.05]}><Brr /></group>
          <group position={[0, 0.08, 1.05]}><Sem7 on={(i) => prog(t, c.d_semana - 0.5 + i * 0.09, 0.15)} /></group>
        </> : null}
        <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.8} p={0.5} verde={t > iE ? 0.6 : 0} />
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
  const T: V3 = [0.0, 2.7, -0.4];
  return [
    { id: "a1", pos: T, texto: "TODA TERÇA", tom: "neutra", p: ate(0.3, c.h_rua + 0.3) },
    { id: "a2", pos: T, texto: "SUMIU", tom: "alerta", p: ate(c.h_rua + 0.8, c.t_barraca - 1.9) },
    { id: "b1", pos: T, texto: "NA PORTA DA GARAGEM", tom: "alerta", p: ate(c.t_barraca, c.p_carro - 1.0) },
    { id: "p1", pos: T, texto: "O CARRO NÃO SAI", tom: "alerta", p: ate(c.p_carro - 0.1, c.p_caminhao - 0.6) },
    { id: "p2", pos: T, texto: "A MUDANÇA NÃO ENTRA", tom: "alerta", p: ate(c.p_caminhao - 0.1, c.p_sabado - 1.4) },
    { id: "p3", pos: T, texto: "VISITA NO SÁBADO", tom: "neutra", p: ate(c.p_sabado - 0.5, c.v_muda - 0.6) },
    { id: "v1", pos: T, texto: "MUDA TODO DIA", tom: "neutra", p: ate(c.v_muda - 0.1, c.v_um - 0.9) },
    { id: "v2", pos: T, texto: "SÓ O SÁBADO", tom: "alerta", p: ate(c.v_um - 0.45, c.a_semana - 0.9) },
    { id: "d1", pos: T, texto: "QUEM MORA SABE", tom: "neutra", p: ate(c.a_mora - 0.3, c.a_terca - 0.7) },
    { id: "d2", pos: T, texto: "FEIRA NA TERÇA?", tom: "acento", p: ate(c.a_terca - 0.2, c.a_culto - 0.4) },
    { id: "d3", pos: T, texto: "CULTO? JOGO?", tom: "acento", p: ate(c.a_culto + 0.05, c.a_lixo - 0.9) },
    { id: "d4", pos: T, texto: "DIA DO LIXO?", tom: "acento", p: ate(c.a_lixo - 0.4, c.a_prefeitura - 1.4) },
    { id: "d5", pos: T, texto: "TEM A LISTA DAS RUAS", tom: "acento", p: ate(c.a_prefeitura - 0.1, c.a_anuncio - 1.4) },
    { id: "d6", pos: T, texto: "FEIRA ÀS TERÇAS", tom: "acento", p: ate(c.a_anuncio + 0.6, c.a_tres - 1.9) },
    { id: "d7", pos: T, texto: "CARRO DEPOIS DAS 3", tom: "neutra", p: ate(c.a_tres - 1.4, c.a_foge - 0.7) },
    { id: "d8", pos: T, texto: "TEM QUEM FUJA", tom: "neutra", p: ate(c.a_foge - 0.2, c.a_foge + 1.0) },
    { id: "d9", pos: T, texto: "E QUEM QUEIRA PASTEL", tom: "acento", p: ate(c.a_foge + 1.45, c.d_casa - 0.9) },
    { id: "e1", pos: T, texto: "CASA + SEMANA DA RUA", tom: "acento", p: ate(c.d_casa - 0.1, c.cta_quer - 0.2) },
  ];
};
