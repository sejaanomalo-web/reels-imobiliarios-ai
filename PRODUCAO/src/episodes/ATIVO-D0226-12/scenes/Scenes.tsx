import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0226-12 — "E se o dono estivesse no Japão?" (grade 26/02/2027 · 12h · E SE…? · Maquete 3D).
 * Duas ilhas, dia e noite → celular sem resposta → arco de luz → tela de vídeo com selo → pessoa com a procuração → onde cada um vai estar → três perguntas ao cartório → ponte.
 * Hipótese; personagens fictícios.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>O dono está <G>longe</G></> },
  { de: ini(tl, "relogio") + 0.1, atm: "explicacao", chip: "DOZE HORAS", titulo: <>Dia aqui, <G>noite lá</G></> },
  { de: ini(tl, "espera") + 0.1, atm: "dilema", chip: "SEM RESPOSTA", titulo: <>Volto <G>quando</G>?</> },
  { de: ini(tl, "virada") + 0.1, atm: "dados", chip: "TEM SAÍDA", titulo: <>Sem pegar <G>avião</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "CAMINHO 1", titulo: <>Escritura <G>por vídeo</G></> },
  { de: c.a_procuracao - 1.2, atm: "explicacao", chip: "CAMINHO 2", titulo: <>Alguém <G>assina por ele</G></> },
  { de: c.a_proposta - 0.9, atm: "explicacao", chip: "NA PROPOSTA", titulo: <>Pergunte <G>aos dois</G></> },
  { de: c.a_longe - 0.4, atm: "explicacao", chip: "LIGUE ANTES", titulo: <>Três <G>perguntas</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "RESOLVIDO", titulo: <>Perto <G>de novo</G></> },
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
  { t: c.h_escritura, ...est(-0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_japao, ...est(0.1, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_aqui, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_la, ...est(-0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_cartorio, ...est(0.1, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_caixa, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_volto, ...est(-0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_antes, ...est(0.1, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_aviao, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_video, ...est(-0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_certificado, ...est(0.1, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_procuracao, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_poder, ...est(-0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_proposta, ...est(0.1, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_onde, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_longe, ...est(-0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_documento, ...est(0.1, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_tempo, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_distancia, ...est(-0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_surpresa, ...est(0.1, 11.4, 1.3), fov: 40, e: ease.inOut },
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
/** Cartório de colunas (~1,1 × 1,2): `on` 0–1 aceso. */
export const Crt: React.FC<{ on: number }> = ({ on }) => <group><Cb p={[0, 0.06, 0]} a={[1.2, 0.12, 0.8]} cor="#C9CDD4" b={0.2} /><Cb p={[0, 0.5, -0.12]} a={[0.96, 0.8, 0.5]} cor="#59606E" b={0.12} />{[-0.44, -0.15, 0.15, 0.44].map((x) => <Cb key={x} p={[x, 0.5, 0.26]} a={[0.11, 0.8, 0.11]} cor={PAPEL} b={0.35} />)}<Cb p={[0, 0.97, 0.02]} a={[1.2, 0.14, 0.8]} cor={on > 0.5 ? A.hex : "#C9CDD4"} b={on > 0.5 ? 0.7 : 0.25} /><Cb p={[0, 1.12, 0.02]} a={[0.76, 0.16, 0.6]} cor={on > 0.5 ? A.hex : "#C9CDD4"} b={on > 0.5 ? 0.7 : 0.25} /></group>;
/** Portal japonês (~1,1 × 1,3). */
export const Tri: React.FC<{ on: number }> = ({ on }) => <group>{[-0.36, 0.36].map((x) => <Cb key={x} p={[x, 0.6, 0]} a={[0.12, 1.2, 0.12]} cor={on > 0.5 ? A.hex : "#8E9096"} b={on > 0.5 ? 0.6 : 0.12} />)}<Cb p={[0, 0.92, 0]} a={[0.94, 0.09, 0.1]} cor={on > 0.5 ? A.hex : "#8E9096"} b={on > 0.5 ? 0.6 : 0.12} /><Cb p={[0, 1.24, 0]} a={[1.24, 0.13, 0.18]} cor={on > 0.5 ? A.hex : "#8E9096"} b={on > 0.5 ? 0.6 : 0.12} /></group>;
/** Sol ou lua: esfera clara, com recorte na lua. */
const Ast: React.FC<{ lua?: boolean; p: number }> = ({ lua = false, p }) => p < 0.03 ? null : <group scale={[p, p, p]}><mesh><sphereGeometry args={[0.2, 32, 24]} /><Mt cor={lua ? "#8E9096" : PAPEL} b={lua ? 0.3 : 1} /></mesh>{lua ? <mesh position={[0.1, 0.05, 0.12]}><sphereGeometry args={[0.17, 32, 24]} /><Mt cor="#16181D" b={0} /></mesh> : null}</group>;
/** Arco de pontos de luz entre as ilhas: `p` 0–1. */
const Arc: React.FC<{ p: number }> = ({ p }) => <group>{Array.from({ length: 13 }, (_, i) => { const k = i / 12; return p < k + 0.02 ? null : <mesh key={i} position={[-0.95 + 1.9 * k, 1.35 + 0.62 * Math.sin(k * Math.PI), 0.7]}><sphereGeometry args={[0.055, 16, 12]} /><Mt cor={A.hex} b={0.9} /></mesh>; })}</group>;
/** Tela de vídeo em pé com busto dentro; `sel` 0–1 selo de certificado. */
export const Tel: React.FC<{ on: number; sel: number }> = ({ on, sel }) => <group><Cb p={[0, 0.62, 0]} a={[1.1, 0.8, 0.08]} cor="#C9CDD4" b={0.25} /><Cb p={[0, 0.62, 0.05]} a={[0.98, 0.68, 0.04]} cor={on > 0.5 ? DS.cor.acento.deep : "#16181D"} b={0.3} /><mesh position={[0, 0.72, 0.1]}><sphereGeometry args={[0.12, 24, 18]} /><Mt cor={on > 0.5 ? PAPEL : "#59606E"} b={on > 0.5 ? 0.7 : 0.1} /></mesh><Cb p={[0, 0.44, 0.09]} a={[0.4, 0.24, 0.06]} cor={on > 0.5 ? PAPEL : "#59606E"} b={on > 0.5 ? 0.7 : 0.1} /><Cb p={[0, 0.12, 0]} a={[0.12, 0.24, 0.08]} cor="#C9CDD4" b={0.25} />{sel > 0.03 ? <group position={[0.46, 0.32, 0.14]} scale={[sel, sel, sel]}><mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.17, 0.17, 0.06, 24]} /><Mt cor={A.hex} b={0.8} /></mesh><Cb p={[-0.045, -0.02, 0.05]} a={[0.045, 0.11, 0.03]} cor={DS.cor.acento.ink} /><Cb p={[0.035, 0.015, 0.05]} a={[0.045, 0.18, 0.03]} cor={DS.cor.acento.ink} /></group> : null}</group>;
/** Placa baixa: 0 vídeo, 1 documento, 2 prazo. */
const Pgt: React.FC<{ k: number; on: boolean }> = ({ k, on }) => { const cor = on ? DS.cor.acento.deep : "#C9CDD4"; return <group><Cb p={[0, 0.3, 0]} a={[0.6, 0.6, 0.08]} cor={on ? A.hex : "#3A4A60"} b={on ? 0.7 : 0.08} />{k === 0 ? <><Cb p={[-0.06, 0.3, 0.06]} a={[0.28, 0.22, 0.04]} cor={cor} b={0.2} /><Cb p={[0.16, 0.3, 0.06]} a={[0.09, 0.14, 0.04]} cor={cor} b={0.2} /></> : k === 1 ? [0.43, 0.32, 0.21].map((y, i) => <Cb key={y} p={[i === 2 ? -0.06 : 0, y, 0.06]} a={[i === 2 ? 0.22 : 0.36, 0.05, 0.04]} cor={cor} b={0.2} />) : <><mesh position={[0, 0.3, 0.06]}><torusGeometry args={[0.16, 0.03, 12, 36]} /><Mt cor={cor} b={0.2} /></mesh><Cb p={[0, 0.35, 0.06]} a={[0.04, 0.13, 0.04]} cor={cor} b={0.2} /><Cb p={[0.05, 0.3, 0.06]} a={[0.11, 0.04, 0.04]} cor={cor} b={0.2} /></>}</group>; };

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iP = c.p_caixa - 1.3, iV = c.v_antes - 1.1, iA = c.a_video - 1.6, iC = c.a_procuracao - 1.1, iO = c.a_proposta - 0.8, iL = c.a_longe - 0.4, iD = c.d_distancia - 0.7;
  const noite = prog(t, c.t_la - 0.3, 0.4) * (1 - prog(t, iV, 0.4)), dia = prog(t, c.t_aqui - 0.3, 0.4) * (1 - prog(t, iV, 0.4));
  const cel = prog(t, iP, 0.35) * (1 - prog(t, iV - 0.1, 0.3)), arc = prog(t, iV + 0.1, 1.2) * (1 - prog(t, iD, 0.3));
  const tela = prog(t, iA, 0.45, ease.out) * (1 - prog(t, iC, 0.3)), pes = prog(t, iC, 0.45) * (1 - prog(t, iO, 0.35)), tres = prog(t, iL, 0.4) * (1 - prog(t, iD, 0.3));
  const cor = prog(t, iO, 0.45), pin = prog(t, c.a_onde - 0.3, 0.35, ease.out) * (1 - prog(t, iL, 0.3)), pon = prog(t, iD + 0.1, 0.7, ease.inOut);
  const pg = [c.a_longe + 1.0, c.a_documento, c.a_tempo], perto = t > iD + 0.6;
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[-1.15, 0, 0.1]} a={[1.75, 0.2, 2.7]} cor="#59606E" b={0.1} />
        <Cb p={[1.15, 0, 0.1]} a={[1.75, 0.2, 2.7]} cor={perto ? "#59606E" : "#22314F"} b={0.1} />
        <group position={[-1.2, 0.1, -0.7]}><Crt on={t > c.t_cartorio - 0.2 && t < iP ? 1 : t > iL ? 1 : 0} /></group>
        <group position={[1.2, 0.1, -0.7]}><Tri on={perto || (t > c.h_japao - 0.2 && t < c.t_aqui - 0.4) ? 1 : 0} /></group>
        <group position={[-1.2, 1.85, -0.7]}><Ast p={dia} /></group>
        <group position={[1.2, 1.85, -0.7]}><Ast p={noite} lua /></group>
        <Boneco pos={[-1.35 + 0.25 * pon, 0.1, 0.65]} rot={0.5 + 0.5 * pon} escala={0.92} surge={1} gravata={false} acende={0.5} mat={perto ? "aceso" : "argila"} pose={t > iP && t < iV ? "bracos" : "pe"} />
        <Boneco pos={[1.25 - 0.25 * pon, 0.1, 0.65]} rot={-0.5 - 0.5 * pon} escala={0.92} surge={1} gravata={false} acende={0.5} mat={perto || (t > iA && t < iC) || t > iO || t < c.t_aqui - 0.5 ? "aceso" : "grafite"} pose="pe" />
        {cel > 0.03 ? <group position={[0, 0.25, 1.0]} scale={[cel, cel, cel]}><Cb p={[0, 0.6, 0]} a={[0.62, 1.15, 0.1]} cor="#C9CDD4" b={0.25} /><Cb p={[0, 0.6, 0.06]} a={[0.52, 0.96, 0.04]} cor="#16181D" /><group position={[0, 0.62, 0.1]}>{[-1, 1].map((d) => <group key={d} rotation={[0, 0, d * Math.PI / 4]}><Cb p={[0, 0, 0]} a={[0.1, 0.5, 0.05]} cor={DS.cor.alerta.hex} b={0.7} /></group>)}</group></group> : null}
        <Arc p={arc} />
        {tela > 0.03 ? <group position={[0, 0.1, 1.15]} scale={[1.15 * tela, 1.15 * tela, 1.15 * tela]}><Tel on={t > c.a_video - 0.2 ? 1 : 0} sel={prog(t, c.a_certificado - 0.3, 0.35, ease.out)} /></group> : null}
        {pes > 0.03 ? <group><Boneco pos={[-0.62, 0.1, 1.05]} rot={0.2} escala={0.9} surge={pes} gravata={false} acende={0.6} mat="aceso" pose="bracos" /><group position={[0.12, 0.25, 1.25]} scale={[pes, pes, pes]}><Cb p={[0, 0.42, 0]} a={[0.62, 0.82, 0.06]} cor={PAPEL} b={0.35} />{[0.64, 0.52, 0.4].map((y) => <Cb key={y} p={[0, y, 0.05]} a={[0.42, 0.05, 0.03]} cor="#8E9096" />)}<Cb p={[0.08, 0.18, 0.05]} a={[0.3, 0.14, 0.03]} cor={t > c.a_poder - 0.2 ? A.hex : "#8E9096"} b={t > c.a_poder - 0.2 ? 0.8 : 0.05} /></group></group> : null}
        {cor > 0.03 ? <Boneco pos={[-0.42 + 0.42 * pon, 0.1 + 0.03 * pon, 1.1 - 0.45 * pon]} rot={t < c.a_onde ? -0.7 : t < iL ? 0.9 : 0.1} escala={0.9} surge={cor} gravata acende={0.5} mat="argila" pose={t > iL && t < iD ? "pe" : "aponta"} /> : null}
        {pin > 0.03 ? [-1.35, 1.25].map((x) => <group key={x} position={[x, 2.0 + 0.05 * Math.sin(t * 4), 0.65]} scale={[pin, pin, pin]}><mesh position={[0, 0.26, 0]}><sphereGeometry args={[0.16, 24, 18]} /><Mt cor={A.hex} b={0.8} /></mesh><mesh position={[0, 0.06, 0]} rotation={[Math.PI, 0, 0]}><coneGeometry args={[0.13, 0.26, 24]} /><Mt cor={A.hex} b={0.8} /></mesh></group>) : null}
        {tres > 0.03 ? pg.map((k, i) => <group key={i} position={[-0.7 + i * 0.7, 0.12, 1.75]} scale={[tres, tres, tres]}><Pgt k={i} on={t > k - 0.2} /></group>) : null}
        {pon > 0.03 ? <Cb p={[-0.32 + 0.32 * pon, 0.06, 0.65]} a={[Math.max(0.02, 0.7 * pon), 0.14, 1.2]} cor={A.hex} b={0.8} /> : null}
        <ConeLuz pos={[t < c.t_aqui - 0.4 ? 1.15 : t < iV ? -1.15 : 0, 0.05, 0.6]} alt={6} raio={t < iV ? 1.1 : 1.9} p={0.5} verde={t > iV ? 0.6 : 0} />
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
  const T: V3 = [0.0, 2.72, -0.4];
  return [
    { id: "a1", pos: T, texto: "DIA DE ASSINAR", tom: "neutra", p: ate(c.h_escritura - 1.6, c.h_japao - 0.5) },
    { id: "a2", pos: T, texto: "E O DONO NO JAPÃO", tom: "alerta", p: ate(c.h_japao - 0.1, c.t_aqui - 0.6) },
    { id: "b1", pos: T, texto: "AQUI: MEIO-DIA", tom: "neutra", p: ate(c.t_aqui - 0.15, c.t_la - 0.45) },
    { id: "b2", pos: T, texto: "LÁ: MEIA-NOITE", tom: "neutra", p: ate(c.t_la - 0.05, c.t_cartorio - 1.4) },
    { id: "b3", pos: T, texto: "O COMPRADOR JÁ CHEGOU", tom: "acento", p: ate(c.t_cartorio - 0.9, c.p_caixa - 1.4) },
    { id: "c1", pos: T, texto: "CAIXA POSTAL", tom: "alerta", p: ate(c.p_caixa - 0.6, c.p_volto - 1.3) },
    { id: "c2", pos: T, texto: "EU VOLTO QUANDO?", tom: "alerta", p: ate(c.p_volto - 0.8, c.v_antes - 1.2) },
    { id: "v1", pos: T, texto: "DAVA PARA RESOLVER ANTES", tom: "acento", p: ate(c.v_antes - 0.6, c.a_video - 1.6) },
    { id: "d1", pos: T, texto: "ELE ENTRA NA CHAMADA", tom: "acento", p: ate(c.a_video - 0.3, c.a_certificado - 1.4) },
    { id: "d2", pos: T, texto: "CERTIFICADO DIGITAL", tom: "acento", p: ate(c.a_certificado - 0.9, c.a_procuracao - 1.2) },
    { id: "d3", pos: T, texto: "PROCURAÇÃO PÚBLICA", tom: "acento", p: ate(c.a_procuracao - 0.5, c.a_proposta - 0.9) },
    { id: "d4", pos: T, texto: "ONDE VOCÊ VAI ESTAR?", tom: "acento", p: ate(c.a_onde - 0.7, c.a_longe - 0.5) },
    { id: "d5", pos: T, texto: "VÍDEO? DOCUMENTO? PRAZO?", tom: "acento", p: ate(c.a_longe + 0.2, c.d_distancia - 0.8) },
    { id: "e1", pos: T, texto: "COMBINADO ANTES", tom: "acento", p: ate(c.d_distancia - 0.2, c.cta_quer - 0.2) },
  ];
};
