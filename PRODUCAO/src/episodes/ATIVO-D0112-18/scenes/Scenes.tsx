import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { C, type AtmosferaNome } from "../../../theme";
import {
  Bloco, Boneco, ConeLuz, ModulosSistema, Poeira, Predio,
  camAt, ease, prog, sp, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0112-18 — "A casa de Thomas Edison" (grade 12/01/2027 · 18h · HISTÓRIA QUE ENSINA · Maquete 3D).
 * Um só mundo: a casa de concreto com a placa de venda e ninguém → o molde se fecha, o concreto entra, a casa sai pronta → onze casas em Nova Jersey →
 * a fama no letreiro e as pessoas indo embora → travelling até hoje: o anúncio troca de frase; escola, quarto, ônibus; a família chega.
 * Fonte: Invention & Technology Magazine. Maquete ilustrativa; a causa é atribuída a alguns historiadores.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const HOJE: V3 = [14, 0, 0];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "tensao", chip: "UM TERÇO DO PREÇO", titulo: <>Ninguém <G>comprou</G></> },
  { de: ini(tl, "molde") + 0.1, atm: "dados", chip: "A IDEIA DE EDISON", titulo: <>A casa <G>no molde</G></> },
  { de: ini(tl, "fama") + 0.1, atm: "dados", chip: "NOVA JERSEY, 1917", titulo: <>Onze casas <G>prontas</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "A VIRADA", titulo: <>A fama <G>afastou</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "NO SEU ANÚNCIO", titulo: <>Diga o que <G>ela ganha</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "A REGRA", titulo: <>Vergonha <G>afasta</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d: number, ay: number): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, ay + 0.46 * d, d], alvo: [x, ay, 0] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 11.6, 1.2), fov: 40 },
  { t: c.h_ninguem, ...est(0, 12.8, 1.1), fov: 40, e: ease.inOut },
  { t: c.t_molde, ...est(0, 12.0, 1.2), fov: 40, e: ease.inOut },
  { t: c.t_pronta, ...est(0, 12.8, 1.15), fov: 40, e: ease.inOut },
  { t: c.p_onze + 0.4, ...est(0, 12.2, 1.0), fov: 40, e: ease.inOut },
  { t: c.p_salvacao, ...est(0, 13.0, 1.1), fov: 40, e: ease.inOut },
  { t: c.v_coitado, ...est(0, 12.3, 1.1), fov: 40, e: ease.inOut },
  { t: c.a_anuncio - 1.3, ...est(0, 12.4, 1.1), fov: 40 },
  { t: c.a_anuncio + 0.2, ...est(HOJE[0], 12.8, 1.1), fov: 40, e: ease.inOut },
  { t: c.a_bolso + 0.3, ...est(HOJE[0], 12.0, 1.15), fov: 40, e: ease.inOut },
  { t: c.a_onibus, ...est(HOJE[0], 13.0, 1.1), fov: 40, e: ease.inOut },
  { t: c.d_afasta, ...est(HOJE[0], 12.2, 1.1), fov: 40, e: ease.inOut },
  { t: c.cta_quer - 0.3, ...est(HOJE[0], 12.2, 1.1), fov: 40 },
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


const CONC = "#A8A49A", CONC2 = "#8D897F", ACO = "#5C6470", PAPEL = "#E9E5DB";
const Mt: React.FC<{ cor: string; b?: number }> = ({ cor, b = 0 }) => <meshStandardMaterial color={cor} roughness={0.88} emissive={cor} emissiveIntensity={b} />;
const Cb: React.FC<{ p: V3; a: V3; cor: string; b?: number; r?: V3 }> = ({ p, a, cor, b = 0, r = [0, 0, 0] }) => <mesh position={p} rotation={r} castShadow receiveShadow><boxGeometry args={a} /><Mt cor={cor} b={b} /></mesh>;
/** Casa de concreto (1,8 × 1,5 × 1,5) com telhado de quatro águas; `luz` acende as janelas. */
export const CasaConc: React.FC<{ luz?: number; b?: number }> = ({ luz = 0, b = 0.08 }) => <group>
  <Cb p={[0, 0.72, 0]} a={[1.8, 1.44, 1.5]} cor={CONC} b={b} /><mesh position={[0, 1.74, 0]} rotation={[0, Math.PI / 4, 0]} scale={[1, 1, 0.86]} castShadow><coneGeometry args={[1.42, 0.62, 4]} /><Mt cor={CONC2} b={b} /></mesh><Cb p={[0.5, 2.0, -0.2]} a={[0.2, 0.42, 0.2]} cor={CONC2} b={b} />
  <Cb p={[0, 0.34, 0.76]} a={[0.36, 0.68, 0.05]} cor="#2A2D33" /><Cb p={[0, 0.78, 0.92]} a={[0.9, 0.06, 0.4]} cor={CONC2} b={b} />{[-0.38, 0.38].map((x) => <Cb key={x} p={[x, 0.38, 1.06]} a={[0.07, 0.76, 0.07]} cor={CONC} b={b} />)}
  {[[-0.6, 0.5], [0.6, 0.5], [-0.6, 1.1], [0, 1.1], [0.6, 1.1]].map(([x, y], i) => <mesh key={i} position={[x, y, 0.765]}><planeGeometry args={[0.28, 0.32]} /><meshBasicMaterial color={luz > 0.5 ? "#F4F4F2" : "#2A2D33"} /></mesh>)}</group>;
/** Placa na estaca (sem texto; o texto vai em PlacaDef). */
const Estaca: React.FC<{ p: V3; k: number; cor?: string; r?: number }> = ({ p, k, cor = PAPEL, r = 0 }) => k < 0.02 ? null : <group position={p} rotation={[0, r, 0]} scale={k}><Cb p={[0, 0.35, 0]} a={[0.07, 0.7, 0.07]} cor="#5D4636" /><Cb p={[0, 0.85, 0.03]} a={[0.8, 0.5, 0.05]} cor={cor} b={0.25} /><Cb p={[0, 0.85, 0.065]} a={[0.5, 0.07, 0.01]} cor="#2A2D33" /><Cb p={[0, 0.72, 0.065]} a={[0.34, 0.05, 0.01]} cor="#59606E" /></group>;
/** Molde de aço: quatro placas que fecham (f=1) e caem para fora (cai=1). */
const Molde: React.FC<{ f: number; cai: number }> = ({ f, cai }) => f < 0.01 ? null : <group>{[0, 1, 2, 3].map((i) => { const a = (i * Math.PI) / 2, larg = i % 2 ? 1.62 : 1.94, dist = (i % 2 ? 0.98 : 0.83) + 2.2 * (1 - f); return <group key={i} rotation={[0, a, 0]}><group position={[0, 0, dist]} rotation={[(Math.PI / 2 - 0.04) * cai, 0, 0]}><group position={[0, 0.8, 0]}><Cb p={[0, 0, 0]} a={[larg, 1.6, 0.07]} cor={ACO} b={0.12} />{[-0.5, 0, 0.5].map((y) => <Cb key={y} p={[0, y, 0.06]} a={[larg, 0.07, 0.07]} cor="#7A8390" b={0.12} />)}{[-0.33, 0.33].map((x) => <Cb key={x} p={[x * larg, 0, 0.06]} a={[0.07, 1.6, 0.07]} cor="#7A8390" b={0.12} />)}</group></group></group>; })}</group>;
const Onibus: React.FC<{ k: number; x: number }> = ({ k, x }) => k < 0.02 ? null : <group position={[x, 0.03, 1.9]} scale={k}><Cb p={[0, 0.42, 0]} a={[1.5, 0.56, 0.5]} cor="#C4C8D0" b={0.15} /><Cb p={[0, 0.2, 0.01]} a={[1.52, 0.1, 0.5]} cor={A.hex} b={0.4} />{[-0.52, -0.17, 0.18, 0.53].map((w) => <Cb key={w} p={[w, 0.52, 0.255]} a={[0.26, 0.24, 0.01]} cor="#22304A" />)}{[-0.45, 0.45].map((w) => <mesh key={w} position={[w, 0.12, 0.24]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.13, 0.13, 0.08, 18]} /><Mt cor="#22252C" /></mesh>)}</group>;
/** Rua com onze casas: 6 atrás, 5 na frente. */
const RUA: [number, number][] = [...[0, 1, 2, 3, 4, 5].map((i): [number, number] => [-2.05 + i * 0.82, -0.95]), ...[0, 1, 2, 3, 4].map((i): [number, number] => [-1.64 + i * 0.82, 0.35])];

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const s = (at: number, d = 0.35) => sp(t, at - d, { damping: 12, stiffness: 170 });
  const X = HOJE[0];
  const mundo = 1 - prog(t, c.a_anuncio - 0.75, 0.4), cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const some1 = 1 - prog(t, c.t_lampada + 0.2, 0.4), fecha = prog(t, c.t_molde - 0.9, 0.8, ease.inOut), cai = prog(t, c.t_pronta - 0.45, 0.6, ease.in);
  const casa2 = t > c.t_pronta - 0.55 ? 1 : 0, jato = prog(t, c.t_concreto - 0.3, 0.3) * (1 - prog(t, c.t_pronta - 1.0, 0.3));
  const molde = fecha * (1 - prog(t, c.p_dezessete - 0.75, 0.3)), rua = 1 - prog(t, c.p_dezessete - 0.7, 0.35);
  const foge = prog(t, c.p_salvacao + 0.25, 1.6, ease.inOut);
  const andaH = prog(t, 0.2, c.h_ninguem + 1.0, ease.linear);
  const troca = prog(t, c.a_ganha - 0.3, 0.35), perto = prog(t, c.d_atrai - 0.6, 1.0, ease.inOut);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={20} />
      {mundo > 0.001 ? (
        <group scale={[1, Math.max(0.001, mundo), 1]}>
          <Bloco pos={[0, 0, 0.35]} tam={[5.5, 0.04, 4.9]} surge={s(0.02, 0.3)} mat="grafite" />
          {/* 1 · a casa à venda e quem passa direto */}
          {some1 > 0.01 ? <group position={[0, 0.04, -0.3]} scale={1.15 * some1 * s(0.05, 0.35)}><CasaConc luz={0} /></group> : null}
          <Estaca p={[-1.55, 0.04, 0.95]} k={s(0.1, 0.35) * some1} r={0.25} />
          {some1 > 0.01 ? [0, 1, 2].map((i) => <group key={i} scale={some1}><Boneco pos={[-3.2 + i * 1.3 + 3.6 * andaH, 0.04, 1.75 + 0.18 * (i % 2)]} rot={1.5} escala={0.7} surge={1} acende={0.1} /></group>) : null}
          {/* 2 · o molde, o concreto, a casa pronta */}
          <group position={[0, 0.04, -0.3]} scale={1.05}>
            {casa2 && rua > 0.01 ? <group scale={rua}><CasaConc luz={t > c.t_pronta + 0.2 ? 1 : 0} b={0.12} /></group> : null}
            {molde > 0.01 ? <group scale={[1, t > c.p_dezessete - 0.75 ? molde : 1, 1]}><Molde f={fecha} cai={cai} /></group> : null}
            {jato > 0.02 ? <group><mesh position={[0, 2.12, 0]} rotation={[Math.PI, 0, 0]}><coneGeometry args={[0.42 * jato, 0.5, 20, 1, true]} /><meshStandardMaterial color="#7A8390" side={2} /></mesh><mesh position={[0, 1.6, 0]}><cylinderGeometry args={[0.13 * jato, 0.17 * jato, 1.1, 14]} /><Mt cor={CONC} b={0.25} /></mesh>{[0, 1, 2, 3].map((i) => <mesh key={i} position={[0.12 * Math.sin(i * 2.4), 2.5 - ((t * 1.7 + i * 0.25) % 1) * 0.6, 0.1 * Math.cos(i * 2)]}><dodecahedronGeometry args={[0.1, 0]} /><Mt cor={CONC} b={0.2} /></mesh>)}</group> : null}
          </group>
          {/* 3 · onze casas e a fama */}
          {RUA.map(([x, z], i) => { const k = s(c.p_dezessete - 0.1 + i * 0.06, 0.3); return k > 0.02 ? <group key={i} position={[x, 0.04, z]} scale={0.38 * k}><CasaConc luz={0} /></group> : null; })}
          <Estaca p={[2.05, 0.04, 0.5]} k={s(c.p_problema, 0.4)} r={-0.3} cor={t > c.p_salvacao - 0.2 ? C.warn : PAPEL} />
          {[-1.5, -0.7, 0.1, 0.9].map((x, i) => { const k = s(c.p_problema + 0.1 + i * 0.1, 0.35) * (1 - prog(t, c.v_coitado + 0.2, 0.4)); return k > 0.02 ? <group key={x} position={[x * (1 + 0.55 * foge), 0.04, 1.5 + 0.9 * foge]} scale={k}><Boneco pos={[0, 0, 0]} rot={Math.PI + (Math.PI + 0.5 * Math.sin(i)) * prog(t, c.p_salvacao + 0.1 + i * 0.08, 0.35)} escala={0.62} surge={1} acende={0.1} /></group> : null; })}
          <ConeLuz pos={[0, 0, -0.3]} alt={6} raio={1.7} p={0.7 * prog(t, 0.1, 0.4) * (1 - prog(t, c.p_dezessete - 0.7, 0.3))} />
        </group>
      ) : null}
      {t > c.a_anuncio - 1.6 ? (
        <>
          <group scale={[1, Math.max(0.001, cena), 1]}>
            <mesh position={[X, 0.02, 0.35]} receiveShadow><boxGeometry args={[5.5, 0.05, 4.9]} /><Mt cor="#59606E" /></mesh>
            <group position={[X, 0.04, 0]}>
              <group position={[0, 0, -0.55]}><Predio pos={[0, 0, 0]} andares={4} escala={0.8} surge={s(c.a_anuncio - 0.5, 0.4)} acende={0.12 + 0.35 * troca} /></group>
              <Estaca p={[-0.95, 0, 0.75]} k={1.15 * s(c.a_anuncio, 0.4)} r={0.15} cor={troca > 0.5 ? A.hex : t > c.a_bolso - 0.3 ? C.warn : PAPEL} />
              {/* escola na esquina */}
              {(() => { const k = s(c.a_escola, 0.4); return k > 0.02 ? <group position={[-1.95, 0, -0.7]} scale={k}><Cb p={[0, 0.4, 0]} a={[1.15, 0.8, 0.8]} cor="#C4C8D0" b={0.12} /><mesh position={[0, 0.98, 0]} rotation={[0, Math.PI / 4, 0]}><coneGeometry args={[0.4, 0.4, 4]} /><Mt cor="#59606E" /></mesh><Cb p={[0, 1.42, 0]} a={[0.03, 0.55, 0.03]} cor="#F4F4F2" /><Cb p={[0.17, 1.58, 0]} a={[0.32, 0.2, 0.02]} cor={A.hex} b={0.5} /><Cb p={[0, 0.24, 0.41]} a={[0.26, 0.48, 0.02]} cor="#2A2D33" />{[-0.38, 0.38].map((x) => <Cb key={x} p={[x, 0.45, 0.41]} a={[0.24, 0.24, 0.02]} cor="#22304A" />)}</group> : null; })()}
              {/* quarto do bebê: berço */}
              {(() => { const k = s(c.a_quarto, 0.4); return k > 0.02 ? <group position={[1.85, 0, -0.35]} scale={1.15 * k}><Cb p={[0, 0.3, 0]} a={[0.95, 0.07, 0.6]} cor="#8F6B4E" />{[-0.45, 0.45].map((x) => <Cb key={x} p={[x, 0.42, 0]} a={[0.06, 0.84, 0.6]} cor="#A47C5A" b={0.1} />)}{[0, 1, 2, 3, 4, 5].map((i) => <Cb key={i} p={[-0.36 + i * 0.145, 0.5, 0.28]} a={[0.035, 0.44, 0.035]} cor="#A47C5A" b={0.1} />)}<Cb p={[0, 0.73, 0.28]} a={[0.95, 0.05, 0.05]} cor="#A47C5A" b={0.1} /><Cb p={[0, 0.4, -0.02]} a={[0.82, 0.14, 0.46]} cor="#F4F4F2" b={0.2} /><Cb p={[0.12, 0.49, 0]} a={[0.5, 0.05, 0.47]} cor={A.hex} b={0.35} /></group> : null; })()}
              <Onibus k={s(c.a_onibus, 0.4)} x={2.6 - 1.75 * prog(t, c.a_onibus - 0.35, 1.0, ease.out)} />
              {/* a família se aproxima */}
              {[0, 1, 2].map((i) => { const k = s(c.d_atrai - 0.55 + i * 0.08, 0.3); return k > 0.02 ? <group key={i} position={[-1.95 + i * 0.52 + 0.55 * perto, 0, 1.75 - 0.35 * perto]} scale={k}><Boneco pos={[0, 0, 0]} rot={2.6} escala={i === 1 ? 0.48 : 0.76} surge={1} acende={0.25} pose={i === 0 && t > c.d_atrai ? "aponta" : "pe"} /></group> : null; })}
            </group>
          </group>
          <ConeLuz pos={[X, 0, -0.4]} alt={6} raio={1.6} p={0.6 * prog(t, c.a_anuncio - 0.3, 0.4) * cena} verde={troca} />
        </>
      ) : null}
      <ModulosSistema t={t} tl={tl} segPergunta="s7" segComente="s7" base={CTA_BASE} />
      <ConeLuz pos={CTA_BASE} alt={6.5} raio={2.6} p={prog(t, c.cta_quer + 0.3, 0.8)} verde={prog(t, c.cta_comment, 0.6)} />
    </>
  );
};

export const holofote = (t: number, c: Record<string, number>, _tl: Timeline) => {
  if (t >= c.cta_quer) return { pos: [CTA_BASE[0] + 0.4, 7.5, CTA_BASE[2] + 2.4] as V3, alvo: CTA_BASE, intensidade: prog(t, c.cta_quer + 0.3, 0.8) };
  if (t >= c.a_anuncio - 1.2) return { pos: [HOJE[0], 8, 5] as V3, alvo: HOJE, intensidade: 0.5 * prog(t, c.a_anuncio - 1.2, 0.6) };
  return { pos: [0.6, 8, 6] as V3, alvo: [0, 0, 0] as V3, intensidade: 0.6 * prog(t, 0.0, 0.4) * (1 - prog(t, c.a_anuncio - 1.6, 0.35)) };
};

export const placas = (t: number, c: Record<string, number>, _tl: Timeline): PlacaDef[] => {
  const ate = (de: number, fim: number) => prog(t, de, 0.35) * (1 - prog(t, fim, 0.3));
  const X = HOJE[0]; const T: V3 = [0, 2.95, 0], R: V3 = [0, 1.75, -0.6], U: V3 = [X, 2.72, -0.5];
  return [
    { id: "vd", pos: T, texto: "À VENDA", tom: "neutra", p: ate(0.15, c.h_terco - 0.6) },
    { id: "te", pos: T, texto: "1/3 DO PREÇO", tom: "acento", p: ate(c.h_terco - 0.25, c.h_mes - 0.4) },
    { id: "ni", pos: T, texto: "NINGUÉM COMPROU", tom: "alerta", p: ate(c.h_ninguem - 0.2, c.t_lampada - 0.8) },
    { id: "ed", pos: T, texto: "O DA LÂMPADA", tom: "neutra", p: ate(c.t_lampada - 0.4, c.t_molde - 0.9) },
    { id: "mo", pos: T, texto: "UM MOLDE GIGANTE", tom: "neutra", p: ate(c.t_molde - 0.5, c.t_concreto - 0.55) },
    { id: "co", pos: T, texto: "O CONCRETO ENTRA", tom: "neutra", p: ate(c.t_concreto - 0.2, c.t_pronta - 0.8) },
    { id: "pr", pos: T, texto: "CASA PRONTA", tom: "acento", p: ate(c.t_pronta - 0.3, c.p_dezessete - 0.9) },
    { id: "on", pos: R, texto: "ONZE CASAS", tom: "acento", p: ate(c.p_onze - 0.25, c.p_problema - 0.7) },
    { id: "na", pos: R, texto: "NÃO ERA A CASA", tom: "neutra", p: ate(c.p_problema - 0.3, c.p_historiadore - 0.5) },
    { id: "fa", pos: R, texto: "FOI A FAMA", tom: "neutra", p: ate(c.p_historiadore - 0.1, c.p_salvacao - 0.5) },
    { id: "sa", pos: R, texto: "SALVAÇÃO DO CORTIÇO", tom: "alerta", p: ate(c.p_salvacao - 0.2, c.v_morar - 0.5) },
    { id: "ci", pos: R, texto: "CASA DE COITADO", tom: "alerta", p: ate(c.v_coitado - 0.5, c.a_anuncio - 1.3) },
    { id: "bo", pos: U, texto: "CABE NO SEU BOLSO", tom: "alerta", p: ate(c.a_bolso - 0.35, c.a_ganha - 0.6) },
    { id: "ga", pos: U, texto: "O QUE ELA GANHA", tom: "neutra", p: ate(c.a_ganha - 0.25, c.a_escola - 0.3) },
    { id: "es", pos: U, texto: "ESCOLA NA ESQUINA", tom: "acento", p: ate(c.a_escola, c.a_quarto - 0.45) },
    { id: "qu", pos: U, texto: "QUARTO DO BEBÊ", tom: "acento", p: ate(c.a_quarto - 0.1, c.a_onibus - 0.45) },
    { id: "ob", pos: U, texto: "ÔNIBUS NA PORTA", tom: "acento", p: ate(c.a_onibus - 0.1, c.d_atrai - 0.8) },
    { id: "at", pos: U, texto: "RESPEITO APROXIMA", tom: "acento", p: ate(c.d_atrai, c.cta_quer - 0.4) },
  ];
};
