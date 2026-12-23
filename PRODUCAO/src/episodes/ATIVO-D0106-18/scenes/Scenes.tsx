import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { C, type AtmosferaNome } from "../../../theme";
import {
  Bloco, Boneco, Casa, ConeLuz, ModulosSistema, Poeira, Predio,
  camAt, ease, prog, sp, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0106-18 — "A ponte e o rio" (grade 06/01/2027 · 18h · HISTÓRIA QUE ENSINA · Maquete 3D).
 * Um só mundo: a ponte em arcos sobre o rio → furacão → a água muda de leito e as estradas somem → a ponte seca → travelling: o corretor com a busca
 * de outubro e o cliente cujo emprego, família e dinheiro mudaram → de volta à ponte: a estrada se refaz e um carro atravessa.
 * Fonte: Wikipedia (Choluteca Bridge). Maquete ilustrativa, sem escala.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const R: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: C.warn }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const MESA: V3 = [14, 0, 0];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "tensao", chip: "HONDURAS, 1998", titulo: <>O rio <R>saiu</R> daqui</> },
  { de: ini(tl, "ponte") + 0.1, atm: "memoria", chip: "CHOLUTECA", titulo: <>A ponte <G>aguentou</G></> },
  { de: ini(tl, "rio") + 0.1, atm: "tensao", chip: "A ENCHENTE", titulo: <>Outro <R>caminho</R></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "A VIRADA", titulo: <>O rio <R>mudou</R></> },
  { de: ini(tl, "acao") + 0.1, atm: "dados", chip: "SEU CLIENTE", titulo: <>Ele também <R>muda</R></> },
  { de: c.a_pergunte - 0.6, atm: "explicacao", chip: "O MÉTODO", titulo: <>Pergunte <G>antes</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "EM 2003", titulo: <>A ponte <G>religada</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d: number, ay: number): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, ay + 0.46 * d, d], alvo: [x, ay, 0] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 12.6, 1.1), fov: 40 },
  { t: c.h_furacao, ...est(0, 13.2, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_ponte, ...est(0, 11.9, 1.0), fov: 40, e: ease.inOut },
  { t: c.h_rio + 0.8, ...est(0, 12.8, 1.0), fov: 40, e: ease.inOut },
  { t: c.t_choluteca, ...est(0, 12.0, 1.0), fov: 40, e: ease.inOut },
  { t: c.p_enchente, ...est(0, 13.0, 1.1), fov: 40, e: ease.inOut },
  { t: c.p_estradas, ...est(0, 12.2, 1.0), fov: 40, e: ease.inOut },
  { t: c.p_nenhum, ...est(0, 13.0, 1.1), fov: 40, e: ease.inOut },
  { t: c.v_rio, ...est(0, 12.3, 1.0), fov: 40, e: ease.inOut },
  { t: c.a_cliente - 0.75, ...est(0, 12.6, 1.1), fov: 40 },
  { t: c.a_cliente + 0.65, ...est(MESA[0], 12.8, 1.1), fov: 40, e: ease.inOut },
  { t: c.a_emprego, ...est(MESA[0], 12.2, 1.1), fov: 40, e: ease.inOut },
  { t: c.a_pergunte, ...est(MESA[0], 12.7, 1.1), fov: 40, e: ease.inOut },
  { t: c.d_ligada - 2.2, ...est(MESA[0], 12.4, 1.1), fov: 40 },
  { t: c.d_ligada - 0.9, ...est(0, 12.8, 1.0), fov: 40, e: ease.inOut },
  { t: c.d_pergunta, ...est(0, 12.0, 1.0), fov: 40, e: ease.inOut },
  { t: c.cta_quer - 0.3, ...est(0, 12.5, 1.1), fov: 40 },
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
const Cx: React.FC<{ p: V3; a: V3; cor: string; b?: number; rz?: number }> = ({ p, a, cor, b = 0, rz = 0 }) => <mesh position={p} rotation={[0, 0, rz]} castShadow receiveShadow><boxGeometry args={a} /><Cor cor={cor} brilho={b} /></mesh>;
const AGUA = "#40586F", LEITO = "#5D564A", VIA = "#59606E", PEDRA = "#B9B3A7";
const Z = 4.9;
/** Rio reto ao longo de z, com espuma que corre. `k` 0→1 = quanto a água já avançou (de trás para a frente). */
export const Rio: React.FC<{ x: number; w: number; k: number; t: number; y?: number }> = ({ x, w, k, t, y = 0.07 }) => k < 0.01 ? null : (
  <group position={[x, 0, 0.35]}><mesh position={[0, y, -Z / 2 + (Z * k) / 2]} receiveShadow><boxGeometry args={[w, 0.05, Z * k]} /><meshStandardMaterial color={AGUA} roughness={0.35} emissive={AGUA} emissiveIntensity={0.28} /></mesh>
    {Array.from({ length: 12 }, (_, i) => { const z = ((i * 0.41 + t * 1.1) % 1) * 1; const zz = -Z / 2 + z * Z; return zz < -Z / 2 + Z * k - 0.2 ? <mesh key={i} position={[((i * 0.37) % 1 - 0.5) * w * 0.8, y + 0.032, zz]}><boxGeometry args={[0.05, 0.012, 0.34]} /><Cor cor="#C9CDD4" brilho={0.3} /></mesh> : null; })}</group>
);
const Y = 0.72;
/** Ponte em três vãos, tabuleiro ao longo de x. `on` acende a faixa em verde. */
export const Ponte: React.FC<{ s?: number; on?: number }> = ({ s = 1, on = 0 }) => s < 0.02 ? null : (
  <group scale={[1, s, 1]}>
    <Cx p={[0, Y, 0]} a={[2.9, 0.14, 0.9]} cor={PEDRA} />{[-0.41, 0.41].map((z) => <Cx key={z} p={[0, Y + 0.16, z]} a={[2.9, 0.18, 0.07]} cor="#D9D3C6" />)}
    {[-1.32, -0.62, 0.62, 1.32].map((x) => <React.Fragment key={x}>{[-0.28, 0.28].map((z) => <Cx key={z} p={[x, Y / 2, z]} a={[0.17, Y, 0.17]} cor={PEDRA} />)}<Cx p={[x, Y - 0.12, 0]} a={[0.26, 0.1, 0.84]} cor={PEDRA} /></React.Fragment>)}
    {[-1.1, -0.55, 0, 0.55, 1.1].map((x) => <Cx key={x} p={[x, Y + 0.078, 0]} a={[0.3, 0.012, 0.06]} cor={on > 0.5 ? A.hex : "#F4F4F2"} b={on > 0.5 ? 0.7 : 0.1} />)}
  </group>
);
/** Acesso em rampa; `k` = pronto (some encolhendo para a ponte). */
const Rampa: React.FC<{ lado: 1 | -1; k: number; on: number }> = ({ lado, k, on }) => k < 0.02 ? null : (
  <group position={[lado * 1.45, Y, 0]} rotation={[0, 0, -lado * 0.5]} scale={[k, 1, 1]}><Cx p={[lado * 0.7, 0, 0]} a={[1.42, 0.12, 0.84]} cor={VIA} />{[0.25, 0.7, 1.15].map((x) => <Cx key={x} p={[lado * x, 0.068, 0]} a={[0.26, 0.012, 0.06]} cor={on > 0.5 ? A.hex : "#F4F4F2"} b={on > 0.5 ? 0.7 : 0.1} />)}</group>
);
/** Furacão: espiral de nuvens de argila girando no alto. */
const Furacao: React.FC<{ t: number; p: number; x: number }> = ({ t, p, x }) => p < 0.02 ? null : (
  <group position={[x, 2.12, -0.9]} rotation={[0.62, 0, 0]} scale={[p, p, p]}><group rotation={[0, t * 2.2, 0]}>{Array.from({ length: 72 }, (_, i) => { const n = Math.floor(i / 3), a = n * 0.21 + ((i % 3) * 2 * Math.PI) / 3, r = 0.34 + n * 0.058; return <mesh key={i} position={[r * Math.cos(a), 0, r * Math.sin(a)]} scale={[1, 0.5, 1]}><sphereGeometry args={[0.19 - n * 0.0055, 14, 10]} /><Cor cor={i % 3 ? "#8C939F" : "#C4C8D0"} brilho={0.12} /></mesh>; })}</group></group>
);
const Chuva: React.FC<{ t: number; p: number }> = ({ t, p }) => p < 0.02 ? null : <group>{Array.from({ length: 60 }, (_, i) => { const y = 3 - (((i * 0.618 + t * 1.9) % 1) * 3); return <mesh key={i} position={[((i * 0.377) % 1 - 0.5) * 5.2 + y * 0.12, y, ((i * 0.733) % 1 - 0.5) * 4.4 + 0.3]} rotation={[0, 0, -0.12]}><boxGeometry args={[0.014, 0.3 * p, 0.014]} /><Cor cor="#8C939F" brilho={0.4} /></mesh>; })}</group>;
const Carro: React.FC<{ x: number }> = ({ x }) => { const a = Math.abs(x); const y = a < 1.45 ? Y + 0.08 : Y + 0.08 - (a - 1.45) * 0.546; return <group position={[x, y, 0]} rotation={[0, 0, a < 1.45 ? 0 : -Math.sign(x) * 0.5]}><Cx p={[0, 0.16, 0]} a={[0.52, 0.16, 0.3]} cor={A.hex} b={0.35} /><Cx p={[-0.03, 0.3, 0]} a={[0.28, 0.14, 0.27]} cor="#D9D3C6" />{[-0.16, 0.16].map((q) => [-0.15, 0.15].map((z) => <mesh key={`${q}${z}`} position={[q, 0.07, z]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.07, 0.07, 0.05, 16]} /><Cor cor="#2A2E37" /></mesh>))}</group>; };
/** Painel com a busca anotada: três linhas; `x` = quantas já não valem. */
const Painel: React.FC<{ pos: V3; s: number; velho: number; novo: number }> = ({ pos, s, velho, novo }) => s < 0.02 ? null : (
  <group position={pos} scale={[s, s, s]} rotation={[-0.1, 0, 0]}><Cx p={[0, 0.8, 0]} a={[1.5, 1.6, 0.1]} cor="#C4BEB0" />{[1.24, 0.84, 0.44].map((y, i) => { const v = velho > i, n = novo > 0.5; return <group key={y}><mesh position={[-0.5, y, 0.06]}><circleGeometry args={[0.12, 24]} /><meshBasicMaterial color={n ? A.hex : v ? C.warn : "#59606E"} /></mesh><mesh position={[0.16, y, 0.06]}><planeGeometry args={[0.9, 0.12]} /><meshBasicMaterial color={n ? "#01290B" : "#59606E"} /></mesh>{v && !n ? <mesh position={[0.16, y, 0.075]}><planeGeometry args={[1.02, 0.045]} /><meshBasicMaterial color={C.warn} /></mesh> : null}</group>; })}</group>
);

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const s = (at: number, d = 0.35) => sp(t, at - d, { damping: 12, stiffness: 170 });
  const X = MESA[0];
  const volta = c.d_ligada - 2.3;
  const noX = t > c.a_cliente - 0.85 && t < volta + 1.45;
  const campo = t < volta - 0.05 ? 1 - prog(t, c.a_cliente - 0.05, 0.4) : 1 - prog(t, c.cta_quer + 0.3, 0.4);
  /* o gancho conta a história inteira; depois volta ao começo */
  const reb = 1 - prog(t, c.t_choluteca - 1.0, 0.5);
  const novo = t < c.t_choluteca ? prog(t, c.h_rio + 0.5, 0.9, ease.inOut) * reb : prog(t, c.p_enchente + 0.3, 1.2, ease.inOut);
  const velho = 1 - (t < c.t_choluteca ? prog(t, c.h_rio + 0.1, 0.7) * reb : prog(t, c.p_enchente + 0.5, 1.0));
  const est0 = t < c.t_choluteca ? 1 - prog(t, c.h_rio + 0.3, 0.7) * reb : 1 - prog(t, c.p_estradas - 0.1, 0.9);
  const refaz = prog(t, c.d_ligada - 0.35, 0.8, ease.out);
  const estr = t > volta ? refaz : est0;
  const fur = prog(t, c.h_furacao - 1.2, 0.6) * (1 - prog(t, c.h_ponte - 0.2, 0.6)) + prog(t, c.p_enchente - 0.7, 0.5) * (1 - prog(t, c.p_estradas + 0.2, 0.7));
  const verde = refaz;
  const mv = [prog(t, c.a_emprego - 0.25, 0.6, ease.inOut), prog(t, c.a_familia - 0.25, 0.6, ease.inOut), prog(t, c.a_dinheiro - 0.25, 0.6, ease.inOut)];
  const velhas = mv.filter((k) => k > 0.5).length;
  const perg = prog(t, c.a_mudou - 0.2, 0.4);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={18} />
      {campo > 0.001 ? (
        <group visible={campo > 0.02} scale={[1, Math.max(0.001, campo), 1]}>
          <Bloco pos={[0, 0, 0.35]} tam={[5.5, 0.04, Z]} mat="grafite" />
          {/* o leito antigo, seco */}
          <Cx p={[0, 0.045, 0.35]} a={[1.12, 0.03, Z]} cor={LEITO} />
          <Rio x={0} w={1.1} k={velho} t={t} />
          <Rio x={2.12} w={1.05} k={novo} t={t} />
          <Ponte s={s(0.0, 0.5)} on={verde} />
          <Rampa lado={-1} k={estr} on={verde} /><Rampa lado={1} k={estr} on={verde} />
          <Casa pos={[-2.05, 0.04, -1.35]} escala={0.62} rot={0.3} duasAguas /><Casa pos={[-1.35, 0.04, -1.65]} escala={0.5} rot={0.1} duasAguas /><Casa pos={[1.1, 0.04, -1.6]} escala={0.55} rot={-0.2} duasAguas /><Casa pos={[-1.75, 0.04, 1.75]} escala={0.6} rot={0.4} duasAguas />
          <Furacao t={t} p={0.64 * Math.min(1, fur)} x={-1.2 + 1.2 * Math.sin(t * 0.8)} /><Chuva t={t} p={Math.min(1, fur)} />
          <ConeLuz pos={[0, 0, 0]} alt={5.5} raio={1.7} p={0.75 * Math.max(prog(t, c.h_ponte - 0.3, 0.4) * (1 - prog(t, c.p_enchente - 0.8, 0.4)), prog(t, c.v_certa - 0.5, 0.4) * (1 - prog(t, c.a_cliente - 0.6, 0.3)), refaz)} verde={verde} />
          {t > volta && refaz > 0.6 ? <Carro x={-2.35 + 4.7 * prog(t, c.d_pergunta - 0.9, 2.6, ease.inOut)} /> : null}
        </group>
      ) : null}
      {noX ? (
        <>
          <Bloco pos={[X, 0, 0.35]} tam={[5.5, 0.04, Z]} mat="grafite" />
          <Boneco pos={[X - 2.05, 0.04, 0.95]} rot={0.6} escala={0.86} gravata surge={s(c.a_cliente + 0.1, 0.4)} acende={0.35} pose={t > c.a_pergunte - 0.3 ? "aponta" : "pe"} />
          <Painel pos={[X - 1.05, 0.04, -0.35]} s={s(c.a_busca - 0.05, 0.4)} velho={velhas} novo={perg} />
          <Boneco pos={[X + 1.05, 0.04, 0.95]} rot={-0.45} escala={0.86} surge={s(c.a_cliente, 0.4)} acende={0.35 * perg} pose={perg > 0.5 ? "bracos" : "pe"} />
          {/* emprego, família e dinheiro mudam de lugar */}
          <group visible={t > c.a_busca + 1.2}>
            <Predio pos={[X + 0.55 + 1.6 * mv[0], 0.04, -1.35 + 0.35 * mv[0]]} andares={4} escala={0.42} surge={s(c.a_busca + 1.7, 0.35)} />
            <Boneco pos={[X + 1.75, 0.04, 1.75]} rot={-0.4} escala={0.62} surge={s(c.a_familia - 0.05, 0.35)} /><Boneco pos={[X + 2.25, 0.04, 1.65]} rot={-0.4} escala={0.44} surge={s(c.a_familia + 0.1, 0.35)} />
            {[0, 1, 2, 3, 4, 5].map((i) => { const k = i < 3 ? 1 : 1 - mv[2]; return k > 0.03 ? <mesh key={i} position={[X + 0.1, 0.09 + i * 0.085, 1.75]} scale={[1, k, 1]} castShadow><cylinderGeometry args={[0.2, 0.2, 0.075, 24]} /><Cor cor={i % 2 ? "#8C939F" : "#C4C8D0"} brilho={0.1} /></mesh> : null; })}
          </group>
          <ConeLuz pos={[X + 1.05, 0, 0.9]} alt={6} raio={1.2} p={0.7 * prog(t, c.a_pergunte - 0.3, 0.4)} verde={perg} />
        </>
      ) : null}
      <ModulosSistema t={t} tl={tl} segPergunta="s7" segComente="s7" base={CTA_BASE} />
      <ConeLuz pos={CTA_BASE} alt={6.5} raio={2.6} p={prog(t, c.cta_quer + 0.3, 0.8)} verde={prog(t, c.cta_comment, 0.6)} />
    </>
  );
};

export const holofote = (t: number, c: Record<string, number>, _tl: Timeline) => {
  if (t >= c.cta_quer) return { pos: [CTA_BASE[0] + 0.4, 7.5, CTA_BASE[2] + 2.4] as V3, alvo: CTA_BASE, intensidade: prog(t, c.cta_quer + 0.3, 0.8) };
  if (t >= c.a_cliente - 0.2 && t < c.d_ligada - 1.6) return { pos: [MESA[0], 8, 5] as V3, alvo: MESA, intensidade: 0.5 * prog(t, c.a_cliente - 0.2, 0.6) };
  return { pos: [0, 9, 6] as V3, alvo: [0, 0.5, 0.2] as V3, intensidade: 0.5 * prog(t, 0.0, 0.4) };
};

export const placas = (t: number, c: Record<string, number>, _tl: Timeline): PlacaDef[] => {
  const ate = (de: number, fim: number) => prog(t, de, 0.35) * (1 - prog(t, fim, 0.3));
  const X = MESA[0]; const T: V3 = [0, 2.35, -1.0], U: V3 = [X, 2.55, -0.4];
  return [
    { id: "hf", pos: [0, 0.35, 2.2], texto: "UM FURACÃO", tom: "alerta", p: ate(c.h_furacao - 0.2, c.h_ponte - 0.6) },
    { id: "hp", pos: T, texto: "A PONTE FICOU", tom: "neutra", p: ate(c.h_ponte - 0.2, c.h_rio - 0.4) },
    { id: "hr", pos: T, texto: "O RIO SAIU", tom: "alerta", p: ate(c.h_rio + 0.3, c.t_choluteca - 1.1) },
    { id: "ch", pos: T, texto: "PONTE NOVA, 1998", tom: "neutra", p: ate(c.t_choluteca - 0.3, c.t_aguentou - 0.45) },
    { id: "ag", pos: T, texto: "POUCOS DANOS", tom: "acento", p: ate(c.t_aguentou - 0.1, c.p_enchente - 0.9) },
    { id: "ca", pos: [-0.3, 0.35, 2.2], texto: "NOVO CAMINHO DA ÁGUA", tom: "alerta", p: ate(c.p_agua - 0.6, c.p_estradas - 0.35) },
    { id: "se", pos: T, texto: "SEM ESTRADAS", tom: "alerta", p: ate(c.p_estradas + 0.3, c.p_apelido - 0.5) },
    { id: "ln", pos: T, texto: "PONTE PARA LUGAR NENHUM", tom: "alerta", p: ate(c.p_apelido + 0.4, c.v_certa - 1.0) },
    { id: "ce", pos: T, texto: "A PONTE ESTAVA CERTA", tom: "acento", p: ate(c.v_certa - 0.5, c.v_rio - 0.45) },
    { id: "rm", pos: T, texto: "O RIO É QUE MUDOU", tom: "alerta", p: ate(c.v_rio - 0.15, c.a_cliente - 0.65) },
    { id: "bo", pos: U, texto: "BUSCA DE OUTUBRO", tom: "neutra", p: ate(c.a_busca - 0.1, c.a_emprego - 0.4) },
    { id: "em", pos: U, texto: "O EMPREGO?", tom: "alerta", p: ate(c.a_emprego - 0.15, c.a_familia - 0.4) },
    { id: "fa", pos: U, texto: "A FAMÍLIA?", tom: "alerta", p: ate(c.a_familia - 0.15, c.a_dinheiro - 0.4) },
    { id: "di", pos: U, texto: "O DINHEIRO?", tom: "alerta", p: ate(c.a_dinheiro - 0.15, c.a_pergunte - 1.6) },
    { id: "oq", pos: U, texto: "“O QUE MUDOU?”", tom: "acento", p: ate(c.a_mudou - 0.45, c.d_ligada - 2.2) },
    { id: "re", pos: T, texto: "LIGADA DE NOVO", tom: "neutra", p: ate(c.d_ligada - 0.2, c.d_pergunta - 0.45) },
    { id: "pe", pos: T, texto: "UMA PERGUNTA RELIGA", tom: "acento", p: ate(c.d_pergunta - 0.15, c.cta_quer - 0.3) },
  ];
};
