import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0203-12 — "E se os portais saíssem do ar amanhã?" (grade 03/02/2027 · 12h · E SE…? · Maquete 3D).
 * O mural de anúncios que apaga → todo mundo no escuro → para quem ligar? → quem já te conhece → o teste dos dez nomes → os dez acesos com o
 * mural apagado. Hipótese autoral.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "tensao", chip: "HIPÓTESE", titulo: <>Portais <G>fora do ar</G></> },
  { de: ini(tl, "escuro") + 0.1, atm: "dilema", chip: "APAGOU", titulo: <>Todos <G>no escuro</G></> },
  { de: ini(tl, "telefone") + 0.1, atm: "dilema", chip: "E AGORA", titulo: <>Ligar <G>para quem?</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dados", chip: "A DIFERENÇA", titulo: <>Quem já <G>te conhece</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "dados", chip: "SEM ABRIR O CELULAR", titulo: <>Dez <G>nomes</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "SEUS", titulo: <>Os dez <G>são seus</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d: number, ay: number): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, ay + 0.46 * d, d], alvo: [x, ay, 0] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 12.6, 1.25), fov: 40 },
  { t: c.h_portais, ...est(0.1, 11.8, 1.25), fov: 40, e: ease.inOut },
  { t: c.h_todos, ...est(0, 12.3, 1.25), fov: 40, e: ease.inOut },
  { t: c.t_apagou, ...est(-0.1, 11.9, 1.25), fov: 40, e: ease.inOut },
  { t: c.t_concorrentes, ...est(0.1, 11.8, 1.25), fov: 40, e: ease.inOut },
  { t: c.t_escuro, ...est(0, 12.3, 1.25), fov: 40, e: ease.inOut },
  { t: c.p_quem, ...est(-0.1, 11.9, 1.25), fov: 40, e: ease.inOut },
  { t: c.v_mostra, ...est(0.1, 11.8, 1.25), fov: 40, e: ease.inOut },
  { t: c.v_quem, ...est(0, 12.3, 1.25), fov: 40, e: ease.inOut },
  { t: c.v_falou, ...est(-0.1, 11.9, 1.25), fov: 40, e: ease.inOut },
  { t: c.a_teste, ...est(0.1, 11.8, 1.25), fov: 40, e: ease.inOut },
  { t: c.a_dez, ...est(0, 12.3, 1.25), fov: 40, e: ease.inOut },
  { t: c.a_nomes, ...est(-0.1, 11.9, 1.25), fov: 40, e: ease.inOut },
  { t: c.a_procura, ...est(0.1, 11.8, 1.25), fov: 40, e: ease.inOut },
  { t: c.a_ligue, ...est(0, 12.3, 1.25), fov: 40, e: ease.inOut },
  { t: c.a_sumiu, ...est(-0.1, 11.9, 1.25), fov: 40, e: ease.inOut },
  { t: c.d_portal, ...est(0.1, 11.8, 1.25), fov: 40, e: ease.inOut },
  { t: c.d_seus, ...est(0, 12.3, 1.25), fov: 40, e: ease.inOut },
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


const PAPEL = "#E9E5DB", ACO = "#7A8390";
const Mt: React.FC<{ cor: string; b?: number }> = ({ cor, b = 0 }) => <meshStandardMaterial color={cor} roughness={0.88} emissive={cor} emissiveIntensity={b} />;
const Cb: React.FC<{ p: V3; a: V3; cor: string; b?: number; r?: V3 }> = ({ p, a, cor, b = 0, r = [0, 0, 0] }) => <mesh position={p} rotation={r} castShadow receiveShadow><boxGeometry args={a} /><Mt cor={cor} b={b} /></mesh>;
const ESCURO = "#22252C";
const AL = DS.cor.alerta.hex;
/** Mural dos portais (4,0 × 1,95, centro em 0): doze casinhas; `on` acende, `meu` destaca a do corretor. */
export const Mural: React.FC<{ on: number; meu?: number }> = ({ on, meu = 0 }) => <group><Cb p={[0, 0, -0.08]} a={[4.16, 2.1, 0.08]} cor={ACO} b={0.2} /><Cb p={[0, 0, 0]} a={[4.0, 1.95, 0.06]} cor={on > 0.5 ? "#3A4A60" : ESCURO} b={0.4 * on} />{[-1.05, -1.1].map((x, i) => <Cb key={i} p={[i ? 1.4 : -1.4, x - 0.15, -0.08]} a={[0.12, 0.6, 0.08]} cor={ACO} />)}
  {Array.from({ length: 12 }, (_, i) => { const eu = meu > 0.5 && i === 5, cor = on > 0.5 ? (eu ? A.hex : PAPEL) : "#3A3D45"; return <group key={i} position={[-1.41 + (i % 4) * 0.94, 0.52 - Math.floor(i / 4) * 0.62, 0.07]}><Cb p={[0, -0.1, 0]} a={[0.44, 0.28, 0.06]} cor={cor} b={0.55 * on} /><mesh position={[0, 0.08, 0]} rotation={[0, 0, Math.PI / 4]}><boxGeometry args={[0.29, 0.29, 0.05]} /><Mt cor={cor} b={0.45 * on} /></mesh></group>; })}</group>;
/** Telefone em pé; `on` acende a tela, `som` desenha as ondas. */
export const Cel: React.FC<{ t: number; on: number; som?: number }> = ({ t, on, som = 0 }) => <group><Cb p={[0, 0.62, 0]} a={[0.7, 1.24, 0.1]} cor="#59606E" /><Cb p={[0, 0.62, 0.06]} a={[0.58, 1.06, 0.03]} cor={on > 0.5 ? A.hex : "#3A4A60"} b={0.7 * on} />{som > 0.02 ? [0, 1, 2].map((i) => <mesh key={i} position={[0, 0.8, 0.02]} rotation={[0, 0, Math.PI * 0.2]}><torusGeometry args={[0.55 + i * 0.2, 0.025, 8, 30, Math.PI * 0.6]} /><Mt cor={A.hex} b={0.3 + 0.7 * Math.max(0, Math.sin(t * 6 - i))} /></mesh>) : null}</group>;
/** Dez pessoas em duas fileiras; `n` acesas, `alerta` marca a seguinte, `casa` mostra o que cada uma procura. */
export const Dez: React.FC<{ n: number; alerta?: number; casa?: number; surge?: number }> = ({ n, alerta = 0, casa = 0, surge = 10 }) => <group>{Array.from({ length: 10 }, (_, i) => { const x = -1.72 + (i % 5) * 0.86, z = i < 5 ? 0.9 : -0.75, on = n > i, al = alerta > 0.5 && i === Math.floor(n + 0.01), k = Math.max(0, Math.min(1, surge - i)); return k < 0.02 ? null : <group key={i} position={[x, 0.03, z]} scale={k}><Cb p={[0, 0.06, 0]} a={[0.6, 0.12, 0.5]} cor={on ? A.hex : al ? AL : ACO} b={on ? 0.5 : al ? 0.5 : 0.1} /><Boneco pos={[0, 0.12, 0]} escala={0.62} surge={1} acende={on ? 0.8 : 0.1} mat={on ? "aceso" : al ? "alerta" : "grafite"} />{on && casa > 0.02 ? <group position={[0, 1.42, 0]} scale={casa}><Cb p={[0, -0.08, 0]} a={[0.26, 0.2, 0.14]} cor={PAPEL} b={0.5} /><mesh position={[0, 0.05, 0]} rotation={[0, 0, Math.PI / 4]}><boxGeometry args={[0.19, 0.19, 0.13]} /><Mt cor={A.hex} b={0.6} /></mesh></group> : null}</group>; })}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const pisca = t < c.t_apagou - 0.4 ? (t > c.h_todos - 0.4 && Math.sin(t * 23) > 0.2 ? 0 : 1) : 0;
  const volta = prog(t, c.v_mostra - 0.5, 0.2) * (1 - prog(t, c.a_teste - 0.6, 0.3)), pain = 1 - prog(t, c.a_teste - 0.3, 0.4, ease.inOut), painF = prog(t, c.d_portal - 0.9, 0.4, ease.out);
  const povo = 1 - prog(t, c.p_telefone - 1.4, 0.4), eu = prog(t, 0.0, 0.3) * (1 - prog(t, c.a_teste + 0.2, 0.35)), cel = prog(t, c.p_telefone - 0.6, 0.4, ease.out) * (1 - prog(t, c.v_mostra - 0.7, 0.3)), estr = prog(t, c.v_mostra + 0.2, 0.4) * (1 - prog(t, c.v_quem - 0.4, 0.3)), ami = prog(t, c.v_quem - 0.2, 0.5) * (1 - prog(t, c.a_teste - 1.0, 0.35));
  const dez = prog(t, c.a_teste - 0.15, 1.1, ease.linear), n = 4 * prog(t, c.a_nomes - 0.2, 1.8, ease.linear) + prog(t, c.a_sumiu + 0.3, 0.2) + 5 * prog(t, c.d_portal - 0.4, 1.8, ease.linear), al = prog(t, c.a_quarto - 0.4, 0.2) * (1 - prog(t, c.a_sumiu + 0.2, 0.2)), liga = prog(t, c.a_ligue - 0.4, 0.35) * (1 - prog(t, c.d_portal - 1.2, 0.3));
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <mesh position={[0, 0.0, 0]} receiveShadow><boxGeometry args={[5.0, 0.05, 4.4]} /><Mt cor="#3A4A60" /></mesh>
        {pain > 0.02 ? <group position={[0, 1.6, -1.55]} scale={[pain, pain, 1]}><Mural on={Math.max(pisca, volta)} meu={t < c.t_sumiram - 0.5 || volta > 0.5 ? 1 : 0} /></group> : null}
        {povo > 0.02 ? [-1.75, -0.95, 0.95, 1.75].map((x, i) => <Boneco key={x} pos={[x, 0.05, 0.75 - 0.25 * (i % 2)]} rot={t < c.t_apagou ? Math.PI : (i - 1.5) * 0.7 + 0.5 * Math.sin(t * 2.4 + i * 2)} escala={0.78 * povo} surge={1} acende={pisca ? 0.35 : 0.05} mat={pisca ? "argila" : "grafite"} gravata />) : null}
        {eu > 0.02 ? <Boneco pos={[0, 0.05, 1.0]} rot={t < c.t_apagou ? Math.PI : 0.4 * Math.sin(t * 1.8) * (1 - cel)} escala={0.95 * eu} surge={1} gravata acende={0.7} mat="aceso" pose={cel > 0.5 ? "aponta" : ami > 0.5 ? "bracos" : "pe"} /> : null}
        {cel > 0.02 ? <group position={[1.15, 0.06, 0.9]} scale={cel * 1.25}><Cel t={t} on={1} /></group> : null}
        {estr > 0.02 ? [-1.7, -0.95, 0.95, 1.7].map((x, i) => <Boneco key={x} pos={[x, 0.05, 0.4 - 0.2 * (i % 2)]} rot={Math.PI} escala={0.75 * estr} surge={1} acende={0.1} mat="grafite" />) : null}
        {ami > 0.02 ? [-1.7, -0.95, 0.95, 1.7].map((x, i) => <Boneco key={x} pos={[x, 0.05, 0.75 + 0.2 * (i % 2)]} rot={x < 0 ? 1.0 : -1.0} escala={0.78 * ami} surge={1} acende={0.8} mat="aceso" pose={t > c.v_falou - 0.3 && i % 2 === 0 ? "bracos" : "pe"} />) : null}
        {dez > 0.01 ? <Dez n={n} alerta={al} casa={prog(t, c.a_procura - 0.4, 0.35)} surge={dez * 10} /> : null}
        {liga > 0.02 ? <group position={[-0.02, 0.05, 1.85]} scale={0.62 * liga}><Cel t={t} on={1} som={1} /></group> : null}
        {painF > 0.02 ? <group position={[0, 2.05, -1.95]} scale={[0.86 * painF, 0.62 * painF, 1]}><Mural on={0} /></group> : null}
        <ConeLuz pos={[0.1, 0.05, 0.3]} alt={6} raio={1.6} p={0.4} verde={0.8 * Math.max(ami, prog(t, c.a_nomes, 0.4))} />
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
    { id: "am", pos: T, texto: "AMANHÃ", tom: "alerta", p: ate(0.4, c.h_todos - 0.5) },
    { id: "to", pos: T, texto: "TODOS. 1 SEMANA", tom: "alerta", p: ate(c.h_todos - 0.3, c.t_apagou - 0.4) },
    { id: "sm", pos: T, texto: "SEUS ANÚNCIOS: SUMIRAM", tom: "alerta", p: ate(c.t_sumiram - 0.9, c.t_concorrentes - 0.6) },
    { id: "co", pos: T, texto: "OS DOS OUTROS TAMBÉM", tom: "neutra", p: ate(c.t_concorrentes - 0.4, c.p_telefone - 1.5) },
    { id: "qm", pos: T, texto: "PARA QUEM VOCÊ LIGA?", tom: "acento", p: ate(c.p_quem - 0.5, c.v_mostra - 0.8) },
    { id: "nc", pos: T, texto: "NÃO TE CONHECE", tom: "neutra", p: ate(c.v_mostra + 0.4, c.v_quem - 0.4) },
    { id: "fa", pos: T, texto: "JÁ FALOU COM VOCÊ", tom: "acento", p: ate(c.v_falou - 0.5, c.a_teste - 1.1) },
    { id: "te", pos: T, texto: "O TESTE DE HOJE", tom: "acento", p: ate(c.a_teste - 0.7, c.a_dez - 0.8) },
    { id: "li", pos: T, texto: "UM PAPEL, 10 LINHAS", tom: "neutra", p: ate(c.a_dez - 0.6, c.a_nomes - 0.5) },
    { id: "no", pos: T, texto: "10 NOMES", tom: "acento", p: ate(c.a_nomes - 0.3, c.a_procura - 0.9) },
    { id: "pr", pos: T, texto: "+ O QUE PROCURA", tom: "acento", p: ate(c.a_procura - 0.5, c.a_quarto - 0.5) },
    { id: "qt", pos: T, texto: "PAROU NO 4º?", tom: "alerta", p: ate(c.a_quarto - 0.3, c.a_ligue - 0.5) },
    { id: "lg", pos: T, texto: "“O QUE VOCÊ AINDA PROCURA?”", tom: "neutra", p: ate(c.a_ligue - 0.2, c.d_portal - 1.0) },
    { id: "se", pos: [0.0, 3.0, -0.6], texto: "10 DE 10", tom: "acento", p: ate(c.d_seus - 0.5, c.cta_quer - 0.2) },
  ];
};
