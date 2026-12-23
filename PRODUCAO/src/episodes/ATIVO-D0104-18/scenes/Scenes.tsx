import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { C, type AtmosferaNome } from "../../../theme";
import {
  Bloco, Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, sp, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0104-18 — "O carrinho que ninguém queria" (grade 04/01/2027 · 18h · HISTÓRIA QUE ENSINA · Maquete 3D).
 * Um só mundo: a mercearia de argila, os carrinhos parados e todo mundo de cesta → o dono contrata gente para andar com o carrinho → os clientes
 * veem e querem → travelling: a mesa com o corretor, o cliente e o celular com DOCUMENTO DE EXEMPLO → o corretor faz primeiro, o cliente repete.
 * Fonte: Wikipedia (Sylvan Goldman) e History.com. Loja, bonecos e documento ilustrativos; sem marca.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const R: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: C.warn }}>{children}</span>;
const CTA_BASE: V3 = [30, 0, -12];
const MESA: V3 = [14, 0, 0];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "memoria", chip: "A INVENÇÃO", titulo: <>O carrinho <R>recusado</R></> },
  { de: ini(tl, "loja") + 0.1, atm: "tensao", chip: "OKLAHOMA, 1937", titulo: <>Todos com <R>cesta</R></> },
  { de: ini(tl, "contratou") + 0.1, atm: "dados", chip: "A IDEIA DO DONO", titulo: <>Gente <G>empurrando</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "solucao", chip: "A VIRADA", titulo: <>Viram e <G>quiseram</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "dilema", chip: "NA VENDA", titulo: <>O que ele <R>nunca fez</R></> },
  { de: c.a_mostre - 0.5, atm: "explicacao", chip: "O MÉTODO", titulo: <>Mostre <G>uma vez</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "O RESULTADO", titulo: <>Alguém <G>na frente</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d: number, ay: number): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, ay + 0.46 * d, d], alvo: [x, ay, 0] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 11.9, 1.0), fov: 40 },
  { t: c.h_clientes, ...est(0, 12.7, 1.1), fov: 40, e: ease.inOut },
  { t: c.t_oklahoma, ...est(0, 12.2, 1.1), fov: 40, e: ease.inOut },
  { t: c.t_parados, ...est(0, 11.8, 1.05), fov: 40, e: ease.inOut },
  { t: c.t_cesta, ...est(0, 12.6, 1.1), fov: 40, e: ease.inOut },
  { t: c.p_contratou, ...est(0, 12.9, 1.1), fov: 40, e: ease.inOut },
  { t: c.p_empurrando, ...est(0, 12.2, 1.1), fov: 40, e: ease.inOut },
  { t: c.v_quiseram, ...est(0, 12.8, 1.1), fov: 40, e: ease.inOut },
  { t: c.a_desconfia - 1.1, ...est(0, 12.6, 1.1), fov: 40 },
  { t: c.a_desconfia + 0.4, ...est(MESA[0], 12.6, 1.1), fov: 40, e: ease.inOut },
  { t: c.a_video, ...est(MESA[0], 12.0, 1.1), fov: 40, e: ease.inOut },
  { t: c.a_mostre, ...est(MESA[0], 12.7, 1.1), fov: 40, e: ease.inOut },
  { t: c.a_exemplo, ...est(MESA[0], 11.8, 1.1), fov: 40, e: ease.inOut },
  { t: c.cta_quer - 0.3, ...est(MESA[0], 12.6, 1.1), fov: 40 },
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

const Cor: React.FC<{ cor: string; brilho?: number }> = ({ cor, brilho = 0 }) => <meshStandardMaterial color={cor} roughness={0.8} emissive={cor} emissiveIntensity={brilho} />;
const Barra: React.FC<{ p: V3; a: V3; cor: string; b: number }> = ({ p, a, cor, b }) => <mesh position={p} castShadow><boxGeometry args={a} /><Cor cor={cor} brilho={b} /></mesh>;
/** Carrinho de grade (duas cestas numa armação dobrável), virado para +x. `on` acende em verde. */
export const Carrinho: React.FC<{ pos: V3; rot?: number; s?: number; on?: number; cheio?: boolean; surge?: number }> = ({ pos, rot = 0, s = 1, on = 0, cheio = false, surge = 1 }) => {
  if (surge < 0.02) return null;
  const cor = on > 0.5 ? A.hex : "#C4C8D0"; const b = on > 0.5 ? 0.35 : 0.12; const e = 0.035;
  const cesta = (y: number, h: number, w: number, d: number) => (
    <group position={[0, y, 0]}>
      <Barra p={[0, 0, 0]} a={[w, 0.03, d]} cor={cor} b={b} />
      {[0.5, 1].map((k) => <React.Fragment key={k}><Barra p={[0, h * k, d / 2]} a={[w, e, e]} cor={cor} b={b} /><Barra p={[0, h * k, -d / 2]} a={[w, e, e]} cor={cor} b={b} /><Barra p={[w / 2, h * k, 0]} a={[e, e, d]} cor={cor} b={b} /><Barra p={[-w / 2, h * k, 0]} a={[e, e, d]} cor={cor} b={b} /></React.Fragment>)}
      {[-0.5, -0.25, 0, 0.25, 0.5].map((u) => <React.Fragment key={u}><Barra p={[u * w, h / 2, d / 2]} a={[e * 0.8, h, e * 0.8]} cor={cor} b={b} /><Barra p={[u * w, h / 2, -d / 2]} a={[e * 0.8, h, e * 0.8]} cor={cor} b={b} /></React.Fragment>)}
    </group>
  );
  return (
    <group position={pos} rotation={[0, rot, 0]} scale={[s * surge, s * surge, s * surge]}>
      {cesta(0.72, 0.34, 0.92, 0.58)}{cesta(0.28, 0.24, 0.82, 0.54)}
      {[-0.27, 0.27].map((z) => <React.Fragment key={z}><mesh position={[0, 0.46, z]} rotation={[0, 0, 0.62]} castShadow><boxGeometry args={[0.05, 0.98, 0.05]} /><Cor cor={cor} brilho={b} /></mesh><mesh position={[-0.6, 0.98, z]} rotation={[0, 0, 0.72]} castShadow><boxGeometry args={[0.05, 0.42, 0.05]} /><Cor cor={cor} brilho={b} /></mesh>
        {[-0.36, 0.36].map((x) => <mesh key={x} position={[x, 0.09, z]} rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[0.09, 0.09, 0.05, 18]} /><Cor cor="#2A2E37" /></mesh>)}</React.Fragment>)}
      <Barra p={[-0.74, 1.13, 0]} a={[0.06, 0.06, 0.6]} cor={cor} b={b} />
      {cheio ? <><mesh position={[-0.2, 0.92, 0.05]} castShadow><boxGeometry args={[0.26, 0.36, 0.26]} /><Cor cor="#B9B3A7" /></mesh><mesh position={[0.16, 0.92, -0.05]} castShadow><sphereGeometry args={[0.17, 18, 12]} /><Cor cor="#8C939F" /></mesh><mesh position={[0.32, 0.96, 0.14]} castShadow><cylinderGeometry args={[0.08, 0.08, 0.4, 16]} /><Cor cor="#D9D3C6" /></mesh></> : null}
    </group>
  );
};
/** Cesta de mão. */
const Cesta: React.FC<{ pos: V3; s?: number }> = ({ pos, s = 1 }) => s < 0.02 ? null : <group position={pos} scale={[s, s, s]}><Barra p={[0, 0.1, 0]} a={[0.4, 0.2, 0.28]} cor="#8C939F" b={0.05} /><mesh position={[0, 0.2, 0]} castShadow><torusGeometry args={[0.17, 0.022, 8, 24, Math.PI]} /><Cor cor="#8C939F" /></mesh><mesh position={[0, 0.24, 0]} castShadow><sphereGeometry args={[0.1, 14, 10]} /><Cor cor="#D9D3C6" /></mesh></group>;
/** Prateleira com produtos de argila. */
const Prateleira: React.FC<{ pos: V3; surge: number }> = ({ pos, surge }) => surge < 0.02 ? null : (
  <group position={pos} scale={[1, surge, 1]}>{[0.1, 0.62, 1.14].map((y) => <Barra key={y} p={[0, y, 0]} a={[2.2, 0.07, 0.5]} cor="#59606E" b={0} />)}{[-1.1, 1.1].map((x) => <Barra key={x} p={[x, 0.75, 0]} a={[0.08, 1.5, 0.5]} cor="#59606E" b={0} />)}
    {[0.13, 0.65, 1.17].map((y, l) => Array.from({ length: 7 }, (_, i) => { const h = 0.2 + ((i * 5 + l * 3) % 4) * 0.05; return (i + l) % 3 === 0 ? <mesh key={`${l}${i}`} position={[-0.9 + i * 0.3, y + h / 2 + 0.02, 0.04]} castShadow><cylinderGeometry args={[0.09, 0.09, h, 14]} /><Cor cor="#B9B3A7" /></mesh> : <mesh key={`${l}${i}`} position={[-0.9 + i * 0.3, y + h / 2 + 0.02, 0.04]} castShadow><boxGeometry args={[0.2, h, 0.22]} /><Cor cor={(i + l) % 2 ? "#8C939F" : "#A49E92"} /></mesh>; }))}
  </group>
);
/** Celular em pé com o documento na tela; `a1`/`a2` = assinaturas do corretor e do cliente. */
export const Celular: React.FC<{ pos: V3; surge: number; modo: number; doc: number; a1: number; a2: number }> = ({ pos, surge, modo, doc, a1, a2 }) => {
  if (surge < 0.02) return null;
  const risco = (k: number, y: number, cor: string) => Array.from({ length: 13 }, (_, i) => (i / 13 < k ? <mesh key={`${y}${i}`} position={[-0.33 + i * 0.05, y + 0.045 * Math.sin(i * 1.7), 0.02]} rotation={[0, 0, 0.8 * Math.cos(i * 1.7)]}><boxGeometry args={[0.068, 0.026, 0.02]} /><meshBasicMaterial color={cor} /></mesh> : null));
  return (
    <group position={pos} rotation={[-0.08, 0, 0]} scale={[surge, surge, surge]}>
      <mesh position={[0, 1.05, 0]} castShadow><boxGeometry args={[1.18, 2.1, 0.12]} /><Cor cor="#2A2E37" /></mesh>
      <mesh position={[0, 1.05, 0.065]}><planeGeometry args={[1.04, 1.92]} /><meshBasicMaterial color="#10131A" /></mesh>
      {modo === 1 ? <group position={[0, 1.1, 0.08]}><mesh><planeGeometry args={[0.92, 0.72]} /><meshBasicMaterial color="#5F7384" /></mesh><mesh position={[0, -0.1, 0.01]}><planeGeometry args={[0.42, 0.3]} /><meshBasicMaterial color="#C9CDD4" /></mesh><mesh position={[0, 0.14, 0.01]} rotation={[0, 0, Math.PI / 2]}><circleGeometry args={[0.3, 3]} /><meshBasicMaterial color="#59606E" /></mesh><mesh position={[0, -0.72, 0.01]}><circleGeometry args={[0.13, 28]} /><meshBasicMaterial color="#C9CDD4" /></mesh></group> : null}
      {modo === 2 ? <group position={[0, 0.42, 0.1]}><mesh><circleGeometry args={[0.17, 28]} /><meshBasicMaterial color={A.hex} /></mesh><mesh position={[0, 0.02, 0.01]} rotation={[0, 0, Math.PI / 2]}><circleGeometry args={[0.1, 3]} /><meshBasicMaterial color="#01290B" /></mesh></group> : null}
      <group position={[0, 1.05, 0.08]} visible={doc > 0.02 && modo !== 1} scale={[doc, doc, doc]}><mesh><planeGeometry args={[0.88, 1.62]} /><meshBasicMaterial color="#C9CDD4" /></mesh>
        {[0.62, 0.5, 0.38, 0.26, 0.14].map((y, i) => <mesh key={y} position={[i === 4 ? -0.12 : 0, y, 0.01]}><planeGeometry args={[i === 4 ? 0.46 : 0.7, 0.045]} /><meshBasicMaterial color="#59606E" /></mesh>)}
        {[-0.24, -0.62].map((y) => <mesh key={y} position={[0, y - 0.09, 0.01]}><planeGeometry args={[0.7, 0.018]} /><meshBasicMaterial color="#59606E" /></mesh>)}
        {risco(a1, -0.24, "#16181D")}{risco(a2, -0.62, "#16181D")}
      </group>
    </group>
  );
};
/** clientes com cesta: posição e giro */
const CLI: [number, number, number][] = [[-1.95, 0.25, 0.5], [-1.2, 1.35, 0.9], [1.35, 1.45, -0.8], [2.05, 0.35, -0.5]];

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const s = (at: number, d = 0.35) => sp(t, at - d, { damping: 12, stiffness: 170 });
  const campo = 1 - prog(t, c.a_desconfia - 0.45, 0.4);
  const cena = 1 - prog(t, c.cta_quer + 0.4, 0.5);
  const X = MESA[0];
  const recusa = prog(t, c.h_clientes - 0.5, 0.5);
  const quer = (i: number) => prog(t, c.v_quiseram - 0.55 + i * 0.13, 0.35);
  /* os contratados: entram empurrando, em volta da loja */
  const entra = prog(t, c.p_contratou - 0.2, 0.5);
  const volta = Math.max(0, t - (c.p_contratou + 0.2)) * 0.55;
  const contr = [0, 1, 2].map((i) => { const a = -volta - (i * 2 * Math.PI) / 3 + 0.6; return { x: 1.6 * Math.cos(a), z: 0.95 + 0.92 * Math.sin(a), rot: Math.atan2(0.92 * Math.cos(a), 1.6 * Math.sin(a)) }; });
  const parado = 1 - entra;
  const doc = t < c.a_exemplo - 1.0 ? prog(t, c.a_assinatura - 0.15, 0.3) : s(c.a_exemplo - 0.55, 0.4);
  const modo = t < c.a_video - 0.2 ? 0 : t < c.a_celular - 0.4 ? 1 : t < c.a_exemplo - 1.0 ? 2 : 0;
  const a1 = prog(t, c.a_exemplo - 0.1, c.a_fim - c.a_exemplo - 0.1), a2 = prog(t, c.d_novidade + 0.4, c.d_frente - c.d_novidade - 0.5);
  const jafez = prog(t, c.a_fim - 0.1, 0.3), final = prog(t, c.d_frente - 0.3, 0.4);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={18} />
      {campo > 0.001 ? (
        <>
          <Bloco pos={[0, 0, 0.35]} tam={[5.5, 0.04, 4.9]} surge={s(0.02, 0.3) * campo} mat="grafite" />
          <Prateleira pos={[-1.3, 0.04, -1.3]} surge={campo} /><Prateleira pos={[1.3, 0.04, -1.3]} surge={campo} />
          {/* carrinhos parados no centro */}
          {[0, 1, 2].map((i) => <Carrinho key={i} pos={[-0.62 + i * 0.52, 0.04, 0.72 - i * 0.12]} rot={-0.5} s={0.98} surge={(i === 0 ? 1 : s(c.t_parados - 0.3 + i * 0.12, 0.3)) * campo * parado} />)}
          <ConeLuz pos={[0, 0, 0.7]} alt={5.5} raio={1.25} p={0.9 * campo * parado} />
          {/* clientes de cesta */}
          {CLI.map(([x, z, r], i) => { const q = quer(i); const dx = Math.sign(x) * 0.0; return (
            <group key={i}>
              <Boneco pos={[x + dx, 0.04, z]} rot={r + (recusa * (1 - prog(t, c.v_viram - 0.4, 0.4)) * (x < 0 ? -1.1 : 1.1))} escala={0.66} surge={s(c.h_clientes - 0.75 + i * 0.1, 0.3) * campo} acende={0.35 * q} pose={q > 0.5 ? "bracos" : "pe"} />
              <Cesta pos={[x + (x < 0 ? 0.34 : -0.34), 0.42 - 0.38 * prog(q, 0, 0.6), z + 0.26]} s={s(c.h_clientes - 0.55 + i * 0.1, 0.3) * campo * (1 - prog(q, 0.4, 0.5))} />
              <Carrinho pos={[x + (x < 0 ? 0.42 : -0.42), 0.04, z + 0.42]} rot={x < 0 ? -0.35 : Math.PI + 0.35} s={0.72} on={q > 0.6 ? 1 : 0} cheio surge={q * campo} />
            </group>
          ); })}
          {/* o dono */}
          <Boneco pos={[0, 0.04, -0.55]} rot={0} escala={0.76} gravata surge={s(c.t_goldman - 0.15, 0.35) * campo} acende={0.25} pose={t > c.p_contratou - 0.4 && t < c.v_viram ? "aponta" : "pe"} />
          {/* contratados empurrando */}
          {entra > 0.01 ? contr.map((q, i) => { const e = prog(t, c.p_contratou - 0.2 + i * 0.25, 0.4) * campo; const dx = Math.cos(q.rot - Math.PI / 2), dz = -Math.sin(q.rot - Math.PI / 2); return <group key={i}><Boneco pos={[q.x, 0.04 + 0.03 * Math.abs(Math.sin(t * 6 + i)), q.z]} rot={q.rot} escala={0.62} surge={e} acende={0.4} pose="bracos" /><Carrinho pos={[q.x + dx * 0.62, 0.04, q.z + dz * 0.62]} rot={q.rot - Math.PI / 2} s={0.7} on={1} cheio surge={e} /></group>; }) : null}
          <ConeLuz pos={[0, 0, 0.8]} alt={6} raio={2.2} p={0.5 * entra * campo} verde={prog(t, c.v_quiseram - 0.4, 0.5)} />
        </>
      ) : null}
      {t > c.a_desconfia - 1.2 ? (
        <>
          <Bloco pos={[X, 0, 0.35]} tam={[5.5, 0.04, 4.9]} surge={cena} mat="grafite" />
          <Bloco pos={[X, 0.04, 0.1]} tam={[2.5, 0.22, 1.1]} surge={s(c.a_desconfia - 0.1, 0.4) * cena} />
          <Celular pos={[X, 0.26, 0.05]} surge={s(c.a_assinatura - 0.2, 0.4) * cena} modo={modo} doc={doc} a1={a1} a2={a2} />
          <Boneco pos={[X + 1.75, 0.04, 0.75 - 0.0 * final]} rot={-0.75} escala={0.86} surge={s(c.a_desconfia - 0.1, 0.4) * cena} acende={0.5 * final} pose={a2 > 0.02 && a2 < 1 ? "aponta" : final > 0.5 ? "bracos" : "pe"} />
          <Boneco pos={[X - 1.75, 0.04, 0.75]} rot={0.75} escala={0.86} gravata surge={s(c.a_desconfia, 0.4) * cena} acende={0.35} pose={t > c.a_mostre - 0.2 && a1 < 1 ? "aponta" : "pe"} />
          <ConeLuz pos={[X, 0, 0.3]} alt={6} raio={1.6} p={0.75 * prog(t, c.a_mostre - 0.4, 0.5) * cena} verde={Math.max(0.4 * jafez, final)} />
        </>
      ) : null}
      <ModulosSistema t={t} tl={tl} segPergunta="s7" segComente="s7" base={CTA_BASE} />
      <ConeLuz pos={CTA_BASE} alt={6.5} raio={2.6} p={prog(t, c.cta_quer + 0.3, 0.8)} verde={prog(t, c.cta_comment, 0.6)} />
    </>
  );
};

export const holofote = (t: number, c: Record<string, number>, _tl: Timeline) => {
  if (t >= c.cta_quer) return { pos: [CTA_BASE[0] + 0.4, 7.5, CTA_BASE[2] + 2.4] as V3, alvo: CTA_BASE, intensidade: prog(t, c.cta_quer + 0.3, 0.8) };
  if (t >= c.a_desconfia - 0.5) return { pos: [MESA[0], 8, 5] as V3, alvo: MESA, intensidade: 0.5 * prog(t, c.a_desconfia - 0.5, 0.6) };
  return { pos: [0, 9, 6] as V3, alvo: [0, 0.5, 0.4] as V3, intensidade: 0.5 * prog(t, 0.0, 0.4) * (1 - prog(t, c.a_desconfia - 1.0, 0.4)) };
};

export const placas = (t: number, c: Record<string, number>, _tl: Timeline): PlacaDef[] => {
  const ate = (de: number, fim: number) => prog(t, de, 0.35) * (1 - prog(t, fim, 0.3));
  const X = MESA[0]; const T: V3 = [0, 2.35, -1.0], U: V3 = [X, 2.72, -0.2];
  return [
    { id: "ca", pos: T, texto: "O CARRINHO", tom: "neutra", p: ate(c.h_carrinho - 0.3, c.h_clientes - 0.6) },
    { id: "nq", pos: T, texto: "“NÃO, OBRIGADO”", tom: "alerta", p: ate(c.h_clientes - 0.1, c.t_oklahoma - 0.7) },
    { id: "ok", pos: T, texto: "OKLAHOMA, 1937", tom: "neutra", p: ate(c.t_oklahoma - 0.3, c.t_goldman - 0.6) },
    { id: "go", pos: T, texto: "SYLVAN GOLDMAN, O DONO", tom: "neutra", p: ate(c.t_goldman - 0.25, c.t_parados - 0.3) },
    { id: "pa", pos: T, texto: "CARRINHOS PARADOS", tom: "alerta", p: ate(c.t_parados, c.t_cesta - 0.3) },
    { id: "ce", pos: T, texto: "TODO MUNDO DE CESTA", tom: "alerta", p: ate(c.t_cesta, c.p_contratou - 0.5) },
    { id: "co", pos: T, texto: "CONTRATADOS PARA USAR", tom: "acento", p: ate(c.p_contratou - 0.1, c.v_viram - 0.7) },
    { id: "vi", pos: T, texto: "OS CLIENTES VIRAM", tom: "neutra", p: ate(c.v_viram - 0.2, c.v_quiseram - 0.6) },
    { id: "qu", pos: T, texto: "E QUISERAM TAMBÉM", tom: "acento", p: ate(c.v_quiseram - 0.3, c.a_desconfia - 1.0) },
    { id: "as", pos: U, texto: "ASSINATURA DIGITAL?", tom: "alerta", p: ate(c.a_assinatura - 0.15, c.a_video - 0.35) },
    { id: "vd", pos: U, texto: "VISITA POR VÍDEO?", tom: "alerta", p: ate(c.a_video - 0.15, c.a_celular - 0.5) },
    { id: "cl", pos: U, texto: "DOCUMENTO PELO CELULAR?", tom: "alerta", p: ate(c.a_celular - 0.25, c.a_mostre - 0.7) },
    { id: "mo", pos: U, texto: "FAÇA NA FRENTE DELE", tom: "acento", p: ate(c.a_mostre - 0.15, c.a_exemplo - 0.7) },
    { id: "ex", pos: U, texto: "DOCUMENTO DE EXEMPLO", tom: "neutra", p: ate(c.a_exemplo - 0.4, c.d_novidade - 0.2) },
    { id: "el", pos: U, texto: "AGORA, ELE REPETE", tom: "acento", p: ate(c.d_novidade + 0.3, c.cta_quer) },
  ];
};
