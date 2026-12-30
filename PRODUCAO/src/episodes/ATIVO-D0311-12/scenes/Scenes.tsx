import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, Casa, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0311-12 — "E se um dos quatro fosse embora?" (grade 11/03/2027 · 12h · E SE…? · Maquete 3D).
 * Quatro amigos na casa e um com a mala → quatro pilhas iguais → um some → três pilhas e um lugar vazio → a conta inteira em cima de um só → os quatro na mesma mesa → quatro nomes no contrato → quem cobre, quem entra, quem aprova → resposta escrita → a chave não basta → papel com o nome tirado → casa dividida e saída combinada.
 * Hipótese ilustrativa, valores de exemplo. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>Um <G>foi embora</G></> },
  { de: ini(tl, "conta") + 0.1, atm: "neutra", chip: "R$ 2.400 DE ALUGUEL", titulo: <>Partes <G>iguais</G></> },
  { de: ini(tl, "falta") + 0.1, atm: "dilema", chip: "NO DIA DE PAGAR", titulo: <>Ficaram <G>três</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "tensao", chip: "SE O CONTRATO NÃO DIZ", titulo: <>Tudo de <G>um só</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "ANTES DE ASSINAR", titulo: <>Os quatro <G>na mesa</G></> },
  { de: c.a_nome - 0.5, atm: "explicacao", chip: "NO CONTRATO", titulo: <>Todos os <G>nomes</G></> },
  { de: c.a_cobre - 1.6, atm: "dilema", chip: "PERGUNTE", titulo: <>Se um <G>sair</G></> },
  { de: c.a_escreva - 0.05, atm: "solucao", chip: "A RESPOSTA", titulo: <>Por <G>escrito</G></> },
  { de: c.a_chave - 1.3, atm: "dilema", chip: "QUANDO SAIR DE VERDADE", titulo: <>Só a <G>chave?</G></> },
  { de: c.a_papel - 0.75, atm: "solucao", chip: "TODOS ASSINAM", titulo: <>Tire <G>o nome</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "O COMBINADO", titulo: <>A casa <G>e a saída</G></> },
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
  { t: c.h_quatro, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_embora, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_quatrocentos, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_seiscentos, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_malas, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_tres, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_faltaram, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_tudo, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_sala, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_nome, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_cobre, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_trocar, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_escreva, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_chave, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_papel, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_casa, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_saida, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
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
/** Mala em pé (0,5 × 0,75). */
export const Mla: React.FC<{ cor?: string }> = ({ cor = "#C9CDD4" }) => <group><Cb p={[0, 0.34, 0]} a={[0.54, 0.6, 0.26]} cor={cor} b={0.45} />{[-0.14, 0.14].map((x) => <Cb key={x} p={[x, 0.34, 0.135]} a={[0.05, 0.6, 0.02]} cor="#262C38" />)}{[-0.12, 0.12].map((x) => <Cb key={x} p={[x, 0.74, 0]} a={[0.05, 0.24, 0.05]} cor="#8E9096" b={0.3} />)}<Cb p={[0, 0.86, 0]} a={[0.3, 0.06, 0.06]} cor="#8E9096" b={0.3} /></group>;
/** Pilha de moedas: `n` quantas. */
const Moe: React.FC<{ n: number; cor?: string }> = ({ n, cor = A.hex }) => <group>{Array.from({ length: Math.max(0, Math.floor(n)) }, (_, i) => <mesh key={i} position={[0.03 * ((i % 3) - 1), 0.07 + i * 0.14, 0]}><cylinderGeometry args={[0.32, 0.32, 0.11, 34]} /><Mt cor={cor} b={0.85} /></mesh>)}</group>;
/** Lugar no chão (disco): `cor` e brilho. */
const Lug: React.FC<{ cor: string; b?: number }> = ({ cor, b = 0.3 }) => <mesh position={[0, 0.03, 0]}><cylinderGeometry args={[0.42, 0.42, 0.06, 40]} /><Mt cor={cor} b={b} /></mesh>;
/** Contrato em pé (1,5 × 1,9) com quatro nomes: `n` acesos, `r` 0–1 risca o último. */
const Ctr: React.FC<{ n: number; r?: number; cab?: string }> = ({ n, r = 0, cab = "#262C38" }) => <group><Cb p={[0, 0.97, 0]} a={[1.5, 1.9, 0.08]} cor={PAPEL} b={0.55} /><Cb p={[0, 1.72, 0.05]} a={[1.5, 0.36, 0.03]} cor={cab} b={0.6} />{[0, 1, 2, 3].map((i) => { const on = n > i, y = 1.36 - i * 0.3; return <group key={i}><mesh position={[-0.55, y, 0.07]}><sphereGeometry args={[0.09, 20, 14]} /><Mt cor={on ? A.hex : "#8E9096"} b={on ? 0.9 : 0.2} /></mesh><Cb p={[0.12, y, 0.05]} a={[1.0, 0.11, 0.03]} cor={on ? A.hex : "#8E9096"} b={on ? 0.85 : 0.2} /></group>; })}{r > 0.03 ? <Cb p={[-0.66 + 0.68 * r, 0.46, 0.13]} a={[1.36 * r, 0.09, 0.05]} cor={AL} b={1} /> : null}</group>;
/** Folha de respostas: `n` linhas acesas. */
const Rsp: React.FC<{ n: number }> = ({ n }) => <group><Cb p={[0, 0.97, 0]} a={[1.5, 1.9, 0.08]} cor={PAPEL} b={0.55} /><Cb p={[0, 1.72, 0.05]} a={[1.5, 0.36, 0.03]} cor={A.hex} b={0.8} />{[1.3, 0.88, 0.46].map((y, i) => <group key={y}><Cb p={[0, y, 0.05]} a={[1.2, 0.08, 0.02]} cor="#8E9096" b={0.2} />{n > i ? <Cb p={[-0.15, y - 0.17, 0.06]} a={[0.9, 0.14, 0.03]} cor={A.hex} b={0.95} /> : null}</group>)}</group>;
/** Chave grande deitada de frente (1,7 de largura). */
const Chv: React.FC<{ cor: string }> = ({ cor }) => <group><mesh position={[-0.55, 0, 0]}><torusGeometry args={[0.3, 0.1, 18, 40]} /><Mt cor={cor} b={0.8} /></mesh><Cb p={[0.3, 0, 0]} a={[1.15, 0.16, 0.16]} cor={cor} b={0.8} />{[0.55, 0.8].map((x) => <Cb key={x} p={[x, -0.2, 0]} a={[0.13, 0.28, 0.14]} cor={cor} b={0.8} />)}</group>;
/** Casa em quatro partes: `s` 0–1 separa. */
export const Qrt: React.FC<{ s: number; l?: number }> = ({ s, l = 1 }) => <group>{[[-1, 0], [1, 0], [-1, 1], [1, 1]].map(([a, b], i) => <group key={i} position={[a * (0.42 + 0.12 * s), 0.4 + b * (0.8 + 0.16 * s), 0]}><Cb p={[0, 0, 0]} a={[0.8, 0.76, 0.9]} cor={i % 3 ? "#C9CDD4" : PAPEL} b={0.45} /><Cb p={[0, 0.02, 0.46]} a={[0.32, 0.32, 0.03]} cor={l > i ? A.hex : "#59606E"} b={l > i ? 0.95 : 0.2} /></group>)}<mesh position={[0, 1.88 + 0.34 * s, 0]} rotation={[-Math.PI / 2, 0, Math.PI / 2]}><cylinderGeometry args={[0.62, 0.62, 1.9, 3]} /><Mt cor="#6E7480" b={0.2} /></mesh></group>;
/** Porta acesa (1 × 1,9). */
const Prt: React.FC<{ p: number }> = ({ p }) => <group>{[-0.52, 0.52].map((x) => <Cb key={x} p={[x, 0.95, 0]} a={[0.13, 1.9, 0.2]} cor={PAPEL} b={0.5} />)}<Cb p={[0, 1.93, 0]} a={[1.17, 0.13, 0.2]} cor={PAPEL} b={0.5} /><Cb p={[0, 0.93, -0.04]} a={[0.92, 1.8, 0.04]} cor={p > 0.5 ? A.hex : "#59606E"} b={0.2 + 0.8 * p} /></group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iC = ini(tl, "conta") - 0.05, iF = ini(tl, "falta") - 0.05, iV = ini(tl, "virada") - 0.05, iA = ini(tl, "acao") - 0.05, iN = c.a_nome - 0.55, iP = c.a_cobre - 1.65, iE = c.a_escreva - 0.1, iK = c.a_chave - 1.35, iT = c.a_papel - 0.8, iD = ini(tl, "desfecho") - 0.05;
  const pula = (k: number) => prog(t, k - 0.35, 0.35, ease.out);
  const X4 = [-1.35, -0.45, 0.45, 1.35];
  const vai = prog(t, c.h_embora - 0.55, 0.8, ease.inOut), some = prog(t, c.t_malas - 0.2, 0.9, ease.inOut), novo = prog(t, c.a_novo - 0.75, 0.55, ease.out), sai = prog(t, c.d_saida - 0.7, 0.7, ease.inOut);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0]} a={[4.0, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {t < iC ? <>
          <Casa pos={[-0.35, 0.08, -0.65]} escala={1.28} surge={1} acende={0.7} mat="argila" duasAguas />
          {[-1.45, -0.75, -0.05].map((x) => <Boneco key={x} pos={[x, 0.08, 0.75]} rot={0.1} escala={0.72} surge={1} acende={0.6} mat="aceso" />)}
          <Boneco pos={[0.65 + 0.7 * vai, 0.08, 0.75]} rot={0.1 + 1.0 * vai} escala={0.72} surge={1} acende={0.4} mat={vai > 0.3 ? "grafite" : "aceso"} />
          <group position={[1.05 + 0.7 * vai, 0.08, 0.95]} scale={pula(c.h_embora - 0.5) + 0.001}><Mla cor={AL} /></group>
        </> : null}
        {t > iC && t < iF ? <>
          {X4.map((x, i) => i === 3 && some > 0.98 ? null : <group key={x}><Boneco pos={[x + (i === 3 ? 0.6 * some : 0), 0.08, -0.45]} rot={i === 3 ? 1.1 * some : 0} escala={0.8 * (i === 3 ? 1 - 0.5 * some : 1)} surge={1} acende={0.6} mat={i === 3 && some > 0.2 ? "grafite" : "aceso"} /></group>)}
          {X4.map((x, i) => <group key={x} position={[x, 0.08, 0.6]}><Lug cor={i === 3 && some > 0.5 ? AL : "#8E9096"} b={i === 3 && some > 0.5 ? 0.8 : 0.2} />{i === 3 && some > 0.5 ? null : <Moe n={t > c.t_quatrocentos - 0.4 ? 1 + 4 * prog(t, c.t_seiscentos - 0.4 + i * 0.12, 0.5, ease.linear) : 1} />}</group>)}
          {some > 0.02 && some < 0.98 ? <group position={[1.6 + 0.2 * some, 0.08, 0.05]}><Mla cor={AL} /></group> : null}
        </> : null}
        {t > iF && t < iV ? <>
          {X4.slice(0, 3).map((x) => <Boneco key={x} pos={[x, 0.08, -0.45]} escala={0.8} surge={1} acende={0.6} mat="aceso" pose={t > c.p_tres + 1.2 && t < c.p_faltaram - 0.4 ? "bracos" : "pe"} />)}
          {X4.map((x, i) => <group key={x} position={[x, 0.08, 0.6]}><Lug cor={i === 3 ? AL : "#8E9096"} b={i === 3 ? 0.35 + 0.65 * pula(c.p_faltaram) : 0.2} />{i === 3 ? null : <Moe n={5} />}</group>)}
          {pula(c.p_faltaram) > 0.03 ? <group position={[1.35, 0.9, 0.6]} scale={pula(c.p_faltaram)}><Cb p={[0, 0, 0]} a={[0.14, 0.9, 0.08]} cor={AL} b={1} r={[0, 0, 0.75]} /><Cb p={[0, 0, 0]} a={[0.14, 0.9, 0.08]} cor={AL} b={1} r={[0, 0, -0.75]} /></group> : null}
        </> : null}
        {t > iV && t < iA ? <>
          {X4.map((x, i) => <Boneco key={x} pos={[x, 0.08, -0.55]} escala={i === 1 ? 0.95 : 0.76} surge={1} acende={i === 1 ? 0.7 : 0.1} mat={i === 1 && t > c.v_tudo - 0.4 ? "aceso" : "grafite"} pose={i === 1 && t > c.v_tudo ? "bracos" : "pe"} />)}
          <group position={[-0.45, 0.08, 0.6]}><Lug cor={AL} b={0.7} /><Moe n={2 + 10 * prog(t, c.v_tudo - 0.5, 0.8, ease.linear)} cor={AL} /></group>
          <Boneco pos={[1.3, 0.08, 0.8]} rot={-0.9} escala={1.0} surge={1} gravata={false} acende={0.6} mat="argila" pose="aponta" />
        </> : null}
        {t > iA && t < iN ? <>
          <Cb p={[0, 0.62, 0.25]} a={[1.9, 0.1, 1.0]} cor="#C9CDD4" b={0.4} />{[-0.8, 0.8].map((x) => <Cb key={x} p={[x, 0.33, 0.25]} a={[0.12, 0.5, 0.7]} cor="#6E7480" b={0.2} />)}
          <Cb p={[0, 0.69, 0.3]} a={[0.62, 0.03, 0.7]} cor={A.hex} b={0.9} />
          {[[-1.4, 0.35, 1.1], [-0.6, -0.65, 0.3], [0.6, -0.65, -0.3], [1.4, 0.35, -1.1]].map(([x, z, r], i) => { const q = pula(c.a_sala - 1.5 + i * 0.22); return q < 0.04 ? null : <Boneco key={x} pos={[x, 0.08, z]} rot={r} escala={0.95 * q} surge={1} acende={0.6} mat="aceso" />; })}
        </> : null}
        {t > iN && t < iP ? <>
          <group position={[0, 0.08, 0.1]} scale={[1.12, 1.12, 1.12]}><Ctr n={[0, 1, 2, 3].filter((i) => t > c.a_nome - 0.35 + i * 0.28).length} cab={A.hex} /></group>
          {[-1.45, 1.45].map((x) => <Boneco key={x} pos={[x, 0.08, 0.35]} rot={x < 0 ? 0.6 : -0.6} escala={1.0} surge={1} acende={0.6} mat="aceso" pose="aponta" />)}
        </> : null}
        {t > iP && t < iE ? <>
          {X4.map((x, i) => <group key={x} position={[x, 0.08, 0.35]}><Lug cor={i === 3 ? (novo > 0.5 ? A.hex : AL) : "#8E9096"} b={i === 3 ? 0.8 : 0.2} /></group>)}
          {X4.slice(0, 3).map((x, i) => <Boneco key={x} pos={[x, 0.1, 0.35]} rot={0.35} escala={0.95} surge={1} acende={0.6} mat="aceso" pose={i === 2 && t > c.a_cobre - 0.3 && t < c.a_trocar - 0.3 ? "aponta" : "pe"} />)}
          {novo > 0.03 ? <Boneco pos={[1.35 + 0.45 * (1 - novo), 0.1, 0.35 + 0.6 * (1 - novo)]} rot={-0.4} escala={0.95 * (0.5 + 0.5 * novo)} surge={1} acende={0.7} mat="argila" /> : <group position={[1.35, 0.8 + 0.08 * Math.sin(t * 4), 0.35]}><Cb p={[0, 0, 0]} a={[0.5, 0.12, 0.12]} cor={AL} b={1} /><Cb p={[0, 0, 0]} a={[0.12, 0.5, 0.12]} cor={AL} b={1} /></group>}
        </> : null}
        {t > iE && t < iK ? <>
          <group position={[0, 0.08, 0.1]} scale={[1.15, 1.15, 1.15]}><Rsp n={[0, 1, 2].filter((i) => t > c.a_escreva + 0.1 + i * 0.3).length} /></group>
          <Boneco pos={[-1.45, 0.08, 0.35]} rot={0.6} escala={1.05} surge={1} acende={0.6} mat="aceso" pose="aponta" />
        </> : null}
        {t > iK && t < iT ? <>
          <Boneco pos={[-1.4, 0.08, 0.2]} rot={0.7} escala={1.05} surge={1} acende={0.4} mat="grafite" pose="aponta" />
          <Boneco pos={[1.4, 0.08, 0.2]} rot={-0.7} escala={1.05} surge={1} gravata={false} acende={0.6} mat="argila" pose="pe" />
          <group position={[0.05, 1.15, 0.45]} rotation={[0, 0, 0.06 * Math.sin(t * 2)]}><Chv cor={t > c.a_chave + 0.35 ? AL : A.hex} /></group>
          <group position={[-0.95, 0.08, 0.85]} scale={0.8}><Mla /></group>
        </> : null}
        {t > iT && t < iD ? <>
          <group position={[-0.1, 0.08, 0.05]} scale={[1.14, 1.14, 1.14]}><Ctr n={t > c.a_papel + 2.2 ? 3 : 4} r={prog(t, c.a_papel + 1.9, 0.5)} cab={A.hex} /></group>
          <Boneco pos={[1.45, 0.08, 0.4]} rot={-0.6} escala={1.0} surge={1} gravata={false} acende={0.6} mat="argila" pose="aponta" />
          <Boneco pos={[-1.5, 0.08, 0.4]} rot={0.6} escala={1.0} surge={1} acende={0.6} mat="aceso" pose="aponta" />
        </> : null}
        {t > iD ? <>
          <group position={[-0.75, 0.08, -0.1]} scale={0.84}><Qrt s={prog(t, c.d_casa - 0.4, 0.5, ease.inOut)} l={4 * prog(t, c.d_casa - 0.3, 0.6, ease.linear)} /></group>
          <group position={[1.15, 0.08, -0.05]}><Prt p={pula(c.d_saida)} /></group>
          <Boneco pos={[0.35 + 0.72 * sai, 0.08, 0.85]} rot={1.0} escala={0.78} surge={1} acende={0.4} mat="grafite" /><group position={[0.72 + 0.72 * sai, 0.08, 1.0]} scale={0.72}><Mla /></group>
        </> : null}
        <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.8} p={0.5} verde={(t > iE && t < iK) || t > iT ? 0.5 : 0} />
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
    { id: "a1", pos: T, texto: "QUATRO AMIGOS, UMA CASA", tom: "neutra", p: ate(0.2, c.h_embora - 0.8) },
    { id: "a2", pos: T, texto: "UM FOI EMBORA", tom: "alerta", p: ate(c.h_embora - 0.35, c.t_quatrocentos - 1.6) },
    { id: "b1", pos: T, texto: "600 PARA CADA UM", tom: "acento", p: ate(c.t_seiscentos - 0.3, c.t_malas - 1.7) },
    { id: "b2", pos: T, texto: "NO TERCEIRO MÊS...", tom: "alerta", p: ate(c.t_malas - 1.3, c.p_tres - 0.8) },
    { id: "p1", pos: T, texto: "TRÊS PAGAM 1.800", tom: "neutra", p: ate(c.p_tres - 0.3, c.p_faltaram - 1.3) },
    { id: "p2", pos: T, texto: "FALTAM 600", tom: "alerta", p: ate(c.p_faltaram - 0.3, c.v_tudo - 2.6) },
    { id: "v1", pos: T, texto: "O DONO PODE COBRAR 2.400", tom: "alerta", p: ate(c.v_tudo - 0.4, c.a_sala - 4.2) },
    { id: "d1", pos: T, texto: "EXPLIQUE ANTES", tom: "acento", p: ate(c.a_sala - 1.9, c.a_nome - 0.95) },
    { id: "d2", pos: T, texto: "NINGUÉM FICA DE FORA", tom: "acento", p: ate(c.a_nome - 0.2, c.a_cobre - 1.85) },
    { id: "d3", pos: T, texto: "QUEM COBRE A PARTE?", tom: "alerta", p: ate(c.a_cobre - 0.3, c.a_trocar - 0.6) },
    { id: "d4", pos: T, texto: "PODE TROCAR?", tom: "neutra", p: ate(c.a_trocar - 0.2, c.a_novo - 1.0) },
    { id: "d5", pos: T, texto: "QUEM APROVA?", tom: "acento", p: ate(c.a_novo - 0.65, c.a_escreva - 0.2) },
    { id: "d6", pos: T, texto: "ESCREVA A RESPOSTA", tom: "acento", p: ate(c.a_escreva + 0.15, c.a_chave - 1.55) },
    { id: "d7", pos: T, texto: "A CHAVE NÃO BASTA", tom: "alerta", p: ate(c.a_chave + 0.2, c.a_papel - 0.95) },
    { id: "d8", pos: T, texto: "TODOS ASSINAM", tom: "neutra", p: ate(c.a_papel - 0.2, c.a_papel + 1.6) },
    { id: "d9", pos: T, texto: "E O NOME SAI", tom: "acento", p: ate(c.a_papel + 1.9, c.d_casa - 1.2) },
    { id: "e1", pos: T, texto: "DIVIDIR É FÁCIL", tom: "neutra", p: ate(c.d_casa - 0.4, c.d_saida - 1.4) },
    { id: "e2", pos: T, texto: "COMBINE A SAÍDA", tom: "acento", p: ate(c.d_saida - 0.6, c.cta_quer - 0.1) },
  ];
};
