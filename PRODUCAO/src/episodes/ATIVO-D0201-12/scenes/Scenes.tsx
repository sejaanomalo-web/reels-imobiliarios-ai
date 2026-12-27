import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0201-12 — "E se o imóvel vazio te ligasse?" (grade 01/02/2027 · 12h · E SE…? · Maquete 3D).
 * O apartamento em corte, vazio, com o telefone tocando → torneira, cartas e ralo → quem descobre é o cliente na porta → a ida de quinze
 * minutos (janela, água, cartas, foto) → o imóvel acende. Hipótese autoral.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>O imóvel <G>ligou</G></> },
  { de: ini(tl, "quarenta") + 0.1, atm: "tensao", chip: "DO OUTRO LADO", titulo: <>Ninguém <G>entra aqui</G></> },
  { de: ini(tl, "cartas") + 0.1, atm: "tensao", chip: "DO OUTRO LADO", titulo: <>Você vem <G>quando</G>?</> },
  { de: ini(tl, "virada") + 0.1, atm: "tensao", chip: "NA VIDA REAL", titulo: <>Quem conta é o <G>cliente</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "dados", chip: "UMA VEZ POR MÊS", titulo: <>Vá <G>sem cliente</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "PRONTO PARA VISITA", titulo: <>Ele <G>mostra</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d: number, ay: number): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, ay + 0.46 * d, d], alvo: [x, ay, 0] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 12.4, 1.2), fov: 40 },
  { t: c.h_vazio, ...est(0.1, 11.7, 1.2), fov: 40, e: ease.inOut },
  { t: c.h_ligar, ...est(0, 12.2, 1.2), fov: 40, e: ease.inOut },
  { t: c.t_quarenta, ...est(-0.1, 11.8, 1.2), fov: 40, e: ease.inOut },
  { t: c.t_torneira, ...est(0.1, 11.7, 1.2), fov: 40, e: ease.inOut },
  { t: c.p_corresponden, ...est(0, 12.2, 1.2), fov: 40, e: ease.inOut },
  { t: c.p_ralo, ...est(-0.1, 11.8, 1.2), fov: 40, e: ease.inOut },
  { t: c.v_liga, ...est(0.1, 11.7, 1.2), fov: 40, e: ease.inOut },
  { t: c.v_cliente, ...est(0, 12.2, 1.2), fov: 40, e: ease.inOut },
  { t: c.v_porta, ...est(-0.1, 11.8, 1.2), fov: 40, e: ease.inOut },
  { t: c.a_mes, ...est(0.1, 11.7, 1.2), fov: 40, e: ease.inOut },
  { t: c.a_janelas, ...est(0, 12.2, 1.2), fov: 40, e: ease.inOut },
  { t: c.a_torneiras, ...est(-0.1, 11.8, 1.2), fov: 40, e: ease.inOut },
  { t: c.a_cartas, ...est(0.1, 11.7, 1.2), fov: 40, e: ease.inOut },
  { t: c.a_foto, ...est(0, 12.2, 1.2), fov: 40, e: ease.inOut },
  { t: c.d_reclama, ...est(-0.1, 11.8, 1.2), fov: 40, e: ease.inOut },
  { t: c.d_mostra, ...est(0.1, 11.7, 1.2), fov: 40, e: ease.inOut },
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
/** Telefone fixo; `t` treme o gancho quando `som` > 0. */
export const Tel: React.FC<{ t: number; som: number }> = ({ t, som }) => { const b = som * 0.05 * Math.sin(t * 46); return <group><Cb p={[0, 0.1, 0]} a={[0.52, 0.2, 0.38]} cor={PAPEL} b={0.35} /><mesh position={[0, 0.21, 0.04]} rotation={[0.1, 0, 0]}><cylinderGeometry args={[0.12, 0.12, 0.04, 24]} /><Mt cor={ESCURO} /></mesh><group position={[0, 0.3 + 0.05 * som + Math.abs(b), -0.06]} rotation={[0, 0, b * 3]}><Cb p={[0, 0, 0]} a={[0.56, 0.08, 0.1]} cor={A.hex} b={0.6} /><Cb p={[-0.24, -0.05, 0]} a={[0.12, 0.1, 0.14]} cor={A.hex} b={0.6} /><Cb p={[0.24, -0.05, 0]} a={[0.12, 0.1, 0.14]} cor={A.hex} b={0.6} /></group>{som > 0.05 ? [0, 1].map((i) => { const k = (t * 1.3 + i / 2) % 1; return <mesh key={i} position={[0, 0.4, 0]} scale={0.6 + 1.4 * k}><torusGeometry args={[0.36, 0.02, 10, 40]} /><meshStandardMaterial color={A.hex} emissive={A.hex} emissiveIntensity={0.9} transparent opacity={som * (1 - k)} /></mesh>; }) : null}</group>; };
/** Apartamento em corte (4,4 × 2,4): parede do fundo com janela, parede da porta à direita e a pia à esquerda. `ab` abre a janela, `on` acende. */
export const Ap: React.FC<{ on: number; ab: number; porta: number }> = ({ on, ab, porta }) => <group><Cb p={[0, 0.03, -0.35]} a={[4.4, 0.06, 2.5]} cor={on > 0.5 ? PAPEL : "#6E7480"} b={0.12 * on} />
  <Cb p={[-1.35, 1.0, -1.6]} a={[1.7, 2.0, 0.08]} cor="#8E9096" b={0.12 * on} /><Cb p={[1.35, 1.0, -1.6]} a={[1.7, 2.0, 0.08]} cor="#8E9096" b={0.12 * on} /><Cb p={[0, 0.35, -1.6]} a={[1.0, 0.7, 0.08]} cor="#8E9096" b={0.12 * on} /><Cb p={[0, 1.85, -1.6]} a={[1.0, 0.3, 0.08]} cor="#8E9096" b={0.12 * on} />
  <Cb p={[-0.27 - 0.42 * ab, 1.2, -1.56]} a={[0.48, 0.98, 0.05]} cor={ab > 0.5 ? A.hex : ACO} b={0.15 + 0.4 * ab} /><Cb p={[0.27 + 0.42 * ab, 1.2, -1.56]} a={[0.48, 0.98, 0.05]} cor={ab > 0.5 ? A.hex : ACO} b={0.15 + 0.4 * ab} />{ab > 0.1 ? <Cb p={[0, 1.2, -1.68]} a={[1.0, 1.0, 0.03]} cor={PAPEL} b={0.9 * ab} /> : null}
  <Cb p={[-2.2, 0.5, -0.35]} a={[0.08, 1.0, 2.5]} cor="#7A8390" /><Cb p={[2.2, 0.5, -1.15]} a={[0.08, 1.0, 0.9]} cor="#7A8390" />
  <group position={[2.2, 0, -0.68]} rotation={[0, -1.25 * porta, 0]}><Cb p={[0, 0.72, 0.36]} a={[0.07, 1.38, 0.72]} cor={porta > 0.5 && on > 0.5 ? A.hex : PAPEL} b={0.3} /></group></group>;
/** Pia com torneira; `pinga` solta gotas, `cor` corre água. */
const Pia: React.FC<{ t: number; pinga: number; cor: number }> = ({ t, pinga, cor }) => <group><Cb p={[0, 0.36, 0]} a={[0.62, 0.72, 0.5]} cor="#59606E" /><Cb p={[0, 0.74, 0]} a={[0.74, 0.08, 0.58]} cor={PAPEL} b={0.3} /><Cb p={[0, 0.98, -0.2]} a={[0.07, 0.46, 0.07]} cor={ACO} b={0.3} /><Cb p={[0, 1.19, -0.07]} a={[0.07, 0.07, 0.32]} cor={ACO} b={0.3} />{pinga > 0.05 ? (() => { const k = (t * 1.1) % 1; return <mesh position={[0, 1.12 - 0.32 * k, 0.07]} scale={pinga}><sphereGeometry args={[0.055, 14, 14]} /><Mt cor={PAPEL} b={0.7} /></mesh>; })() : null}{cor > 0.05 ? <mesh position={[0, 0.96, 0.07]} scale={[1, cor, 1]}><cylinderGeometry args={[0.035, 0.035, 0.36, 14]} /><Mt cor={A.hex} b={0.8} /></mesh> : null}</group>;
/** Cartas no chão. */
const Cartas: React.FC<{ n: number }> = ({ n }) => <group>{Array.from({ length: 6 }, (_, i) => { const k = Math.max(0, Math.min(1, n - i)); return k < 0.02 ? null : <group key={i} position={[(i % 3) * 0.24 - 0.24, 0.09 + 0.045 * i + 0.8 * (1 - k), (i % 2) * 0.22 - 0.1]} rotation={[0, i * 0.7, 0]}><Cb p={[0, 0, 0]} a={[0.36, 0.03, 0.24]} cor={PAPEL} b={0.45} /><Cb p={[0.1, 0.02, -0.05]} a={[0.08, 0.01, 0.08]} cor={AL} b={0.4} /></group>; })}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const som = prog(t, c.h_ligar - 0.6, 0.2) * (1 - prog(t, c.v_liga - 0.4, 0.3)), tel = 1 - prog(t, c.v_liga + 0.2, 0.4, ease.in);
  const ping = prog(t, c.t_torneira - 0.4, 0.3), poca = prog(t, c.t_torneira, 8) * (1 - prog(t, c.a_torneiras + 0.4, 0.6)), corr = prog(t, c.a_torneiras - 0.2, 0.3) * (1 - prog(t, c.a_cartas - 0.6, 0.3)), cartas = 6 * prog(t, c.p_corresponden - 0.5, 1.2, ease.linear) * (1 - prog(t, c.a_cartas - 0.3, 0.5));
  const ralo = prog(t, c.p_ralo - 0.3, 0.3) * (1 - prog(t, c.a_torneiras + 0.6, 0.5));
  const cli = prog(t, c.v_cliente - 0.6, 0.5, ease.out) * (1 - prog(t, c.a_mes - 1.0, 0.4)), por = prog(t, c.v_cliente - 0.7, 0.5, ease.inOut), ent = prog(t, c.a_mes - 0.5, 0.5, ease.out);
  const jan = prog(t, c.a_janelas - 0.3, 0.5, ease.inOut), luz = prog(t, c.a_janelas, 0.5), fi = prog(t, c.d_mostra - 1.0, 0.5, ease.out), fx = c.a_foto;
  const px = 1.35 - 1.35 * prog(t, c.a_janelas - 0.9, 0.7, ease.inOut) - 0.95 * prog(t, c.a_torneiras - 0.7, 0.6, ease.inOut) + 1.9 * prog(t, c.a_cartas - 0.8, 0.7, ease.inOut) - 0.95 * prog(t, fx - 0.6, 0.5, ease.inOut) - 0.6 * fi, pz = 0.1 - 0.55 * prog(t, c.a_janelas - 0.9, 0.7, ease.inOut) + 0.5 * prog(t, c.a_cartas - 0.8, 0.7, ease.inOut);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <mesh position={[0, 0.0, 0]} receiveShadow><boxGeometry args={[5.0, 0.05, 4.4]} /><Mt cor="#3A4A60" /></mesh>
        <Ap on={luz} ab={jan} porta={por * (1 - prog(t, c.a_mes - 0.6, 0.3)) + fi} />
        <group position={[-1.6, 0.06, -0.95]}><Pia t={t} pinga={ping * (1 - prog(t, c.a_torneiras - 0.3, 0.2))} cor={corr} /></group>
        {poca > 0.01 ? <mesh position={[-1.35, 0.075, -0.3]} scale={[0.25 + 0.6 * poca, 1, 0.18 + 0.42 * poca]}><cylinderGeometry args={[1, 1, 0.02, 40]} /><Mt cor="#C9CDD4" b={0.3} /></mesh> : null}
        <group position={[1.5, 0.03, -0.35]}><Cartas n={cartas} /></group>
        {ralo > 0.02 ? <group position={[-0.55, 0.07, 0.45]}><mesh><cylinderGeometry args={[0.15, 0.15, 0.03, 24]} /><Mt cor={ESCURO} /></mesh>{[0, 1, 2].map((i) => { const k = (t * 0.6 + i / 3) % 1; return <mesh key={i} position={[0.07 * Math.sin(t * 3 + i * 2), 0.1 + 0.75 * k, 0]} scale={ralo * (0.6 + 0.8 * k)}><sphereGeometry args={[0.08, 14, 14]} /><meshStandardMaterial color={AL} emissive={AL} emissiveIntensity={0.5} transparent opacity={0.75 * (1 - k)} /></mesh>; })}</group> : null}
        {tel > 0.02 ? <group position={[0.15, 0.07, 0.3]} scale={1.5 * tel}><Tel t={t} som={som} /></group> : null}
        {cli > 0.02 ? <Boneco pos={[1.62, 0.07, 0.3]} rot={-0.7} escala={0.92 * cli} surge={1} acende={0.6} mat="aceso" pose={t > c.v_porta - 0.4 ? "bracos" : "pe"} /> : null}
        {cli > 0.02 ? <Boneco pos={[0.55, 0.07, 0.75]} rot={0.6} escala={0.86 * cli} surge={1} gravata acende={0.35} pose="pe" /> : null}
        {ent > 0.02 ? <Boneco pos={[px, 0.07, pz]} rot={t > fx - 0.5 ? 0.1 : -0.5} escala={0.92 * ent} surge={1} gravata acende={0.45} pose={t > fx - 0.3 ? "aponta" : (jan > 0.2 && t < c.a_janelas + 0.7) || corr > 0.3 ? "bracos" : "pe"} /> : null}
        {t > fx - 0.1 && t < fx + 0.45 ? <mesh position={[px + 0.3, 1.0, pz + 0.4]} scale={0.3 + 0.9 * prog(t, fx, 0.12) * (1 - prog(t, fx + 0.15, 0.25))}><sphereGeometry args={[0.3, 20, 20]} /><meshStandardMaterial color="#F4F4F2" emissive="#F4F4F2" emissiveIntensity={1.2} transparent opacity={0.7} /></mesh> : null}
        {fi > 0.02 ? <Boneco pos={[1.45 - 0.4 * fi, 0.07, 0.35]} rot={-0.5} escala={0.92 * fi} surge={1} acende={0.7} mat="aceso" pose="bracos" /> : null}
        <ConeLuz pos={[0.15, 0.05, 0.2]} alt={6} raio={1.4} p={0.35 + 0.35 * som} verde={0.8 * Math.max(luz, 0)} />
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
  const T: V3 = [0.0, 2.85, -0.4];
  return [
    { id: "tr", pos: T, texto: "TRIIIM!", tom: "acento", p: ate(c.h_ligar - 0.3, c.t_oi - 0.1) },
    { id: "oi", pos: T, texto: "“OI, SOU EU”", tom: "neutra", p: ate(c.t_oi + 0.1, c.t_quarenta - 0.6) },
    { id: "qu", pos: T, texto: "40 DIAS SEM NINGUÉM", tom: "alerta", p: ate(c.t_quarenta - 0.3, c.t_torneira - 0.7) },
    { id: "to", pos: T, texto: "TORNEIRA PINGANDO", tom: "alerta", p: ate(c.t_torneira - 0.4, c.p_corresponden - 0.5) },
    { id: "co", pos: T, texto: "CARTAS NA PORTA", tom: "alerta", p: ate(c.p_corresponden - 0.2, c.p_ralo - 0.6) },
    { id: "ra", pos: T, texto: "O RALO SECOU", tom: "alerta", p: ate(c.p_ralo - 0.3, c.p_vem - 0.4) },
    { id: "ve", pos: T, texto: "“VOCÊ VEM QUANDO?”", tom: "neutra", p: ate(c.p_vem - 0.1, c.v_liga - 0.4) },
    { id: "nl", pos: T, texto: "ELE NÃO LIGA", tom: "neutra", p: ate(c.v_liga - 0.1, c.v_cliente - 0.6) },
    { id: "cl", pos: T, texto: "O CLIENTE DESCOBRE", tom: "alerta", p: ate(c.v_cliente - 0.3, c.a_mes - 1.0) },
    { id: "me", pos: T, texto: "15 MINUTOS POR MÊS", tom: "acento", p: ate(c.a_mes - 0.3, c.a_janelas - 0.6) },
    { id: "ja", pos: T, texto: "ABRA AS JANELAS", tom: "acento", p: ate(c.a_janelas - 0.3, c.a_torneiras - 0.4) },
    { id: "ag", pos: T, texto: "TORNEIRA E DESCARGA", tom: "acento", p: ate(c.a_torneiras - 0.1, c.a_cartas - 0.6) },
    { id: "ca", pos: T, texto: "RECOLHA AS CARTAS", tom: "acento", p: ate(c.a_cartas - 0.3, c.a_foto - 0.45) },
    { id: "fo", pos: T, texto: "FOTO PARA O PROPRIETÁRIO", tom: "acento", p: ate(c.a_foto - 0.15, c.a_bem - 0.6) },
    { id: "be", pos: T, texto: "“ESTÁ TUDO BEM”", tom: "acento", p: ate(c.a_bem - 0.3, c.d_reclama - 0.9) },
    { id: "fi", pos: T, texto: "A VISITA MOSTRA", tom: "acento", p: ate(c.d_mostra - 1.0, c.cta_quer - 0.3) },
  ];
};
