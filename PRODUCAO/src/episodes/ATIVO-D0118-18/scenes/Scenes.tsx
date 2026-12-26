import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { C, type AtmosferaNome } from "../../../theme";
import {
  Bloco, Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, sp, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0118-18 — "A ponte que balançava" (grade 18/01/2027 · 18h · HISTÓRIA QUE ENSINA · Maquete 3D).
 * Um só mundo: a ponte ondula com carrinhos e plateia → torce e o meio cai, vazia → volta no tempo com a onda acesa →
 * travelling até hoje: a passarela da venda, que balança no documento → para, pergunta e firma.
 * Fontes: WSDOT, HistoryLink e APS. Ninguém aparece sobre a ponte na queda.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const HOJE: V3 = [14, 0, 0];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "memoria", chip: "ESTADOS UNIDOS, 1940", titulo: <>Fila para <G>balançar</G></> },
  { de: ini(tl, "ponte") + 0.1, atm: "dados", chip: "TACOMA", titulo: <>A ponte que <G>ondulava</G></> },
  { de: ini(tl, "queda") + 0.1, atm: "tensao", chip: "4 MESES DEPOIS", titulo: <>A <G>queda</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "O AVISO", titulo: <>Tinha virado <G>graça</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "HOJE", titulo: <>A venda <G>balança</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "A REGRA", titulo: <>Repetiu, <G>é aviso</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d: number, ay: number): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, ay + 0.46 * d, d], alvo: [x, ay, 0] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 12.8, 1.15), fov: 40 },
  { t: c.h_balancava, ...est(0, 12.0, 1.2), fov: 40, e: ease.inOut },
  { t: c.t_tacoma, ...est(-0.3, 12.6, 1.2), fov: 40, e: ease.inOut },
  { t: c.t_divertido, ...est(0.3, 12.1, 1.2), fov: 40, e: ease.inOut },
  { t: c.p_quatro, ...est(0, 12.6, 1.2), fov: 40, e: ease.inOut },
  { t: c.p_caiu + 0.4, ...est(0, 11.9, 1.15), fov: 40, e: ease.inOut },
  { t: c.v_aviso, ...est(0, 12.6, 1.2), fov: 40, e: ease.inOut },
  { t: c.v_graca, ...est(0, 12.1, 1.2), fov: 40, e: ease.inOut },
  { t: c.a_venda + 0.35, ...est(HOJE[0], 12.8, 1.15), fov: 40, e: ease.inOut },
  { t: c.a_documento, ...est(HOJE[0], 12.1, 1.15), fov: 40, e: ease.inOut },
  { t: c.a_duas, ...est(HOJE[0], 12.6, 1.15), fov: 40, e: ease.inOut },
  { t: c.a_faltando, ...est(HOJE[0], 12.0, 1.15), fov: 40, e: ease.inOut },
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


const PAPEL = "#E9E5DB", ESC = "#2A2D33", ACO = "#7A8390", MESA = "#3A4152", MADEIRA = "#8A6448";
const Mt: React.FC<{ cor: string; b?: number }> = ({ cor, b = 0 }) => <meshStandardMaterial color={cor} roughness={0.88} emissive={cor} emissiveIntensity={b} />;
const Cb: React.FC<{ p: V3; a: V3; cor: string; b?: number; r?: V3 }> = ({ p, a, cor, b = 0, r = [0, 0, 0] }) => <mesh position={p} rotation={r} castShadow receiveShadow><boxGeometry args={a} /><Mt cor={cor} b={b} /></mesh>;
const Cl: React.FC<{ p: V3; r: number; h: number; cor: string; b?: number; r2?: number }> = ({ p, r, h, cor, b = 0, r2 }) => <mesh position={p} castShadow receiveShadow><cylinderGeometry args={[r2 ?? r, r, h, 32]} /><Mt cor={cor} b={b} /></mesh>;
const N = 30, W = 6.6, TORRE = 1.5, DY = 1.05;
/** Altura e torção do tabuleiro em x, no tempo t (amp = tamanho da onda). */
const onda = (x: number, t: number, amp: number) => ({ y: amp * 0.24 * Math.sin(x * 2.1 + t * 3.4), r: amp * 0.32 * Math.sin(t * 3.4 + x * 0.9) });
/** Cabo principal da ponte: parábola entre as torres e descida para as margens. */
const cabo = (x: number) => { const a = Math.abs(x); return a <= TORRE ? DY + 0.32 + 1.15 * (a / TORRE) ** 2 : DY + 1.47 - 0.62 * (a - TORRE); };
export const Ponte: React.FC<{ t: number; amp: number; cai?: number; b?: number; cor?: string }> = ({ t, amp, cai = 0, b = 0.12, cor = PAPEL }) => <group>
  {[-TORRE, TORRE].map((x) => <group key={x}>{[-0.42, 0.42].map((z) => <Cb key={z} p={[x, 1.3, z]} a={[0.16, 2.6, 0.14]} cor={ACO} b={0.12} />)}<Cb p={[x, 2.5, 0]} a={[0.16, 0.14, 0.84]} cor={ACO} b={0.12} /><Cb p={[x, 1.75, 0]} a={[0.13, 0.1, 0.84]} cor={ACO} b={0.12} /></group>)}
  {Array.from({ length: N }, (_, i) => { const x = -W / 2 + (i + 0.5) * (W / N); const w = onda(x, t, amp); const meio = Math.abs(x) < 0.95; const q = meio ? Math.max(0, cai - 0.12 * Math.abs(x)) : 0; const y = DY + w.y - 4.4 * q * q; return <group key={i}>
    {y > -0.6 ? <Cb p={[x, y, 0]} a={[W / N + 0.015, 0.09, 0.72]} cor={cor} b={b} r={[w.r + q * (x > 0 ? 2.2 : -1.8), 0, q * x * 1.6]} /> : null}
    {[-0.42, 0.42].map((z) => { const y2 = cabo(x) + (meio ? w.y * 0.35 * (1 - Math.min(1, cai * 2)) : 0); return <group key={z}><Cb p={[x, y2, z]} a={[W / N + 0.05, 0.05, 0.05]} cor={ACO} b={0.2} r={[0, 0, Math.abs(x) <= TORRE ? Math.atan((2.3 * x) / (TORRE * TORRE)) : x > 0 ? -0.55 : 0.55]} />{i % 2 === 0 && !(meio && cai > 0.05) ? <Cb p={[x, (y2 + DY + w.y) / 2, z]} a={[0.022, Math.max(0.02, y2 - DY - w.y), 0.022]} cor={ACO} b={0.15} /> : null}</group>; })}
  </group>; })}
</group>;
const Carrinho: React.FC<{ cor: string }> = ({ cor }) => <group><Cb p={[0, 0.11, 0]} a={[0.42, 0.13, 0.24]} cor={cor} b={0.15} /><Cb p={[-0.02, 0.22, 0]} a={[0.22, 0.12, 0.2]} cor={ESC} b={0.1} />{[-0.13, 0.13].map((x) => <mesh key={x} position={[x, 0.05, 0.12]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.055, 0.055, 0.04, 16]} /><Mt cor="#15171B" /></mesh>)}</group>;
const Doc: React.FC<{ b: number; cor: string }> = ({ b, cor }) => <group><Cb p={[0, 0.42, 0]} a={[0.6, 0.8, 0.06]} cor={PAPEL} b={0.15} />{[0.62, 0.48, 0.34, 0.2].map((y, i) => <Cb key={y} p={[i === 3 ? -0.1 : 0, y, 0.035]} a={[i === 3 ? 0.24 : 0.42, 0.045, 0.02]} cor={cor} b={b} />)}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const s = (at: number, d = 0.35) => sp(t, at - d, { damping: 12, stiffness: 170 });
  const X = HOJE[0];
  const mundo = 1 - prog(t, c.a_venda - 0.42, 0.25), cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const volta = prog(t, c.v_aviso + 0.65, 0.7, ease.inOut);
  const amp = (0.55 + 0.35 * prog(t, c.h_balancava - 0.3, 0.6) + 0.9 * prog(t, c.p_quatro - 0.2, 1.4)) * (1 - 0.5 * volta);
  const cai = 1.15 * prog(t, c.p_caiu - 0.75, 1.1, ease.linear) * (1 - volta);
  const trafego = 1 - prog(t, c.p_quatro - 0.75, 0.35), aviso = prog(t, c.v_aviso + 0.6, 0.4);
  const graca = prog(t, c.t_divertido - 0.25, 0.3) * (1 - prog(t, c.p_quatro - 0.4, 0.3));
  // passarela de hoje
  const bal = (at: number, d: number) => prog(t, at - 0.2, 0.3) * (1 - prog(t, at + d, 0.4));
  const w2 = Math.max(bal(c.a_documento, 1.1), bal(c.a_resposta, 1.1), bal(c.a_duas, 0.6)), par = prog(t, c.a_faltando - 0.4, 0.4), firme = prog(t, c.d_aviso - 0.4, 0.4);
  const ruim = Math.max(w2, prog(t, c.a_duas - 0.2, 0.3)) * (1 - firme);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      {mundo > 0.001 ? (
        <group scale={[1, Math.max(0.001, mundo), 1]}>
          {/* água, margem da plateia e a ponte */}
          <mesh position={[0, 0.0, -0.4]} receiveShadow><boxGeometry args={[7.2, 0.04, 3.0]} /><Mt cor="#1C2A40" b={0.12} /></mesh>
          {Array.from({ length: 9 }, (_, i) => <Cb key={i} p={[-3 + i * 0.75 + 0.1 * Math.sin(t + i), 0.03, -1.2 + (i % 3) * 0.65]} a={[0.5, 0.02, 0.03]} cor="#3A4A60" b={0.2} />)}
          <Bloco pos={[0, 0, 1.9]} tam={[5.6, 0.3, 1.5]} surge={s(0.02, 0.3)} mat="grafite" />
          <group position={[0, 0, -0.55]}><Ponte t={t} amp={amp} cai={cai} cor={aviso > 0.5 ? C.warn : PAPEL} b={aviso > 0.5 ? 0.35 : 0.14} />
            {trafego > 0.02 ? [0, 1, 2, 3, 4].map((i) => { const x = -3.1 + ((i * 1.24 + t * 0.42) % 6.2); const w = onda(x, t, amp); return <group key={i} position={[x, DY + 0.05 + w.y, 0]} rotation={[w.r, 0, amp * 0.24 * 2.1 * Math.cos(x * 2.1 + t * 3.4)]} scale={trafego}><Carrinho cor={i % 2 ? A.hex : MADEIRA} /></group>; }) : null}
          </group>
          {/* a plateia na margem */}
          {[-1.7, -0.85, 0, 0.85, 1.7].map((x, i) => { const k = s(0.12 + i * 0.1, 0.4); return k > 0.02 ? <group key={x} position={[x, 0.3 + 0.1 * graca * Math.abs(Math.sin(t * 7 + i)), 1.75 + (i % 2) * 0.3]} scale={k}><Boneco pos={[0, 0, 0]} rot={Math.PI + 0.25 * Math.sin(i * 2)} escala={0.68} surge={1} acende={0.14 + 0.35 * graca} pose={graca > 0.5 || (cai > 0.05 && volta < 0.5) ? "bracos" : "pe"} /></group> : null; })}
          <ConeLuz pos={[0, 0, -0.5]} alt={6} raio={1.9} p={0.7 * prog(t, 0.1, 0.4)} verde={graca * 0.6} />
        </group>
      ) : null}
      {t > c.a_venda - 1.0 ? (
        <>
          <group scale={[1, Math.max(0.001, cena), 1]}>
            <mesh position={[X, 0.02, 0.35]} receiveShadow><boxGeometry args={[5.6, 0.05, 4.9]} /><Mt cor="#59606E" /></mesh>
            <group position={[X, 0.04, -0.3]}>
              {/* passarela da venda, com três marcos */}
              {[-1.75, 0, 1.75].map((x, i) => { const k = s(c.a_venda + i * 0.18, 0.4); return k > 0.02 ? <group key={x} position={[x, 0, 0]} scale={[1, k, 1]}><Cl p={[0, 0.3, 0]} r={0.42} h={0.6} cor={firme > 0.5 ? A.hex : i === 1 && ruim > 0.4 ? C.warn : MESA} b={firme > 0.5 ? 0.35 : i === 1 && ruim > 0.4 ? 0.4 : 0.1} /><group position={[0, 0.6, -0.12]}><Doc cor={firme > 0.5 ? A.hex : i === 1 && ruim > 0.4 ? C.warn : ACO} b={0.3} /></group></group> : null; })}
              {Array.from({ length: 22 }, (_, i) => { const x = -1.7 + (i + 0.5) * (3.4 / 22); const k = s(c.a_venda + 0.25 + i * 0.02, 0.35); const w = onda(x, t * 1.35, w2 * 1.1 * (1 - par)); return k > 0.02 ? <Cb key={i} p={[x, 0.46 + w.y, 0.62]} a={[0.13, 0.08, 0.6]} cor={firme > 0.5 ? A.hex : ruim > 0.4 ? C.warn : PAPEL} b={firme > 0.5 ? 0.35 : ruim > 0.4 ? 0.3 : 0.14} r={[w.r * 0.7, 0, 0]} /> : null; })}
              {[-1.6, 1.6].map((x) => <Cb key={x} p={[x, 0.2, 0.62]} a={[0.1, 0.42, 0.5]} cor={ACO} b={0.1} />)}
              {/* o cliente anda na passarela; o corretor para e pergunta */}
              {(() => { const k = s(c.a_venda + 0.5, 0.4); const x = -1.3 + 1.0 * prog(t, c.a_venda + 0.6, 2.2, ease.inOut) + 0.5 * firme; const w = onda(x, t * 1.35, w2 * 1.1 * (1 - par)); return k > 0.02 ? <group position={[x, 0.5 + w.y, 0.62]} rotation={[0, 0, 0.12 * w2 * Math.sin(t * 5) * (1 - par)]} scale={k}><Boneco pos={[0, 0, 0]} rot={0.5} escala={0.74} surge={1} acende={0.16 + 0.3 * firme} pose={w2 > 0.4 && par < 0.5 || firme > 0.5 ? "bracos" : "pe"} /></group> : null; })()}
              {(() => { const k = s(c.a_resposta - 0.4, 0.4); return k > 0.02 ? <group position={[0.95, 0, 1.75]} scale={k}><Boneco pos={[0, 0, 0]} rot={-0.9} escala={0.9} surge={1} gravata acende={0.3} pose={firme > 0.5 ? "bracos" : "aponta"} /></group> : null; })()}
            </group>
          </group>
          <ConeLuz pos={[X, 0, 0.2]} alt={6} raio={1.9} p={0.55 * prog(t, c.a_venda - 0.4, 0.4) * cena} verde={firme} />
        </>
      ) : null}
      <ModulosSistema t={t} tl={tl} segPergunta="s7" segComente="s7" base={CTA_BASE} />
      <ConeLuz pos={CTA_BASE} alt={6.5} raio={2.6} p={prog(t, c.cta_quer + 0.3, 0.8)} verde={prog(t, c.cta_comment, 0.6)} />
    </>
  );
};

export const holofote = (t: number, c: Record<string, number>, _tl: Timeline) => {
  if (t >= c.cta_quer) return { pos: [CTA_BASE[0] + 0.4, 7.5, CTA_BASE[2] + 2.4] as V3, alvo: CTA_BASE, intensidade: prog(t, c.cta_quer + 0.3, 0.8) };
  if (t >= c.a_venda - 0.7) return { pos: [HOJE[0], 8, 5] as V3, alvo: HOJE, intensidade: 0.5 * prog(t, c.a_venda - 0.7, 0.6) };
  return { pos: [0.6, 8, 6] as V3, alvo: [0, 1, -0.8] as V3, intensidade: 0.65 * prog(t, 0.0, 0.4) * (1 - prog(t, c.a_venda - 1.1, 0.35)) };
};

export const placas = (t: number, c: Record<string, number>, _tl: Timeline): PlacaDef[] => {
  const ate = (de: number, fim: number) => prog(t, de, 0.35) * (1 - prog(t, fim, 0.3));
  const X = HOJE[0]; const T: V3 = [0, 2.78, -0.6], U: V3 = [X, 2.6, -0.4];
  return [
    { id: "fi", pos: T, texto: "FILA PARA ATRAVESSAR", tom: "neutra", p: ate(0.15, c.h_balancava - 0.75) },
    { id: "ba", pos: T, texto: "ELA BALANÇAVA", tom: "alerta", p: ate(c.h_balancava - 0.4, c.t_tacoma - 0.8) },
    { id: "ta", pos: T, texto: "PONTE DE TACOMA", tom: "neutra", p: ate(c.t_tacoma - 0.45, c.t_vento - 0.35) },
    { id: "ve", pos: T, texto: "VENTO = ONDA", tom: "neutra", p: ate(c.t_vento, c.t_divertido - 0.75) },
    { id: "di", pos: T, texto: "E O POVO ACHAVA GRAÇA", tom: "acento", p: ate(c.t_divertido - 0.4, c.p_quatro - 0.7) },
    { id: "qu", pos: T, texto: "4 MESES DEPOIS", tom: "neutra", p: ate(c.p_quatro - 0.35, c.p_caiu - 0.6) },
    { id: "ca", pos: T, texto: "CAIU", tom: "alerta", p: ate(c.p_caiu - 0.2, c.v_aviso - 0.2) },
    { id: "av", pos: T, texto: "O AVISO ESTAVA ALI", tom: "alerta", p: ate(c.v_aviso + 0.15, c.a_venda - 0.55) },
    { id: "vn", pos: U, texto: "A VENDA TAMBÉM", tom: "neutra", p: ate(c.a_venda - 0.1, c.a_documento - 0.65) },
    { id: "do", pos: U, texto: "DOCUMENTO ADIADO", tom: "alerta", p: ate(c.a_documento - 0.3, c.a_resposta - 0.65) },
    { id: "re", pos: U, texto: "RESPOSTA QUE MUDA", tom: "alerta", p: ate(c.a_resposta - 0.3, c.a_duas - 0.85) },
    { id: "du", pos: U, texto: "DUAS VEZES? PARE", tom: "acento", p: ate(c.a_duas - 0.5, c.a_faltando - 0.95) },
    { id: "fa", pos: U, texto: "O QUE ESTÁ FALTANDO?", tom: "acento", p: ate(c.a_faltando - 0.6, c.d_balanco - 0.35) },
    { id: "rp", pos: U, texto: "SE REPETE, É AVISO", tom: "acento", p: ate(c.d_balanco, c.cta_quer - 0.2) },
  ];
};
