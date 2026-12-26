import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { C, type AtmosferaNome } from "../../../theme";
import {
  Bloco, Boneco, Casa, ConeLuz, Fluxo, ModulosSistema, Poeira, Predio,
  camAt, ease, prog, sp, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0117-18 — "A pergunta que faltou" (grade 17/01/2027 · 18h · HISTÓRIA QUE ENSINA · Maquete 3D).
 * Um só mundo: a fila do teste → a lata nova ganha e a antiga some → os telefones brotam e a antiga volta → a pergunta que faltou →
 * travelling até hoje: o apartamento novo e tudo o que existe em volta da casa de hoje → as duas metades da decisão.
 * Fontes: History e ABC7. Latas genéricas em argila, sem marca, cor ou formato de terceiros.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const HOJE: V3 = [14, 0, 0];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "memoria", chip: "COCA-COLA, 1985", titulo: <>O teste <G>do sabor</G></> },
  { de: ini(tl, "teste") + 0.1, atm: "dados", chip: "O TESTE", titulo: <>A nova <G>ganhou</G></> },
  { de: ini(tl, "volta") + 0.1, atm: "tensao", chip: "79 DIAS", titulo: <>A antiga <G>voltou</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "A CAUSA", titulo: <>Faltou <G>uma pergunta</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "HOJE", titulo: <>O que ele <G>vai largar</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "A REGRA", titulo: <>As duas <G>metades</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d: number, ay: number): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, ay + 0.46 * d, d], alvo: [x, ay, 0] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 12.6, 1.15), fov: 40 },
  { t: c.h_duzentas, ...est(0, 12.2, 1.15), fov: 40, e: ease.inOut },
  { t: c.h_errou, ...est(0, 12.6, 1.2), fov: 40, e: ease.inOut },
  { t: c.t_maioria, ...est(0.2, 12.1, 1.2), fov: 40, e: ease.inOut },
  { t: c.t_tirou, ...est(-0.2, 12.2, 1.2), fov: 40, e: ease.inOut },
  { t: c.p_reclamacao, ...est(0, 12.8, 1.15), fov: 40, e: ease.inOut },
  { t: c.p_volta, ...est(-0.2, 12.0, 1.2), fov: 40, e: ease.inOut },
  { t: c.v_antiga, ...est(0, 12.0, 1.2), fov: 40, e: ease.inOut },
  { t: c.a_cliente + 0.35, ...est(HOJE[0], 12.8, 1.15), fov: 40, e: ease.inOut },
  { t: c.a_gosta, ...est(HOJE[0], 12.2, 1.15), fov: 40, e: ease.inOut },
  { t: c.a_mae, ...est(HOJE[0], 12.7, 1.1), fov: 40, e: ease.inOut },
  { t: c.d_novo, ...est(HOJE[0], 12.2, 1.15), fov: 40, e: ease.inOut },
  { t: c.cta_quer - 0.3, ...est(HOJE[0], 12.0, 1.1), fov: 40 },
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


const PAPEL = "#E9E5DB", ESC = "#2A2D33", ACO = "#7A8390", MESA = "#3A4152", MADEIRA = "#8A6448";
const Mt: React.FC<{ cor: string; b?: number }> = ({ cor, b = 0 }) => <meshStandardMaterial color={cor} roughness={0.88} emissive={cor} emissiveIntensity={b} />;
const Cb: React.FC<{ p: V3; a: V3; cor: string; b?: number; r?: V3 }> = ({ p, a, cor, b = 0, r = [0, 0, 0] }) => <mesh position={p} rotation={r} castShadow receiveShadow><boxGeometry args={a} /><Mt cor={cor} b={b} /></mesh>;
const Cl: React.FC<{ p: V3; r: number; h: number; cor: string; b?: number; r2?: number }> = ({ p, r, h, cor, b = 0, r2 }) => <mesh position={p} castShadow receiveShadow><cylinderGeometry args={[r2 ?? r, r, h, 32]} /><Mt cor={cor} b={b} /></mesh>;
/** Lata genérica de argila (origem na base), com faixa. */
export const Lata: React.FC<{ cor: string; faixa: string; b?: number }> = ({ cor, faixa, b = 0.1 }) => <group><Cl p={[0, 0.08, 0]} r={0.36} r2={0.44} h={0.16} cor={ACO} /><Cl p={[0, 0.72, 0]} r={0.46} h={1.14} cor={cor} b={b} /><Cl p={[0, 0.72, 0]} r={0.468} h={0.34} cor={faixa} b={b} /><Cl p={[0, 1.36, 0]} r={0.46} r2={0.36} h={0.14} cor={ACO} /><Cl p={[0, 1.45, 0]} r={0.36} h={0.05} cor={PAPEL} /></group>;
const Copo: React.FC<{ cor: string }> = ({ cor }) => <group><Cl p={[0, 0.11, 0]} r={0.07} r2={0.1} h={0.22} cor={PAPEL} b={0.15} /><Cl p={[0, 0.215, 0]} r={0.085} h={0.02} cor={cor} b={0.3} /></group>;
const Telefone: React.FC<{ t: number; f: number }> = ({ t, f }) => <group rotation={[0, 0.25 * Math.sin(f), 0.05 * Math.sin(t * 32 + f)]}><Cb p={[0, 0.13, 0]} a={[0.52, 0.26, 0.42]} cor={ESC} b={0.1} /><Cl p={[0, 0.28, 0.04]} r={0.13} h={0.05} cor={PAPEL} b={0.15} /><Cb p={[0, 0.42 + 0.03 * Math.abs(Math.sin(t * 16 + f)), -0.02]} a={[0.66, 0.1, 0.14]} cor={C.warn} b={0.4} /></group>;
const Padaria: React.FC<{ b: number }> = ({ b }) => <group><Cb p={[0, 0.36, 0]} a={[0.9, 0.72, 0.7]} cor={PAPEL} b={0.08 + b * 0.2} /><Cb p={[0, 0.74, 0.3]} a={[1.0, 0.1, 0.5]} cor={b > 0.5 ? A.hex : MADEIRA} b={b > 0.5 ? 0.4 : 0.1} r={[0.35, 0, 0]} /><Cb p={[0, 0.24, 0.36]} a={[0.26, 0.46, 0.03]} cor={ESC} /><mesh position={[0.02, 1.02, 0]} rotation={[0, 0, Math.PI / 2 + 0.12]} castShadow><capsuleGeometry args={[0.1, 0.42, 8, 16]} /><Mt cor={MADEIRA} b={0.2} /></mesh></group>;
const Quintal: React.FC<{ b: number }> = ({ b }) => <group><Cb p={[0, 0.04, 0]} a={[1.0, 0.08, 0.8]} cor={b > 0.5 ? A.hex : MESA} b={b > 0.5 ? 0.35 : 0.08} /><Cl p={[-0.12, 0.42, 0]} r={0.07} h={0.7} cor={MADEIRA} b={0.1} /><mesh position={[-0.12, 0.98, 0]} castShadow><sphereGeometry args={[0.36, 24, 18]} /><Mt cor={b > 0.5 ? A.hex : ACO} b={b > 0.5 ? 0.3 : 0.08} /></mesh>{[-0.4, -0.2, 0, 0.2, 0.4].map((x) => <Cb key={x} p={[x, 0.2, 0.4]} a={[0.07, 0.32, 0.04]} cor={PAPEL} b={0.12} />)}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const s = (at: number, d = 0.35) => sp(t, at - d, { damping: 12, stiffness: 170 });
  const X = HOJE[0];
  const mundo = 1 - prog(t, c.a_cliente - 0.42, 0.25), cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const erro = prog(t, c.h_errou - 0.15, 0.2) * (1 - prog(t, c.t_oitenta - 1.1, 0.3));
  const ganha = prog(t, c.t_maioria - 0.2, 0.3) * (1 - prog(t, c.p_volta - 0.3, 0.3)), sai = prog(t, c.t_tirou - 0.15, 0.5, ease.inOut) * (1 - prog(t, c.p_volta - 0.35, 0.45, ease.out));
  const volta = prog(t, c.p_volta - 0.2, 0.3), acaba = prog(t, c.v_antiga - 0.1, 0.8, ease.inOut);
  const FILA = [-1.8, -1.08, -0.36, 0.36, 1.08, 1.8];
  const novo = Math.max(prog(t, c.a_gosta - 0.3, 0.3) * (1 - prog(t, c.a_perder - 0.6, 0.4)), prog(t, c.d_novo - 0.2, 0.3)), ant = prog(t, c.d_antigo - 0.6, 0.35);
  const viz = Math.max(prog(t, c.a_anote - 0.1, 0.3) * (1 - prog(t, c.d_novo - 1.2, 0.3)), ant);
  const VIZ: [V3, number][] = [[[-2.15, 0, 1.0], c.a_padaria], [[-0.95, 0, 1.35], c.a_quintal], [[-2.1, 0, -0.95], c.a_mae]];
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      {mundo > 0.001 ? (
        <group scale={[1, Math.max(0.001, mundo), 1]}>
          <Bloco pos={[0, 0, 0.35]} tam={[5.6, 0.04, 4.9]} surge={s(0.02, 0.3)} mat="grafite" />
          {/* balcão com as duas latas */}
          <group position={[0, 0.04, -0.9]}><Cb p={[0, 0.34, 0]} a={[3.4, 0.68, 1.1]} cor={MESA} b={0.08} /><Cb p={[0, 0.71, 0]} a={[3.56, 0.08, 1.24]} cor={ESC} />
            <group position={[-0.85, 0.75 - 1.75 * sai - 0.9 * acaba, 0]} scale={sai > 0.97 ? 0.001 : 1.05}><Lata cor={PAPEL} faixa={volta > 0.5 && acaba < 0.4 ? A.hex : MADEIRA} b={0.14 + 0.2 * volta * (1 - acaba)} /></group>
            <group position={[0.85, 0.75, 0]} scale={1.05}><Lata cor={ganha > 0.5 ? A.hex : ACO} faixa={PAPEL} b={0.1 + 0.3 * ganha} /></group>
            {erro > 0.02 ? [-0.85, 0.85].map((x) => <mesh key={x} position={[x, 2.62 + 0.05 * Math.sin(t * 5), 0]} scale={erro}><sphereGeometry args={[0.15, 20, 16]} /><Mt cor={C.warn} b={0.6} /></mesh>) : null}
          </group>
          {/* a fila que prova */}
          {FILA.map((x, i) => { const k = s(0.15 + i * 0.22, 0.4); const q = prog(t, c.p_reclamacao - 0.4 + i * 0.05, 0.3); return k > 0.02 ? <group key={x} position={[x, 0.04, 1.0 + (i % 2) * 0.34]} scale={k}><Boneco pos={[0, 0, 0]} rot={q > 0.5 && !(volta > 0.5) ? 0.2 * Math.sin(t * 9 + i) : Math.PI + 0.15 * Math.sin(i)} escala={0.8} surge={1} acende={0.12 + 0.25 * volta * (1 - acaba)} pose={volta > 0.5 && acaba < 0.4 ? "bracos" : "aponta"} />{q < 0.5 ? <group position={[-0.42, 1.0, -0.3]}><Copo cor={i % 3 === 0 ? MADEIRA : A.hex} /></group> : null}</group> : null; })}
          {/* os telefones */}
          {[-1.65, -0.55, 0.55, 1.65].map((x, i) => { const k = s(c.p_reclamacao + i * 0.12 - 0.1, 0.25) * (1 - prog(t, c.p_volta - 0.1, 0.3)); return k > 0.02 ? <group key={x} position={[x, 0.04, 2.1]} scale={k * 1.05}><Telefone t={t} f={i * 1.7} /></group> : null; })}
          <ConeLuz pos={[0, 0, -0.5]} alt={6} raio={1.9} p={0.7 * prog(t, 0.1, 0.4)} verde={Math.max(ganha, volta * (1 - acaba)) * 0.6} />
        </group>
      ) : null}
      {t > c.a_cliente - 1.0 ? (
        <>
          <group scale={[1, Math.max(0.001, cena), 1]}>
            <mesh position={[X, 0.02, 0.35]} receiveShadow><boxGeometry args={[5.6, 0.05, 4.9]} /><Mt cor="#59606E" /></mesh>
            <group position={[X, 0.04, 0]}>
              {/* o apartamento novo e a casa de hoje */}
              <Predio pos={[1.75, 0, -0.75]} andares={4} escala={0.82} surge={s(c.a_cliente + 0.5, 0.45)} acende={0.08 + 0.55 * novo} />
              <Casa pos={[-1.0, 0, -0.45]} escala={0.98} surge={s(c.a_perder, 0.6)} acende={0.05 + 0.5 * ant} />
              {VIZ.map(([p, at], i) => { const k = s(at, 0.4), o = viz; return k > 0.02 ? <group key={i} position={p} scale={k}>{i === 0 ? <Padaria b={o} /> : i === 1 ? <Quintal b={o} /> : <group><Casa pos={[0, 0, 0]} escala={0.52} surge={1} acende={0.05 + 0.5 * o} /><Boneco pos={[0.52, 0, 0.35]} rot={0.4} escala={0.62} surge={1} acende={0.2 + 0.3 * o} pose="bracos" /></group>}</group> : null; })}
              {VIZ.map(([p, at], i) => <Fluxo key={i} de={[p[0], 0.5, p[2]]} para={[0.35, 1.2, 0.5]} altura={0.8} p={prog(t, at + 0.15, 0.5) * (1 - prog(t, c.d_novo - 1.2, 0.3))} n={9} mat="aceso" anda={t} />)}
              {/* o comprador e o corretor */}
              {(() => { const k = s(c.a_cliente, 0.45); return k > 0.02 ? <group position={[0.4, 0, 0.55]} scale={k}><Boneco pos={[0, 0, 0]} rot={t < c.a_perder - 0.4 ? 0.8 : t < c.d_novo - 0.5 ? -0.8 : 0} escala={0.98} surge={1} acende={0.14 + 0.3 * novo} pose={t > c.a_gosta - 0.3 && t < c.a_gosta + 1.4 || ant > 0.5 ? "bracos" : "pe"} /></group> : null; })()}
              {(() => { const k = s(c.a_gosta + 1.6, 0.4); return k > 0.02 ? <group position={[1.45, 0, 1.35]} scale={k}><Boneco pos={[0, 0, 0]} rot={-0.7} escala={0.94} surge={1} gravata acende={0.3} pose={ant > 0.5 ? "bracos" : "aponta"} /></group> : null; })()}
            </group>
          </group>
          <ConeLuz pos={[X, 0, 0.2]} alt={6} raio={1.9} p={0.55 * prog(t, c.a_cliente - 0.4, 0.4) * cena} verde={ant} />
        </>
      ) : null}
      <ModulosSistema t={t} tl={tl} segPergunta="s7" segComente="s7" base={CTA_BASE} />
      <ConeLuz pos={CTA_BASE} alt={6.5} raio={2.6} p={prog(t, c.cta_quer + 0.3, 0.8)} verde={prog(t, c.cta_comment, 0.6)} />
    </>
  );
};

export const holofote = (t: number, c: Record<string, number>, _tl: Timeline) => {
  if (t >= c.cta_quer) return { pos: [CTA_BASE[0] + 0.4, 7.5, CTA_BASE[2] + 2.4] as V3, alvo: CTA_BASE, intensidade: prog(t, c.cta_quer + 0.3, 0.8) };
  if (t >= c.a_cliente - 0.7) return { pos: [HOJE[0], 8, 5] as V3, alvo: HOJE, intensidade: 0.5 * prog(t, c.a_cliente - 0.7, 0.6) };
  return { pos: [0.6, 8, 6] as V3, alvo: [0, 1, -0.8] as V3, intensidade: 0.65 * prog(t, 0.0, 0.4) * (1 - prog(t, c.a_cliente - 1.1, 0.35)) };
};

export const placas = (t: number, c: Record<string, number>, _tl: Timeline): PlacaDef[] => {
  const ate = (de: number, fim: number) => prog(t, de, 0.35) * (1 - prog(t, fim, 0.3));
  const X = HOJE[0]; const T: V3 = [0, 2.9, -0.6], U: V3 = [X, 2.85, -0.4];
  return [
    { id: "te", pos: T, texto: "ANTIGA × NOVA", tom: "neutra", p: ate(0.15, c.h_duzentas - 0.75) },
    { id: "du", pos: T, texto: "QUASE 200 MIL PESSOAS", tom: "acento", p: ate(c.h_duzentas - 0.4, c.h_errou - 0.6) },
    { id: "er", pos: T, texto: "E ERROU", tom: "alerta", p: ate(c.h_errou - 0.25, c.t_oitenta - 1.2) },
    { id: "ma", pos: T, texto: "A MAIORIA QUIS A NOVA", tom: "acento", p: ate(c.t_maioria - 0.5, c.t_tirou - 0.65) },
    { id: "ti", pos: T, texto: "TIRARAM A ANTIGA", tom: "alerta", p: ate(c.t_tirou - 0.3, c.p_reclamacao - 0.65) },
    { id: "re", pos: T, texto: "CHOVEU RECLAMAÇÃO", tom: "alerta", p: ate(c.p_reclamacao - 0.3, c.p_setenta + 0.1) },
    { id: "se", pos: T, texto: "79 DIAS DEPOIS", tom: "neutra", p: ate(c.p_setenta + 0.45, c.p_volta - 0.5) },
    { id: "vo", pos: T, texto: "A ANTIGA VOLTOU", tom: "acento", p: ate(c.p_volta - 0.15, c.v_perguntado - 0.45) },
    { id: "qp", pos: T, texto: "E SE A ANTIGA ACABAR?", tom: "alerta", p: ate(c.v_antiga - 0.75, c.a_cliente - 0.5) },
    { id: "go", pos: U, texto: "ELE GOSTOU DE TUDO", tom: "neutra", p: ate(c.a_gosta - 0.3, c.a_perder - 2.3) },
    { id: "pe", pos: U, texto: "O QUE NÃO QUER PERDER?", tom: "acento", p: ate(c.a_perder - 1.95, c.a_padaria - 0.6) },
    { id: "pa", pos: U, texto: "A PADARIA", tom: "neutra", p: ate(c.a_padaria - 0.25, c.a_quintal - 0.5) },
    { id: "qu", pos: U, texto: "O QUINTAL", tom: "neutra", p: ate(c.a_quintal - 0.15, c.a_mae - 0.4) },
    { id: "me", pos: U, texto: "A MÃE, A DUAS RUAS", tom: "neutra", p: ate(c.a_mae - 0.1, c.a_anote - 0.5) },
    { id: "an", pos: U, texto: "ANOTE E CONFIRA", tom: "acento", p: ate(c.a_anote - 0.2, c.d_novo - 1.2) },
    { id: "no", pos: U, texto: "GOSTAR DO NOVO", tom: "neutra", p: ate(c.d_novo - 0.85, c.d_antigo - 1.35) },
    { id: "la", pos: U, texto: "LARGAR O ANTIGO", tom: "acento", p: ate(c.d_antigo - 1.0, c.cta_quer - 0.2) },
  ];
};
