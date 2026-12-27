import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, Casa, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0202-12 — "E se o imóvel tivesse um trailer?" (grade 02/02/2027 · 12h · E SE…? · Maquete 3D).
 * O cinema em miniatura com a casa na tela → rua, porta e sala → o filme inteiro na véspera e a plateia saindo → três telas curtas (chegada,
 * melhor cômodo, pergunta) → a casa de verdade acende. Hipótese autoral.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>Igual <G>cinema</G></> },
  { de: ini(tl, "tela") + 0.1, atm: "dilema", chip: "O TRAILER", titulo: <>Só <G>três cenas</G></> },
  { de: ini(tl, "filme") + 0.1, atm: "tensao", chip: "NA VÉSPERA", titulo: <>O filme <G>inteiro</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dados", chip: "COMO FUNCIONA", titulo: <>Trailer <G>escolhe</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "dados", chip: "MANDE NA VÉSPERA", titulo: <>O seu <G>trailer</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "AMANHÃ, NA VISITA", titulo: <>Vontade de <G>entrar</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d: number, ay: number): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, ay + 0.46 * d, d], alvo: [x, ay, 0] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 12.6, 1.25), fov: 40 },
  { t: c.h_trailer, ...est(0.1, 11.8, 1.25), fov: 40, e: ease.inOut },
  { t: c.h_cinema, ...est(0, 12.3, 1.25), fov: 40, e: ease.inOut },
  { t: c.t_rua, ...est(-0.1, 11.9, 1.25), fov: 40, e: ease.inOut },
  { t: c.t_porta, ...est(0.1, 11.8, 1.25), fov: 40, e: ease.inOut },
  { t: c.t_sala, ...est(0, 12.3, 1.25), fov: 40, e: ease.inOut },
  { t: c.t_resto, ...est(-0.1, 11.9, 1.25), fov: 40, e: ease.inOut },
  { t: c.p_quarenta, ...est(0.1, 11.8, 1.25), fov: 40, e: ease.inOut },
  { t: c.p_planta, ...est(0, 12.3, 1.25), fov: 40, e: ease.inOut },
  { t: c.p_filme, ...est(-0.1, 11.9, 1.25), fov: 40, e: ease.inOut },
  { t: c.v_tudo, ...est(0.1, 11.8, 1.25), fov: 40, e: ease.inOut },
  { t: c.v_pergunta, ...est(0, 12.3, 1.25), fov: 40, e: ease.inOut },
  { t: c.a_chegada, ...est(-0.1, 11.9, 1.25), fov: 40, e: ease.inOut },
  { t: c.a_dois, ...est(0.1, 11.8, 1.25), fov: 40, e: ease.inOut },
  { t: c.a_pergunta, ...est(0, 12.3, 1.25), fov: 40, e: ease.inOut },
  { t: c.a_mesa, ...est(-0.1, 11.9, 1.25), fov: 40, e: ease.inOut },
  { t: c.d_fotos, ...est(0.1, 11.8, 1.25), fov: 40, e: ease.inOut },
  { t: c.d_vontade, ...est(0, 12.3, 1.25), fov: 40, e: ease.inOut },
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


const PAPEL = "#E9E5DB", ACO = "#7A8390";
const Mt: React.FC<{ cor: string; b?: number }> = ({ cor, b = 0 }) => <meshStandardMaterial color={cor} roughness={0.88} emissive={cor} emissiveIntensity={b} />;
const Cb: React.FC<{ p: V3; a: V3; cor: string; b?: number; r?: V3 }> = ({ p, a, cor, b = 0, r = [0, 0, 0] }) => <mesh position={p} rotation={r} castShadow receiveShadow><boxGeometry args={a} /><Mt cor={cor} b={b} /></mesh>;
const ESCURO = "#22252C";
const AL = DS.cor.alerta.hex;
/** Moldura da tela (w × h, centro em 0); `p` acende. */
export const Tela: React.FC<{ w: number; h: number; p: number; verde?: number }> = ({ w, h, p, verde = 0 }) => <group><Cb p={[0, 0, -0.06]} a={[w + 0.16, h + 0.16, 0.08]} cor={verde > 0.5 ? A.hex : ACO} b={0.2 + 0.4 * verde} /><Cb p={[0, 0, 0]} a={[w, h, 0.06]} cor={p > 0.5 ? "#3A4A60" : ESCURO} b={0.45 * p} /></group>;
/** Cena da rua: calçada, árvore e a casa. */
export const Rua: React.FC<{ s?: number }> = ({ s = 1 }) => <group scale={s}><Cb p={[0, -0.62, 0.06]} a={[3.0, 0.16, 0.06]} cor="#8E9096" b={0.3} /><Cb p={[0.35, -0.16, 0.06]} a={[1.1, 0.78, 0.06]} cor={PAPEL} b={0.5} /><mesh position={[0.35, 0.42, 0.06]} rotation={[0, 0, Math.PI / 4]}><boxGeometry args={[0.72, 0.72, 0.05]} /><Mt cor={A.hex} b={0.5} /></mesh><Cb p={[0.35, -0.3, 0.11]} a={[0.26, 0.5, 0.04]} cor={ESCURO} /><Cb p={[-0.95, -0.36, 0.08]} a={[0.1, 0.4, 0.05]} cor="#6E7480" /><mesh position={[-0.95, 0.02, 0.08]}><sphereGeometry args={[0.28, 18, 18]} /><Mt cor={A.hex} b={0.35} /></mesh></group>;
/** Porta que abre com `ab`. */
export const Por: React.FC<{ ab: number; s?: number }> = ({ ab, s = 1 }) => <group scale={s}><Cb p={[0, 0, 0.06]} a={[1.0, 1.5, 0.05]} cor={PAPEL} b={0.4} /><Cb p={[0, -0.05, 0.09]} a={[0.76, 1.36, 0.04]} cor={A.hex} b={0.9 * ab} /><group position={[-0.38, -0.05, 0.13]} rotation={[0, -1.2 * ab, 0]}><Cb p={[0.38, 0, 0]} a={[0.74, 1.34, 0.05]} cor="#59606E" b={0.15} /><mesh position={[0.64, 0, 0.06]}><sphereGeometry args={[0.05, 12, 12]} /><Mt cor={PAPEL} b={0.5} /></mesh></group></group>;
/** Sala com sofá e sol na janela. */
export const Sal: React.FC<{ s?: number }> = ({ s = 1 }) => <group scale={s}><Cb p={[0.5, 0.28, 0.06]} a={[0.9, 0.7, 0.05]} cor="#C9CDD4" b={0.6} /><mesh position={[0.66, 0.36, 0.12]}><sphereGeometry args={[0.18, 22, 22]} /><Mt cor={PAPEL} b={1.1} /></mesh><Cb p={[-0.4, -0.3, 0.12]} a={[1.3, 0.34, 0.1]} cor={A.hex} b={0.45} /><Cb p={[-0.4, -0.06, 0.08]} a={[1.1, 0.34, 0.06]} cor={A.hex} b={0.3} /><Cb p={[0, -0.6, 0.06]} a={[2.6, 0.08, 0.06]} cor="#8E9096" b={0.3} /></group>;
/** Interrogação em volume. */
export const Interro: React.FC<{ s?: number; b?: number }> = ({ s = 1, b = 0.7 }) => <group scale={s}><mesh position={[0, 0.24, 0.1]} rotation={[0, 0, -Math.PI * 0.42]}><torusGeometry args={[0.28, 0.08, 14, 40, Math.PI * 1.36]} /><Mt cor={A.hex} b={b} /></mesh><Cb p={[0.02, -0.16, 0.1]} a={[0.15, 0.24, 0.14]} cor={A.hex} b={b} /><mesh position={[0.02, -0.46, 0.1]}><sphereGeometry args={[0.1, 18, 18]} /><Mt cor={A.hex} b={b} /></mesh></group>;
/** Planta baixa na tela. */
const Plan: React.FC<{ s?: number }> = ({ s = 1 }) => <group scale={s}>{([[0, 0.62, 2.4, 0.06], [0, -0.62, 2.4, 0.06], [-1.2, 0, 0.06, 1.3], [1.2, 0, 0.06, 1.3], [-0.2, 0.2, 0.06, 0.8], [0.5, -0.05, 1.4, 0.06], [-0.75, -0.2, 0.9, 0.06]] as [number, number, number, number][]).map(([x, y, w, h], i) => <Cb key={i} p={[x, y, 0.08]} a={[w, h, 0.05]} cor={PAPEL} b={0.6} />)}</group>;
/** Poltrona vista de costas. */
const Polt: React.FC<{ p: V3 }> = ({ p }) => <group position={p}><Cb p={[0, 0.3, 0]} a={[0.5, 0.6, 0.12]} cor="#59606E" /><Cb p={[0, 0.22, -0.22]} a={[0.5, 0.16, 0.36]} cor="#3A4A60" /></group>;
const LUG: [number, number][] = [[-1.4, 0.5], [-0.47, 0.5], [0.47, 0.5], [1.4, 0.5]];

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const w = (a: number, b: number) => prog(t, a, 0.12) * (1 - prog(t, b, 0.1));
  const ap = prog(t, c.t_luz - 0.2, 0.4) * (1 - prog(t, c.a_tres - 0.8, 0.4));
  const grande = 1 - prog(t, c.a_tres - 0.7, 0.45, ease.inOut), tres = prog(t, c.a_tres - 0.5, 0.45, ease.out) * (1 - prog(t, c.d_fotos - 0.6, 0.4)), casa = prog(t, c.d_fotos - 0.35, 0.5, ease.out), viva = prog(t, c.d_vontade - 1.0, 0.5);
  const s0 = t < c.t_luz - 0.3 ? 1 : 0, sr = w(c.t_rua - 0.35, c.t_porta - 0.3), sp = w(c.t_porta - 0.2, c.t_sala - 0.45), ss = w(c.t_sala - 0.35, c.t_resto - 1.5), sx = w(c.t_resto - 1.4, c.p_vespera - 1.6);
  const fo = prog(t, c.p_quarenta - 0.4, 0.7, ease.linear) * (1 - prog(t, c.p_planta - 0.35, 0.12)), pl = w(c.p_planta - 0.3, c.p_planta + 0.7), fi = w(c.p_planta + 0.8, c.v_tudo - 0.9), foge = prog(t, c.p_filme - 0.8, 1.6, ease.in);
  const es = w(c.v_escolhe - 0.4, c.v_pergunta - 0.3), qu = prog(t, c.v_pergunta - 0.2, 0.25) * (1 - prog(t, c.a_tres - 0.8, 0.2));
  const k1 = prog(t, c.a_chegada - 0.35, 0.3), k2 = prog(t, c.a_dois - 0.2, 0.3), k3 = prog(t, c.a_pergunta - 0.35, 0.3), volta = prog(t, c.v_escolhe - 0.6, 0.6, ease.out);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <mesh position={[0, 0.0, 0]} receiveShadow><boxGeometry args={[5.0, 0.05, 4.4]} /><Mt cor="#3A4A60" /></mesh>
        {grande > 0.02 ? <group position={[0, 1.42, -1.5]} scale={[grande, grande, 1]}><Tela w={3.7} h={1.85} p={1} />
          {s0 ? <Rua /> : null}{sr > 0.02 ? <group scale={[sr, sr, 1]}><Rua /></group> : null}{sp > 0.02 ? <group scale={[sp, sp, 1]}><Por ab={prog(t, c.t_porta - 0.1, 0.45, ease.inOut)} /></group> : null}{ss > 0.02 ? <group scale={[ss, ss, 1]}><Sal /></group> : null}{sx > 0.02 ? <Interro s={0.9 * sx} b={0.4} /> : null}
          {fo > 0.01 ? Array.from({ length: 40 }, (_, i) => fo * 40 > i ? <Cb key={i} p={[-1.53 + (i % 10) * 0.34, 0.6 - Math.floor(i / 10) * 0.4, 0.07]} a={[0.28, 0.3, 0.05]} cor={i % 3 === 0 ? AL : PAPEL} b={0.4} /> : null) : null}
          {pl > 0.02 ? <group scale={[pl, pl, 1]}><Plan /></group> : null}
          {fi > 0.02 ? <group scale={[fi, fi, 1]}><group position={[-1.2, 0.45, 0]}><Rua s={0.42} /></group><group position={[0, 0.45, 0]}><Por ab={1} s={0.5} /></group><group position={[1.15, 0.45, 0]}><Sal s={0.42} /></group><group position={[-1.1, -0.45, 0]}><Plan s={0.42} /></group>{Array.from({ length: 14 }, (_, i) => <Cb key={i} p={[-0.15 + (i % 7) * 0.28, -0.3 - Math.floor(i / 7) * 0.34, 0.07]} a={[0.22, 0.26, 0.05]} cor={AL} b={0.4} />)}</group> : null}
          {es > 0.02 ? <group scale={[es, es, 1]}><group position={[-1.2, 0, 0]}><Rua s={0.48} /></group><Por ab={1} s={0.62} /><group position={[1.2, 0, 0]}><Sal s={0.48} /></group></group> : null}{qu > 0.02 ? <Interro s={1.15 * qu} /> : null}</group> : null}
        {tres > 0.02 ? ([[-1.42, k1, 0], [0, k2, 1], [1.42, k3, 2]] as [number, number, number][]).map(([x, k, i]) => <group key={i} position={[x, 1.42, -1.1]} scale={[tres, tres, 1]}><Tela w={1.24} h={1.6} p={k} verde={k} />{k > 0.02 ? <group scale={[k, k, 1]}>{i === 0 ? <Rua s={0.4} /> : i === 1 ? <Sal s={0.42} /> : <Interro s={0.85} />}</group> : null}</group>) : null}
        {LUG.map(([x, z], i) => <group key={i} scale={[1, Math.max(0.001, 1 - casa), 1]}><Polt p={[x, 0.03, z]} /></group>)}
        {casa < 0.98 ? LUG.map(([x, z], i) => { const f = foge * (1 - volta); return <Boneco key={i} pos={[x + 4.6 * f * (0.7 + i * 0.1), 0.05, z - 0.25 + 0.7 * f]} rot={Math.PI + (f > 0.02 && f < 0.98 ? 1.5 : 0)} escala={0.6 * Math.max(0.001, 1 - casa) * (f > 0.97 ? 0.001 : 1)} surge={1} acende={0.25 + 0.3 * ap} mat={i === 1 ? "aceso" : "argila"} pose={t > c.d_vontade ? "bracos" : "pe"} />; }) : null}
        {casa > 0.02 ? <><Casa pos={[0.45, 0.03, -0.75]} escala={1.35} surge={casa} acende={0.4 + 0.5 * viva} mat={viva > 0.5 ? "aceso" : "argila"} /><Boneco pos={[-1.6 + 1.0 * viva, 0.05, 0.75]} rot={0.6} escala={0.85 * casa} surge={1} acende={0.7} mat="aceso" pose={viva > 0.8 ? "bracos" : "pe"} /><Boneco pos={[1.75, 0.05, 0.6]} rot={-0.6} escala={0.85 * casa} surge={1} gravata acende={0.45} pose="aponta" /></> : null}
        <ConeLuz pos={[0.1, 0.05, -0.2]} alt={6} raio={1.6} p={0.45 - 0.25 * ap} verde={0.8 * Math.max(viva, tres)} />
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
    { id: "tr", pos: T, texto: "TRAILER DO IMÓVEL", tom: "acento", p: ate(0.3, c.t_luz - 0.4) },
    { id: "ru", pos: T, texto: "A RUA", tom: "neutra", p: ate(c.t_rua - 0.3, c.t_porta - 0.35) },
    { id: "po", pos: T, texto: "A PORTA ABRINDO", tom: "neutra", p: ate(c.t_porta - 0.1, c.t_sala - 0.45) },
    { id: "sa", pos: T, texto: "A SALA COM SOL", tom: "neutra", p: ate(c.t_sala - 0.2, c.t_resto - 1.5) },
    { id: "re", pos: T, texto: "E O RESTO?", tom: "acento", p: ate(c.t_resto - 0.8, c.p_vespera - 1.7) },
    { id: "fo", pos: T, texto: "40 FOTOS", tom: "alerta", p: ate(c.p_quarenta - 0.3, c.p_planta - 0.35) },
    { id: "pl", pos: T, texto: "A PLANTA", tom: "alerta", p: ate(c.p_planta - 0.1, c.p_planta + 0.65) },
    { id: "vi", pos: T, texto: "VÍDEO DE 6 MINUTOS", tom: "alerta", p: ate(c.p_planta + 0.9, c.p_filme - 0.4) },
    { id: "fi", pos: T, texto: "COM O FINAL", tom: "alerta", p: ate(c.p_filme, c.v_tudo - 0.9) },
    { id: "es", pos: T, texto: "NÃO MOSTRA TUDO", tom: "neutra", p: ate(c.v_tudo - 0.5, c.v_pergunta - 0.7) },
    { id: "pe", pos: T, texto: "DEIXA UMA PERGUNTA", tom: "acento", p: ate(c.v_pergunta - 0.3, c.a_tres - 0.8) },
    { id: "c1", pos: T, texto: "1. A CHEGADA", tom: "acento", p: ate(c.a_chegada - 0.3, c.a_dois - 0.4) },
    { id: "c2", pos: T, texto: "2. O MELHOR CÔMODO", tom: "acento", p: ate(c.a_dois - 0.1, c.a_pergunta - 0.7) },
    { id: "c3", pos: T, texto: "3. UMA PERGUNTA", tom: "acento", p: ate(c.a_pergunta - 0.35, c.a_mesa - 1.6) },
    { id: "me", pos: T, texto: "“CABERIA SUA MESA?”", tom: "neutra", p: ate(c.a_mesa - 1.2, c.d_fotos - 0.7) },
    { id: "en", pos: T, texto: "“QUERO ENTRAR”", tom: "acento", p: ate(c.d_vontade - 0.7, c.cta_quer - 0.3) },
  ];
};
