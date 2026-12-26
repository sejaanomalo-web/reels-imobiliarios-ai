import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { C, type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, sp, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0119-18 — "O conhaque no topo da escada" (grade 19/01/2027 · 18h · HISTÓRIA QUE ENSINA · Maquete 3D).
 * Um só mundo: a esteira inclinada da loja → os bonecos chegam tremendo e há alguém no topo com a bandeja → a luz sai da subida e vai
 * para a chegada → travelling até hoje: os três degraus da venda, o cliente sozinho no último, e o corretor que liga no mesmo dia.
 * Fontes: London Walks, Londonist e The Vintage News.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const HOJE: V3 = [14, 0, 0];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "memoria", chip: "LONDRES, 1898", titulo: <>Conhaque na <G>escada</G></> },
  { de: ini(tl, "loja") + 0.1, atm: "dados", chip: "HARRODS", titulo: <>Ela andava <G>sozinha</G></> },
  { de: ini(tl, "susto") + 0.1, atm: "tensao", chip: "O SUSTO", titulo: <>Chegavam <G>tremendo</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "O DETALHE", titulo: <>O medo é na <G>chegada</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "HOJE", titulo: <>Depois da <G>assinatura</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "A LIGAÇÃO", titulo: <>Alguém no <G>topo</G></> },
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
  { t: c.h_escada, ...est(0, 11.9, 1.25), fov: 40, e: ease.inOut },
  { t: c.t_harrods, ...est(-0.2, 12.5, 1.2), fov: 40, e: ease.inOut },
  { t: c.t_sozinha, ...est(0.1, 12.0, 1.2), fov: 40, e: ease.inOut },
  { t: c.p_tremendo, ...est(0.1, 12.2, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_topo + 0.3, ...est(0.3, 12.3, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_subir, ...est(-0.2, 12.5, 1.2), fov: 40, e: ease.inOut },
  { t: c.v_chegada, ...est(0.5, 11.8, 1.4), fov: 40, e: ease.inOut },
  { t: c.a_assina - 0.1, ...est(HOJE[0], 12.6, 1.2), fov: 40, e: ease.inOut },
  { t: c.a_medo, ...est(HOJE[0] + 0.3, 11.9, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_ligue, ...est(HOJE[0], 12.5, 1.25), fov: 40, e: ease.inOut },
  { t: c.a_amanha, ...est(HOJE[0] + 0.2, 12.0, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_topo, ...est(HOJE[0] + 0.2, 12.4, 1.25), fov: 40, e: ease.inOut },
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


const PAPEL = "#E9E5DB", ACO = "#7A8390", MESA = "#3A4152", MADEIRA = "#8A6448";
const Mt: React.FC<{ cor: string; b?: number }> = ({ cor, b = 0 }) => <meshStandardMaterial color={cor} roughness={0.88} emissive={cor} emissiveIntensity={b} />;
const Cb: React.FC<{ p: V3; a: V3; cor: string; b?: number; r?: V3 }> = ({ p, a, cor, b = 0, r = [0, 0, 0] }) => <mesh position={p} rotation={r} castShadow receiveShadow><boxGeometry args={a} /><Mt cor={cor} b={b} /></mesh>;
const Cl: React.FC<{ p: V3; r: number; h: number; cor: string; b?: number; r2?: number }> = ({ p, r, h, cor, b = 0, r2 }) => <mesh position={p} castShadow receiveShadow><cylinderGeometry args={[r2 ?? r, r, h, 32]} /><Mt cor={cor} b={b} /></mesh>;
/** Rampa da loja: de A (embaixo) até B (no patamar). */
const A0 = [-1.95, 0.28] as const, B0 = [0.55, 1.42] as const, ANG = Math.atan2(B0[1] - A0[1], B0[0] - A0[0]), COMP = Math.hypot(B0[0] - A0[0], B0[1] - A0[1]);
const naRampa = (u: number): V3 => [A0[0] + (B0[0] - A0[0]) * u, A0[1] + (B0[1] - A0[1]) * u + 0.06, 0];
export const Esteira: React.FC<{ t: number; cor?: string }> = ({ t, cor = MADEIRA }) => <group>
  <Cb p={[(A0[0] + B0[0]) / 2, (A0[1] + B0[1]) / 2 - 0.06, 0]} a={[COMP + 0.1, 0.16, 0.95]} cor="#22252C" b={0.1} r={[0, 0, ANG]} />
  {Array.from({ length: 14 }, (_, i) => { const u = (i / 14 + t * 0.055) % 1; const q = naRampa(u); return <Cb key={i} p={[q[0], q[1] - 0.02, 0]} a={[COMP / 14 - 0.05, 0.05, 0.86]} cor={cor} b={0.18} r={[0, 0, ANG]} />; })}
  {[-0.55, 0.55].map((z) => <group key={z}><Cb p={[(A0[0] + B0[0]) / 2, (A0[1] + B0[1]) / 2 + (z < 0 ? 0.46 : 0.12), z]} a={[COMP + 0.1, 0.09, 0.09]} cor="#8E2A24" b={0.2} r={[0, 0, ANG]} />{[0.05, 0.35, 0.65, 0.95].map((u) => { const q = naRampa(u); return <Cb key={u} p={[q[0], q[1] + (z < 0 ? 0.18 : 0.0), z]} a={[0.06, z < 0 ? 0.52 : 0.2, 0.06]} cor={ACO} b={0.1} />; })}</group>)}
  <Cb p={[1.3, 0.68, 0]} a={[1.5, 1.36, 1.5]} cor={MESA} b={0.1} /><Cb p={[1.3, 1.38, 0]} a={[1.6, 0.07, 1.6]} cor={PAPEL} b={0.12} />
  <Cb p={[-2.1, 0.12, 0]} a={[0.7, 0.24, 1.4]} cor={MESA} b={0.1} />
</group>;
const Chapeu: React.FC = () => <group position={[0, 0.8, 0]}><Cl p={[0, 0, 0]} r={0.17} h={0.03} cor="#22252C" b={0.1} /><Cl p={[0, 0.09, 0]} r={0.1} h={0.17} cor="#22252C" b={0.1} /></group>;
export const Bandeja: React.FC = () => <group><Cl p={[0, 0, 0]} r={0.24} h={0.03} cor={ACO} b={0.25} /><Cl p={[-0.07, 0.1, 0]} r={0.055} r2={0.075} h={0.16} cor="#C08457" b={0.35} /><Cl p={[0.09, 0.1, 0.03]} r={0.055} r2={0.075} h={0.16} cor="#C08457" b={0.35} /></group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const s = (at: number, d = 0.35) => sp(t, at - d, { damping: 12, stiffness: 170 });
  const X = HOJE[0];
  const mundo = 1 - prog(t, c.a_assina - 0.95, 0.25), cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const treme = prog(t, c.p_tremendo - 0.5, 0.3) * (1 - prog(t, c.v_chegada + 0.2, 0.4)), top = prog(t, c.v_chegada - 0.3, 0.4);
  // hoje: o cliente sobe três degraus
  const sobe = prog(t, c.a_assina - 0.75, 1.15, ease.inOut), medo = prog(t, c.a_medo - 0.2, 0.25) * (1 - prog(t, c.a_ligue + 0.2, 0.4)), liga = prog(t, c.a_ligue - 0.3, 0.3), paz = prog(t, c.d_topo - 0.4, 0.4);
  const DEG = [[-1.35, 0.45], [-0.25, 0.9], [0.95, 1.35]] as const;
  const px = -2.2 + 2.95 * sobe, py = px < -1.9 ? 0.05 : px < -0.82 ? 0.5 : px < 0.3 ? 0.95 : 1.4;
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      {mundo > 0.001 ? (
        <group scale={[1, Math.max(0.001, mundo), 1]}>
          <mesh position={[0, 0.0, 0]} receiveShadow><boxGeometry args={[6.0, 0.05, 4.4]} /><Mt cor="#59606E" /></mesh>
          <Esteira t={t} />
          {/* quem sobe: passos contínuos pela esteira, chapéu na cabeça */}
          {[0, 1, 2].map((i) => { const u = (i / 3 + 0.12 + t * 0.055) % 1; const q = naRampa(u); const f = Math.min(1, u * 9, (1 - u) * 12); return <group key={i} position={[q[0] + 0.02 * treme * Math.sin(t * 40 + i), q[1], 0]} scale={Math.max(0.001, f)}><group scale={0.82}><Boneco pos={[0, 0, 0]} rot={0.9 + 0.1 * treme * Math.sin(t * 34 + i)} escala={0.8} surge={1} acende={0.16} pose={treme > 0.4 ? "bracos" : "pe"} /></group></group>; })}
          {/* no topo: o visitante que chega e o atendente com a bandeja */}
          <group position={[0.95 + 0.025 * treme * Math.sin(t * 42), 1.42, 0.35]}><Boneco pos={[0, 0, 0]} rot={0.7} escala={0.74} surge={1} acende={0.16 + 0.25 * top} pose={treme > 0.4 ? "bracos" : "pe"} /></group>
          <group position={[1.72, 1.42, 0.1]}><Boneco pos={[0, 0, 0]} rot={-0.8} escala={0.8} surge={1} gravata acende={0.2 + 0.3 * top} pose="aponta" /><group position={[-0.36, 0.55 + 0.02 * Math.sin(t * 3), 0.42]}><Bandeja /></group></group>
          <group position={[-2.1, 0.24, 0.35]}><Boneco pos={[0, 0, 0]} rot={0.8} escala={0.74} surge={1} acende={0.14} pose="pe" /><Chapeu /></group>
          <ConeLuz pos={[-0.7 + 2.0 * top, 0.1 + 1.3 * top, 0]} alt={6 - 1.3 * top} raio={1.7 - 0.5 * top} p={0.7 * prog(t, 0.1, 0.4)} verde={top} />
        </group>
      ) : null}
      {t > c.a_assina - 1.5 ? (
        <>
          <group scale={[1, Math.max(0.001, cena), 1]}>
            <mesh position={[X, 0.02, 0.2]} receiveShadow><boxGeometry args={[5.4, 0.05, 4.6]} /><Mt cor="#59606E" /></mesh>
            <group position={[X, 0.04, 0]}>
              {DEG.map(([x, h], i) => { const k = s(c.a_assina - 0.95 + i * 0.12, 0.35); const ult = i === 2; return k > 0.02 ? <group key={x} position={[x, 0, 0]} scale={[1, k, 1]}><Cb p={[0, h / 2, 0]} a={[1.1 + (ult ? 0.35 : 0), h, 1.6]} cor={ult && paz > 0.5 ? A.hex : ult && medo > 0.5 ? C.warn : MESA} b={ult && (paz > 0.5 || medo > 0.5) ? 0.35 : 0.12} /><Cb p={[0, h + 0.02, 0]} a={[1.12 + (ult ? 0.35 : 0), 0.05, 1.62]} cor={PAPEL} b={0.12} /></group> : null; })}
              <group position={[px + 0.02 * medo * Math.sin(t * 40), py + 0.05 * Math.abs(Math.sin(t * 9)) * (sobe > 0.02 && sobe < 0.98 ? 1 : 0), 0.3]}><Boneco pos={[0, 0, 0]} rot={0.6} escala={0.84} surge={1} acende={0.18 + 0.3 * paz} pose={medo > 0.4 || paz > 0.5 ? "bracos" : "pe"} /></group>
              {liga > 0.02 ? <group position={[1.42, 1.4, 0.1]} scale={liga}><Boneco pos={[0, 0, 0]} rot={-0.7} escala={0.9} surge={1} gravata acende={0.3} pose={paz > 0.5 ? "bracos" : "aponta"} /></group> : null}
              {/* telefone de argila, aceso durante a ligação */}
              {liga > 0.02 ? <group position={[1.1, 0.06, 1.55]} rotation={[-0.25, -0.2, 0]} scale={liga}><Cb p={[0, 0.5, 0]} a={[0.5, 0.95, 0.1]} cor="#22252C" b={0.1} /><Cb p={[0, 0.52, 0.055]} a={[0.42, 0.74, 0.02]} cor={A.hex} b={0.45 + 0.15 * Math.sin(t * 8)} /></group> : null}
            </group>
          </group>
          <ConeLuz pos={[X + 0.9, 1.2, 0.1]} alt={5} raio={1.3} p={0.6 * prog(t, c.a_medo - 0.4, 0.4) * cena} verde={Math.max(liga * 0.7, paz)} />
        </>
      ) : null}
      <ModulosSistema t={t} tl={tl} segPergunta="s7" segComente="s7" base={CTA_BASE} />
      <ConeLuz pos={CTA_BASE} alt={6.5} raio={2.6} p={prog(t, c.cta_quer + 0.3, 0.8)} verde={prog(t, c.cta_comment, 0.6)} />
    </>
  );
};

export const holofote = (t: number, c: Record<string, number>, _tl: Timeline) => {
  if (t >= c.cta_quer) return { pos: [CTA_BASE[0] + 0.4, 7.5, CTA_BASE[2] + 2.4] as V3, alvo: CTA_BASE, intensidade: prog(t, c.cta_quer + 0.3, 0.8) };
  if (t >= c.a_assina - 1.2) return { pos: [HOJE[0], 8, 5] as V3, alvo: HOJE, intensidade: 0.5 * prog(t, c.a_assina - 1.2, 0.6) };
  return { pos: [0.6, 8, 6] as V3, alvo: [0, 1, 0] as V3, intensidade: 0.65 * prog(t, 0.0, 0.4) * (1 - prog(t, c.a_assina - 1.6, 0.35)) };
};

export const placas = (t: number, c: Record<string, number>, _tl: Timeline): PlacaDef[] => {
  const ate = (de: number, fim: number) => prog(t, de, 0.35) * (1 - prog(t, fim, 0.3));
  const X = HOJE[0]; const T: V3 = [0, 2.85, -0.4], U: V3 = [X - 0.7, 2.85, -0.4];
  return [
    { id: "co", pos: T, texto: "CONHAQUE DE GRAÇA", tom: "neutra", p: ate(0.15, c.h_escada - 0.2) },
    { id: "pq", pos: T, texto: "MAS POR QUÊ?", tom: "acento", p: ate(c.h_escada + 0.15, c.t_harrods - 0.6) },
    { id: "ha", pos: T, texto: "LOJA HARRODS", tom: "neutra", p: ate(c.t_harrods - 0.25, c.t_sozinha - 0.75) },
    { id: "so", pos: T, texto: "NINGUÉM TINHA VISTO", tom: "neutra", p: ate(c.t_sozinha + 0.2, c.p_tremendo - 0.9) },
    { id: "tr", pos: T, texto: "CHEGAVAM TREMENDO", tom: "alerta", p: ate(c.p_tremendo - 0.5, c.p_topo - 0.75) },
    { id: "to", pos: T, texto: "ALGUÉM NO TOPO", tom: "acento", p: ate(c.p_topo - 0.4, c.v_subir - 0.75) },
    { id: "su", pos: T, texto: "SUBIR ERA FÁCIL", tom: "neutra", p: ate(c.v_subir - 0.4, c.v_chegada - 0.75) },
    { id: "ch", pos: T, texto: "DIFÍCIL ERA CHEGAR", tom: "acento", p: ate(c.v_chegada - 0.4, c.a_assina - 1.3) },
    { id: "as", pos: U, texto: "PROPOSTA ASSINADA", tom: "neutra", p: ate(c.a_assina - 0.3, c.a_medo - 0.65) },
    { id: "me", pos: U, texto: "EM CASA, O MEDO", tom: "alerta", p: ate(c.a_medo - 0.3, c.a_ligue - 0.6) },
    { id: "li", pos: U, texto: "LIGUE NO MESMO DIA", tom: "acento", p: ate(c.a_ligue - 0.25, c.a_como - 0.7) },
    { id: "cm", pos: U, texto: "COMO VOCÊ ESTÁ?", tom: "acento", p: ate(c.a_como - 0.35, c.a_amanha - 1.15) },
    { id: "am", pos: U, texto: "O QUE VEM AMANHÃ", tom: "acento", p: ate(c.a_amanha - 0.8, c.a_chama - 0.75) },
    { id: "qu", pos: U, texto: "QUEM VOCÊ CHAMA", tom: "acento", p: ate(c.a_chama - 0.4, c.d_conhaque - 0.85) },
    { id: "nc", pos: U, texto: "SEM CONHAQUE", tom: "neutra", p: ate(c.d_conhaque - 0.45, c.d_topo - 1.0) },
    { id: "at", pos: U, texto: "VOCÊ, NO TOPO", tom: "acento", p: ate(c.d_topo - 0.65, c.cta_quer - 0.2) },
  ];
};
