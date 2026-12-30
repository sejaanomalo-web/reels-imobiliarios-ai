import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, Casa, ConeLuz, Instituicao, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0324-12 — "E se a calçada vier junto?" (grade 24/03/2027 · 12h · E SE…? · Maquete 3D).
 * Casa com a calçada quebrada acesa na frente → dono, pedaço de calçada e prefeitura → aviso, calendário e multa → visitante olhando a fachada em cima do buraco → piso solto, raiz e rampa → dez placas medidas → prefeitura e aviso → pedreiro e orçamento → vendedor e comprador com o acordo → calçada consertada.
 * Hipótese ilustrativa, fora de escala. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>E se ela <G>vier junto?</G></> },
  { de: ini(tl, "dono") + 0.1, atm: "explicacao", chip: "EM MUITA CIDADE", titulo: <>De quem <G>é?</G></> },
  { de: ini(tl, "aviso") + 0.1, atm: "tensao", chip: "SÃO PAULO", titulo: <>Vem o <G>aviso</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "NA VISITA", titulo: <>Ninguém <G>olha o chão</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "solucao", chip: "ANTES DA CAMPAINHA", titulo: <>Três <G>olhadas</G></> },
  { de: c.a_meca - 1.0, atm: "explicacao", chip: "FRENTE DO TERRENO", titulo: <>Meça <G>a frente</G></> },
  { de: c.a_prefeitura - 1.1, atm: "explicacao", chip: "PERGUNTE", titulo: <>Qual é <G>a regra?</G></> },
  { de: c.a_pedreiro - 1.4, atm: "solucao", chip: "ORÇAMENTO", titulo: <>Quanto <G>custa?</G></> },
  { de: c.a_combine + 0.6, atm: "solucao", chip: "POR ESCRITO", titulo: <>Quem <G>paga?</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "NO FIM", titulo: <>Começa <G>aqui fora</G></> },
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
  { t: c.h_calcada, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_casa, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_cuida, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_dono, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_aviso, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_multa, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_fachada, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_problema, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_piso, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_raiz, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_rampa, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_meca, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_dez, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_prefeitura, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_pedreiro, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_combine, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_comeca, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_conta, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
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
/** Folha em pé (0,85 × 1,15): `k` cor do cabeçalho. */
const Flh: React.FC<{ k?: string }> = ({ k = "#8E9096" }) => <group><Cb p={[0, 0.6, 0]} a={[0.85, 1.15, 0.06]} cor={PAPEL} b={0.55} /><Cb p={[0, 1.06, 0.04]} a={[0.85, 0.22, 0.03]} cor={k} b={k === "#8E9096" ? 0.2 : 0.9} />{[0.78, 0.6, 0.42, 0.24].map((y) => <Cb key={y} p={[0, y, 0.04]} a={[0.6, 0.06, 0.02]} cor="#8E9096" b={0.2} />)}</group>;
/** Folhinha de calendário: `n` 0–9 dias riscados. */
const Cln: React.FC<{ k: string; n: number }> = ({ k, n }) => <group><Cb p={[0, 0.42, 0]} a={[0.76, 0.76, 0.08]} cor={PAPEL} b={0.5} /><Cb p={[0, 0.72, 0.05]} a={[0.76, 0.18, 0.04]} cor={k} b={k === "#C9CDD4" ? 0.2 : 0.95} />{Array.from({ length: 9 }, (_, i) => <Cb key={i} p={[-0.22 + (i % 3) * 0.22, 0.5 - Math.floor(i / 3) * 0.16, 0.05]} a={[0.14, 0.09, 0.03]} cor={i < n ? AL : "#8E9096"} b={i < n ? 0.9 : 0.15} />)}</group>;
/** Pilha de moedas: `n` 0–5. */
const Moe: React.FC<{ n: number; k?: string }> = ({ n, k = AL }) => <group>{Array.from({ length: n }, (_, i) => <mesh key={i} position={[0.02 * (i % 2), 0.08 + i * 0.16, 0]}><cylinderGeometry args={[0.3, 0.3, 0.13, 30]} /><Mt cor={k} b={0.85} /></mesh>)}</group>;
/** Dez placas da calçada (3,3 de largura, topo em y 0,12): `cor(i)` por placa; `sol` solta duas e abre o buraco; `raiz` levanta outra. */
const Pls: React.FC<{ cor: (i: number) => [string, number]; sol?: boolean; raiz?: boolean }> = ({ cor, sol, raiz }) => <group>{Array.from({ length: 10 }, (_, i) => { const [k, b] = cor(i), q = -1.485 + i * 0.33; if (sol && i === 4) return <Cb key={i} p={[q, 0.02, 0]} a={[0.3, 0.02, 0.62]} cor="#1B2130" b={0.03} />; const r: V3 = sol && i === 3 ? [0.12, 0, 0.2] : sol && i === 5 ? [-0.1, 0, -0.24] : raiz && i === 8 ? [0, 0, 0.3] : raiz && i === 7 ? [0, 0, -0.22] : [0, 0, 0]; return <Cb key={i} p={[q, 0.06 + (r[2] !== 0 ? 0.06 : 0), 0]} a={[0.3, 0.12, 0.66]} cor={k} b={b} r={r} />; })}</group>;
/** Árvore cinza com raízes (base em 0). */
const Arv: React.FC<{ k: string }> = ({ k }) => <group><mesh position={[0, 0.45, 0]}><cylinderGeometry args={[0.07, 0.11, 0.9, 18]} /><Mt cor="#6E7480" b={0.16} /></mesh><mesh position={[0, 1.1, 0]}><sphereGeometry args={[0.36, 26, 26]} /><Mt cor="#8E9096" b={0.2} /></mesh><mesh position={[0.17, 0.92, 0.12]}><sphereGeometry args={[0.22, 22, 22]} /><Mt cor="#A3A8B2" b={0.2} /></mesh>{[[-0.28, 0.35], [0.05, -0.5], [-0.12, 0.9]].map(([x, r], i) => <Cb key={i} p={[x * 0.7, 0.06, 0.12 + i * 0.08]} a={[0.46, 0.1, 0.09]} cor={k} b={k === "#6E7480" ? 0.16 : 0.9} r={[0, r, 0]} />)}</group>;
/** Frente da casa: lote, muro baixo, casa, calçada e rua. `rampa` acende a rampa da garagem. */
export const Frt: React.FC<{ cor: (i: number) => [string, number]; sol?: boolean; raiz?: string; rampa?: string; casa?: number; children?: React.ReactNode }> = ({ cor, sol, raiz, rampa, casa = 0.3, children }) => <group>
  <Cb p={[0, 0.03, -0.55]} a={[3.4, 0.08, 1.6]} cor="#6E7480" b={0.1} />
  <Cb p={[0, 0.0, 1.22]} a={[3.4, 0.06, 0.5]} cor="#2C3444" b={0.05} />{[-1.1, 0, 1.1].map((x) => <Cb key={x} p={[x, 0.04, 1.26]} a={[0.42, 0.02, 0.05]} cor="#C9CDD4" b={0.35} />)}
  <Casa pos={[0.1, 0.06, -0.62]} escala={1.02} rot={0} surge={1} acende={casa} mat="argila" />
  {[-1.35, 1.3].map((x) => <Cb key={x} p={[x, 0.24, 0.16]} a={[x < 0 ? 0.62 : 0.72, 0.36, 0.09]} cor="#A3A8B2" b={0.18} />)}
  <group position={[0, 0.02, 0.6]}><Pls cor={cor} sol={sol} raiz={!!raiz} /></group>
  {raiz ? <group position={[1.12, 0.08, 0.5]}><Arv k={raiz} /></group> : null}
  {rampa ? <Cb p={[-1.1, 0.2, 0.62]} a={[0.7, 0.1, 0.78]} cor={rampa} b={rampa === "#C9CDD4" ? 0.25 : 0.9} r={[0.22, 0, 0]} /> : null}
  {children}
</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iN = ini(tl, "dono") - 0.05, iS = ini(tl, "aviso") - 0.05, iV = ini(tl, "virada") - 0.05, iA = ini(tl, "acao") - 0.05, iM = c.a_meca - 1.05, iP = c.a_prefeitura - 1.15, iR = c.a_pedreiro - 1.45, iK = c.a_combine + 0.55, iD = ini(tl, "desfecho") - 0.05;
  const pula = (k: number) => prog(t, k - 0.35, 0.35, ease.out);
  const ac = (k: number) => t > k - 0.3;
  const RT: V3 = [0, -0.26, 0];
  const cinza: [string, number] = ["#C9CDD4", 0.24], verde: [string, number] = [A.hex, 0.9], ruim: [string, number] = [AL, 0.9];
  const med = Math.floor(10.99 * prog(t, c.a_meca - 0.2, Math.max(0.8, c.a_dez - c.a_meca), ease.linear));
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0]} a={[4.0, 0.16, 3.1]} cor="#59606E" b={0.08} />
        {t < iN ? <group position={[0, 0.08, 0]} rotation={RT}><Frt sol casa={ac(c.h_casa) ? 1 : 0.3} cor={(i) => (ac(c.h_calcada) ? (i === 3 || i === 5 ? ruim : verde) : cinza)} /></group> : null}
        {t > iN && t < iS ? <>
          <Boneco pos={[-1.35, 0.1, 0.2]} rot={0.6} escala={1.3} surge={1} gravata={false} acende={0.8} mat={ac(c.t_dono) ? "aceso" : "argila"} pose={ac(c.t_dono) ? "aponta" : "pe"} />
          <group position={[-0.05, 0.12, 0.85]} scale={0.56 + 0.05 * pula(c.t_cuida)}><Pls sol cor={() => (ac(c.t_dono) ? verde : cinza)} /></group>
          <Instituicao pos={[1.0, 0.1, -0.55]} escala={0.72} surge={1} acende={0.15} />
        </> : null}
        {t > iS && t < iV ? <>
          <group position={[-1.1, 0.1, 0.2]} rotation={[0, 0.2, 0]} scale={1.3 + 0.12 * pula(c.p_aviso)}><Flh k={ac(c.p_aviso) ? AL : undefined} /></group>
          <group position={[0.2, 0.1, 0.25]} scale={1.3}><Cln k={ac(c.p_aviso + 0.6) ? AL : "#C9CDD4"} n={Math.floor(9.99 * prog(t, c.p_aviso + 0.7, 1.6, ease.linear))} /></group>
          <group position={[1.35, 0.1, 0.35]}><Moe k={ac(c.p_multa) ? AL : "#8E9096"} n={ac(c.p_multa) ? Math.max(1, Math.floor(5.99 * prog(t, c.p_multa - 0.3, 0.9, ease.linear))) : 1} /></group>
        </> : null}
        {t > iV && t < iA ? <group position={[0, 0.08, 0]} rotation={RT}><Frt sol casa={ac(c.v_fachada) && !ac(c.v_problema) ? 1 : 0.35} cor={(i) => (ac(c.v_problema) && (i === 3 || i === 5) ? ruim : cinza)}><Boneco pos={[0.72, 0.14, 0.72]} rot={-2.5} escala={0.9} surge={1} gravata={false} acende={0.8} mat="argila" pose="aponta" /></Frt></group> : null}
        {t > iA && t < iM ? <group position={[0, 0.08, 0]} rotation={RT}><Frt sol raiz={ac(c.a_raiz) ? AL : "#6E7480"} rampa={ac(c.a_rampa) ? AL : "#C9CDD4"} cor={(i) => ((ac(c.a_piso) && (i === 3 || i === 5)) || (ac(c.a_raiz) && (i === 7 || i === 8)) ? ruim : cinza)} /></group> : null}
        {t > iM && t < iP ? <group position={[0, 0.08, 0]} rotation={RT}><Frt cor={(i) => (i < med ? verde : cinza)}><Cb p={[-1.65 + 1.65 * (med / 10), 0.26, 1.0]} a={[Math.max(0.04, 3.3 * (med / 10)), 0.05, 0.05]} cor={PAPEL} b={0.7} />{[-1.65, -1.65 + 3.3 * (med / 10)].map((x, i) => <Cb key={i} p={[x, 0.26, 1.0]} a={[0.05, 0.3, 0.05]} cor={PAPEL} b={0.7} />)}</Frt></group> : null}
        {t > iP && t < iR ? <>
          <Instituicao pos={[-0.6, 0.1, -0.4]} escala={0.84 + 0.05 * pula(c.a_prefeitura)} surge={1} acende={ac(c.a_prefeitura) ? 1 : 0.3} />
          <group position={[1.2, 0.1, 0.5]} rotation={[0, -0.25, 0]} scale={1.2 + 0.12 * pula(c.a_prefeitura + 1.6)}><Flh k={ac(c.a_prefeitura + 1.6) ? AL : undefined} /></group>
        </> : null}
        {t > iR && t < iK ? <>
          <Boneco pos={[-1.05, 0.1, 0.25]} rot={0.5} escala={1.35} surge={1} gravata={false} acende={0.8} mat={ac(c.a_pedreiro) ? "aceso" : "argila"} pose="aponta" />
          <group position={[0.2, 0.1, 0.45]}>{[0, 1, 2, 3].map((i) => <Cb key={i} p={[0.03 * (i % 2), 0.09 + i * 0.17, 0]} a={[0.72, 0.14, 0.6]} cor="#C9CDD4" b={0.28} />)}</group>
          <group position={[1.25, 0.1, 0.45]}><Moe k={A.hex} n={Math.max(1, Math.floor(4.99 * prog(t, c.a_pedreiro - 0.5, 0.9, ease.linear)))} /></group>
        </> : null}
        {t > iK && t < iD ? <>
          <Boneco pos={[-1.2, 0.1, 0.25]} rot={0.7} escala={1.35} surge={1} gravata={false} acende={0.8} mat="aceso" pose="aponta" />
          <group position={[0.05, 0.1, 0.35]} scale={1.3}><Flh k={A.hex} /></group>
          <Boneco pos={[1.3, 0.1, 0.25]} rot={-0.7} escala={1.35} surge={1} gravata={false} acende={0.7} mat="argila" pose="bracos" />
        </> : null}
        {t > iD ? <group position={[0, 0.08, 0]} rotation={RT}><Frt casa={0.7} cor={(i) => (t > c.d_comeca - 0.6 + i * 0.05 ? verde : cinza)}>{ac(c.d_conta) ? <group position={[-1.15, 0.12, 0.66]} scale={0.62 * Math.max(0.02, pula(c.d_conta))}><Moe k={PAPEL} n={4} /></group> : null}</Frt></group> : null}
        <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.8} p={0.5} verde={(t > iN && t < iS) || (t > iP && t < iD) ? 0.5 : 0} />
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
  const T: V3 = [0.0, 2.8, -0.4];
  return [
    { id: "a1", pos: T, texto: "CALÇADA QUEBRADA", tom: "alerta", p: ate(c.h_calcada - 0.35, c.h_casa - 0.7) },
    { id: "a2", pos: T, texto: "JUNTO COM A CASA", tom: "acento", p: ate(c.h_casa - 0.35, c.h_casa + 0.75) },
    { id: "b1", pos: T, texto: "QUEM CUIDA?", tom: "neutra", p: ate(c.t_cuida - 0.35, c.t_dono - 0.55) },
    { id: "b2", pos: T, texto: "O DONO DO IMÓVEL", tom: "acento", p: ate(c.t_dono - 0.2, c.p_aviso - 1.7) },
    { id: "p1", pos: T, texto: "60 DIAS PARA ARRUMAR", tom: "alerta", p: ate(c.p_aviso - 0.3, c.p_multa - 0.8) },
    { id: "p2", pos: T, texto: "MULTA POR METRO", tom: "alerta", p: ate(c.p_multa - 0.4, c.v_fachada - 1.6) },
    { id: "v1", pos: T, texto: "TODOS VEEM A CASA", tom: "neutra", p: ate(c.v_fachada - 0.5, c.v_problema - 0.75) },
    { id: "v2", pos: T, texto: "E PISAM NISTO", tom: "alerta", p: ate(c.v_problema - 0.4, c.a_piso - 1.9) },
    { id: "d1", pos: T, texto: "PISO SOLTO?", tom: "alerta", p: ate(c.a_piso - 0.35, c.a_raiz - 0.65) },
    { id: "d2", pos: T, texto: "RAIZ LEVANTOU?", tom: "alerta", p: ate(c.a_raiz - 0.3, c.a_rampa - 0.65) },
    { id: "d3", pos: T, texto: "RAMPA NO CAMINHO?", tom: "alerta", p: ate(c.a_rampa - 0.3, c.a_meca - 1.15) },
    { id: "d4", pos: T, texto: "METRO POR METRO", tom: "neutra", p: ate(c.a_meca - 0.4, c.a_dez - 0.6) },
    { id: "d5", pos: T, texto: "10 M DE CALÇADA", tom: "acento", p: ate(c.a_dez - 0.25, c.a_prefeitura - 1.25) },
    { id: "d6", pos: T, texto: "A REGRA DA CIDADE", tom: "acento", p: ate(c.a_prefeitura - 0.4, c.a_prefeitura + 1.2) },
    { id: "d7", pos: T, texto: "JÁ TEM AVISO?", tom: "alerta", p: ate(c.a_prefeitura + 1.6, c.a_pedreiro - 1.55) },
    { id: "d8", pos: T, texto: "PREÇO DO CONSERTO", tom: "acento", p: ate(c.a_pedreiro - 0.9, c.a_combine + 0.45) },
    { id: "d9", pos: T, texto: "QUEM VENDE OU COMPRA", tom: "acento", p: ate(c.a_combine + 1.0, c.d_comeca - 1.1) },
    { id: "e1", pos: T, texto: "A CASA COMEÇA AQUI", tom: "acento", p: ate(c.d_comeca - 0.4, c.d_conta - 0.65) },
    { id: "e2", pos: T, texto: "A CONTA TAMBÉM", tom: "acento", p: ate(c.d_conta - 0.3, c.cta_quer - 0.1) },
  ];
};
