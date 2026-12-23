import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { C, type AtmosferaNome } from "../../../theme";
import {
  Bloco, Boneco, Casa, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, sp, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0111-18 — "A cidade atrás da parede" (grade 11/01/2027 · 18h · HISTÓRIA QUE ENSINA · Maquete 3D).
 * Um só mundo: a casa em cima da rocha em corte; a parede do porão cai e os andares acendem (cozinha, estábulo, capela, poço) → vinte mil pessoas → tudo se apaga →
 * travelling até hoje: a parede da sala fica transparente e mostra canos e fios → a foto da obra → a prancheta → a furadeira do próximo dono.
 * Fonte: Wikipedia, Derinkuyu underground city. Maquete ilustrativa, com menos andares do que a cidade real.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const SALA: V3 = [14, 0, 0];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "tensao", chip: "O PORÃO", titulo: <>Atrás <G>da parede</G></> },
  { de: ini(tl, "sala") + 0.1, atm: "dados", chip: "TURQUIA, 1963", titulo: <>Uma sala, <G>um túnel</G></> },
  { de: ini(tl, "andares") + 0.1, atm: "dados", chip: "DERINKUYU", titulo: <>Uma cidade <G>na rocha</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "A VIRADA", titulo: <>A casa <G>não conta</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "NA CAPTAÇÃO", titulo: <>Pergunte <G>ao dono</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "A REGRA", titulo: <>Foto <G>antes do furo</G></> },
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
  { t: c.h_cidade, ...est(0, 12.9, 1.15), fov: 40, e: ease.inOut },
  { t: c.t_sala, ...est(0, 12.0, 1.2), fov: 40, e: ease.inOut },
  { t: c.p_andares, ...est(0, 12.9, 1.1), fov: 40, e: ease.inOut },
  { t: c.p_poco, ...est(0, 11.9, 1.05), fov: 40, e: ease.inOut },
  { t: c.p_vinte, ...est(0, 12.8, 1.1), fov: 40, e: ease.inOut },
  { t: c.v_atras, ...est(0, 12.1, 1.15), fov: 40, e: ease.inOut },
  { t: c.a_dono - 1.6, ...est(0, 12.2, 1.15), fov: 40 },
  { t: c.a_dono - 0.2, ...est(SALA[0], 12.8, 1.1), fov: 40, e: ease.inOut },
  { t: c.a_quebrado + 0.3, ...est(SALA[0], 11.9, 1.1), fov: 40, e: ease.inOut },
  { t: c.a_canos, ...est(SALA[0], 12.7, 1.1), fov: 40, e: ease.inOut },
  { t: c.a_anote, ...est(SALA[0], 12.0, 1.1), fov: 40, e: ease.inOut },
  { t: c.d_furar, ...est(SALA[0], 12.6, 1.1), fov: 40, e: ease.inOut },
  { t: c.cta_quer - 0.3, ...est(SALA[0], 12.2, 1.1), fov: 40 },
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


const ROCHA = "#6E6A62", ROCHA2 = "#59564F", PAPEL = "#E9E5DB";
const Mt: React.FC<{ cor: string; b?: number; o?: number }> = ({ cor, b = 0, o = 1 }) => <meshStandardMaterial color={cor} roughness={0.88} emissive={cor} emissiveIntensity={b} transparent={o < 1} opacity={o} depthWrite={o > 0.5} />;
const Cb: React.FC<{ p: V3; a: V3; cor: string; b?: number; r?: V3; o?: number }> = ({ p, a, cor, b = 0, r = [0, 0, 0], o = 1 }) => <mesh position={p} rotation={r} castShadow={o > 0.5} receiveShadow><boxGeometry args={a} /><Mt cor={cor} b={b} o={o} /></mesh>;
const Cy: React.FC<{ p: V3; r: number; h: number; cor: string; b?: number; rot?: V3 }> = ({ p, r, h, cor, b = 0, rot = [0, 0, 0] }) => <mesh position={p} rotation={rot} castShadow><cylinderGeometry args={[r, r, h, 16]} /><Mt cor={cor} b={b} /></mesh>;
const H = 0.68, W = 4.4;
/** Rocha em corte: 3 andares; `ab[i]` abre o andar (tampa some), `lz[i]` acende. */
export const Rocha: React.FC<{ ab: number[]; lz: number[] }> = ({ ab, lz }) => <group>
  <Cb p={[0, (3 * H) / 2, -0.58]} a={[W, 3 * H, 0.94]} cor={ROCHA2} />
  {[0, 1, 2, 3].map((i) => <Cb key={i} p={[0, i * H, -0.2]} a={[W, 0.09, 1.7]} cor={ROCHA} />)}{[-1, 1].map((l) => <Cb key={l} p={[l * (W / 2 - 0.05), (3 * H) / 2, -0.2]} a={[0.12, 3 * H, 1.7]} cor={ROCHA} />)}
  {[0, 1, 2].map((n) => { const y = (2 - n) * H + H / 2, l = lz[n], a = ab[n]; return <group key={n}><mesh position={[0, y - H / 2 + 0.055, 0.27]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[W - 0.24, 0.74]} /><meshBasicMaterial color="#D8D0C2" transparent opacity={0.3 * l} /></mesh><mesh position={[0, y, -0.1]}><planeGeometry args={[W - 0.2, H - 0.1]} /><meshBasicMaterial color="#D8D0C2" transparent opacity={0.62 * l} /></mesh>{[-0.75, 0.75].map((x) => <Cb key={x} p={[x, y, 0.15]} a={[0.1, H - 0.08, 0.5]} cor={ROCHA2} />)}{a < 0.98 ? <Cb p={[n === 0 ? 0.72 : 0, y - (H / 2) * a, 0.62]} a={[n === 0 ? W - 1.55 : W - 0.1, Math.max(0.02, (H - 0.06) * (1 - a)), 0.09]} cor={ROCHA} /> : null}</group>; })}</group>;
/** Parede da sala de hoje, com canos e fios por trás. */
export const Parede: React.FC<{ raio: number; foco?: number }> = ({ raio, foco = 0 }) => <group>{raio > 0.02 ? <group><Cy p={[-0.55, 1.1, -1.32]} r={0.075} h={2.1} cor="#8FA7B8" b={0.5 * raio} /><Cy p={[0.18, 0.72, -1.32]} r={0.075} h={1.46} cor="#8FA7B8" b={0.5 * raio} rot={[0, 0, Math.PI / 2]} /><Cy p={[0.9, 0.38, -1.32]} r={0.075} h={0.7} cor="#8FA7B8" b={0.5 * raio} /><Cy p={[-0.55, 0.72, -1.32]} r={0.12} h={0.2} cor="#C4C8D0" b={0.4 * raio} />
  {[[1.35, 1.1, 0.035, 2.1, 0], [0.75, 1.62, 0.035, 1.2, 1]].map(([x, y, r, h, d], i) => <Cy key={i} p={[x, y, -1.3]} r={r} h={h} cor={A.hex} b={0.6 * raio} rot={[0, 0, d ? Math.PI / 2 : 0]} />)}</group> : null}
  <Cb p={[0, 1.1, -1.2]} a={[4.6, 2.2, 0.06]} cor="#C4C8D0" o={raio > 0.02 ? 1 - 0.8 * raio : 1} /><Cb p={[0, 0.07, -1.14]} a={[4.6, 0.12, 0.06]} cor="#F4F4F2" />{foco > 0.02 ? <mesh position={[0.18, 0.72, -1.1]} scale={foco}><ringGeometry args={[0.3, 0.38, 40]} /><meshBasicMaterial color={C.warn} /></mesh> : null}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const s = (at: number, d = 0.35) => sp(t, at - d, { damping: 12, stiffness: 170 });
  const X = SALA[0];
  const mundo = 1 - prog(t, c.a_dono - 0.9, 0.4), cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const apaga = 1 - prog(t, c.p_lembrava - 0.5, 0.6);
  const quebra = prog(t, c.h_parede + 0.1, 0.35);
  const ab = [prog(t, c.h_cidade - 0.75, 0.35), prog(t, c.h_cidade - 0.5, 0.35), prog(t, c.h_cidade - 0.25, 0.35)];
  const p0 = prog(t, c.h_cidade - 0.3, 0.3) * (1 - prog(t, c.t_turquia - 0.6, 0.4));
  const lz = [Math.max(p0, prog(t, c.t_sala - 0.25, 0.3)) * apaga, Math.max(p0, prog(t, c.t_tunel - 0.2, 0.3)) * apaga, Math.max(p0, prog(t, c.p_andares - 0.1, 0.3)) * apaga];
  const topo = 3 * H + 0.05;
  const raio = prog(t, c.a_quebrado - 0.3, 0.5) * (1 - 0.55 * prog(t, c.d_proximo - 0.8, 0.4));
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={20} />
      {mundo > 0.001 ? (
        <group scale={[1, Math.max(0.001, mundo), 1]}>
          <Bloco pos={[0, 0, 0.35]} tam={[5.5, 0.04, 4.9]} surge={s(0.02, 0.3)} mat="grafite" />
          <Rocha ab={ab} lz={lz} />
          <Casa pos={[-1.35, topo, -0.35]} rot={-0.35} escala={0.56} surge={s(0.05, 0.35)} acende={t > c.v_casa - 0.4 ? 0.7 : 0.2} />
          {[[0.4, -0.6, 0.5], [1.2, -0.2, 0.65], [1.75, -0.65, 0.45]].map(([x, z, e], i) => <mesh key={i} position={[x, topo + 0.12 * e, z]} castShadow><dodecahedronGeometry args={[0.28 * e, 0]} /><Mt cor={ROCHA2} /></mesh>)}
          {/* porão: morador com a marreta e a parede que cai */}
          <Boneco pos={[-1.75 + 0.75 * prog(t, c.t_sala - 0.9, 0.9, ease.inOut) + 1.5 * prog(t, c.t_tunel - 0.7, 0.7, ease.inOut), 2 * H + 0.05, 0.36]} rot={0.9} escala={0.27} acende={0.7} pose={t < c.h_parede + 0.4 ? "aponta" : "pe"} />
          {quebra < 0.98 ? <Cb p={[-0.75, 2 * H + H / 2, 0.3]} a={[0.13, (H - 0.08) * (1 - quebra), 0.66]} cor="#A49E92" b={0.12} /> : null}
          {quebra > 0.05 ? [0, 1, 2, 3, 4, 5].map((i) => <Cb key={i} p={[-0.62 + (i % 3) * 0.17 * quebra, 2 * H + 0.1 + (i > 2 ? 0.1 : 0), 0.3 + (i % 2) * 0.2]} a={[0.13, 0.1, 0.13]} cor="#A49E92" r={[0, i, 0.3 * i]} />) : null}
          {/* cozinha, estábulo, capela, poço */}
          {(() => { const k = s(c.p_cozinha, 0.3); return k > 0.02 ? <group position={[-1.4, H + 0.05, 0.34]} scale={k}><Cy p={[0, 0.11, 0]} r={0.17} h={0.22} cor="#B5A48C" b={0.2 * apaga} /><mesh position={[0, 0.25, 0]}><sphereGeometry args={[0.1, 14, 10]} /><meshBasicMaterial color={apaga > 0.5 ? "#F4F4F2" : "#59606E"} /></mesh><Cb p={[0.38, 0.12, 0]} a={[0.3, 0.05, 0.26]} cor="#5D4636" /><Cb p={[0.38, 0.05, 0]} a={[0.06, 0.12, 0.2]} cor="#5D4636" /></group> : null; })()}
          {(() => { const k = s(c.p_estabulo, 0.3); return k > 0.02 ? <group position={[0, H + 0.05, 0.34]} scale={k}><Cb p={[0, 0.24, 0]} a={[0.42, 0.18, 0.18]} cor="#8F6B4E" b={0.15 * apaga} />{[[-0.15, 0.06], [0.15, 0.06], [-0.15, -0.06], [0.15, -0.06]].map(([x, z], i) => <Cb key={i} p={[x, 0.08, z]} a={[0.05, 0.16, 0.05]} cor="#8F6B4E" />)}<Cb p={[0.27, 0.36, 0]} a={[0.12, 0.2, 0.12]} cor="#8F6B4E" r={[0, 0, -0.35]} /><Cb p={[0.35, 0.43, 0]} a={[0.18, 0.1, 0.11]} cor="#8F6B4E" /></group> : null; })()}
          {(() => { const k = s(c.p_capela, 0.3); return k > 0.02 ? <group position={[-1.4, 0.05, 0.34]} scale={k}>{[-0.22, 0.22].map((x) => <Cy key={x} p={[x, 0.16, 0]} r={0.045} h={0.32} cor="#F4F4F2" b={0.25 * apaga} />)}<mesh position={[0, 0.3, 0]}><torusGeometry args={[0.22, 0.045, 10, 20, Math.PI]} /><Mt cor="#F4F4F2" b={0.25 * apaga} /></mesh><Cb p={[0, 0.06, 0]} a={[0.2, 0.12, 0.14]} cor="#C4C8D0" /></group> : null; })()}
          {(() => { const k = prog(t, c.p_poco - 0.2, 0.5, ease.inOut); return k > 0.02 ? <mesh position={[1.45, topo + 0.12 - (3 * H * k) / 2, 0.36]}><cylinderGeometry args={[0.13, 0.13, 3 * H * k + 0.2, 20]} /><meshBasicMaterial color={A.hex} transparent opacity={0.55 * (0.35 + 0.65 * apaga)} /></mesh> : null; })()}
          {/* cabiam até vinte mil */}
          {Array.from({ length: 15 }).map((_, i) => { const k = s(c.p_vinte - 0.35 + i * 0.06, 0.3) * apaga; const n = i % 3; return k > 0.02 ? <group key={i} position={[-1.9 + ((i * 5) % 15) * 0.27, (2 - n) * H + 0.05, 0.5]} scale={k}><Boneco pos={[0, 0, 0]} rot={0.4 * Math.sin(i * 2)} escala={0.21} surge={1} acende={0.4} /></group> : null; })}
          <ConeLuz pos={[-1.35, topo, -0.35]} alt={4} raio={0.9} p={0.8 * prog(t, c.v_casa - 0.3, 0.4)} />
        </group>
      ) : null}
      {t > c.a_dono - 1.6 ? (
        <>
          <group scale={[1, Math.max(0.001, cena), 1]}>
            <mesh position={[X, 0.02, 0.35]} receiveShadow><boxGeometry args={[5.5, 0.05, 4.9]} /><Mt cor="#59606E" /></mesh>
            <group position={[X, 0.03, 0]}>
              <Parede raio={raio} foco={s(c.d_furar + 0.1, 0.35)} />
              {/* dono e corretor */}
              <Boneco pos={[-1.55 - 3.5 * prog(t, c.d_proximo - 0.5, 0.4), 0, 0.35]} rot={0.6} escala={0.9} surge={s(c.a_dono - 0.2, 0.4) * (1 - prog(t, c.d_proximo - 0.35, 0.25))} acende={0.1} pose={t > c.a_quebrado - 0.2 && t < c.a_fotos - 0.3 ? "aponta" : "pe"} />
              <Boneco pos={[1.75, 0, 0.85]} rot={-0.6} escala={0.95} gravata surge={s(c.a_dono - 0.1, 0.4)} acende={0.45} pose={t < c.a_quebrado ? "aponta" : "pe"} />
              {/* foto da obra */}
              {(() => { const k = s(c.a_fotos, 0.4) * (1 - prog(t, c.d_proximo - 0.5, 0.25)); return k > 0.02 ? <group position={[-0.1, 0.95, 0.55]} rotation={[-0.08, 0, -0.04]} scale={k}><Cb p={[0, 0, 0]} a={[1.5, 1.1, 0.05]} cor={PAPEL} b={0.25} /><Cb p={[0, 0.06, 0.03]} a={[1.34, 0.84, 0.02]} cor="#6E6A62" b={0.15} /><Cy p={[-0.38, 0.06, 0.06]} r={0.04} h={0.8} cor="#8FA7B8" b={0.5} /><Cy p={[0, -0.12, 0.06]} r={0.04} h={0.76} cor="#8FA7B8" b={0.5} rot={[0, 0, Math.PI / 2]} /><Cy p={[0.46, 0.06, 0.06]} r={0.022} h={0.8} cor={A.hex} b={0.7} /></group> : null; })()}
              {/* prancheta: só lembrança */}
              {(() => { const k = s(c.a_anote, 0.4) * (1 - prog(t, c.d_proximo - 0.5, 0.25)); return k > 0.02 ? <group position={[-1.75, 0.8, 1.15]} rotation={[-0.12, 0.25, 0.05]} scale={k}><Cb p={[0, 0, 0]} a={[0.86, 1.1, 0.05]} cor="#5D4636" /><Cb p={[0, -0.04, 0.03]} a={[0.74, 0.92, 0.02]} cor={PAPEL} b={0.25} /><Cb p={[0, 0.52, 0.05]} a={[0.3, 0.1, 0.05]} cor="#C4C8D0" />{[0, 1, 2, 3].map((i) => <mesh key={i} position={[-0.02, 0.22 - i * 0.17, 0.045]} scale={[prog(t, c.a_anote + 0.1 + i * 0.25, 0.3), 1, 1]}><planeGeometry args={[0.56 - (i === 3 ? 0.2 : 0), 0.05]} /><meshBasicMaterial color={i === 0 ? A.hex : "#59606E"} /></mesh>)}</group> : null; })()}
              {/* o próximo dono e a furadeira */}
              {(() => { const k = s(c.d_proximo, 0.4), g = t > c.d_furar - 0.2 ? 0.012 * Math.sin(t * 60) : 0; return k > 0.02 ? <group><Boneco pos={[-0.75, 0, -0.35]} rot={2.5} escala={0.95} surge={k} acende={0.1} pose="aponta" /><group position={[-0.12 + g, 0.98, -0.35]} rotation={[0, 0.5, 0]} scale={k * 1.25}><Cb p={[0, 0, 0]} a={[0.18, 0.2, 0.42]} cor="#22252C" /><Cb p={[0, -0.2, 0.1]} a={[0.13, 0.26, 0.14]} cor="#22252C" /><Cb p={[0, 0, 0.12]} a={[0.19, 0.08, 0.14]} cor={A.hex} b={0.4} /><Cy p={[0, 0, -0.36]} r={0.03} h={0.36} cor="#C4C8D0" rot={[Math.PI / 2, 0, 0]} /></group></group> : null; })()}
            </group>
          </group>
          <ConeLuz pos={[X, 0, -0.4]} alt={6} raio={1.6} p={0.6 * prog(t, c.a_quebrado - 0.3, 0.4) * cena} verde={prog(t, c.d_proximo - 0.4, 0.4)} />
        </>
      ) : null}
      <ModulosSistema t={t} tl={tl} segPergunta="s7" segComente="s7" base={CTA_BASE} />
      <ConeLuz pos={CTA_BASE} alt={6.5} raio={2.6} p={prog(t, c.cta_quer + 0.3, 0.8)} verde={prog(t, c.cta_comment, 0.6)} />
    </>
  );
};

export const holofote = (t: number, c: Record<string, number>, _tl: Timeline) => {
  if (t >= c.cta_quer) return { pos: [CTA_BASE[0] + 0.4, 7.5, CTA_BASE[2] + 2.4] as V3, alvo: CTA_BASE, intensidade: prog(t, c.cta_quer + 0.3, 0.8) };
  if (t >= c.a_dono - 1.2) return { pos: [SALA[0], 8, 5] as V3, alvo: SALA, intensidade: 0.45 * prog(t, c.a_dono - 1.2, 0.6) };
  return { pos: [0.6, 7, 8] as V3, alvo: [0, 0.8, 0] as V3, intensidade: 0.6 * prog(t, 0.0, 0.4) * (1 - prog(t, c.a_dono - 1.6, 0.35)) };
};

export const placas = (t: number, c: Record<string, number>, _tl: Timeline): PlacaDef[] => {
  const ate = (de: number, fim: number) => prog(t, de, 0.35) * (1 - prog(t, fim, 0.3));
  const X = SALA[0]; const T: V3 = [0.95, 2.95, 0], U: V3 = [X, 2.66, -0.5];
  return [
    { id: "qp", pos: T, texto: "QUEBROU A PAREDE", tom: "neutra", p: ate(c.h_parede - 0.3, c.h_cidade - 0.95) },
    { id: "ci", pos: T, texto: "UMA CIDADE INTEIRA", tom: "acento", p: ate(c.h_cidade - 0.5, c.t_turquia - 0.7) },
    { id: "re", pos: T, texto: "UMA REFORMA", tom: "neutra", p: ate(c.t_reformava - 0.2, c.t_sala - 0.6) },
    { id: "sa", pos: T, texto: "UMA SALA", tom: "acento", p: ate(c.t_sala - 0.2, c.t_tunel - 0.55) },
    { id: "tu", pos: T, texto: "UM TÚNEL", tom: "acento", p: ate(c.t_tunel - 0.2, c.p_andares - 0.35) },
    { id: "an", pos: T, texto: "VÁRIOS ANDARES", tom: "neutra", p: ate(c.p_andares, c.p_cozinha - 0.45) },
    { id: "co", pos: T, texto: "COZINHA E ESTÁBULO", tom: "neutra", p: ate(c.p_cozinha - 0.1, c.p_capela - 0.4) },
    { id: "ca", pos: T, texto: "CAPELA E POÇO DE AR", tom: "neutra", p: ate(c.p_capela - 0.05, c.p_vinte - 0.7) },
    { id: "vi", pos: T, texto: "ATÉ 20 MIL PESSOAS", tom: "acento", p: ate(c.p_vinte - 0.35, c.p_lembrava - 0.6) },
    { id: "le", pos: T, texto: "ESQUECIDA", tom: "alerta", p: ate(c.p_lembrava - 0.25, c.v_casa - 0.6) },
    { id: "at", pos: T, texto: "O QUE TEM ATRÁS?", tom: "acento", p: ate(c.v_atras - 0.5, c.a_dono - 1.5) },
    { id: "qb", pos: U, texto: "O QUE JÁ FOI QUEBRADO?", tom: "acento", p: ate(c.a_quebrado - 0.4, c.a_fotos - 0.55) },
    { id: "fo", pos: U, texto: "PEÇA AS FOTOS DA OBRA", tom: "acento", p: ate(c.a_fotos - 0.2, c.a_canos - 0.4) },
    { id: "cn", pos: U, texto: "CANOS E FIOS À MOSTRA", tom: "neutra", p: ate(c.a_canos - 0.05, c.a_anote - 0.9) },
    { id: "ao", pos: U, texto: "ANOTE O QUE ELE LEMBRA", tom: "neutra", p: ate(c.a_anote - 0.4, c.a_lembranca - 0.9) },
    { id: "la", pos: U, texto: "É SÓ LEMBRANÇA", tom: "alerta", p: ate(c.a_lembranca - 0.5, c.d_proximo - 0.6) },
    { id: "fu", pos: U, texto: "ELE VAI FURAR", tom: "alerta", p: ate(c.d_furar - 0.4, c.cta_quer - 0.4) },
  ];
};
