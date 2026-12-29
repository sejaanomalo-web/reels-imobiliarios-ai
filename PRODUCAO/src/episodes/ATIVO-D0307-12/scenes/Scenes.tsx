import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, Casa, ConeLuz, ModulosSistema, Poeira, Predio,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0307-12 — "E se o lucro da venda tivesse um cronômetro?" (grade 07/03/2027 · 12h · E SE…? · Maquete 3D).
 * Prédio, moedas e cronômetro → vendeu e guardou → imposto e a saída de 180 dias → conta desde o contrato → calendário → busca → contador → regras → parte do dinheiro → faltam 60 dias → ligação → a calma e o preço.
 * Hipótese ilustrativa. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>Lucro com <G>prazo?</G></> },
  { de: ini(tl, "vendeu") + 0.1, atm: "neutra", chip: "VENDEU BEM", titulo: <>E foi <G>sem pressa</G></> },
  { de: ini(tl, "imposto") + 0.1, atm: "tensao", chip: "SOBRE O LUCRO", titulo: <>Pode ter <G>imposto</G></> },
  { de: c.p_outro - 1.6, atm: "solucao", chip: "A SAÍDA", titulo: <>Comprar <G>outro imóvel</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dados", chip: "O PRAZO", titulo: <>Começa <G>quando?</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "NO DIA DA VENDA", titulo: <>Marque <G>o último dia</G></> },
  { de: c.a_busca - 0.5, atm: "explicacao", chip: "NA MESMA SEMANA", titulo: <>Comece <G>a busca</G></> },
  { de: c.a_contador - 1.2, atm: "neutra", chip: "TEM REGRA", titulo: <>Leve ao <G>contador</G></> },
  { de: c.a_parte - 1.2, atm: "dados", chip: "SÓ UMA PARTE?", titulo: <>Conta <G>só a parte</G></> },
  { de: c.a_sessenta - 0.75, atm: "tensao", chip: "FALTAM 60 DIAS", titulo: <>Nada <G>de casa?</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "dilema", chip: "COM CALMA", titulo: <>Pode <G>ter preço</G></> },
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
  { t: c.h_lucro, ...est(-0.08, 11.7, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_cronometro, ...est(0.08, 11.5, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_vendeu, ...est(0, 11.9, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_dinheiro, ...est(-0.08, 11.7, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_pressa, ...est(0.08, 11.5, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_imposto, ...est(0, 11.9, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_outro, ...est(-0.08, 11.7, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_oitenta, ...est(0.08, 11.5, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_contrato, ...est(0, 11.9, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_mudanca, ...est(-0.08, 11.7, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_calendario, ...est(0.08, 11.5, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_busca, ...est(0, 11.9, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_contador, ...est(-0.08, 11.7, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_residencial, ...est(0.08, 11.5, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_cinco, ...est(0, 11.9, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_parte, ...est(-0.08, 11.7, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_sessenta, ...est(0.08, 11.5, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_ligue, ...est(0, 11.9, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_calma, ...est(-0.08, 11.7, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_preco, ...est(0.08, 11.5, 1.3), fov: 40, e: ease.inOut },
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
/** Cronômetro de frente (raio 0,8): `g` 0–1 a volta usada, `cor` da faixa. */
export const Crn: React.FC<{ g: number; cor?: string }> = ({ g, cor = A.hex }) => { const a = Math.PI * 2 * Math.min(0.999, Math.max(0.001, g)); return <group><mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.8, 0.8, 0.16, 56]} /><Mt cor="#8E9096" b={0.3} /></mesh><mesh position={[0, 0, 0.05]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.69, 0.69, 0.1, 56]} /><Mt cor={PAPEL} b={0.55} /></mesh><mesh position={[0, 0, 0.112]}><ringGeometry args={[0.45, 0.64, 56, 1, Math.PI / 2 - a, a]} /><Mt cor={cor} b={0.95} /></mesh>{Array.from({ length: 12 }, (_, i) => <Cb key={i} p={[Math.sin((i * Math.PI) / 6) * 0.57, Math.cos((i * Math.PI) / 6) * 0.57, 0.12]} a={[0.035, 0.12, 0.02]} r={[0, 0, -(i * Math.PI) / 6]} cor="#262C38" b={0.1} />)}<Cb p={[Math.sin(a) * 0.2, Math.cos(a) * 0.2, 0.15]} a={[0.07, 0.5, 0.04]} r={[0, 0, -a]} cor="#262C38" b={0.1} /><Cb p={[0, 0.9, 0]} a={[0.2, 0.18, 0.14]} cor={cor} b={0.8} /><Cb p={[0.62, 0.68, 0]} a={[0.16, 0.14, 0.12]} r={[0, 0, -0.75]} cor="#8E9096" b={0.3} /></group>; };
/** Pilha de moedas: `n` inteiras (pode ser fração), as `al` de cima em coral. */
export const Moe: React.FC<{ n: number; al?: number; cor?: string; t?: number }> = ({ n, al = 0, cor = A.hex, t = 7 }) => <group>{Array.from({ length: t }, (_, i) => n > i ? <mesh key={i} position={[0.03 * Math.sin(i * 2.2), 0.09 + i * 0.17, 0]}><cylinderGeometry args={[0.36, 0.36, 0.145, 36]} /><Mt cor={i >= t - al ? AL : cor} b={0.75} /></mesh> : null)}</group>;
/** Papel de contrato em pé (1,1 × 1,5). */
const Ppc: React.FC<{ on: number }> = ({ on }) => <group><Cb p={[0, 0.78, 0]} a={[1.1, 1.5, 0.08]} cor={PAPEL} b={0.55} /><Cb p={[0, 1.4, 0.05]} a={[1.1, 0.26, 0.03]} cor={on > 0.5 ? A.hex : "#8E9096"} b={on > 0.5 ? 0.9 : 0.2} />{[1.1, 0.92, 0.74].map((y, i) => <Cb key={y} p={[i > 1 ? -0.16 : 0, y, 0.05]} a={[i > 1 ? 0.5 : 0.82, 0.07, 0.02]} cor="#8E9096" b={0.2} />)}<Cb p={[0.12, 0.34, 0.05]} a={[0.62, 0.1, 0.03]} cor={on > 0.5 ? A.hex : "#8E9096"} b={on > 0.5 ? 0.9 : 0.2} /></group>;
/** Calendário em pé (2,2 × 1,8): `p` 0–1 percorre os dias; o último acende. */
const Cld: React.FC<{ p: number }> = ({ p }) => <group><Cb p={[0, 1.0, 0]} a={[2.3, 1.85, 0.1]} cor={PAPEL} b={0.5} /><Cb p={[0, 1.78, 0.06]} a={[2.3, 0.3, 0.04]} cor="#59606E" b={0.2} />{Array.from({ length: 18 }, (_, i) => { const u = i === 17; return <Cb key={i} p={[-0.9 + (i % 6) * 0.36, 1.36 - Math.floor(i / 6) * 0.42, 0.07]} a={[0.27, 0.3, 0.04]} cor={u && p > 0.95 ? A.hex : i / 17 < p ? "#59606E" : "#C9CDD4"} b={u && p > 0.95 ? 1 : 0.25} />; })}</group>;
/** Visto em V (~0,7) e xis (~0,7). */
const Vst: React.FC<{ cor?: string }> = ({ cor = A.hex }) => <group><Cb p={[-0.19, -0.125, 0]} a={[0.42, 0.13, 0.1]} r={[0, 0, -0.849]} cor={cor} b={0.95} /><Cb p={[0.135, 0.025, 0]} a={[0.78, 0.13, 0.1]} r={[0, 0, 0.907]} cor={cor} b={0.95} /></group>;
const Xis: React.FC = () => <group><Cb p={[0, 0, 0]} a={[0.86, 0.15, 0.1]} r={[0, 0, 0.785]} cor={AL} b={0.95} /><Cb p={[0, 0, 0]} a={[0.86, 0.15, 0.1]} r={[0, 0, -0.785]} cor={AL} b={0.95} /></group>;
/** Celular em pé (0,75 × 1,4) com chamada. */
const Tel: React.FC<{ on: number }> = ({ on }) => <group><Cb p={[0, 0.75, 0]} a={[0.8, 1.45, 0.12]} cor="#C9CDD4" b={0.4} /><Cb p={[0, 0.8, 0.065]} a={[0.66, 1.16, 0.02]} cor="#262C38" b={0.1} /><mesh position={[0, 1.02, 0.09]}><sphereGeometry args={[0.15, 22, 16]} /><Mt cor={PAPEL} b={0.6} /></mesh><Cb p={[0, 0.48, 0.09]} a={[0.42, 0.18, 0.04]} cor={on > 0.5 ? A.hex : "#8E9096"} b={on > 0.5 ? 1 : 0.2} /></group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iV = ini(tl, "vendeu") - 0.1, iI = ini(tl, "imposto") - 0.1, iP = ini(tl, "virada") - 0.1, iA = ini(tl, "acao") - 0.05, iB = c.a_busca - 0.55, iC = c.a_contador - 1.2, iR = c.a_residencial - 0.9, iT = c.a_parte - 1.2, iS = c.a_sessenta - 0.8, iE = ini(tl, "desfecho") - 0.05;
  const pula = (k: number) => prog(t, k - 0.35, 0.35, ease.out);
  const cro = pula(c.h_cronometro), out = pula(c.p_outro), mud = pula(c.v_mudanca), lig = pula(c.a_ligue), pre = pula(c.d_preco);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0.1]} a={[4.0, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {t < iV ? <>
          <Predio pos={[-1.2, 0.08, -0.45]} andares={5} escala={0.85} surge={1} acende={0.6} />
          <group position={[0, 0.08, 0.45]}><Moe n={2 + 5 * prog(t, 0.15, 0.8)} /></group>
          {cro > 0.03 ? <group position={[1.2, 1.05, 0.2]} scale={[cro, cro, 1]}><Crn g={0.08 + 0.05 * (t - c.h_cronometro)} cor={AL} /></group> : null}
        </> : null}
        {t > iV && t < iI ? <>
          <Predio pos={[-1.3, 0.08, -0.5]} andares={5} escala={0.85} surge={1} acende={0.2} />
          <group position={[-0.35, 0.08, 0.4]}><Moe n={1 + 6 * prog(t, c.t_vendeu - 0.3, 0.9)} /></group>
          <Boneco pos={[0.42, 0.08, 0.65]} rot={-0.4} escala={1.0} surge={1} gravata={false} acende={0.5} mat="argila" pose={t > c.t_vendeu && t < c.t_dinheiro - 0.4 ? "bracos" : "pe"} />
          {[0, 1].map((i) => { const q = pula(c.t_pressa - 1.0 + i * 0.35); return q < 0.04 ? null : <group key={i} position={[1.25 + i * 0.3, 0.08, 0.55 - i * 1.15]} scale={[0.6 * q, 0.6 * q, 0.6 * q]}><Casa pos={[0, 0, 0]} escala={1} surge={1} acende={0.3} mat="grafite" duasAguas /></group>; })}
        </> : null}
        {t > iI && t < iP ? <>
          <group position={[out > 0.03 ? -1.25 : -0.35 - 0.0, 0.08, 0.1]} scale={[1.25, 1.25, 1.25]}><Moe n={7} al={t > c.p_imposto - 0.2 && t < c.p_outro - 0.3 ? 2 : 0} /></group>
          {out < 0.03 ? <Boneco pos={[1.05, 0.08, 0.5]} rot={-0.5} escala={1.0} surge={1} gravata={false} acende={0.5} mat="argila" pose={t > c.p_imposto - 0.2 ? "bracos" : "pe"} /> : <>
            <group position={[1.0, 0.08, -0.35]} scale={[out, out, out]}><Casa pos={[0, 0, 0]} escala={1.15} surge={1} acende={0.8} mat="aceso" duasAguas /></group>
            <Cb p={[-0.25, 0.75, 0.1]} a={[0.62, 0.12, 0.12]} cor={A.hex} b={0.95} /><Cb p={[0.02, 0.86, 0.1]} a={[0.34, 0.12, 0.12]} r={[0, 0, -0.785]} cor={A.hex} b={0.95} /><Cb p={[0.02, 0.64, 0.1]} a={[0.34, 0.12, 0.12]} r={[0, 0, 0.785]} cor={A.hex} b={0.95} />
            {Array.from({ length: 18 }, (_, i) => { const on = prog(t, c.p_oitenta - 0.9, 1.3, ease.linear) > (i + 0.5) / 18; return <Cb key={i} p={[-1.7 + i * 0.2, 0.16, 1.2]} a={[0.15, 0.16, 0.24]} cor={on ? A.hex : "#8E9096"} b={on ? 0.9 : 0.15} />; })}</>}
        </> : null}
        {t > iP && t < iA ? <>
          <group position={[-1.3, 0.08, 0.2]}><Ppc on={pula(c.v_contrato)} /></group>
          <group position={[0.0, 1.1, -0.1]}><Crn g={0.01 + 0.06 * Math.max(0, t - c.v_contrato + 0.2)} /></group>
          <group position={[1.25, 0.08, 0.2]}>{[0, 1, 2].map((i) => <Cb key={i} p={[-0.3 + (i % 2) * 0.6, 0.25 + (i > 1 ? 0.5 : 0), 0]} a={[0.54, 0.46, 0.5]} cor={mud > 0.5 ? "#59606E" : "#C9CDD4"} b={0.3} />)}{mud > 0.03 ? <group position={[0, 0.5, 0.36]} scale={[1.05 * mud, 1.05 * mud, 1]}><Xis /></group> : null}</group>
        </> : null}
        {t > iA && t < iB ? <>
          <group position={[-0.3, 0.08, -0.1]}><Cld p={prog(t, c.a_calendario - 1.6, 1.5, ease.inOut)} /></group>
          <Boneco pos={[1.45, 0.08, 0.75]} rot={-0.6} escala={0.95} surge={1} acende={0.6} mat="aceso" pose="aponta" />
        </> : null}
        {t > iB && t < iC ? <>
          {[0, 1, 2].map((i) => { const on = prog(t, c.a_busca + 0.1 + i * 0.4, 0.3); return <group key={i} position={[-1.3 + i * 1.3, 0.08, -0.5]}><Casa pos={[0, 0, 0]} escala={0.88} surge={1} acende={0.2 + 0.7 * on} mat={on > 0.5 ? "aceso" : "grafite"} duasAguas /></group>; })}
          <Boneco pos={[-0.5, 0.08, 0.9]} rot={3.0} escala={0.85} surge={1} acende={0.6} mat="aceso" pose="aponta" /><Boneco pos={[0.4, 0.08, 0.9]} rot={3.2} escala={0.85} surge={1} gravata={false} acende={0.5} mat="argila" pose="pe" />
        </> : null}
        {t > iC && t < iR ? <>
          <Cb p={[0, 0.62, 0.25]} a={[1.9, 0.12, 0.9]} cor="#C9CDD4" b={0.35} />{[-0.8, 0.8].map((x) => <Cb key={x} p={[x, 0.32, 0.25]} a={[0.14, 0.5, 0.7]} cor="#8E9096" b={0.2} />)}
          <group position={[0.15, 0.68, 0.3]} scale={[0.5, 0.5, 0.5]}><Ppc on={pula(c.a_contador)} /></group><group position={[-0.55, 0.68, 0.3]} scale={[0.5, 0.5, 0.5]}><Moe n={4} t={4} /></group>
          <Boneco pos={[0.1, 0.08, -0.6]} rot={0} escala={1.12} surge={1} acende={0.5 + 0.4 * pula(c.a_contador)} mat="aceso" pose="bracos" /><Boneco pos={[-1.5, 0.08, 0.6]} rot={0.8} escala={1.0} surge={1} gravata={false} acende={0.5} mat="argila" pose="pe" />
        </> : null}
        {t > iR && t < iT ? <>
          <group position={[-1.0, 0.08, -0.25]}><Casa pos={[0, 0, 0]} escala={1.1} surge={1} acende={0.3 + 0.6 * pula(c.a_residencial)} mat="aceso" duasAguas /></group>
          <group position={[-0.75, 0.62, 0.75]} scale={[1.1 * Math.max(0.001, pula(c.a_residencial)), 1.1 * Math.max(0.001, pula(c.a_residencial)), 1]}><Vst cor={PAPEL} /></group>
          {[0, 1, 2, 3, 4].map((i) => { const q = pula(c.a_cinco - 0.5 + i * 0.12); return q < 0.04 ? null : <group key={i} position={[0.3 + (i % 3) * 0.55 + (i > 2 ? 0.27 : 0), 0.32 + (i > 2 ? 0.5 : 0), 0.35]} scale={[q, q, q]}><Cb p={[0, 0, 0]} a={[0.48, 0.44, 0.44]} cor={i === 0 ? A.hex : "#8E9096"} b={i === 0 ? 0.95 : 0.2} /></group>; })}
        </> : null}
        {t > iT && t < iS ? <>
          <group position={[-1.35, 0.08, 0.3]}><Moe n={4} t={4} /></group><group position={[-0.45, 0.08, -0.45]}><Casa pos={[0, 0, 0]} escala={0.95} surge={1} acende={0.8} mat="aceso" duasAguas /></group>
          <group position={[1.2, 0.08 + 0.25 * pula(c.a_parte), 0.3]}><Moe n={3} al={3} t={3} /></group>
          <Cb p={[0.45, 0.6, 0.2]} a={[0.07, 1.05, 1.6]} cor="#C9CDD4" b={0.3} />
        </> : null}
        {t > iS && t < iE ? <>
          <group position={[-1.15, 1.05, 0]}><Crn g={0.52 + 0.15 * prog(t, c.a_sessenta - 0.8, 0.8, ease.inOut)} cor={AL} /></group>
          {lig < 0.03 ? <group position={[0.95, 0.12, 0.2]}>{[-0.6, 0.6].map((z) => [0, 1, 2, 3].map((i) => <Cb key={`${z}${i}`} p={[-0.6 + i * 0.4, 0.05, z]} a={[0.25, 0.09, 0.09]} cor={PAPEL} b={0.7} />))}{[-0.75, 0.75].map((x) => [0, 1, 2].map((i) => <Cb key={`${x}${i}`} p={[x, 0.05, -0.38 + i * 0.38]} a={[0.09, 0.09, 0.24]} cor={PAPEL} b={0.7} />))}</group> : <group position={[1.25, 0.08, 0.2]} scale={[lig, lig, lig]}><group rotation={[0, 0, 0.04 * Math.sin(t * 22)]}><Tel on={1} /></group></group>}
          <Boneco pos={[0.3, 0.08, 0.8]} rot={lig > 0.5 ? 0.5 : 0} escala={0.98} surge={1} acende={0.6} mat="aceso" pose={lig > 0.5 ? "aponta" : "bracos"} />
        </> : null}
        {t > iE ? <>
          <group position={[-1.2, 0.08, -0.35]}><Casa pos={[0, 0, 0]} escala={1.05} surge={1} acende={0.4} mat="argila" duasAguas /></group>
          <Boneco pos={[-0.1, 0.08, 0.7]} rot={-0.2} escala={0.95} surge={1} gravata={false} acende={0.5} mat="argila" pose="pe" />
          <group position={[1.15, 1.05, -0.2]}><Crn g={0.7 + 0.29 * prog(t, c.d_calma - 0.8, 1.6, ease.linear)} cor={AL} /></group>
          {pre > 0.03 ? <group position={[0.75, 0.08, 0.95]} scale={[0.8 * pre, 0.8 * pre, 0.8 * pre]}><Moe n={2} al={2} t={2} /></group> : null}
        </> : null}
        <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.8} p={0.5} verde={t > c.p_outro - 0.4 && t < iS ? 0.5 : 0} />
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
  const T: V3 = [0.0, 2.75, -0.4];
  return [
    { id: "a1", pos: T, texto: "O LUCRO DA VENDA", tom: "neutra", p: ate(0.2, c.h_cronometro - 0.6) },
    { id: "a2", pos: T, texto: "TEM PRAZO?", tom: "alerta", p: ate(c.h_cronometro - 0.2, c.t_vendeu - 0.9) },
    { id: "b1", pos: T, texto: "VENDEU COM LUCRO", tom: "acento", p: ate(c.t_vendeu - 0.1, c.t_dinheiro - 0.8) },
    { id: "b2", pos: T, texto: "GUARDOU O DINHEIRO", tom: "neutra", p: ate(c.t_dinheiro - 0.4, c.t_pressa - 0.6) },
    { id: "b3", pos: T, texto: "SEM PRESSA", tom: "neutra", p: ate(c.t_pressa - 0.2, c.p_imposto - 1.5) },
    { id: "p1", pos: T, texto: "A PARTIR DE 15%", tom: "alerta", p: ate(c.p_imposto - 0.1, c.p_outro - 1.8) },
    { id: "p2", pos: T, texto: "OUTRO IMÓVEL, NO BRASIL", tom: "acento", p: ate(c.p_outro - 0.4, c.p_oitenta - 0.9) },
    { id: "p3", pos: T, texto: "EM ATÉ 180 DIAS", tom: "acento", p: ate(c.p_oitenta - 0.5, c.v_contrato - 1.3) },
    { id: "v1", pos: T, texto: "DESDE O CONTRATO", tom: "acento", p: ate(c.v_contrato - 0.3, c.v_mudanca - 0.6) },
    { id: "v2", pos: T, texto: "NÃO É DA MUDANÇA", tom: "alerta", p: ate(c.v_mudanca - 0.2, c.v_mudanca + 0.75) },
    { id: "d1", pos: T, texto: "O DIA 180", tom: "acento", p: ate(c.a_calendario - 0.9, c.a_busca - 0.6) },
    { id: "d2", pos: T, texto: "A PRÓXIMA CASA", tom: "acento", p: ate(c.a_busca - 0.15, c.a_contador - 1.3) },
    { id: "d3", pos: T, texto: "ELE OLHA O CASO", tom: "neutra", p: ate(c.a_contador - 0.3, c.a_residencial - 1.0) },
    { id: "d4", pos: T, texto: "SÓ RESIDENCIAL", tom: "acento", p: ate(c.a_residencial - 0.5, c.a_cinco - 0.8) },
    { id: "d5", pos: T, texto: "UMA VEZ A CADA 5 ANOS", tom: "neutra", p: ate(c.a_cinco - 0.4, c.a_parte - 1.3) },
    { id: "d6", pos: T, texto: "O RESTO PODE PAGAR", tom: "alerta", p: ate(c.a_parte - 0.3, c.a_sessenta - 0.9) },
    { id: "d7", pos: T, texto: "E NADA DE CASA?", tom: "alerta", p: ate(c.a_sessenta - 0.1, c.a_ligue - 0.5) },
    { id: "d8", pos: T, texto: "LIGUE PARA ELE", tom: "acento", p: ate(c.a_ligue - 0.15, c.a_ligue + 1.0) },
    { id: "e1", pos: T, texto: "PROCURAR COM CALMA", tom: "neutra", p: ate(c.d_calma - 1.4, c.d_preco - 0.4) },
    { id: "e2", pos: T, texto: "PODE TER PREÇO", tom: "alerta", p: ate(c.d_preco - 0.1, c.cta_quer - 0.1) },
  ];
};
