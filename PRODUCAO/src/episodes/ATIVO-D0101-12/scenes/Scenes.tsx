import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { C, type AtmosferaNome } from "../../../theme";
import {
  ARGILA, Bloco, Boneco, ConeLuz, Fluxo, ModulosSistema, Poeira,
  camAt, ease, prog, sp, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0101-12 — "E se ele dormisse lá?" (grade 01/01/2027 · 12h · E SE…? · Maquete 3D).
 * Um só mundo: o quarto em corte, à noite, com o cliente deitado → 22h, o carro na rua → 3h, o elevador e o cachorro do vizinho
 * → 6h, o sol entra pela janela → a visita de 20 minutos não mostra nada disso → travelling até a calçada: o corretor pergunta
 * a quem mora lá, grava 30 segundos e manda ao cliente, que acende. Premissa hipotética; maquete ilustrativa, fora de escala.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const R: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: C.warn }}>{children}</span>;
const CTA_BASE: V3 = [30, 0, -12];
const RUA: V3 = [14, 0, 0];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "memoria", chip: "E SE…?", titulo: <>Uma noite <G>de teste</G></> },
  { de: ini(tl, "noite") + 0.1, atm: "dilema", chip: "A NOITE", titulo: <>O que ele <G>ia ouvir</G></> },
  { de: c.t_seis - 0.3, atm: "memoria", chip: "A MANHÃ", titulo: <>O sol <G>bate na cama?</G></> },
  { de: ini(tl, "visita") + 0.1, atm: "dilema", chip: "A VISITA", titulo: <>A visita <R>não mostra</R></> },
  { de: ini(tl, "virada") + 0.1, atm: "neutra", chip: "A VIRADA", titulo: <>Conte <G>como ela é</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "O MÉTODO", titulo: <>Grave <G>30 segundos</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "O RESULTADO", titulo: <>Decide com <G>menos medo</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d: number, ay: number): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, ay + 0.46 * d, d], alvo: [x, ay, 0] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 11.7, 1.05), fov: 40 },
  { t: c.h_comprar, ...est(0, 12.7, 1.10), fov: 40, e: ease.inOut },
  { t: c.t_rua, ...est(0, 13.4, 1.00), fov: 40, e: ease.inOut },
  { t: c.t_cachorro, ...est(0, 13.0, 1.10), fov: 40, e: ease.inOut },
  { t: c.t_sol, ...est(0, 12.4, 1.15), fov: 40, e: ease.inOut },
  { t: c.p_mostra, ...est(0, 13.2, 1.10), fov: 40, e: ease.inOut },
  { t: c.v_oferecer, ...est(0, 12.5, 1.10), fov: 40, e: ease.inOut },
  { t: c.a_mora - 1.3, ...est(0, 12.5, 1.10), fov: 40 },
  { t: c.a_mora + 0.1, ...est(RUA[0], 13.1, 1.25), fov: 40, e: ease.inOut },
  { t: c.a_trinta, ...est(RUA[0], 12.4, 1.25), fov: 40, e: ease.inOut },
  { t: c.d_noite, ...est(RUA[0], 13.1, 1.25), fov: 40, e: ease.inOut },
  { t: c.cta_quer - 0.3, ...est(RUA[0], 13.2, 1.25), fov: 40 },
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

/** Ondas de som: anéis que crescem a partir de um ponto. */
export const Ondas: React.FC<{ t: number; pos: V3; p: number; r?: number; cor?: string; fase?: number }> = ({ t, pos, p, r = 0.85, cor = C.warn, fase }) => (
  <>
    {[0, 1, 2].map((i) => {
      const u = fase === undefined ? (t * 0.8 + i / 3) % 1 : (fase + i / 3) % 1;
      const k = p * Math.sin(Math.PI * Math.min(1, u * 1.05));
      if (k < 0.03) return null;
      return <mesh key={i} position={pos}><torusGeometry args={[0.15 + r * u, 0.03 * k, 8, 40]} /><meshStandardMaterial color={cor} emissive={cor} emissiveIntensity={0.7} transparent opacity={k} /></mesh>;
    })}
  </>
);
/** Pessoa deitada na cama, com a cabeça para -x e o cobertor por cima. */
export const Cama: React.FC<{ pos: V3; s: number; gente?: number; acende?: number }> = ({ pos, s, gente = 1, acende = 0 }) => (
  <group position={pos}>
    <Bloco pos={[0, 0, 0]} tam={[2.05, 0.24, 1.1]} surge={s} mat="grafite" />
    <Bloco pos={[0, 0.24, 0]} tam={[1.95, 0.16, 1.02]} surge={s} />
    <Bloco pos={[-1.05, 0, 0]} tam={[0.1, 0.85, 1.14]} surge={s} mat="grafite" />
    <Bloco pos={[-0.72, 0.4, 0]} tam={[0.42, 0.1, 0.72]} surge={s} />
    {gente > 0.01 ? (
      <>
        <group position={[-0.86, 0.6, 0]} rotation={[0, 0, 0]}><group rotation={[0, -Math.PI / 2, 0]}><group rotation={[Math.PI / 2, 0, 0]}><group position={[0, -1.32, 0]}><Boneco pos={[0, 0, 0]} escala={0.8} surge={gente} acende={acende} /></group></group></group></group>
        <Bloco pos={[0.36, 0.4, 0]} tam={[1.2, 0.34, 1.06]} surge={s * gente} mat="grafite" />
      </>
    ) : null}
  </group>
);
const Carro: React.FC<{ x: number; z: number; s: number; y?: number }> = ({ x, z, s, y = 0.05 }) => (
  <group position={[x, y, z]}>
    <Bloco pos={[0, 0.1, 0]} tam={[1.05, 0.24, 0.48]} surge={s} /><Bloco pos={[-0.05, 0.34, 0]} tam={[0.58, 0.2, 0.42]} surge={s} mat="grafite" />
    {[-0.32, 0.32].map((k) => <mesh key={k} position={[k, 0.11, 0.25]} rotation={[Math.PI / 2, 0, 0]} visible={s > 0.05}><cylinderGeometry args={[0.11, 0.11, 0.06, 18]} /><meshStandardMaterial color="#17181C" /></mesh>)}
    <Bloco pos={[0.53, 0.18, 0]} tam={[0.03, 0.09, 0.34]} surge={s} acende={0.7} />
  </group>
);
const Cachorro: React.FC<{ pos: V3; s: number; late: number }> = ({ pos, s, late }) => (
  <group position={pos} rotation={[0, 0.5, 0]}>
    <Bloco pos={[0, 0.22, 0]} tam={[0.52, 0.24, 0.24]} surge={s} />
    {[[-0.2, -0.08], [-0.2, 0.08], [0.2, -0.08], [0.2, 0.08]].map(([x, z], i) => <Bloco key={i} pos={[x, 0, z]} tam={[0.08, 0.24, 0.08]} surge={s} />)}
    <group rotation={[0, 0, 0.18 * late]}><Bloco pos={[0.33, 0.4, 0]} tam={[0.26, 0.24, 0.22]} surge={s} /><Bloco pos={[0.5, 0.42, 0]} tam={[0.14, 0.1, 0.13]} surge={s} mat="grafite" /><Bloco pos={[0.26, 0.64, 0.07]} tam={[0.07, 0.12, 0.05]} surge={s} mat="grafite" /><Bloco pos={[0.26, 0.64, -0.07]} tam={[0.07, 0.12, 0.05]} surge={s} mat="grafite" /></group>
    <Bloco pos={[-0.3, 0.42, 0]} tam={[0.07, 0.22, 0.07]} surge={s} />
  </group>
);

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const s = (at: number, d = 0.35) => sp(t, at - d, { damping: 12, stiffness: 170 });
  const quarto = 1 - prog(t, c.a_mora - 0.6, 0.5);
  const rua = prog(t, c.t_dez - 0.3, 0.4) * (1 - prog(t, c.t_elevador - 0.7, 0.4));
  const elev = prog(t, c.t_elevador - 0.3, 0.35) * (1 - prog(t, c.t_cachorro - 0.1, 0.3));
  const cao = prog(t, c.t_cachorro - 0.2, 0.3) * (1 - prog(t, c.t_seis - 0.5, 0.3));
  const sol = prog(t, c.t_seis - 0.2, 1.5, ease.inOut) * (1 - prog(t, c.p_vinte - 0.8, 0.5));
  const bate = prog(t, c.t_sol - 0.35, 0.5) * (1 - prog(t, c.p_vinte - 0.8, 0.4));
  const visita = prog(t, c.p_vinte - 0.6, 0.4);
  const susto = prog(t, c.p_semana - 0.3, 0.3) * (1 - prog(t, c.v_noite - 0.4, 0.4));
  const conta = prog(t, c.v_contar - 0.3, 0.4);
  const deita = Math.max(1 - prog(t, c.p_vinte - 0.7, 0.3), prog(t, c.p_semana - 0.4, 0.3));
  const cena = 1 - prog(t, c.cta_quer + 0.4, 0.5);
  const grava = prog(t, c.a_grave - 0.2, 0.4);
  const vai = prog(t, c.a_mande - 0.3, 1.1, ease.inOut);
  const sabe = prog(t, c.d_sabe - 0.3, 0.5);
  const yCab = 0.1 + 1.35 * (0.5 - 0.5 * Math.cos((t - c.t_elevador + 0.4) * 1.9)) * (t > c.t_elevador - 0.4 ? 1 : 0);
  const X = RUA[0];
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={18} />
      {quarto > 0.001 ? (
        <>
          <Bloco pos={[0, 0, 0.35]} tam={[5.5, 0.04, 4.9]} surge={s(0.02, 0.3) * quarto} mat="grafite" />
          {/* o quarto em corte, com a janela no fundo */}
          <Bloco pos={[0, 0.04, -0.25]} tam={[3.1, 0.06, 2.5]} surge={s(0.05, 0.4) * quarto} />
          <Bloco pos={[-1.15, 0.1, -1.45]} tam={[0.8, 1.75, 0.1]} surge={s(0.05, 0.4) * quarto} />
          <Bloco pos={[0.95, 0.1, -1.45]} tam={[1.2, 1.75, 0.1]} surge={s(0.05, 0.4) * quarto} />
          <Bloco pos={[-0.2, 0.1, -1.45]} tam={[1.1, 0.72, 0.1]} surge={s(0.05, 0.4) * quarto} />
          <Bloco pos={[-0.2, 1.6, -1.45]} tam={[1.1, 0.25, 0.1]} surge={s(0.05, 0.4) * quarto} />
          <Bloco pos={[-0.2, 0.82, -1.44]} tam={[0.05, 0.78, 0.05]} surge={s(0.1, 0.4) * quarto} mat="grafite" />
          <Bloco pos={[-1.55, 0.1, -0.65]} tam={[0.1, 1.75, 1.7]} surge={s(0.05, 0.4) * quarto} />
          <Cama pos={[-0.15, 0.1, -0.2]} s={s(0.1, 0.4) * quarto} gente={Math.max(s(c.h_dormir, 0.5) * deita, 0) * quarto} acende={0.75 * bate} />
          <Bloco pos={[1.2, 0.1, -1.1]} tam={[0.42, 0.42, 0.42]} surge={s(0.15, 0.4) * quarto} mat="grafite" />
          <Bloco pos={[1.2, 0.52, -1.1]} tam={[0.16, 0.26, 0.16]} surge={s(0.15, 0.4) * quarto} acende={0.8 * (1 - prog(t, c.h_dormir + 0.2, 0.4))} />
          {/* 22h: o carro na rua */}
          <Bloco pos={[0, 0.04, 2.0]} tam={[5.5, 0.02, 0.95]} surge={s(c.t_dez - 0.2, 0.3) * quarto} mat="grafite" />
          {rua > 0.01 ? <Carro x={-2.2 + 4.4 * prog(t, c.t_dez - 0.2, 2.6, ease.linear)} z={2.0} s={rua} /> : null}
          <Ondas t={t} pos={[-2.2 + 4.4 * prog(t, c.t_dez - 0.2, 2.6, ease.linear), 0.75, 2.0]} p={rua} r={0.6} />
          {/* 3h: o elevador ao lado do quarto */}
          {[1.88, 2.62].map((x) => <Bloco key={x} pos={[x - 0.2, 0.04, -1.0]} tam={[0.07, 2.35, 0.7]} surge={s(0.2, 0.4) * quarto} mat="grafite" />)}
          <Bloco pos={[2.05, 2.39, -1.0]} tam={[0.81, 0.07, 0.7]} surge={s(0.2, 0.4) * quarto} mat="grafite" />
          <Bloco pos={[2.05, yCab, -1.0]} tam={[0.6, 0.72, 0.56]} surge={s(0.25, 0.4) * quarto} acende={0} />
          <Bloco pos={[2.05, yCab + 0.08, -0.71]} tam={[0.03, 0.56, 0.02]} surge={s(0.25, 0.4) * quarto} mat="grafite" />
          <Ondas t={t} pos={[2.05, yCab + 0.4, -0.5]} p={elev} r={0.6} />
          {/* o cachorro do vizinho */}
          <Bloco pos={[-2.08, 0.04, 0.55]} tam={[0.9, 0.05, 0.95]} surge={s(0.2, 0.4) * quarto} />
          <Cachorro pos={[-2.12, 0.09, 0.55]} s={s(0.25, 0.4) * quarto} late={cao * Math.abs(Math.sin(t * 11))} />
          <Ondas t={t} pos={[-1.85, 0.75, 0.75]} p={cao} r={0.55} />
          {/* 6h: o sol atrás da janela */}
          {sol > 0.01 ? <mesh position={[-0.2, 0.2 + 1.05 * sol, -2.3]}><sphereGeometry args={[0.42 * Math.min(1, sol * 2), 28, 18]} /><meshStandardMaterial color={ARGILA} emissive={ARGILA} emissiveIntensity={0.9} /></mesh> : null}
          <ConeLuz pos={[-0.3, 0.1, -0.1]} alt={4.5} raio={1.0} p={0.9 * bate} />
          {/* a visita: cliente e corretor em pé */}
          {(() => { const p = visita * (1 - prog(t, c.p_semana - 0.5, 0.3)) * quarto; return p > 0.01 ? <><Boneco pos={[0.55, 0.1, 0.75]} rot={0.3} escala={0.72} surge={p} /><Boneco pos={[1.2, 0.1, 0.55]} rot={-0.5} escala={0.76} gravata pose="aponta" surge={p} acende={0.3} /></> : null; })()}
          <Ondas t={t} pos={[-1.85, 0.75, 0.75]} p={susto} r={0.55} /><Ondas t={t} pos={[2.05, 0.9, -0.5]} p={susto} r={0.55} />
          <Ondas t={t} pos={[0.3, 0.75, 2.0]} p={susto} r={0.5} />
          <ConeLuz pos={[-0.2, 0.1, -0.1]} alt={5} raio={1.5} p={0.55 * Math.max(1 - prog(t, c.t_dez - 0.4, 0.5), conta)} verde={conta} />
        </>
      ) : null}
      {/* a calçada à noite */}
      {t > c.a_mora - 1.7 ? (
        <>
          <Bloco pos={[X, 0, 0.35]} tam={[5.5, 0.04, 4.9]} surge={cena} mat="grafite" />
          <Bloco pos={[X - 1.35, 0.04, -1.2]} tam={[2.2, 2.2, 1.0]} surge={s(c.a_mora - 0.5, 0.4) * cena} />
          {[0, 1, 2].map((l) => [0, 1, 2].map((k) => <Bloco key={`${l}${k}`} pos={[X - 2.02 + k * 0.67, 0.78 + l * 0.47, -0.69]} tam={[0.4, 0.28, 0.03]} surge={s(c.a_mora - 0.4 + (l + k) * 0.04, 0.4) * cena} mat="grafite" acende={l === 1 && k === 1 ? 0.9 : 0} />))}
          <Bloco pos={[X - 1.35, 0.04, -0.69]} tam={[0.42, 0.6, 0.03]} surge={s(c.a_mora - 0.4, 0.4) * cena} mat="grafite" />
          <Bloco pos={[X, 0.04, 2.0]} tam={[5.5, 0.02, 0.95]} surge={s(c.a_mora - 0.4, 0.4) * cena} mat="grafite" />
          {/* quem mora lá e o corretor */}
          <Boneco pos={[X - 1.75, 0.04, 0.55]} rot={0.7} escala={0.76} surge={s(c.a_mora, 0.4) * cena} pose={t > c.a_barulho - 0.3 && t < c.a_passe ? "bracos" : "pe"} />
          <Boneco pos={[X - 0.75, 0.04, 0.75]} rot={t < c.a_passe - 0.2 ? -0.7 : 0.35} escala={0.8} gravata surge={s(c.a_mora - 0.1, 0.4) * cena} pose={t > c.a_grave - 0.3 ? "aponta" : "pe"} acende={0.35 + 0.4 * grava} />
          {t > c.a_passe - 0.4 && t < c.a_mande + 1.5 ? <><Carro x={X - 2.2 + 4.4 * prog(t, c.a_passe - 0.3, 3.6, ease.linear)} z={2.0} s={cena * prog(t, c.a_passe - 0.3, 0.3) * (1 - prog(t, c.a_mande + 0.2, 0.4))} /></> : null}
          {/* o gravador: barras de som em verde */}
          {Array.from({ length: 9 }, (_, i) => <Bloco key={i} pos={[X + 0.35 + i * 0.2, 0.75, -0.75]} tam={[0.11, 0.18 + 0.75 * Math.abs(Math.sin(t * 5.5 + i * 1.3)) * grava * (1 - vai) + 0.25 * vai * Math.abs(Math.sin(i * 1.3)), 0.1]} surge={prog(t, c.a_grave - 0.3 + i * 0.04, 0.3) * cena * (1 - prog(t, c.a_mande + 0.9, 0.5))} mat="aceso" acende={0.6} />)}
          {/* o cliente recebe */}
          <Boneco pos={[X + 1.65, 0.04, 0.8]} rot={-0.4} escala={0.8} surge={s(c.a_mande - 0.3, 0.3) * cena} pose={sabe > 0.5 ? "bracos" : "pe"} acende={0.85 * Math.max(sabe, prog(t, c.a_mande + 0.8, 0.4) * 0.5)} />
          <Fluxo de={[X - 0.55, 1.2, 0.8]} para={[X + 1.5, 1.2, 0.8]} altura={1.0} p={vai * cena * (1 - prog(t, c.d_noite, 0.5))} mat="aceso" n={14} />
          <ConeLuz pos={[X + 1.65, 0, 0.8]} alt={5.5} raio={1.0} p={sabe * 0.8 * cena} verde={sabe} />
        </>
      ) : null}
      <ModulosSistema t={t} tl={tl} segPergunta="s7" segComente="s7" base={CTA_BASE} />
      <ConeLuz pos={CTA_BASE} alt={6.5} raio={2.6} p={prog(t, c.cta_quer + 0.3, 0.8)} verde={prog(t, c.cta_comment, 0.6)} />
    </>
  );
};

export const holofote = (t: number, c: Record<string, number>, _tl: Timeline) => {
  if (t >= c.cta_quer) return { pos: [CTA_BASE[0] + 0.4, 7.5, CTA_BASE[2] + 2.4] as V3, alvo: CTA_BASE, intensidade: prog(t, c.cta_quer + 0.3, 0.8) };
  if (t >= c.a_mora - 0.6) return { pos: [RUA[0], 8, 5] as V3, alvo: RUA, intensidade: 0.6 * prog(t, c.a_mora - 0.6, 0.6) };
  return { pos: [0, 9, 6] as V3, alvo: [0, 0, 0] as V3, intensidade: 0.6 * prog(t, 0.1, 0.5) * (1 - prog(t, c.a_mora - 1.0, 0.4)) };
};

export const placas = (t: number, c: Record<string, number>, _tl: Timeline): PlacaDef[] => {
  const ate = (de: number, fim: number) => prog(t, de, 0.35) * (1 - prog(t, fim, 0.3));
  const X = RUA[0];
  return [
    { id: "noite", pos: [0, 2.35, -1.2], texto: "UMA NOITE", tom: "acento", p: ate(c.h_dormir - 0.1, c.t_dez - 0.5) },
    { id: "22", pos: [0, 2.35, -1.2], texto: "22H: A RUA", tom: "alerta", p: ate(c.t_dez - 0.1, c.t_elevador - 0.7) },
    { id: "3", pos: [0.6, 2.35, -1.2], texto: "3H: O ELEVADOR", tom: "alerta", p: ate(c.t_elevador - 0.35, c.t_cachorro - 0.25) },
    { id: "cao", pos: [-0.9, 2.35, -1.2], texto: "3H: O CACHORRO", tom: "alerta", p: ate(c.t_cachorro - 0.05, c.t_seis - 0.5) },
    { id: "6", pos: [0, 2.35, -1.2], texto: "6H: O SOL NA CAMA", tom: "acento", p: ate(c.t_seis - 0.1, c.p_vinte - 0.7) },
    { id: "vis", pos: [0, 2.35, -1.2], texto: "VISITA: 20 MINUTOS", tom: "neutra", p: ate(c.p_vinte - 0.2, c.p_semana - 0.5) },
    { id: "sem", pos: [0, 2.35, -1.2], texto: "PRIMEIRA SEMANA", tom: "alerta", p: ate(c.p_semana - 0.1, c.v_noite - 0.4) },
    { id: "nao", pos: [0, 2.35, -1.2], texto: "OFERECER A NOITE: NÃO DÁ", tom: "neutra", p: ate(c.v_noite, c.v_contar - 0.5) },
    { id: "sim", pos: [0, 2.35, -1.2], texto: "CONTAR: DÁ", tom: "acento", p: ate(c.v_contar - 0.15, c.a_mora - 0.9) },
    { id: "mora", pos: [X - 1.3, 1.95, 0.6], texto: "QUEM MORA LÁ", tom: "acento", p: ate(c.a_mora, c.a_passe - 0.3) },
    { id: "rua", pos: [X + 0.6, 1.95, 0.4], texto: "À NOITE, NA RUA", tom: "neutra", p: ate(c.a_passe, c.a_grave - 0.3) },
    { id: "30", pos: [X + 1.1, 2.15, -0.7], texto: "30 SEGUNDOS", tom: "acento", p: ate(c.a_trinta - 0.15, c.a_mande + 0.6) },
    { id: "cli", pos: [X + 1.2, 2.3, 0.6], texto: "PARA O CLIENTE", tom: "acento", p: ate(c.a_mande + 0.95, c.d_sabe - 0.3) },
    { id: "ja", pos: [X + 1.0, 2.3, 0.6], texto: "SEM SURPRESA", tom: "acento", p: ate(c.d_noite - 0.1, c.cta_quer) },
  ];
};
