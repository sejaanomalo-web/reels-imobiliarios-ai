import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { type AtmosferaNome } from "../../../theme";
import {
  Boneco, Casa, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0127-12 — "E se você só tivesse um imóvel para vender?" (grade 27/01/2027 · 12h · E SE…? · Maquete 3D).
 * Um só mundo: a casa sozinha na mesa e tudo que você saberia dela → a foto refeita e as ligações → a mesa se enche de quarenta casinhas
 * apagadas → uma sobe e ganha a semana dela → a vez da próxima. Hipótese autoral; quarenta é número ilustrativo.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dados", chip: "HIPÓTESE", titulo: <>Um imóvel <G>no ano inteiro</G></> },
  { de: ini(tl, "tudo") + 0.1, atm: "explicacao", chip: "VOCÊ SABERIA", titulo: <>Tudo <G>sobre ele</G></> },
  { de: ini(tl, "foto") + 0.1, atm: "explicacao", chip: "VOCÊ FARIA", titulo: <>Hoje, <G>não amanhã</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "A SUA CARTEIRA", titulo: <>São <G>quarenta</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "dados", chip: "7 DIAS CADA", titulo: <>A semana <G>do único</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "ESSA SEMANA", titulo: <>Um deles <G>tem você</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d: number, ay: number): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, ay + 0.46 * d, d], alvo: [x, ay, 0] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 11.6, 1.25), fov: 40 },
  { t: c.h_imovel, ...est(0, 11.0, 1.25), fov: 40, e: ease.inOut },
  { t: c.t_porteiro, ...est(0.1, 11.9, 1.25), fov: 40, e: ease.inOut },
  { t: c.t_sol, ...est(0, 11.5, 1.35), fov: 40, e: ease.inOut },
  { t: c.t_desistiu, ...est(-0.1, 12.2, 1.25), fov: 40, e: ease.inOut },
  { t: c.p_foto, ...est(0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_ligaria, ...est(0, 12.2, 1.25), fov: 40, e: ease.inOut },
  { t: c.v_quarenta, ...est(0, 13.0, 1.0), fov: 40, e: ease.inOut },
  { t: c.a_escolha, ...est(0, 12.2, 1.2), fov: 40, e: ease.inOut },
  { t: c.a_segunda, ...est(-0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_terca, ...est(0.1, 11.9, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_quarta, ...est(0, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_sexta, ...est(0.1, 12.0, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_vez, ...est(0, 12.6, 1.1), fov: 40, e: ease.inOut },
  { t: c.d_deles, ...est(0, 12.0, 1.2), fov: 40, e: ease.inOut },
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


const PAPEL = "#E9E5DB", ACO = "#7A8390", MADEIRA = "#8A6448";
const Mt: React.FC<{ cor: string; b?: number }> = ({ cor, b = 0 }) => <meshStandardMaterial color={cor} roughness={0.88} emissive={cor} emissiveIntensity={b} />;
const Cb: React.FC<{ p: V3; a: V3; cor: string; b?: number; r?: V3 }> = ({ p, a, cor, b = 0, r = [0, 0, 0] }) => <mesh position={p} rotation={r} castShadow receiveShadow><boxGeometry args={a} /><Mt cor={cor} b={b} /></mesh>;
const ESCURO = "#22252C";
/** Foto do anúncio em pé (1,3 × 1,1); `k` clareia. */
export const Foto: React.FC<{ k: number }> = ({ k }) => <group><Cb p={[0, 0.78, 0]} a={[1.4, 1.14, 0.07]} cor={k > 0.5 ? A.hex : ACO} b={0.15 + 0.35 * k} /><Cb p={[0, 0.78, 0.04]} a={[1.24, 0.98, 0.04]} cor={k > 0.5 ? PAPEL : ESCURO} b={0.05 + 0.35 * k} /><Cb p={[0, 0.6, 0.1]} a={[0.46, 0.4, 0.12]} cor={k > 0.5 ? ACO : "#2E323B"} b={0.05 + 0.2 * k} /><mesh position={[0, 0.9, 0.1]} rotation={[0, Math.PI / 4, 0]} scale={[1, 1, 0.4]}><coneGeometry args={[0.4, 0.24, 4]} /><Mt cor={k > 0.5 ? MADEIRA : "#2E323B"} b={0.05 + 0.25 * k} /></mesh><Cb p={[0, 0.1, 0]} a={[0.2, 0.2, 0.12]} cor={ACO} b={0.1} /></group>;
/** Telefone em pé que acende. */
const Fone: React.FC<{ k: number }> = ({ k }) => <group><Cb p={[0, 0.66, 0]} a={[0.62, 1.2, 0.09]} cor={ESCURO} b={0.1} /><Cb p={[0, 0.68, 0.05]} a={[0.52, 0.98, 0.03]} cor={k > 0.3 ? A.hex : ACO} b={0.1 + 0.5 * k} /></group>;
const GX = 8, GZ = 5, ESC = 3, LIN = 2, PROX = 6;
/** Quarenta casinhas; a escolhida some da grade enquanto está no centro e abre espaço em volta. */
export const Carteira: React.FC<{ p: number; abre: number; prox: number }> = ({ p, abre, prox }) => <group>{Array.from({ length: GX * GZ }, (_, i) => { const cx = i % GX, cz = Math.floor(i / GX); const x = -1.82 + cx * 0.52, z = -1.7 + cz * 0.72; const q = Math.max(0, Math.min(1, p * 2.2 - (cx + cz) * 0.1)); const longe = Math.hypot(x, z * 0.9 + 0.1) > 0.95 && Math.hypot(x + 1.3, z - 1.15) > 0.5 && Math.hypot(x - 1.35, z - 0.85) > 0.62 ? 1 : 0; const k = q * (1 - abre * (1 - longe)); const pr = cx === PROX && cz === LIN + 1; return k < 0.02 ? null : <Casa key={i} pos={[x, 0.03, z]} escala={(pr ? 0.27 + 0.1 * prox : 0.27) * k} surge={1} acende={pr ? 1.1 * prox : cx === ESC && cz === LIN ? 0.1 : 0} mat={pr && prox > 0.5 ? "argila" : "grafite"} />; })}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const dur = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.3));
  const cart = prog(t, c.v_carteira - 0.4, 1.3, ease.out), so = 1 - prog(t, c.v_carteira - 0.8, 0.45, ease.in), esc = prog(t, c.a_escolha - 0.3, 0.55, ease.out), volta = prog(t, c.a_vez - 0.45, 0.5, ease.inOut), prox = prog(t, c.a_vez - 0.1, 0.4) * (0.85 + 0.15 * Math.sin(t * 3));
  const casa = Math.max(so, esc * (1 - volta)), fim = prog(t, c.d_deles - 0.35, 0.45, ease.out);
  const port = dur(c.t_porteiro - 0.35, c.t_desistiu - 1.6), sol = dur(c.t_sol - 0.5, c.t_desistiu - 1.0), des = prog(t, c.t_desistiu - 1.1, 1.5, ease.inOut), desv = dur(c.t_desistiu - 1.6, c.p_foto - 0.35);
  const ft = dur(c.p_foto - 0.35, c.p_ligaria - 0.75), cl = prog(t, c.p_foto + 0.35, 0.35), fo = dur(c.p_ligaria - 0.5, c.v_carteira - 1.0);
  const seg = dur(c.a_segunda - 0.3, c.a_terca - 0.45), ter = dur(c.a_terca - 0.3, c.a_quarta - 0.45), tcl = prog(t, c.a_terca + 0.4, 0.3), qua = dur(c.a_quarta - 0.3, c.a_sexta - 0.45), sex = dur(c.a_sexta - 0.3, c.a_vez - 0.6);
  const voce = Math.max(so, esc * (1 - volta)), brilho = Math.max(0.55 * so, 0.85 * esc * (1 - volta));
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <mesh position={[0, 0.0, 0]} receiveShadow><boxGeometry args={[5.0, 0.05, 4.4]} /><Mt cor="#59606E" /></mesh>
        {casa > 0.02 ? <group position={[0, 0.03 + 0.12 * esc, -0.1]}>{esc > 0.02 && volta < 0.98 ? <Cb p={[0, -0.02, 0]} a={[1.9 * esc, 0.1, 1.5]} cor={A.hex} b={0.55} /> : null}<Casa pos={[0, 0.03, 0]} escala={1.18 * casa} surge={1} acende={brilho} /></group> : null}
        {cart > 0.02 ? <Carteira p={cart} abre={esc * (1 - volta)} prox={prox} /> : null}
        {voce > 0.02 ? <Boneco pos={[-1.3, 0.05, 1.15]} rot={0.6} escala={0.92 * voce} surge={1} gravata acende={0.4} pose={(t > c.h_so - 0.2 && t < c.t_porteiro - 0.6) || seg > 0.4 || sex > 0.4 ? "aponta" : "pe"} /> : null}
        {port > 0.02 ? <Boneco pos={[1.35, 0.05, 0.9]} rot={-0.6} escala={0.92 * port} surge={1} acende={0.1} pose="bracos" /> : null}
        {sol > 0.02 ? <mesh position={[1.5 - 0.7 * prog(t, c.t_sol - 0.4, 1.6), 2.2 + 0.2 * prog(t, c.t_sol - 0.4, 1.6), -0.3]} scale={sol}><sphereGeometry args={[0.24, 28, 20]} /><Mt cor="#FFFFFF" b={0.9} /></mesh> : null}
        {desv > 0.02 ? <Boneco pos={[1.0 + 0.85 * des, 0.05, 1.0 + 0.2 * des]} rot={1.4} escala={0.92 * desv} surge={1} acende={0.05} pose="pe" /> : null}
        {ft + ter > 0.02 ? <group position={[1.35, 0.05, 0.75]} rotation={[0, -0.3, 0]} scale={0.95 * Math.max(ft, ter)}><Foto k={ft > ter ? cl : tcl} /></group> : null}
        {fo + qua > 0.02 ? <group position={[1.35, 0.05, 0.85]} rotation={[0, -0.3, Math.sin(t * 26) * 0.05]} scale={0.95 * Math.max(fo, qua)}><Fone k={0.6 + 0.4 * Math.sin(t * 7)} /></group> : null}
        {sex > 0.02 ? <Boneco pos={[1.35, 0.05, 0.95]} rot={-0.7} escala={0.95 * sex} surge={1} acende={0.35} pose="bracos" /> : null}
        {fim > 0.02 ? <Boneco pos={[1.0, 0.05, 1.62]} rot={0.3} escala={0.62 * fim} surge={1} gravata acende={0.6} pose="aponta" /> : null}
        <ConeLuz pos={volta > 0.5 ? [1.3, 0.05, 0.46] : [0, 0.05, 0]} alt={6} raio={volta > 0.5 ? 0.8 : 1.7} p={0.6 * Math.max(so, esc)} verde={Math.min(1, 0.7 * esc)} />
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
  const T: V3 = [0.05, 2.85, -0.4];
  return [
    { id: "um", pos: T, texto: "SÓ ESTE", tom: "acento", p: ate(c.h_imovel - 0.2, c.t_porteiro - 0.8) },
    { id: "po", pos: T, texto: "O NOME DO PORTEIRO", tom: "neutra", p: ate(c.t_porteiro - 0.45, c.t_sol - 0.7) },
    { id: "so", pos: T, texto: "A HORA DO SOL NA SALA", tom: "neutra", p: ate(c.t_sol - 0.35, c.t_desistiu - 1.7) },
    { id: "de", pos: T, texto: "POR QUE ELE DESISTIU", tom: "alerta", p: ate(c.t_desistiu - 1.3, c.p_foto - 0.5) },
    { id: "fo", pos: T, texto: "FOTO ESCURA? REFAZ HOJE", tom: "acento", p: ate(c.p_foto - 0.2, c.p_ligaria - 0.75) },
    { id: "li", pos: T, texto: "LIGA PARA QUEM VISITOU", tom: "acento", p: ate(c.p_ligaria - 0.4, c.v_carteira - 1.0) },
    { id: "qt", pos: T, texto: "QUAL DELES RECEBE ISSO?", tom: "alerta", p: ate(c.v_quarenta + 0.5, c.a_escolha - 0.6) },
    { id: "es", pos: T, texto: "1 POR SEMANA", tom: "acento", p: ate(c.a_escolha - 0.1, c.a_segunda - 0.4) },
    { id: "se", pos: T, texto: "SEG: VOLTE SOZINHO", tom: "neutra", p: ate(c.a_segunda - 0.2, c.a_terca - 0.4) },
    { id: "te", pos: T, texto: "TER: FOTOS E TEXTO", tom: "neutra", p: ate(c.a_terca - 0.2, c.a_quarta - 0.4) },
    { id: "qu", pos: T, texto: "QUA: LIGUE PARA QUEM VIU", tom: "neutra", p: ate(c.a_quarta - 0.2, c.a_sexta - 0.4) },
    { id: "sx", pos: T, texto: "SEX: CONTE AO DONO", tom: "neutra", p: ate(c.a_sexta - 0.2, c.a_vez - 0.9) },
    { id: "ve", pos: T, texto: "PRÓXIMA SEMANA: OUTRO", tom: "acento", p: ate(c.a_vez - 0.65, c.d_quarenta + 0.2) },
    { id: "tv", pos: T, texto: "ESTE TEM VOCÊ", tom: "acento", p: ate(c.d_deles - 0.3, c.cta_quer - 0.1) },
  ];
};
