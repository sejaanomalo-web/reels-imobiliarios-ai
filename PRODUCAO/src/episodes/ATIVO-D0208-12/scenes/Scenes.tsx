import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0208-12 — "E se o cliente tivesse um controle remoto?" (grade 08/02/2027 · 12h · E SE…? · Maquete 3D).
 * Controle gigante → adiantar na cozinha → pausar na janela → voltar para a varanda → o controle vira sinal → três respostas → solte o controle.
 * Hipótese autoral; imóvel ilustrativo.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>Um controle <G>na visita</G></> },
  { de: ini(tl, "botoes") + 0.1, atm: "dilema", chip: "NA VISITA", titulo: <>Ele <G>aperta</G></> },
  { de: ini(tl, "voltar") + 0.1, atm: "memoria", chip: "NO ELEVADOR", titulo: <>Ele quer <G>voltar</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "tensao", chip: "REPARE", titulo: <>Não é <G>botão</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "dados", chip: "NA PRÓXIMA", titulo: <>Três <G>sinais</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "NO FIM", titulo: <>O filme <G>é dele</G></> },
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
  { t: c.h_controle, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_cozinha, ...est(0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_adiantar, ...est(0, 12.1, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_janela, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_pausar, ...est(0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_elevador, ...est(0, 12.1, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_voltar, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_varanda, ...est(0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_existe, ...est(0, 12.1, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_botao, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_sinal, ...est(0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_celular, ...est(0, 12.1, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_adiante, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_comodo, ...est(0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_janela, ...est(0, 12.1, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_pause, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_tras, ...est(0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_volte, ...est(0, 12.1, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_filme, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_solte, ...est(0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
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
/** Símbolo do botão (0 adiantar, 1 pausar, 2 voltar) deitado no plano XY, ~0,5 de largura. */
const Simb: React.FC<{ k: number; cor: string; b?: number }> = ({ k, cor, b = 0 }) => k === 1 ? <group><Cb p={[-0.11, 0, 0]} a={[0.12, 0.4, 0.06]} cor={cor} b={b} /><Cb p={[0.11, 0, 0]} a={[0.12, 0.4, 0.06]} cor={cor} b={b} /></group> : <group rotation={[0, 0, k === 2 ? Math.PI : 0]}>{[-0.12, 0.12].flatMap((x) => [1, -1].map((q) => <Cb key={`${x}${q}`} p={[x, 0.09 * q, 0]} a={[0.29, 0.085, 0.06]} r={[0, 0, -0.72 * q]} cor={cor} b={b} />))}</group>;
/** Controle remoto em pé, face para a câmera; `on` = botão aceso (0–2, -1 nenhum), `af` = afundado. */
export const Ctrl: React.FC<{ pos: V3; p: number; on?: number; af?: number; s?: number; rot?: number }> = ({ pos, p, on = -1, af = 0, s = 1, rot = 0 }) => p < 0.02 ? null : <group position={pos} rotation={[-0.12, rot, 0]} scale={[s * p, s * p, s * p]}><Cb p={[0, 1.15, 0]} a={[0.86, 2.3, 0.26]} cor="#3A4A60" /><Cb p={[0, 1.15, 0.12]} a={[0.76, 2.2, 0.05]} cor="#22252C" /><mesh position={[0, 2.1, 0.17]}><sphereGeometry args={[0.07, 18, 12]} /><Mt cor={A.hex} b={0.8} /></mesh>{[0, 1, 2].map((k) => { const a = on === k; return <group key={k} position={[0, 1.7 - k * 0.6, 0.2 - (a ? 0.05 * af : 0)]}><Cb p={[0, 0, 0]} a={[0.64, 0.5, 0.12]} cor={a ? A.hex : "#8E9096"} b={a ? 0.5 : 0} /><group position={[0, 0, 0.09]} scale={[0.72, 0.72, 0.72]}><Simb k={k} cor={a ? "#01290B" : PAPEL} b={a ? 0 : 0.4} /></group></group>; })}</group>;
/** Cômodo em corte: 0 cozinha, 1 sala com janela, 2 varanda. */
export const Comodo: React.FC<{ pos: V3; k: number; p: number; ac?: number }> = ({ pos, k, p, ac = 0 }) => p < 0.02 ? null : <group position={pos} scale={[1, p, 1]}><Cb p={[0, 0.03, 0]} a={[2.3, 0.06, 2.0]} cor="#8E9096" /><Cb p={[0, 0.85, -0.97]} a={[2.3, 1.7, 0.08]} cor="#6E7480" />
  {k === 0 ? <group><Cb p={[-0.1, 0.36, -0.66]} a={[1.8, 0.66, 0.5]} cor="#3A4A60" /><Cb p={[-0.1, 0.72, -0.66]} a={[1.86, 0.06, 0.56]} cor={PAPEL} b={0.2} /><Cb p={[-0.45, 1.36, -0.82]} a={[1.1, 0.5, 0.26]} cor={PAPEL} b={0.25} /><Cb p={[-0.45, 1.36, -0.68]} a={[0.03, 0.5, 0.02]} cor="#3A4A60" /><Cb p={[0.6, 0.78, -0.62]} a={[0.4, 0.05, 0.34]} cor="#22252C" /></group> : null}
  {k === 1 ? <group><Cb p={[0.1, 0.98, -0.92]} a={[1.3, 1.06, 0.05]} cor={ac > 0.3 ? A.hex : "#C9CDD4"} b={0.25 + 0.5 * ac} /><Cb p={[0.1, 0.98, -0.88]} a={[0.05, 1.06, 0.04]} cor="#3A4A60" /><Cb p={[0.1, 0.98, -0.88]} a={[1.3, 0.05, 0.04]} cor="#3A4A60" /><Cb p={[-0.72, 0.25, 0.1]} a={[0.5, 0.36, 1.0]} cor="#3A4A60" /></group> : null}
  {k === 2 ? <group><Cb p={[0, 0.85, -0.92]} a={[1.5, 1.5, 0.05]} cor="#C9CDD4" b={0.3} />{[-0.95, -0.57, -0.19, 0.19, 0.57, 0.95].map((x) => <Cb key={x} p={[x, 0.32, 0.92]} a={[0.06, 0.56, 0.06]} cor={ac > 0.3 ? A.hex : PAPEL} b={0.5 * ac} />)}<Cb p={[0, 0.62, 0.92]} a={[2.1, 0.07, 0.09]} cor={ac > 0.3 ? A.hex : PAPEL} b={0.6 * ac} /><Cb p={[0.8, 0.22, -0.4]} a={[0.3, 0.32, 0.3]} cor="#3A4A60" /><mesh position={[0.8, 0.6, -0.4]}><sphereGeometry args={[0.28, 18, 14]} /><meshStandardMaterial color={A.hex} emissive={A.hex} emissiveIntensity={0.3} /></mesh></group> : null}</group>;
/** Elevador aberto. */
const Elev: React.FC<{ pos: V3; p: number }> = ({ pos, p }) => p < 0.02 ? null : <group position={pos} scale={[1, p, 1]}><Cb p={[0, 1.02, -0.5]} a={[1.5, 2.04, 0.1]} cor="#59606E" /><Cb p={[-0.72, 1.02, -0.1]} a={[0.1, 2.04, 0.8]} cor="#59606E" /><Cb p={[0.72, 1.02, -0.1]} a={[0.1, 2.04, 0.8]} cor="#59606E" /><Cb p={[0, 2.08, -0.1]} a={[1.54, 0.1, 0.9]} cor="#3A4A60" /><Cb p={[0, 0.03, -0.1]} a={[1.5, 0.06, 0.9]} cor="#8E9096" /><Cb p={[0, 2.22, 0.28]} a={[0.4, 0.18, 0.06]} cor={A.hex} b={0.7} /></group>;
/** Cartão do sinal: celular, olho parado, seta para trás. */
const Cart3: React.FC<{ pos: V3; k: number; p: number; on: number }> = ({ pos, k, p, on }) => p < 0.02 ? null : <group position={pos} scale={[p, p, p]}><Cb p={[0, -0.24, 0]} a={[0.1, 0.62, 0.1]} cor="#8E9096" /><Cb p={[0, 0.62, 0]} a={[1.02, 1.16, 0.16]} cor={on > 0.5 ? "#3A4A60" : "#22252C"} />{on > 0.5 ? <Cb p={[0, 0.03, 0.04]} a={[1.1, 0.07, 0.3]} cor={A.hex} b={0.7} /> : null}<group position={[0, 0.68, 0.13]} scale={[1.45, 1.45, 1.45]}><Simb k={k} cor={on > 0.5 ? A.hex : PAPEL} b={on > 0.5 ? 0.7 : 0.35} /></group></group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4), w = (a: number, b: number) => prog(t, a, 0.3, ease.out) * (1 - prog(t, b, 0.25));
  const f1 = w(c.t_cozinha - 0.45, c.t_adiantar + 0.35), f2 = w(c.t_janela - 0.45, c.p_elevador - 0.5), f3 = w(c.p_elevador - 0.35, c.p_varanda - 0.75), f4 = w(c.p_varanda - 0.45, c.v_existe - 0.55);
  const ap = (a: number) => prog(t, a - 0.12, 0.1) * (1 - prog(t, a + 0.3, 0.2)), tom = t < c.t_adiantar - 0.15 ? -1 : t < c.t_janela - 0.4 ? 0 : t < c.t_pausar - 0.15 ? -1 : t < c.p_elevador - 0.6 ? 1 : t < c.p_voltar - 0.15 ? -1 : 2;
  const gan = t < c.t_cozinha - 0.6 ? Math.floor(t * 1.6) % 3 : tom, afu = t < c.t_cozinha - 0.6 ? Math.max(0, Math.sin(t * 1.6 * Math.PI * 2)) : ap(c.t_adiantar) + ap(c.t_pausar) + ap(c.p_voltar);
  const ct = w(-0.4, c.v_botao - 0.3), hero = 1 - prog(t, c.t_cozinha - 0.55, 0.45, ease.inOut), some = prog(t, c.v_existe - 0.3, 0.35);
  const cards = w(c.v_sinal - 0.45, c.d_filme - 0.55), at = [c.a_celular, c.a_janela, c.a_tras], foco = t < at[0] - 0.4 ? -1 : t < at[1] - 0.4 ? 0 : t < at[2] - 0.4 ? 1 : 2;
  const fim = prog(t, c.d_filme - 0.35, 0.3, ease.out), visita = t > c.t_cozinha - 0.45 && t < c.v_existe - 0.5, sinais = t > c.v_sinal - 0.45 && t < c.d_filme - 0.4;
  const corre = prog(t, c.t_adiantar - 0.05, 0.5, ease.inOut), cx = visita ? 0.95 : fim > 0.01 ? 0.75 : sinais ? -0.71 : 1.25;
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0.0, 0]} a={[4.6, 0.06, 3.2]} cor="#59606E" />
        <Comodo pos={[0.62, 0.03, -0.3]} k={0} p={f1} /><Comodo pos={[0.62, 0.03, -0.3]} k={1} p={f2} ac={prog(t, c.t_pausar - 0.2, 0.3)} />
        <Elev pos={[0.62, 0.03, -0.2]} p={f3} /><Comodo pos={[0.62, 0.03, -0.3]} k={2} p={f4 + fim} ac={fim > 0.01 ? 1 : prog(t, c.p_varanda - 0.2, 0.3)} />
        <Ctrl pos={[-1.42 + 1.12 * hero + 1.12 * some, 0.06, 0.35]} p={ct} on={gan} af={afu} s={0.88 + 0.12 * hero} rot={0.16 * (1 - hero) * (1 - some)} />
        <Ctrl pos={[-1.3, 0.06, 0.4]} p={fim} on={2} s={0.8} rot={0.16} />
        {[0, 1, 2].map((k) => <Cart3 key={k} pos={[-1.42 + 1.42 * k, 0.62, -0.55 + (foco === k ? 0.35 : 0)]} k={k} p={cards * (foco === k ? 1.12 : 0.92)} on={foco === k ? 1 : 0} />)}
        <Boneco pos={[cx - 0.5 * (f1 > 0.1 ? 1 : 0) + 0.6 * corre * (f1 > 0.1 ? 1 : 0) - (f3 > 0.1 && f2 < 0.1 && f4 < 0.1 ? 0.33 : 0), 0.08, sinais ? 0.95 : f4 > 0.1 && f3 < 0.1 ? 0.15 : 0.45]} rot={f2 > 0.5 ? 2.7 : t > c.p_voltar - 0.2 && t < c.p_varanda - 0.5 ? -1.4 : t > c.a_tras - 0.3 && t < c.d_filme - 0.4 ? -2.5 : fim > 0.01 ? 0.1 : -0.3} escala={sinais ? 0.62 : 0.8} surge={1} acende={0.35} mat={fim > 0.01 ? "aceso" : "argila"} pose={fim > 0.01 ? "bracos" : f1 > 0.5 && t < c.t_adiantar ? "pe" : "pe"} />
        <Boneco pos={[visita ? 1.55 : fim > 0.01 ? 1.75 : sinais ? 0.71 : -1.35, 0.08, sinais ? 0.95 : visita ? 0.75 : 0.6]} rot={visita || fim > 0.01 ? -0.45 : 0.35} escala={sinais ? 0.62 : 0.8} surge={prog(t, 0.05, 0.3)} gravata acende={0.55} mat="aceso" pose={visita && t < c.t_adiantar ? "aponta" : t > c.a_volte - 0.3 && t < c.d_filme ? "aponta" : "pe"} />
        <ConeLuz pos={[visita ? 0.62 : 0, 0.05, 0.1]} alt={6} raio={1.5} p={0.45} verde={0.6 * Math.max(prog(t, c.p_varanda - 0.2, 0.4) * (1 - prog(t, c.v_existe - 0.4, 0.3)), cards, fim)} />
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
  const T: V3 = [0.0, 3.0, -0.6];
  return [
    { id: "ct", pos: T, texto: "QUAL BOTÃO ELE APERTA?", tom: "neutra", p: ate(c.h_controle - 0.2, c.t_cozinha - 0.5) },
    { id: "co", pos: T, texto: "“OLHA ESSE ARMÁRIO…”", tom: "neutra", p: ate(c.t_cozinha - 0.1, c.t_adiantar - 0.4) },
    { id: "ad", pos: T, texto: "ADIANTAR", tom: "acento", p: ate(c.t_adiantar - 0.15, c.t_janela - 0.5) },
    { id: "ja", pos: T, texto: "“VAMOS SEGUIR?”", tom: "neutra", p: ate(c.t_janela - 0.1, c.t_pausar - 0.4) },
    { id: "pa", pos: T, texto: "PAUSAR", tom: "acento", p: ate(c.t_pausar - 0.15, c.p_elevador - 0.6) },
    { id: "el", pos: T, texto: "INDO EMBORA", tom: "neutra", p: ate(c.p_elevador - 0.2, c.p_voltar - 0.4) },
    { id: "vo", pos: T, texto: "VOLTAR", tom: "acento", p: ate(c.p_voltar - 0.15, c.p_varanda - 0.6) },
    { id: "va", pos: T, texto: "A VARANDA, DE NOVO", tom: "acento", p: ate(c.p_varanda - 0.3, c.v_existe - 0.5) },
    { id: "ex", pos: T, texto: "O CONTROLE EXISTE", tom: "neutra", p: ate(c.v_existe - 0.1, c.v_botao - 0.4) },
    { id: "bo", pos: T, texto: "SÓ NÃO TEM BOTÃO", tom: "alerta", p: ate(c.v_botao - 0.15, c.v_sinal - 0.3) },
    { id: "si", pos: T, texto: "TEM SINAL", tom: "acento", p: ate(c.v_sinal - 0.05, c.a_celular - 0.5) },
    { id: "s1", pos: T, texto: "OLHOU O CELULAR?", tom: "neutra", p: ate(c.a_celular - 0.25, c.a_adiante - 0.2) },
    { id: "r1", pos: T, texto: "ADIANTE: PRÓXIMO CÔMODO", tom: "acento", p: ate(c.a_adiante + 0.05, c.a_janela - 0.75) },
    { id: "s2", pos: T, texto: "PAROU NA JANELA?", tom: "neutra", p: ate(c.a_janela - 0.45, c.a_pause - 0.2) },
    { id: "r2", pos: T, texto: "PAUSE: FIQUE QUIETO", tom: "acento", p: ate(c.a_pause + 0.05, c.a_tras - 0.75) },
    { id: "s3", pos: T, texto: "OLHOU PARA TRÁS?", tom: "neutra", p: ate(c.a_tras - 0.45, c.a_volte - 0.3) },
    { id: "r3", pos: T, texto: "“QUER VER DE NOVO?”", tom: "acento", p: ate(c.a_volte - 0.05, c.d_filme - 0.5) },
    { id: "fi", pos: T, texto: "O FILME É DELE", tom: "neutra", p: ate(c.d_filme - 0.2, c.d_solte - 0.35) },
    { id: "so", pos: T, texto: "SOLTE O CONTROLE", tom: "acento", p: ate(c.d_solte - 0.1, c.cta_quer - 0.2) },
  ];
};
