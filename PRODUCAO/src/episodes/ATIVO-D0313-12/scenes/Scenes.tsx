import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, Casa, ConeLuz, Instituicao, ModulosSistema, Poeira, Predio,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0313-12 — "E se o comprador for de outro país?" (grade 13/03/2027 · 12h · E SE…? · Maquete 3D).
 * Boneco com mala e globo → na cidade ele pode comprar → cadastro pedido de longe → sítio com cerca e régua, linha de fronteira → cidade ou campo, cadastro, casal e folha traduzida, moedas passando pelo banco, procuração e advogado → passaporte e porta com o papel que falta.
 * Hipótese ilustrativa. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "explicacao", chip: "HIPÓTESE", titulo: <>De outro <G>país</G></> },
  { de: ini(tl, "pode") + 0.1, atm: "solucao", chip: "NA CIDADE", titulo: <>Ele <G>pode</G></> },
  { de: ini(tl, "cadastro") + 0.1, atm: "neutra", chip: "PRIMEIRO PASSO", titulo: <>Precisa de <G>CPF</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "tensao", chip: "NO CAMPO", titulo: <>A conversa <G>muda</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "PERGUNTE", titulo: <>Cidade ou <G>campo?</G></> },
  { de: c.a_casado - 0.45, atm: "dilema", chip: "PERGUNTE", titulo: <>É <G>casado?</G></> },
  { de: c.a_dinheiro - 1.3, atm: "explicacao", chip: "PERGUNTE", titulo: <>E o <G>dinheiro?</G></> },
  { de: c.a_procuracao - 2.4, atm: "solucao", chip: "SE NÃO VIER", titulo: <>Alguém <G>assina</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "dilema", chip: "NO FIM", titulo: <>O papel <G>que falta</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d: number, ay: number): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, ay + 0.46 * d, d], alvo: [x, ay, 0] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 11.7, 1.3), fov: 40 },
  { t: c.h_pais, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_brasileiro, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_comprar, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_apartamento, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_aqui, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_cpf, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_internet, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_sitio, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_limite, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_fronteira, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_campo, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_casado, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_traducao, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_dinheiro, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_cambio, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_procuracao, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_advogado, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_passaporte, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_papel, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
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
/** Mala de viagem (0,55 × 0,5). */
const Mla: React.FC<{ cor?: string }> = ({ cor = A.hex }) => <group><Cb p={[0, 0.27, 0]} a={[0.56, 0.46, 0.24]} cor={cor} b={0.8} /><Cb p={[-0.1, 0.56, 0]} a={[0.04, 0.14, 0.05]} cor="#8E9096" b={0.3} /><Cb p={[0.1, 0.56, 0]} a={[0.04, 0.14, 0.05]} cor="#8E9096" b={0.3} /><Cb p={[0, 0.63, 0]} a={[0.24, 0.04, 0.05]} cor="#8E9096" b={0.3} /></group>;
/** Globo num pé (diâmetro 1,3): `g` gira; `on` acende os meridianos. */
export const Glb: React.FC<{ g: number; on?: number }> = ({ g, on = 1 }) => <group><mesh position={[0, 0.05, 0]}><cylinderGeometry args={[0.36, 0.42, 0.1, 30]} /><Mt cor="#8E9096" b={0.3} /></mesh><Cb p={[0, 0.2, 0]} a={[0.1, 0.3, 0.1]} cor="#8E9096" b={0.3} /><group position={[0, 0.98, 0]} rotation={[0.25, g, 0.3]}><mesh><sphereGeometry args={[0.62, 36, 24]} /><Mt cor="#C9CDD4" b={0.35} /></mesh>{[0, 1, 2].map((i) => <mesh key={i} rotation={[0, (i * Math.PI) / 3, 0]}><torusGeometry args={[0.635, 0.018, 10, 60]} /><Mt cor={on > 0.5 ? A.hex : "#8E9096"} b={0.3 + 0.7 * on} /></mesh>)}{[-0.3, 0, 0.3].map((h) => <mesh key={h} position={[0, h, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[Math.sqrt(0.635 * 0.635 - h * h), 0.018, 10, 60]} /><Mt cor={on > 0.5 ? A.hex : "#8E9096"} b={0.3 + 0.7 * on} /></mesh>)}</group></group>;
/** Cartão de cadastro em pé (1,5 × 0,95): `on` acende os números. */
const Crd: React.FC<{ on: number }> = ({ on }) => <group><Cb p={[0, 0.5, 0]} a={[1.5, 0.95, 0.06]} cor={PAPEL} b={0.55} /><Cb p={[0, 0.88, 0.04]} a={[1.5, 0.2, 0.03]} cor={on > 0.5 ? A.hex : "#8E9096"} b={0.2 + 0.7 * on} /><Cb p={[-0.5, 0.45, 0.04]} a={[0.32, 0.4, 0.03]} cor="#8E9096" b={0.3} />{[0, 1, 2, 3].map((i) => <Cb key={i} p={[-0.12 + i * 0.22, 0.55, 0.045]} a={[0.16, 0.14, 0.03]} cor={on * 4 > i ? A.hex : "#C9CDD4"} b={on * 4 > i ? 0.9 : 0.2} />)}<Cb p={[0.2, 0.28, 0.04]} a={[0.82, 0.07, 0.02]} cor="#8E9096" b={0.2} /></group>;
/** Folha em pé (0,85 × 1,15): `k` cor do cabeçalho; `as` 0–1 assina. */
const Flh: React.FC<{ k?: string; as?: number }> = ({ k = "#8E9096", as = 0 }) => <group><Cb p={[0, 0.6, 0]} a={[0.85, 1.15, 0.06]} cor={PAPEL} b={0.55} /><Cb p={[0, 1.06, 0.04]} a={[0.85, 0.22, 0.03]} cor={k} b={k === "#8E9096" ? 0.2 : 0.9} />{[0.82, 0.68, 0.54].map((y) => <Cb key={y} p={[0, y, 0.04]} a={[0.6, 0.05, 0.02]} cor="#8E9096" b={0.2} />)}{as > 0.03 ? <Cb p={[-0.3 + 0.3 * as, 0.24, 0.05]} a={[0.6 * as, 0.08, 0.03]} cor={A.hex} b={1} /> : null}</group>;
/** Cerca de sítio com `n` mourões ao longo de x. */
const Crc: React.FC<{ n: number; l: number; cor?: string }> = ({ n, l, cor = PAPEL }) => <group>{Array.from({ length: n }, (_, i) => <Cb key={i} p={[-l / 2 + (i * l) / (n - 1), 0.2, 0]} a={[0.07, 0.4, 0.07]} cor={cor} b={0.5} />)}<Cb p={[0, 0.15, 0]} a={[l, 0.04, 0.04]} cor={cor} b={0.5} /><Cb p={[0, 0.3, 0]} a={[l, 0.04, 0.04]} cor={cor} b={0.5} /></group>;
/** Moeda deitada. */
const Moe: React.FC<{ cor?: string }> = ({ cor = A.hex }) => <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.2, 0.2, 0.08, 30]} /><Mt cor={cor} b={0.9} /></mesh>;
/** Passaporte em pé (0,8 × 1,1). */
export const Psp: React.FC<{ on: number }> = ({ on }) => <group><Cb p={[0, 0.56, 0]} a={[0.8, 1.1, 0.12]} cor={on > 0.5 ? A.hex : "#8E9096"} b={0.2 + 0.7 * on} /><mesh position={[0, 0.68, 0.075]}><torusGeometry args={[0.2, 0.035, 12, 40]} /><Mt cor={PAPEL} b={0.7} /></mesh><Cb p={[0, 0.68, 0.075]} a={[0.4, 0.04, 0.03]} cor={PAPEL} b={0.7} /><Cb p={[0, 0.68, 0.075]} a={[0.04, 0.4, 0.03]} cor={PAPEL} b={0.7} /><Cb p={[0, 0.25, 0.07]} a={[0.44, 0.07, 0.02]} cor={PAPEL} b={0.7} /></group>;
/** Porta com batente (1,1 × 1,75): `ab` 0–1 abre; `x` 0–1 tranca em coral. */
const Prt: React.FC<{ ab: number; x: number }> = ({ ab, x }) => <group>{[-0.55, 0.55].map((k) => <Cb key={k} p={[k, 0.85, 0]} a={[0.12, 1.7, 0.2]} cor="#C9CDD4" b={0.4} />)}<Cb p={[0, 1.74, 0]} a={[1.22, 0.12, 0.2]} cor="#C9CDD4" b={0.4} /><Cb p={[0, 0.84, -0.1]} a={[0.98, 1.62, 0.03]} cor={A.hex} b={0.9 * ab} /><group position={[-0.49, 0, 0.03]} rotation={[0, -1.15 * ab, 0]}><Cb p={[0.49, 0.84, 0]} a={[0.98, 1.62, 0.07]} cor={x > 0.5 ? AL : "#8E9096"} b={0.25 + 0.55 * x} /><mesh position={[0.85, 0.82, 0.07]}><sphereGeometry args={[0.06, 16, 12]} /><Mt cor={PAPEL} b={0.8} /></mesh></group></group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iP = ini(tl, "pode") - 0.05, iC = ini(tl, "cadastro") - 0.05, iV = ini(tl, "virada") - 0.05, iA = ini(tl, "acao") - 0.05, iM = c.a_casado - 0.5, iD = c.a_dinheiro - 1.35, iR = c.a_procuracao - 2.45, iF = ini(tl, "desfecho") - 0.05;
  const pula = (k: number) => prog(t, k - 0.35, 0.35, ease.out);
  const vem = prog(t, 0.1, 1.6, ease.out), anda = prog(t, iD + 0.4, Math.max(1.2, c.a_cambio - iD + 0.2), ease.linear), trad = pula(c.a_traducao);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0]} a={[4.0, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {t < iP ? <>
          <group position={[-0.95, 0.08, -0.2]} scale={1.2}><Glb g={t * 0.5} on={pula(c.h_pais)} /></group>
          <Boneco pos={[0.1 + 0.6 * vem, 0.08, 0.35]} rot={0.3} escala={1.2} surge={1} gravata={false} acende={0.4 + 0.3 * pula(c.h_brasileiro)} mat="argila" />
          <group position={[0.75 + 0.6 * vem, 0.08, 0.6]}><Mla /></group>
        </> : null}
        {t > iP && t < iC ? <>
          <Casa pos={[-1.15, 0.08, -0.5]} escala={1.0} surge={1} acende={0.2 + 0.7 * pula(c.t_comprar)} mat="argila" duasAguas />
          <Predio pos={[1.05, 0.08, -0.5]} andares={3} escala={0.95} surge={1} acende={0.1 + 0.8 * pula(c.t_apartamento)} />
          <Boneco pos={[-0.05, 0.08, 0.65]} escala={1.0} surge={1} gravata={false} acende={0.5} mat="argila" pose={t > c.t_comprar ? "bracos" : "pe"} />
          <group position={[0.55, 0.08, 0.85]} scale={0.9}><Mla /></group>
        </> : null}
        {t > iC && t < iV ? <>
          <group position={[0.55, 0.08, -0.05]} scale={1.35}><Crd on={pula(c.p_cpf + 0.1)} /></group>
          <group position={[-1.35, 0.08, 0.1]} scale={0.8}><Glb g={t * 0.5} on={pula(c.p_internet)} /></group>
          {t > c.p_internet - 0.7 ? [0, 1, 2, 3].map((i) => { const k = (t * 0.7 + i / 4) % 1; return <mesh key={i} position={[-1.0 + 1.2 * k, 1.25 + 0.35 * Math.sin(k * Math.PI), 0.5]}><sphereGeometry args={[0.06, 14, 10]} /><Mt cor={A.hex} b={1} /></mesh>; }) : null}
        </> : null}
        {t > iV && t < iA ? <>
          <Casa pos={[-1.1, 0.08, -0.65]} escala={0.75} surge={1} acende={0.4} mat="argila" duasAguas />
          {[0, 1, 2, 3].map((i) => <Cb key={i} p={[0.55, 0.12, -0.85 + i * 0.32]} a={[2.0, 0.09, 0.14]} cor="#8E9096" b={0.25} />)}
          <group position={[0, 0.08, 0.55]}><Crc n={9} l={3.5} /></group>
          {pula(c.v_limite) > 0.03 ? <group position={[0, 0.24, 0.95]}><Cb p={[0, 0, 0]} a={[3.5 * pula(c.v_limite), 0.14, 0.26]} cor={AL} b={0.8} />{Array.from({ length: 11 }, (_, i) => pula(c.v_limite) > 0.9 ? <Cb key={i} p={[-1.65 + i * 0.33, 0.08, -0.05]} a={[0.03, 0.03, i % 2 ? 0.1 : 0.17]} cor={PAPEL} b={0.6} /> : null)}</group> : null}
          {pula(c.v_fronteira) > 0.03 ? <group position={[1.75, 0.08, 0]} scale={[1, pula(c.v_fronteira), 1]}>{[0, 1, 2, 3, 4].map((i) => <Cb key={i} p={[0, 0.06, -1.1 + i * 0.52]} a={[0.12, 0.08, 0.32]} cor={AL} b={0.95} />)}<Cb p={[0, 0.75, -0.6]} a={[0.08, 1.5, 0.08]} cor="#8E9096" b={0.3} /><Cb p={[-0.32, 1.3, -0.6]} a={[0.62, 0.36, 0.05]} cor={AL} b={0.9} /></group> : null}
          <Boneco pos={[-0.35, 0.08, -0.1]} escala={0.72} surge={1} gravata={false} acende={0.5} mat="argila" />
        </> : null}
        {t > iA && t < iM ? <>
          <Cb p={[-1.0, 0.1, 0]} a={[1.8, 0.05, 2.4]} cor={A.hex} b={0.35} /><Cb p={[1.0, 0.1, 0]} a={[1.8, 0.05, 2.4]} cor="#8E9096" b={0.15 + 0.35 * pula(c.a_campo)} />
          <Predio pos={[-1.0, 0.12, -0.4]} andares={3} escala={0.8} surge={1} acende={0.7} />
          <Casa pos={[1.0, 0.12, -0.45]} escala={0.8} surge={1} acende={0.2 + 0.6 * pula(c.a_campo)} mat="argila" duasAguas /><group position={[1.0, 0.12, 0.25]}><Crc n={5} l={1.5} /></group>
          {pula(c.a_campo + 0.95) > 0.03 ? <group position={[0, 0.12, 0.85]} scale={0.95 * pula(c.a_campo + 0.95)}><Crd on={1} /></group> : null}
        </> : null}
        {t > iM && t < iD ? <>
          <Boneco pos={[-1.45, 0.08, 0.1]} rot={0.25} escala={1.0} surge={1} gravata={false} acende={0.5} mat="argila" /><Boneco pos={[-0.85, 0.08, 0.1]} rot={-0.25} escala={1.0} surge={1} gravata={false} acende={0.6} mat="aceso" />
          <group position={[0.35, 0.08, 0.1]} scale={1.05}><Flh /></group>
          <group position={[0.35 + 1.05 * trad, 0.08, 0.1 + 0.02 * trad]} scale={1.05}>{trad > 0.03 ? <Flh k={A.hex} as={trad} /> : null}</group>
        </> : null}
        {t > iD && t < iR ? <>
          <Instituicao pos={[0, 0.08, -0.55]} escala={0.95} surge={1} acende={0.2 + 0.7 * pula(c.a_cambio)} />
          {[0, 1, 2, 3].map((i) => { const k = Math.max(0, Math.min(1, anda * 1.6 - i * 0.2)); return <group key={i} position={[-1.7 + 3.0 * k, 0.32 + 0.35 * Math.sin(k * Math.PI), 0.75]}><Moe cor={k > 0.5 ? A.hex : "#C9CDD4"} /></group>; })}
          {pula(c.a_cambio + 0.9) > 0.03 ? <group position={[1.35, 0.08, 0.9]} scale={0.75 * pula(c.a_cambio + 0.9)}><Flh k={A.hex} as={1} /></group> : null}
        </> : null}
        {t > iR && t < iF ? <>
          <group position={[-1.45, 0.08, -0.4]} scale={0.75}><Glb g={t * 0.5} on={0.2} /></group>
          <group position={[0.1, 0.08, -0.1]} scale={1.15}><Flh k={A.hex} as={pula(c.a_procuracao)} /></group>
          <Boneco pos={[-0.7, 0.08, 0.5]} rot={0.8} escala={1.0} surge={1} acende={0.6} mat="aceso" pose="aponta" />
          {pula(c.a_advogado) > 0.03 ? <Boneco pos={[1.2, 0.08, 0.4]} rot={-0.6} escala={1.05 * pula(c.a_advogado)} surge={1} acende={0.5} mat="grafite" /> : null}
        </> : null}
        {t > iF ? <>
          <group position={[-1.1, 0.08, 0.25]} scale={1.2}><Psp on={pula(c.d_passaporte)} /></group>
          <group position={[0.85, 0.08, -0.25]} scale={1.05}><Prt ab={pula(c.d_passaporte + 0.5) * (1 - pula(c.d_papel + 0.35))} x={pula(c.d_papel + 0.45)} /></group>
          {pula(c.d_papel) > 0.03 ? <group position={[0.05, 0.13, 0.95]} rotation={[-0.6, 0, 0]}>{[[0, 0.3, 0.6, 0.05], [0, -0.3, 0.6, 0.05], [-0.3, 0, 0.05, 0.65], [0.3, 0, 0.05, 0.65]].map(([x, y, a, b], i) => <Cb key={i} p={[x, y + 0.35, 0]} a={[a, b, 0.05]} cor={AL} b={0.95} />)}</group> : null}
        </> : null}
        <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.8} p={0.5} verde={(t > iP && t < iC) || (t > iR && t < iF) ? 0.5 : 0} />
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
    { id: "a1", pos: T, texto: "MORA EM OUTRO PAÍS", tom: "neutra", p: ate(0.2, c.h_brasileiro - 0.75) },
    { id: "a2", pos: T, texto: "E NÃO É BRASILEIRO", tom: "acento", p: ate(c.h_brasileiro - 0.3, c.t_comprar - 0.85) },
    { id: "b1", pos: T, texto: "CASA E APARTAMENTO", tom: "acento", p: ate(c.t_comprar - 0.2, c.t_aqui - 1.6) },
    { id: "b2", pos: T, texto: "NEM PRECISA MORAR AQUI", tom: "neutra", p: ate(c.t_aqui - 1.1, c.p_cpf - 0.95) },
    { id: "p1", pos: T, texto: "O PRIMEIRO PAPEL", tom: "neutra", p: ate(c.p_cpf - 0.2, c.p_internet - 1.0) },
    { id: "p2", pos: T, texto: "PEDIDO PELA INTERNET", tom: "acento", p: ate(c.p_internet - 0.5, c.v_sitio - 0.95) },
    { id: "v0", pos: T, texto: "TERRA RURAL", tom: "neutra", p: ate(c.v_sitio - 0.1, c.v_limite - 0.8) },
    { id: "v1", pos: T, texto: "LIMITE DE TAMANHO", tom: "alerta", p: ate(c.v_limite - 0.3, c.v_fronteira - 1.0) },
    { id: "v2", pos: T, texto: "FRONTEIRA TAMBÉM", tom: "alerta", p: ate(c.v_fronteira - 0.5, c.a_campo - 3.5) },
    { id: "d1", pos: T, texto: "ANTES DE MANDAR FOTO", tom: "neutra", p: ate(c.a_campo - 2.9, c.a_campo + 0.3) },
    { id: "d2", pos: T, texto: "JÁ TEM CPF?", tom: "acento", p: ate(c.a_campo + 0.6, c.a_casado - 0.6) },
    { id: "d3", pos: T, texto: "PAPÉIS DO CASAMENTO", tom: "neutra", p: ate(c.a_casado - 0.1, c.a_traducao - 0.8) },
    { id: "d4", pos: T, texto: "TRADUÇÃO OFICIAL", tom: "acento", p: ate(c.a_traducao - 0.3, c.a_dinheiro - 1.45) },
    { id: "d5", pos: T, texto: "DE ONDE ELE VEM?", tom: "neutra", p: ate(c.a_dinheiro - 0.9, c.a_cambio - 0.9) },
    { id: "d6", pos: T, texto: "REGISTRO DE CÂMBIO", tom: "acento", p: ate(c.a_cambio - 0.4, c.a_procuracao - 2.55) },
    { id: "d7", pos: T, texto: "COM PROCURAÇÃO", tom: "acento", p: ate(c.a_procuracao - 0.6, c.a_advogado - 0.8) },
    { id: "d8", pos: T, texto: "CHAME UM ADVOGADO", tom: "neutra", p: ate(c.a_advogado - 0.3, c.d_passaporte - 0.85) },
    { id: "e1", pos: T, texto: "O PASSAPORTE NÃO FECHA", tom: "acento", p: ate(c.d_passaporte - 0.1, c.d_papel - 0.8) },
    { id: "e2", pos: T, texto: "O PAPEL QUE FALTA, FECHA", tom: "alerta", p: ate(c.d_papel - 0.3, c.cta_quer - 0.1) },
  ];
};
