import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0130-12 — "E se a sua mensagem saísse no alto-falante do ônibus?" (grade 30/01/2027 · 12h · E SE…? · Maquete 3D).
 * O ônibus em corte e o alto-falante no teto → todos viram para a cliente → ela desce e bloqueia → a mensagem chega no meio do dia dela →
 * três correções (notícia, metade, apagar) → ninguém vira e ela responde. Hipótese autoral.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dados", chip: "HIPÓTESE", titulo: <>Sai no <G>alto-falante</G></> },
  { de: ini(tl, "teto") + 0.1, atm: "tensao", chip: "SETE DA MANHÃ", titulo: <>Oi, <G>sumida</G>!</> },
  { de: ini(tl, "desce") + 0.1, atm: "tensao", chip: "TODO MUNDO OUVIU", titulo: <>Ela <G>desceu</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "explicacao", chip: "NÃO É SÓ HIPÓTESE", titulo: <>Chega <G>assim</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "dados", chip: "TESTE DO ÔNIBUS", titulo: <>Leia em <G>voz alta</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "PASSOU NO TESTE", titulo: <>Pode <G>enviar</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d: number, ay: number): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, ay + 0.46 * d, d], alvo: [x, ay, 0] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 12.1, 1.35), fov: 40 },
  { t: c.h_onibus, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
  { t: c.t_teto, ...est(0, 11.9, 1.35), fov: 40, e: ease.inOut },
  { t: c.t_sumida, ...est(0.15, 11.4, 1.35), fov: 40, e: ease.inOut },
  { t: c.p_vira, ...est(0.05, 11.9, 1.35), fov: 40, e: ease.inOut },
  { t: c.p_bloqueia, ...est(0, 11.5, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_dia, ...est(0.1, 12.0, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_teste, ...est(0, 11.6, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_cobranca, ...est(0.1, 12.0, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_comprida, ...est(0, 11.6, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_vergonha, ...est(0.05, 12.0, 1.35), fov: 40, e: ease.inOut },
  { t: c.d_ouvir, ...est(0, 11.6, 1.35), fov: 40, e: ease.inOut },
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
/** Ônibus em corte (piso em y 0,36; frente à direita), com assentos, rodas e barra. */
export const Bus: React.FC<{ on?: number }> = ({ on = 0 }) => <group><Cb p={[0, 0.3, 0]} a={[4.3, 0.14, 1.3]} cor="#6E7480" /><Cb p={[0, 1.88, 0]} a={[4.3, 0.12, 1.3]} cor="#8E9096" b={0.15} /><Cb p={[0, 1.1, -0.62]} a={[4.3, 1.5, 0.07]} cor={ACO} b={0.08} />{[-1.62, -0.81, 0, 0.81, 1.62].map((x) => <Cb key={x} p={[x, 1.28, -0.57]} a={[0.62, 0.62, 0.05]} cor={PAPEL} b={0.45} />)}<Cb p={[-2.12, 1.1, 0]} a={[0.07, 1.5, 1.3]} cor="#8E9096" /><Cb p={[2.12, 0.66, 0]} a={[0.07, 0.62, 1.3]} cor="#8E9096" /><Cb p={[0, 0.3, 0.66]} a={[4.3, 0.16, 0.04]} cor={on > 0.5 ? A.hex : PAPEL} b={0.3 + 0.5 * on} /><Cb p={[0, 1.66, -0.1]} a={[4.0, 0.035, 0.035]} cor={PAPEL} b={0.3} />{[-1.35, 1.35].map((x) => <mesh key={x} position={[x, 0.26, 0.6]} rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[0.26, 0.26, 0.2, 28]} /><Mt cor={ESCURO} /></mesh>)}{[-1.35, 1.35].map((x) => <mesh key={x} position={[x, 0.26, 0.71]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.11, 0.11, 0.03, 20]} /><Mt cor={PAPEL} /></mesh>)}</group>;
/** Alto-falante no teto com ondas descendo. */
export const Alto: React.FC<{ t: number; som: number; cor: string }> = ({ t, som, cor }) => <group position={[0, 1.8, 0.3]}><mesh position={[0, -0.12, 0]}><coneGeometry args={[0.3, 0.3, 30]} /><Mt cor={cor} b={0.55} /></mesh><Cb p={[0, 0.06, 0]} a={[0.22, 0.14, 0.22]} cor={ESCURO} />{som > 0.05 ? [0, 1, 2].map((i) => { const k = (t * 1.1 + i / 3) % 1; return <mesh key={i} position={[0, -0.32 - 0.55 * k, 0]} rotation={[Math.PI / 2, 0, 0]} scale={0.5 + 1.5 * k}><torusGeometry args={[0.32, 0.028, 10, 40]} /><meshStandardMaterial color={cor} emissive={cor} emissiveIntensity={0.9} transparent opacity={som * (1 - k)} /></mesh>; }) : null}</group>;
/** Mensagem em pé: `n` linhas de texto; `k` escolhe a cor. */
export const Msg: React.FC<{ n: number; k: "papel" | "alerta" | "verde" }> = ({ n, k }) => { const h = 0.24 + n * 0.17, cor = k === "alerta" ? AL : k === "verde" ? A.hex : PAPEL; return <group><Cb p={[0, h / 2, 0]} a={[1.5, h, 0.1]} cor={cor} b={0.4} /><Cb p={[-0.56, 0.0, 0]} a={[0.2, 0.2, 0.1]} r={[0, 0, Math.PI / 4]} cor={cor} b={0.4} />{Array.from({ length: n }, (_, i) => <Cb key={i} p={[i === n - 1 ? -0.2 : 0, h - 0.2 - i * 0.17, 0.06]} a={[i === n - 1 ? 0.76 : 1.18, 0.075, 0.03]} cor={ESCURO} />)}</group>; };
/** Ponto de ônibus. */
const Ponto: React.FC = () => <group><Cb p={[0, 0.7, 0]} a={[0.06, 1.4, 0.06]} cor={ACO} /><Cb p={[0, 1.35, 0]} a={[0.46, 0.42, 0.06]} cor={PAPEL} b={0.4} /><Cb p={[0, 1.36, 0.04]} a={[0.26, 0.16, 0.03]} cor={ESCURO} /></group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const som = prog(t, c.h_onibus - 0.8, 0.3) * (1 - prog(t, c.p_desce - 0.5, 0.4)), vira = prog(t, c.p_vira - 0.35, 0.35, ease.inOut) * (1 - prog(t, c.v_exagero - 0.6, 0.4)), bem = prog(t, c.d_ouvir - 0.5, 0.35);
  const de = prog(t, c.p_desce - 0.35, 0.8, ease.inOut), vol = prog(t, c.v_exagero - 0.4, 0.6, ease.inOut), fora = de * (1 - vol), bl = prog(t, c.p_bloqueia - 0.25, 0.25) * (1 - prog(t, c.v_exagero - 0.6, 0.3));
  const dia = prog(t, c.v_dia - 1.3, 0.4) * (1 - prog(t, c.a_teste - 0.7, 0.3)), acao = prog(t, c.a_teste - 0.4, 0.45, ease.out) * (1 - prog(t, c.d_ouvir - 0.9, 0.35));
  const nov = prog(t, c.a_noticia - 0.2, 0.25), comp = prog(t, c.a_comprida - 0.35, 0.3, ease.inOut), cor = prog(t, c.a_comprida + 0.85, 0.3, ease.inOut), ver = prog(t, c.a_vergonha - 0.25, 0.2), apa = prog(t, c.a_vergonha + 1.05, 0.3, ease.in), novo = prog(t, c.a_vergonha + 1.9, 0.35, ease.out);
  const n = novo > 0.05 ? 2 : Math.max(2, Math.round(2 + 4 * comp - 4 * cor)), k = novo > 0.05 ? "verde" : ver > 0.5 ? "alerta" : comp > 0.5 ? (cor > 0.5 ? "verde" : "papel") : nov > 0.5 ? "verde" : t > c.a_cobranca - 0.3 ? "alerta" : "papel";
  const env = prog(t, c.d_enviar - 0.6, 0.35, ease.out), alta = prog(t, c.a_alta - 0.5, 0.3);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <mesh position={[0, 0.0, 0]} receiveShadow><boxGeometry args={[5.0, 0.05, 4.4]} /><Mt cor="#59606E" /></mesh>
        <group position={[0, 0.02 + (t < c.p_desce - 0.6 ? 0.012 * Math.sin(t * 17) : 0), -0.7]}>
          <Bus on={bem} />
          <Alto t={t} som={Math.max(som, 0)} cor={bem > 0.5 ? A.hex : som > 0.1 ? AL : ACO} />
          {[-1.65, -0.95, 0.95, 1.65].map((x, i) => <Boneco key={x} pos={[x, 0.37, 0.05]} rot={(x < 0 ? 1 : -1) * 1.45 * vira + 0.25 * Math.sin(i * 2.4) * (1 - vira)} escala={0.6} surge={1} acende={0.12} pose={vira > 0.5 ? "aponta" : "pe"} />)}
        </group>
        <Boneco pos={[1.15 * fora, 0.39 - 0.34 * fora, -0.62 + 1.9 * fora]} rot={0.5 * fora} escala={0.6 + 0.28 * fora} surge={1} acende={0.35 + 0.5 * Math.max(dia, bem)} mat="aceso" pose={env > 0.5 ? "bracos" : bl > 0.5 ? "aponta" : "pe"} />
        {fora > 0.05 ? <group position={[1.8, 0.03, 0.9]} scale={[1, fora, 1]}><Ponto /></group> : null}
        {dia > 0.02 ? <group position={[0.0, 1.15 + 0.3 * (1 - dia), 0.45]} scale={0.62 * dia}><Msg n={2} k="papel" /></group> : null}
        {acao > 0.02 ? <><Boneco pos={[-1.55, 0.05, 1.05]} rot={0.7} escala={0.86 * acao} surge={1} gravata acende={0.4} pose={alta > 0.5 && t < c.a_cobranca - 0.3 ? "bracos" : "aponta"} />{apa < 0.98 || novo > 0.02 ? <group position={[0.65, 0.12, 1.25]} scale={acao * (novo > 0.02 ? novo : 1 - apa)}><Msg n={n} k={k as "papel" | "alerta" | "verde"} /></group> : null}</> : null}
        {env > 0.02 ? <group position={[0.65, 0.12, 1.25]} scale={env}><Msg n={2} k="verde" /></group> : null}
        <ConeLuz pos={[1.15 * fora, 0.05, -0.5 + 1.7 * fora]} alt={6} raio={1.3} p={0.3 + 0.5 * Math.max(vira, dia, bem)} verde={0.7 * bem} />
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
  const T: V3 = [0.05, 2.9, -0.4];
  return [
    { id: "hi", pos: T, texto: "A SUA MENSAGEM", tom: "neutra", p: ate(0.15, c.t_manha - 0.4) },
    { id: "se", pos: T, texto: "7H · ÔNIBUS CHEIO", tom: "neutra", p: ate(c.t_manha - 0.1, c.t_sumida - 0.75) },
    { id: "oi", pos: T, texto: "“OI, SUMIDA!”", tom: "alerta", p: ate(c.t_sumida - 0.5, c.t_sumida + 0.75) },
    { id: "va", pos: T, texto: "“VAI COMPRAR OU NÃO?”", tom: "alerta", p: ate(c.t_sumida + 1.0, c.p_vira - 0.7) },
    { id: "vi", pos: T, texto: "TODO MUNDO OLHOU", tom: "alerta", p: ate(c.p_vira - 0.3, c.p_bloqueia - 0.6) },
    { id: "bl", pos: T, texto: "VOCÊ FOI BLOQUEADO", tom: "alerta", p: ate(c.p_bloqueia - 0.3, c.v_exagero - 0.6) },
    { id: "di", pos: T, texto: "NO MEIO DO DIA DELA", tom: "acento", p: ate(c.v_dia - 1.0, c.a_teste - 0.7) },
    { id: "al", pos: T, texto: "ANTES DE ENVIAR", tom: "acento", p: ate(c.a_teste + 0.3, c.a_cobranca - 0.8) },
    { id: "co", pos: T, texto: "COBRANÇA?", tom: "alerta", p: ate(c.a_cobranca - 0.4, c.a_noticia - 0.45) },
    { id: "no", pos: T, texto: "O CONDOMÍNIO BAIXOU", tom: "acento", p: ate(c.a_noticia - 0.2, c.a_comprida - 0.6) },
    { id: "cp", pos: T, texto: "COMPRIDA?", tom: "neutra", p: ate(c.a_comprida - 0.35, c.a_comprida + 0.75) },
    { id: "me", pos: T, texto: "CORTE PELA METADE", tom: "acento", p: ate(c.a_comprida + 1.0, c.a_vergonha - 0.6) },
    { id: "ve", pos: T, texto: "DEU VERGONHA?", tom: "alerta", p: ate(c.a_vergonha - 0.35, c.a_vergonha + 0.75) },
    { id: "ap", pos: T, texto: "APAGUE E RECOMECE", tom: "acento", p: ate(c.a_vergonha + 1.0, c.d_ouvir - 0.9) },
    { id: "ni", pos: T, texto: "NINGUÉM OLHOU", tom: "acento", p: ate(c.d_ouvir - 0.3, c.cta_quer - 0.3) },
  ];
};
