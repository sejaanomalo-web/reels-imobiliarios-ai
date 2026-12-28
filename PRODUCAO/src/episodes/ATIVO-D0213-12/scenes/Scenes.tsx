import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0213-12 — "E se alguém embaralhasse as fotos do anúncio?" (grade 13/02/2027 · 12h · E SE…? · Maquete 3D).
 * Cômodos soltos no ar → banheiro sem dono → já nasce embaralhado → encaixar na ordem de quem anda → a foto de ligação → o passeio.
 * Hipótese autoral; planta ilustrativa.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>Fotos <G>embaralhadas</G></> },
  { de: ini(tl, "fotos") + 0.1, atm: "explicacao", chip: "O CLIENTE VÊ", titulo: <>Que casa <G>é essa?</G></> },
  { de: ini(tl, "duvida") + 0.1, atm: "dilema", chip: "O CLIENTE PENSA", titulo: <>De quem é <G>isso?</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "tensao", chip: "O SEU ANÚNCIO", titulo: <>Já nasce <G>assim</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "dados", chip: "A ORDEM", titulo: <>Como se <G>anda</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "O PASSEIO", titulo: <>Dá para <G>passear</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d: number, ay: number): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, ay + 0.46 * d, d], alvo: [x, ay, 0] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 12.3, 1.35), fov: 40 },
  { t: c.h_embaralhasse, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.h_anuncio, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
  { t: c.t_banheiro, ...est(0, 12.1, 1.35), fov: 40, e: ease.inOut },
  { t: c.t_fachada, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.t_quarto, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
  { t: c.t_outro, ...est(0, 12.1, 1.35), fov: 40, e: ease.inOut },
  { t: c.t_entende, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.p_quarto, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
  { t: c.p_corredor, ...est(0, 12.1, 1.35), fov: 40, e: ease.inOut },
  { t: c.p_cozinha, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.p_proximo, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
  { t: c.v_nasce, ...est(0, 12.1, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_ordem, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_porta, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_sala, ...est(0, 12.1, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_cozinha, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_corredor, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_quarto, ...est(0, 12.1, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_vista, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_ligacao, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_foto, ...est(0, 12.1, 1.35), fov: 40, e: ease.inOut },
  { t: c.d_passear, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.d_montar, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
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
/** Cômodo (1,04 × 1,04, chão no plano xz, parede ao fundo e à esquerda): 0 porta, 1 sala, 2 cozinha, 3 corredor, 4 quarto, 5 banheiro, 6 vista, 7 outro banheiro. `m` 1 verde, −1 alerta. */
export const Comd: React.FC<{ k: number; m?: number }> = ({ k, m = 0 }) => { const ch = m > 0.5 ? A.hex : m < -0.5 ? DS.cor.alerta.hex : "#3A4A60", b = Math.abs(m) > 0.5 ? 0.45 : 0, W = PAPEL, G = "#8E9096"; return <group><Cb p={[0, 0, 0]} a={[1.04, 0.07, 1.04]} cor={ch} b={b} /><Cb p={[0, 0.19, -0.49]} a={[1.04, 0.32, 0.06]} cor={W} b={0.15} /><Cb p={[-0.49, 0.19, 0]} a={[0.06, 0.32, 1.04]} cor={W} b={0.15} />
  {k === 0 ? <group><Cb p={[0.05, 0.3, -0.44]} a={[0.42, 0.54, 0.08]} cor={A.hex} b={0.35} /><Cb p={[0.05, 0.05, 0.12]} a={[0.5, 0.04, 0.32]} cor={G} /></group> : k === 1 ? <group><Cb p={[0, 0.15, -0.26]} a={[0.74, 0.2, 0.28]} cor={G} /><Cb p={[0, 0.3, -0.38]} a={[0.74, 0.24, 0.1]} cor={G} /><Cb p={[0.02, 0.1, 0.22]} a={[0.4, 0.1, 0.24]} cor={W} /></group> : k === 2 ? <group><Cb p={[-0.05, 0.17, -0.32]} a={[0.82, 0.26, 0.26]} cor={W} /><Cb p={[0.1, 0.31, -0.32]} a={[0.32, 0.03, 0.2]} cor="#22252C" /><Cb p={[0.34, 0.36, 0.05]} a={[0.26, 0.64, 0.26]} cor={G} /></group> : k === 3 ? <group>{[-0.2, 0.26].map((x) => <Cb key={x} p={[x, 0.26, -0.44]} a={[0.3, 0.46, 0.08]} cor={G} />)}<Cb p={[0.03, 0.05, 0.1]} a={[0.8, 0.03, 0.26]} cor={W} /></group> : k === 4 ? <group><Cb p={[0.02, 0.13, -0.02]} a={[0.62, 0.16, 0.78]} cor={W} b={0.1} /><Cb p={[0.02, 0.24, -0.28]} a={[0.5, 0.09, 0.18]} cor={G} /><Cb p={[0.02, 0.22, 0.14]} a={[0.64, 0.05, 0.42]} cor="#59606E" /></group> : k === 6 ? <group><Cb p={[0, 0.34, -0.5]} a={[1.0, 0.6, 0.05]} cor="#22252C" /><mesh position={[0.16, 0.4, -0.45]}><sphereGeometry args={[0.15, 20, 16]} /><meshStandardMaterial color={A.hex} emissive={A.hex} emissiveIntensity={0.6} /></mesh>{[-0.3, 0, 0.3].map((x) => <Cb key={x} p={[x, 0.16, 0.34]} a={[0.04, 0.26, 0.04]} cor={W} />)}<Cb p={[0, 0.3, 0.34]} a={[0.8, 0.05, 0.05]} cor={W} /></group> : <group><Cb p={[-0.18, 0.14, -0.1]} a={[0.36, 0.2, 0.62]} cor={W} b={0.15} /><Cb p={[-0.18, 0.25, -0.1]} a={[0.26, 0.02, 0.5]} cor="#C9CDD4" b={0.3} /><Cb p={[0.27, 0.13, -0.3]} a={[0.24, 0.2, 0.3]} cor={W} b={0.15} /><Cb p={[0.27, 0.32, -0.41]} a={[0.26, 0.24, 0.1]} cor={W} b={0.15} /></group>}</group>; };
/** Lugar de cada cômodo na planta montada (x, z) e solto no ar (x, y). */
const PL: [number, number][] = [[-1.62, 0.54], [-0.54, 0.54], [0.54, 0.54], [1.62, 0.54], [1.62, -0.54], [0.54, -0.54], [-1.62, -0.54], [-0.54, -0.54]];
const SO: [number, number, number][] = [[1.55, 0.95, 0.15], [-1.55, 0.85, -0.2], [0.05, 2.15, 0.12], [-0.78, 1.45, 0.3], [1.5, 2.1, -0.15], [-1.5, 2.15, 0.22], [0.8, 1.45, -0.3], [0.05, 0.95, -0.1]];

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const cai = [c.a_porta, c.a_sala, c.a_cozinha, c.a_corredor, c.a_quarto, c.a_quarto + 0.7, c.a_vista, c.a_quarto + 1.1].map((x) => prog(t, x - 0.5, 0.5, ease.inOut));
  const foge = prog(t, c.p_proximo - 0.4, 0.5, ease.in) * (1 - prog(t, c.v_nasce - 1.6, 0.45, ease.out)), gira = 1 + 1.6 * prog(t, c.v_nasce - 0.4, 0.4) * (1 - prog(t, c.a_ordem - 0.4, 0.4));
  const foco = (k: number) => { const q = (a: number, b: number) => t > a - 0.3 && t < b - 0.3; return k === 5 ? (q(c.t_banheiro, c.t_fachada) ? 1 : q(c.p_quarto - 1.1, c.p_cozinha) ? -1 : q(c.a_quarto + 0.8, c.a_vista) ? 1 : 0) : k === 0 ? (q(c.t_fachada, c.t_quarto) || q(c.a_porta, c.a_sala) ? 1 : 0) : k === 4 ? (q(c.t_quarto, c.t_outro) || q(c.p_quarto, c.p_corredor) || q(c.a_quarto, c.a_vista) ? 1 : 0) : k === 7 ? (q(c.t_outro, c.t_outro + 1.6) ? 1 : 0) : k === 2 ? (q(c.p_cozinha, c.p_proximo) ? -1 : q(c.a_cozinha, c.a_corredor) ? 1 : 0) : k === 3 ? (q(c.p_corredor, c.p_cozinha) || q(c.a_corredor, c.a_quarto) || q(c.a_foto, c.d_passear) ? 1 : 0) : k === 1 ? (q(c.a_sala, c.a_cozinha) ? 1 : 0) : q(c.a_vista, c.a_ligacao) ? 1 : 0; };
  const sai = prog(t, c.a_ligacao - 0.35, 0.3) * (1 - prog(t, c.a_foto - 0.2, 0.4, ease.inOut)), mesa = prog(t, c.a_ordem - 0.6, 0.4, ease.out);
  const and = prog(t, c.d_passear - 0.6, c.cta_quer - c.d_passear - 0.2, ease.inOut) * 6, seg = Math.min(5, Math.floor(and)), fr = and - seg, RT = [0, 1, 2, 3, 4, 5, 6];
  const ax = PL[RT[seg]][0] + (PL[RT[seg + 1]][0] - PL[RT[seg]][0]) * fr, az = PL[RT[seg]][1] + (PL[RT[seg + 1]][1] - PL[RT[seg]][1]) * fr, pass = prog(t, c.d_passear - 0.8, 0.25);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0.0, 0]} a={[4.8, 0.06, 3.2]} cor="#59606E" />
        <group position={[0, 1.42, -0.75]} rotation={[0.72, 0, 0]}>
          <Cb p={[0, -0.09, 0]} a={[4.5 * Math.max(0.001, mesa), 0.08, 2.35]} cor="#22252C" />
          {[0, 1, 2, 3, 4, 5].map((i) => { const [x1, z1] = PL[i], [x2, z2] = PL[i + 1], on = prog(t, [c.a_sala, c.a_cozinha, c.a_corredor, c.a_quarto, c.a_quarto + 0.7, c.a_vista][i] + 0.05, 0.2); return on > 0.02 ? <Cb key={i} p={[(x1 + x2) / 2, 0.52, (z1 + z2) / 2 + 0.16]} a={[Math.max(0.07, Math.abs(x2 - x1) * on), 0.05, Math.max(0.07, Math.abs(z2 - z1) * on)]} cor={A.hex} b={0.7} /> : null; })}
          {pass > 0.02 ? <Boneco pos={[ax, 0.06, az + 0.16]} rot={0} escala={0.42 * pass} surge={1} gravata={false} acende={0.8} mat="aceso" pose="pe" /> : null}
        </group>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => { const q = k === 3 ? cai[3] * (1 - sai) : cai[k], [sx, sy, sr] = SO[k], [px, pz] = PL[k], cs = Math.cos(0.72), sn = Math.sin(0.72), f = foco(k), some = (k === 6 && q < 0.02) || (k === 3 && t < c.a_corredor - 0.5) ? 0 : 1, ap = k === 6 ? prog(t, c.a_vista - 0.55, 0.15) : k === 3 ? Math.max(prog(t, c.a_corredor - 0.55, 0.15)) : prog(t, -0.35 + k * 0.09, 0.25, ease.out);
          if (some === 0 && ap < 0.02) return null;
          const fx = sx + (sx >= 0 ? 4 : -4) * foge + 0.06 * gira * Math.sin(t * 1.3 * gira + k * 2), fy = sy + 0.07 * gira * Math.sin(t * 1.7 + k), ey = 1.42 + (0.0) * cs - pz * sn, ez = -0.75 + pz * cs;
          return <group key={k} position={[fx + (px - fx) * q, fy + (ey - fy) * q + 0.5 * Math.sin(Math.PI * q), 0.1 + (ez - 0.1) * q]} rotation={[0.95 + (0.72 - 0.95) * q, sr * (1 - q) * gira, sr * (1 - q) * gira]} scale={Math.max(0.001, ap * (0.92 + 0.1 * q + (q < 0.5 && Math.abs(f) > 0.5 ? 0.12 : 0)))}><Comd k={k} m={k === 3 && sai > 0.3 ? -1 : f} /></group>; })}
        <Boneco pos={[mesa > 0.1 ? -2.0 : 0.0, 0.03, 1.25]} rot={mesa > 0.1 ? 0.45 : 0} escala={0.5} surge={1} gravata={mesa > 0.1} acende={0.5} mat={mesa > 0.1 ? "aceso" : "argila"} pose={mesa > 0.1 ? "aponta" : t > c.t_entende - 0.4 && t < c.v_nasce ? "bracos" : "pe"} />
        <ConeLuz pos={[0, 0.05, -0.2]} alt={6} raio={2.0} p={0.45} verde={0.6 * pass} />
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
  const T: V3 = [0.0, 3.05, -0.6];
  return [
    { id: "a1", pos: T, texto: "8 FOTOS, NENHUMA ORDEM", tom: "neutra", p: ate(c.h_embaralhasse - 0.7, c.t_banheiro - 0.5) },
    { id: "b1", pos: T, texto: "BANHEIRO", tom: "neutra", p: ate(c.t_banheiro - 0.25, c.t_fachada - 0.3) },
    { id: "b2", pos: T, texto: "FACHADA", tom: "neutra", p: ate(c.t_fachada - 0.1, c.t_quarto - 0.3) },
    { id: "b3", pos: T, texto: "QUARTO", tom: "neutra", p: ate(c.t_quarto - 0.1, c.t_outro - 0.3) },
    { id: "b4", pos: T, texto: "OUTRO BANHEIRO?", tom: "alerta", p: ate(c.t_outro - 0.1, c.t_entende - 1.6) },
    { id: "b5", pos: T, texto: "NÃO ENTENDE A CASA", tom: "alerta", p: ate(c.t_entende - 0.9, c.p_quarto - 1.3) },
    { id: "c1", pos: T, texto: "DO QUARTO?", tom: "neutra", p: ate(c.p_quarto - 0.9, c.p_corredor - 0.35) },
    { id: "c2", pos: T, texto: "OU DO CORREDOR?", tom: "neutra", p: ate(c.p_corredor - 0.15, c.p_cozinha - 0.4) },
    { id: "c3", pos: T, texto: "E A COZINHA?", tom: "neutra", p: ate(c.p_cozinha - 0.15, c.p_proximo - 1.6) },
    { id: "c4", pos: T, texto: "PRÓXIMO ANÚNCIO", tom: "alerta", p: ate(c.p_proximo - 0.9, c.v_nasce - 1.4) },
    { id: "v1", pos: T, texto: "NASCE EMBARALHADO", tom: "alerta", p: ate(c.v_nasce - 0.8, c.a_ordem - 0.8) },
    { id: "d0", pos: T, texto: "NA ORDEM DE QUEM ANDA", tom: "acento", p: ate(c.a_ordem - 0.5, c.a_porta - 0.4) },
    { id: "d1", pos: T, texto: "1 · PORTA", tom: "acento", p: ate(c.a_porta - 0.15, c.a_sala - 0.3) },
    { id: "d2", pos: T, texto: "2 · SALA", tom: "acento", p: ate(c.a_sala - 0.1, c.a_cozinha - 0.3) },
    { id: "d3", pos: T, texto: "3 · COZINHA", tom: "acento", p: ate(c.a_cozinha - 0.1, c.a_corredor - 0.3) },
    { id: "d4", pos: T, texto: "4 · CORREDOR", tom: "acento", p: ate(c.a_corredor - 0.1, c.a_quarto - 0.3) },
    { id: "d5", pos: T, texto: "5 · QUARTO E BANHEIRO", tom: "acento", p: ate(c.a_quarto - 0.1, c.a_vista - 0.4) },
    { id: "d6", pos: T, texto: "6 · VISTA", tom: "acento", p: ate(c.a_vista - 0.15, c.a_ligacao - 0.5) },
    { id: "d7", pos: T, texto: "FALTOU LIGAÇÃO?", tom: "alerta", p: ate(c.a_ligacao - 0.25, c.a_foto - 0.4) },
    { id: "d8", pos: T, texto: "CORREDOR COM 2 PORTAS", tom: "acento", p: ate(c.a_foto - 0.1, c.d_passear - 1.0) },
    { id: "e1", pos: T, texto: "PASSEAR PELA CASA", tom: "acento", p: ate(c.d_passear - 0.7, c.d_montar - 0.7) },
    { id: "e2", pos: T, texto: "SEM QUEBRA-CABEÇA", tom: "acento", p: ate(c.d_montar - 0.4, c.cta_quer - 0.2) },
  ];
};
