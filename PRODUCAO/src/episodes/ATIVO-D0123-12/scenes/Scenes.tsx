import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { C, type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0123-12 — "E se você trocasse de imóveis com um colega?" (grade 23/01/2027 · 12h · E SE…? · Maquete 3D).
 * Um só mundo: duas mesas, dois corretores e as casinhas que trocam de lado → o anúncio gigante com o banheiro na capa → o condomínio
 * que falta → a névoa sobre o próprio imóvel → três perguntas em quinze minutos → as casinhas voltam acesas. Hipótese autoral.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dados", chip: "HIPÓTESE", titulo: <>E se vocês <G>trocassem</G>?</> },
  { de: ini(tl, "colega") + 0.1, atm: "explicacao", chip: "O SEU, COM ELE", titulo: <>O que ele <G>estranha</G></> },
  { de: ini(tl, "voce") + 0.1, atm: "explicacao", chip: "O DELE, COM VOCÊ", titulo: <>O que você <G>estranha</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "REPARE", titulo: <>Ninguém <G>enxergava</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "dados", chip: "DÁ PARA FAZER HOJE", titulo: <>A troca de <G>15 minutos</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "OLHO NOVO", titulo: <>O dele <G>ainda vê</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d: number, ay: number): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, ay + 0.46 * d, d], alvo: [x, ay, 0] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 12.6, 1.2), fov: 40 },
  { t: c.h_trocasse, ...est(0, 12.1, 1.2), fov: 40, e: ease.inOut },
  { t: c.h_colega, ...est(0, 12.6, 1.25), fov: 40, e: ease.inOut },
  { t: c.t_apartamento, ...est(0.15, 12.4, 1.25), fov: 40, e: ease.inOut },
  { t: c.t_banheiro, ...est(0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_dele, ...est(-0.15, 12.3, 1.25), fov: 40, e: ease.inOut },
  { t: c.p_condominio, ...est(-0.1, 11.6, 1.25), fov: 40, e: ease.inOut },
  { t: c.v_conhecia, ...est(0, 12.6, 1.2), fov: 40, e: ease.inOut },
  { t: c.v_enxergava, ...est(0, 12.0, 1.2), fov: 40, e: ease.inOut },
  { t: c.a_quinze, ...est(0, 12.6, 1.25), fov: 40, e: ease.inOut },
  { t: c.a_parado, ...est(0, 12.1, 1.2), fov: 40, e: ease.inOut },
  { t: c.a_tres, ...est(0, 11.7, 1.25), fov: 40, e: ease.inOut },
  { t: c.a_visitar, ...est(0, 12.3, 1.25), fov: 40, e: ease.inOut },
  { t: c.a_responde, ...est(0, 11.8, 1.25), fov: 40, e: ease.inOut },
  { t: c.d_seu, ...est(-0.15, 12.3, 1.2), fov: 40, e: ease.inOut },
  { t: c.d_dele, ...est(0.1, 12.0, 1.2), fov: 40, e: ease.inOut },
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


const PAPEL = "#E9E5DB", ACO = "#7A8390", MESA = "#3A4152", MADEIRA = "#8A6448";
const Mt: React.FC<{ cor: string; b?: number }> = ({ cor, b = 0 }) => <meshStandardMaterial color={cor} roughness={0.88} emissive={cor} emissiveIntensity={b} />;
const Cb: React.FC<{ p: V3; a: V3; cor: string; b?: number; r?: V3 }> = ({ p, a, cor, b = 0, r = [0, 0, 0] }) => <mesh position={p} rotation={r} castShadow receiveShadow><boxGeometry args={a} /><Mt cor={cor} b={b} /></mesh>;
const MX = 1.28, TOPO = 0.72;
/** Mesa baixa de trabalho. */
export const Mesa: React.FC = () => <group><Cb p={[0, 0.68, 0]} a={[1.15, 0.07, 0.75]} cor={MADEIRA} b={0.18} />{[-0.5, 0.5].map((x) => [-0.3, 0.3].map((z) => <Cb key={`${x}${z}`} p={[x, 0.33, z]} a={[0.07, 0.66, 0.07]} cor={ACO} b={0.12} />))}</group>;
/** Casinha de mesa; `seu` = telhado verde; `nevoa` cobre o imóvel que ninguém mais enxerga. */
export const Casinha: React.FC<{ seu: boolean; e?: number; nevoa?: number; luz?: number }> = ({ seu, e = 1, nevoa = 0, luz = 0 }) => <group scale={e}><Cb p={[0, 0.17, 0]} a={[0.4, 0.34, 0.34]} cor={PAPEL} b={0.22 + 0.2 * luz} /><mesh position={[0, 0.44, 0]} rotation={[0, Math.PI / 4, 0]} castShadow><coneGeometry args={[0.34, 0.24, 4]} /><Mt cor={seu ? A.hex : "#B9BEC8"} b={(seu ? 0.4 : 0.15) + 0.35 * luz} /></mesh><Cb p={[0, 0.1, 0.18]} a={[0.1, 0.2, 0.02]} cor="#22252C" b={0.08} />
  {nevoa > 0.02 ? <mesh position={[0, 0.26, 0]}><sphereGeometry args={[0.44, 24, 18]} /><meshStandardMaterial color="#8E9096" roughness={1} transparent opacity={0.82 * nevoa} emissive="#8E9096" emissiveIntensity={0.12} /></mesh> : null}</group>;
/** Anúncio gigante numa tela. `banheiro` mostra a foto de capa; `vazio` acende o campo sem valor; `cartoes` = respostas que entram. */
export const Anuncio: React.FC<{ banheiro?: number; vazio?: number; cartoes?: number[]; ok?: number }> = ({ banheiro = 0, vazio = 0, cartoes = [0, 0, 0], ok = 0 }) => <group>
  <Cb p={[0, 0.98, 0]} a={[1.12, 1.92, 0.1]} cor="#22252C" b={0.1} /><Cb p={[0, 0.98, 0.055]} a={[0.98, 1.76, 0.02]} cor={MESA} b={0.2} />
  <Cb p={[0, 1.46, 0.075]} a={[0.86, 0.66, 0.02]} cor={PAPEL} b={0.3} />
  {banheiro > 0.02 ? <group position={[0, 1.2, 0.1]} scale={banheiro}><Cb p={[0, 0.34, 0.0]} a={[0.34, 0.24, 0.1]} cor={ACO} b={0.12} /><mesh position={[0, 0.14, 0.05]} rotation={[0.35, 0, 0]} castShadow><cylinderGeometry args={[0.17, 0.1, 0.2, 28]} /><Mt cor={ACO} b={0.16} /></mesh><mesh position={[0, 0.245, 0.09]} rotation={[0.35, 0, 0]}><cylinderGeometry args={[0.18, 0.18, 0.03, 28]} /><Mt cor="#59606E" b={0.1} /></mesh></group>
    : <group position={[0, 1.2, 0.09]}><Cb p={[0, 0.16, 0]} a={[0.3, 0.26, 0.04]} cor={ACO} b={0.15} /><mesh position={[0, 0.38, 0]} rotation={[0, Math.PI / 4, 0]}><coneGeometry args={[0.25, 0.18, 4]} /><Mt cor="#59606E" b={0.15} /></mesh></group>}
  {[0.96, 0.7, 0.44].map((y, i) => { const v = i === 1 ? vazio : 0, k = cartoes[i]; return <group key={y}><Cb p={[0, y, 0.075]} a={[0.86, 0.19, 0.02]} cor={v > 0.5 ? C.warn : ACO} b={0.12 + 0.55 * v} />{v > 0.5 ? <Cb p={[0, y, 0.09]} a={[0.78, 0.12, 0.02]} cor={MESA} b={0.1} /> : null}{k > 0.02 ? <group position={[0, y, 0.1 + 1.1 * (1 - k)]} scale={Math.min(1, k * 1.6)}><Cb p={[0, 0, 0]} a={[0.86, 0.19, 0.04]} cor={A.hex} b={0.4 + 0.3 * ok} /></group> : null}</group>; })}
</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  // 0 = cada casa com o seu dono; 1 = trocadas
  const troca = prog(t, c.h_trocasse - 0.15, 1.5, ease.inOut) * (1 - prog(t, c.v_conhecia - 0.5, 0.7, ease.inOut));
  const uma = prog(t, c.a_parado - 0.5, 1.0, ease.inOut) * (1 - prog(t, c.d_seu - 0.4, 0.8, ease.inOut));
  const tela = Math.max(prog(t, c.t_apartamento - 0.6, 0.4, ease.out) * (1 - prog(t, c.v_conhecia - 0.75, 0.3)), prog(t, c.a_anuncio - 0.45, 0.4, ease.out));
  const banho = prog(t, c.t_foto - 0.15, 0.3) * (1 - prog(t, c.p_dele - 0.55, 0.25)), vazio = prog(t, c.p_condominio - 0.2, 0.2) * (t < c.v_conhecia ? 1 : 0);
  const nev = prog(t, c.v_enxergava - 0.7, 0.5) * (1 - prog(t, c.a_quinze - 0.6, 0.5)), ok = prog(t, c.a_responde - 0.2, 0.4);
  const luz = prog(t, c.d_dele - 0.2, 0.4);
  const olhaE = t > c.p_dele - 0.4 && t < c.v_conhecia ? 1 : 0, olhaD = t > c.t_apartamento - 0.4 && t < c.p_dele - 0.4 ? 1 : 0;
  // posição da casa i (0 e 1 = suas, 2 e 3 = dele)
  const pos = (i: number): V3 => {
    const seu = i < 2, lado = seu ? -1 : 1, dx = i % 2 ? 0.27 : -0.27;
    const k = i === 1 || i === 2 ? Math.max(troca, uma) : troca;
    return [lado * MX * (1 - 2 * k) + dx, TOPO + (seu ? 1.15 : 0.7) * Math.sin(Math.PI * k), 0.42 + (seu ? 0.35 : -0.05) * Math.sin(Math.PI * k)];
  };
  const cart = [0, 1, 2].map((i) => prog(t, c.a_tres - 0.15 + 0.35 * i, 0.45, ease.out));
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <mesh position={[0, 0.0, 0]} receiveShadow><boxGeometry args={[6.0, 0.05, 4.6]} /><Mt cor="#59606E" /></mesh>
        {[-MX, MX].map((x) => <group key={x} position={[x, 0.03, 0.4]}><Mesa /></group>)}
        <Boneco pos={[-MX, 0.03, -0.45]} rot={0.5} escala={1.0} surge={1} gravata acende={0.25 + 0.3 * Math.max(olhaE, luz)} pose={olhaE ? "aponta" : "pe"} />
        <Boneco pos={[MX, 0.03, -0.45]} rot={-0.5} escala={1.0} surge={1} acende={0.12 + 0.35 * Math.max(olhaD, luz)} pose={olhaD || luz > 0.5 ? "bracos" : "pe"} />
        {[0, 1, 2, 3].map((i) => <group key={i} position={pos(i)} rotation={[0, i < 2 ? 0.25 : -0.25, 0]}><Casinha seu={i < 2} nevoa={nev} luz={luz} /></group>)}
        {tela > 0.02 ? <group position={[0, 0.03, -0.75]} scale={[tela, tela, tela]}><group position={[0, 0, 0]} scale={1.12}><Anuncio banheiro={banho} vazio={vazio} cartoes={t > c.a_anuncio - 0.5 ? cart : [0, 0, 0]} ok={ok} /></group></group> : null}
        <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.7} p={0.6 * prog(t, 0.1, 0.4)} verde={Math.max(ok, luz)} />
      </group>
      <ModulosSistema t={t} tl={tl} segPergunta="s7" segComente="s7" base={CTA_BASE} />
      <ConeLuz pos={CTA_BASE} alt={6.5} raio={2.6} p={prog(t, c.cta_quer + 0.3, 0.8)} verde={prog(t, c.cta_comment, 0.6)} />
    </>
  );
};

export const holofote = (t: number, c: Record<string, number>, _tl: Timeline) => {
  if (t >= c.cta_quer) return { pos: [CTA_BASE[0] + 0.4, 7.5, CTA_BASE[2] + 2.4] as V3, alvo: CTA_BASE, intensidade: prog(t, c.cta_quer + 0.3, 0.8) };
  return { pos: [0.6, 8, 6] as V3, alvo: [0, 0.8, 0] as V3, intensidade: 0.6 * prog(t, 0.0, 0.4) };
};

export const placas = (t: number, c: Record<string, number>, _tl: Timeline): PlacaDef[] => {
  const ate = (de: number, fim: number) => prog(t, de, 0.35) * (1 - prog(t, fim, 0.3));
  const T: V3 = [0, 2.95, -0.4], B: V3 = [0, 3.0, -0.4];
  return [
    { id: "vc", pos: [-MX, 2.35, -0.4], texto: "VOCÊ", tom: "acento", p: ate(0.05, c.h_trocasse - 0.3) },
    { id: "co", pos: [MX, 2.35, -0.4], texto: "O COLEGA", tom: "neutra", p: ate(0.25, c.h_trocasse - 0.3) },
    { id: "tr", pos: T, texto: "TROCADOS POR UM DIA", tom: "acento", p: ate(c.h_trocasse + 0.5, c.t_apartamento - 0.9) },
    { id: "ba", pos: B, texto: "O BANHEIRO NA CAPA?", tom: "alerta", p: ate(c.t_banheiro - 0.25, c.p_dele - 0.75) },
    { id: "cd", pos: B, texto: "CADÊ O CONDOMÍNIO?", tom: "alerta", p: ate(c.p_condominio - 0.3, c.v_conhecia - 0.8) },
    { id: "ne", pos: T, texto: "CONHECE TÃO BEM…", tom: "neutra", p: ate(c.v_conhecia - 0.2, c.v_enxergava - 0.65) },
    { id: "nv", pos: T, texto: "QUE JÁ NÃO VÊ", tom: "alerta", p: ate(c.v_enxergava - 0.25, c.a_quinze - 1.1) },
    { id: "qm", pos: T, texto: "15 MINUTOS, HOJE", tom: "acento", p: ate(c.a_quinze - 0.6, c.a_parado - 0.85) },
    { id: "pa", pos: T, texto: "UM IMÓVEL PARADO", tom: "neutra", p: ate(c.a_parado - 0.45, c.a_anuncio - 0.5) },
    { id: "an", pos: B, texto: "SÓ O ANÚNCIO", tom: "neutra", p: ate(c.a_anuncio - 0.1, c.a_tres - 0.55) },
    { id: "tp", pos: B, texto: "3 PERGUNTAS DELE", tom: "acento", p: ate(c.a_tres - 0.2, c.a_responde - 0.65) },
    { id: "re", pos: B, texto: "RESPONDA NO ANÚNCIO", tom: "acento", p: ate(c.a_responde - 0.3, c.d_seu - 0.8) },
    { id: "os", pos: B, texto: "O SEU SE ACOSTUMOU", tom: "neutra", p: ate(c.d_seu - 0.3, c.d_dele - 0.55) },
    { id: "od", pos: B, texto: "O DELE, AINDA NÃO", tom: "acento", p: ate(c.d_dele - 0.2, c.cta_quer - 0.2) },
  ];
};
