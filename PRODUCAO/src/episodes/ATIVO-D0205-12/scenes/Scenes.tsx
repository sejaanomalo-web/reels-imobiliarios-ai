import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0205-12 — "E se a visita fosse de olhos fechados?" (grade 05/02/2027 · 12h · E SE…? · Maquete 3D).
 * O cliente de venda nos olhos ouve o vizinho, a geladeira e o elevador; sente calor e vento → só descobre depois da mudança → um minuto e três anotações.
 * Hipótese autoral.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>De <G>olhos fechados</G></> },
  { de: ini(tl, "ouve") + 0.1, atm: "dilema", chip: "SEM VER NADA", titulo: <>Ele começa a <G>ouvir</G></> },
  { de: ini(tl, "sente") + 0.1, atm: "dilema", chip: "E DEPOIS", titulo: <>Ele começa a <G>sentir</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "tensao", chip: "DE OLHOS ABERTOS", titulo: <>Ninguém <G>repara</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "dados", chip: "ANTES DA VISITA", titulo: <>Faça <G>você</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "E AGORA", titulo: <>Como é <G>morar</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d: number, ay: number): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, ay + 0.46 * d, d], alvo: [x, ay, 0] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 12.4, 1.35), fov: 40 },
  { t: c.h_visita, ...est(0.1, 11.7, 1.35), fov: 40, e: ease.inOut },
  { t: c.h_fechados, ...est(0, 12.2, 1.35), fov: 40, e: ease.inOut },
  { t: c.t_foto, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.t_para, ...est(0.1, 11.7, 1.35), fov: 40, e: ease.inOut },
  { t: c.t_ouvir, ...est(0, 12.2, 1.35), fov: 40, e: ease.inOut },
  { t: c.t_vizinho, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.t_geladeira, ...est(0.1, 11.7, 1.35), fov: 40, e: ease.inOut },
  { t: c.t_elevador, ...est(0, 12.2, 1.35), fov: 40, e: ease.inOut },
  { t: c.p_calor, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.p_vento, ...est(0.1, 11.7, 1.35), fov: 40, e: ease.inOut },
  { t: c.v_mostrando, ...est(0, 12.2, 1.35), fov: 40, e: ease.inOut },
  { t: c.v_mora, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.v_descobre, ...est(0.1, 11.7, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_sozinho, ...est(0, 12.2, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_minuto, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_ouviu, ...est(0.1, 11.7, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_sentiu, ...est(0, 12.2, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_horas, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_conte, ...est(0.1, 11.7, 1.35), fov: 40, e: ease.inOut },
  { t: c.d_casa, ...est(0, 12.2, 1.35), fov: 40, e: ease.inOut },
  { t: c.d_silencio, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.d_morar, ...est(0.1, 11.7, 1.35), fov: 40, e: ease.inOut },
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


const PAPEL = "#E9E5DB", ESCURO = "#22252C";
const Mt: React.FC<{ cor: string; b?: number }> = ({ cor, b = 0 }) => <meshStandardMaterial color={cor} roughness={0.88} emissive={cor} emissiveIntensity={b} />;
const Cb: React.FC<{ p: V3; a: V3; cor: string; b?: number; r?: V3 }> = ({ p, a, cor, b = 0, r = [0, 0, 0] }) => <mesh position={p} rotation={r} castShadow receiveShadow><boxGeometry args={a} /><Mt cor={cor} b={b} /></mesh>;
/** Ondas de som: três anéis que crescem a partir de `pos`; `p` liga. */
export const Onda: React.FC<{ pos: V3; t: number; p: number; r?: number; giro?: V3 }> = ({ pos, t, p, r = 0.95, giro = [0, 0, 0] }) => p < 0.02 ? null : <group position={pos} rotation={giro}>{[0, 1, 2].map((i) => { const k = (t * 0.75 + i / 3) % 1; return <mesh key={i} scale={0.15 + r * k}><torusGeometry args={[0.5, 0.028 / (0.15 + r * k), 10, 40]} /><meshStandardMaterial color={A.hex} emissive={A.hex} emissiveIntensity={0.9} transparent opacity={p * (1 - k)} /></mesh>; })}</group>;
/** O apartamento em corte: sala embaixo, vizinho em cima, geladeira à esquerda, elevador à direita, janela no fundo. */
export const Sala3: React.FC<{ t: number; viz: number; gel: number; ele: number; calor: number; vento: number }> = ({ t, viz, gel, ele, calor, vento }) => <group>
  <Cb p={[0, 0.03, 0]} a={[4.3, 0.06, 3.0]} cor="#59606E" /><Cb p={[0, 0.85, -1.45]} a={[4.3, 1.7, 0.1]} cor="#3A4A60" />
  <Cb p={[0, 1.74, -0.85]} a={[4.3, 0.1, 1.3]} cor="#8E9096" />
  <Boneco pos={[-0.75 + 0.55 * Math.sin(t * 1.4), 1.79 + 0.05 * Math.abs(Math.sin(t * 7)) * viz, -0.8]} rot={Math.cos(t * 1.4) > 0 ? 1.3 : -1.3} escala={0.42} surge={1} acende={0.2 + 0.7 * viz} mat={viz > 0.5 ? "aceso" : "argila"} />
  <Cb p={[-1.7, 0.6, -1.05]} a={[0.62, 1.12, 0.56]} cor={PAPEL} b={0.2 + 0.4 * gel} /><Cb p={[-1.7, 0.78, -0.75]} a={[0.6, 0.03, 0.03]} cor="#59606E" /><Cb p={[-1.46, 0.98, -0.75]} a={[0.05, 0.24, 0.05]} cor="#59606E" />
  <Cb p={[1.78, 1.25, -1.1]} a={[0.66, 2.44, 0.6]} cor="#59606E" /><Cb p={[1.78, 0.6 + 1.3 * (0.5 + 0.5 * Math.sin(t * 0.9)), -0.78]} a={[0.46, 0.62, 0.1]} cor={ele > 0.5 ? A.hex : PAPEL} b={0.3 + 0.5 * ele} />
  <Cb p={[0.35, 0.95, -1.38]} a={[1.15, 0.86, 0.06]} cor={calor > 0.02 ? DS.cor.alerta.hex : PAPEL} b={0.35 + 0.8 * calor} /><Cb p={[0.35, 0.95, -1.34]} a={[0.05, 0.86, 0.05]} cor="#59606E" /><Cb p={[0.35, 0.95, -1.34]} a={[1.15, 0.05, 0.05]} cor="#59606E" />
  {calor > 0.02 ? [0, 1, 2].map((i) => { const k = (t * 0.55 + i / 3) % 1; return <Cb key={i} p={[0.05 + 0.3 * i, 0.62 + 0.09 * Math.sin(t * 4 + i * 2), -1.2 + 1.35 * k]} a={[0.07, 0.07, 0.42]} cor={DS.cor.alerta.hex} b={0.9 * calor * (1 - k)} />; }) : null}
  {vento > 0.02 ? [0, 1, 2, 3].map((i) => { const k = (t * 0.7 + i / 4) % 1; return <Cb key={i} p={[-1.9 + 3.8 * k, 0.55 + 0.26 * i + 0.07 * Math.sin(t * 5 + i), 0.35 + 0.12 * i]} a={[0.62 * Math.sin(Math.PI * k) + 0.01, 0.05, 0.05]} cor={A.hex} b={0.8 * vento} />; }) : null}
</group>;
/** Bloco de anotação que sobe na palavra. */
const Nota3: React.FC<{ y: number; p: number }> = ({ y, p }) => p < 0.02 ? null : <group position={[-1.2, y, 1.25]} scale={[p, p, 1]}><Cb p={[0, 0, 0]} a={[1.35, 0.34, 0.16]} cor={A.hex} b={0.45} /><Cb p={[-0.47, 0, 0.1]} a={[0.16, 0.16, 0.04]} cor={PAPEL} b={0.8} />{[0, 1].map((i) => <Cb key={i} p={[0.14 - 0.08 * i, 0.06 - i * 0.12, 0.1]} a={[0.74 - 0.16 * i, 0.055, 0.03]} cor={PAPEL} b={0.6} />)}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const aberto = prog(t, c.v_mostrando - 0.9, 0.35) * (1 - prog(t, c.d_silencio - 0.4, 0.35)), venda = prog(t, 0.25, 0.3, ease.out) * (1 - prog(t, c.v_mostrando - 0.9, 0.3));
  const teste = prog(t, c.a_sozinho - 0.6, 0.3) * (1 - prog(t, c.a_conte - 0.5, 0.3)), fim = prog(t, c.d_silencio - 0.4, 0.4);
  const liga = (a: number) => Math.max(prog(t, a - 0.25, 0.25) * (1 - prog(t, c.v_mostrando - 0.9, 0.4)), prog(t, c.a_ouviu - 0.4, 0.3) * teste, fim);
  const sente = (a: number) => Math.max(prog(t, a - 0.25, 0.25) * (1 - prog(t, c.v_mostrando - 0.9, 0.4)), prog(t, c.a_sentiu - 0.4, 0.3) * teste, fim);
  const viz = liga(c.t_vizinho), gel = liga(c.t_geladeira), ele = liga(c.t_elevador), cal = sente(c.p_calor), ven = sente(c.p_vento);
  const cliente = (1 - prog(t, c.a_sozinho - 0.8, 0.25)) + prog(t, c.a_conte - 0.4, 0.3), eu = prog(t, c.v_mostrando - 0.8, 0.3, ease.out);
  const sob = 1 - prog(t, c.d_casa - 0.6, 0.3);
  const f1 = prog(t, c.a_ouviu - 0.25, 0.3, ease.out) * sob, f2 = prog(t, c.a_sentiu - 0.25, 0.3, ease.out) * sob, f3 = prog(t, c.a_horas - 0.25, 0.3, ease.out) * sob;
  const cx = t < c.a_sozinho ? 0.15 : -0.45, ex = teste > 0.5 ? 0.45 : 1.15;
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Sala3 t={t} viz={viz} gel={gel} ele={ele} calor={cal} vento={ven} />
        <Onda pos={[-0.75, 1.78, -0.12]} t={t} p={viz} /><Onda pos={[-1.7, 0.75, -0.6]} t={t + 0.2} p={gel} /><Onda pos={[1.6, 0.95, -0.6]} t={t + 0.4} p={ele} />
        {cliente > 0.02 ? <group><Boneco pos={[cx, 0.06, 0.75]} rot={aberto > 0.5 && t < c.a_sozinho ? 0.5 : 0} escala={0.86 * Math.min(1, cliente)} surge={1} acende={0.35 + 0.3 * fim} mat={fim > 0.5 ? "aceso" : "argila"} pose={t > c.p_vento - 0.3 && t < c.v_mostrando - 0.9 ? "bracos" : "pe"} />{venda > 0.02 ? <Cb p={[cx, 0.06 + 1.76 * 0.86, 0.79]} a={[0.42 * venda, 0.13, 0.36]} cor={A.hex} b={0.7} /> : null}</group> : null}
        {eu > 0.02 ? <group><Boneco pos={[ex, 0.06, 0.85]} rot={teste > 0.5 ? 0 : -0.35} escala={0.9 * eu} surge={1} gravata acende={0.55} mat="aceso" pose={teste > 0.5 ? "pe" : "aponta"} />{teste > 0.02 ? <Cb p={[ex, 0.06 + 1.76 * 0.9, 0.89]} a={[0.44 * teste, 0.13, 0.38]} cor={ESCURO} /> : null}</group> : null}
        <Nota3 y={0.32} p={f1} /><Nota3 y={0.72} p={f2} /><Nota3 y={1.12} p={f3} />
        <ConeLuz pos={[0.15, 0.05, 0.75]} alt={6} raio={1.4} p={0.45} verde={0.6 * Math.max(teste, fim)} />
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
    { id: "ve", pos: T, texto: "SEM VER NADA", tom: "acento", p: ate(c.h_fechados - 0.4, c.t_foto - 0.5) },
    { id: "se", pos: T, texto: "SEM FOTO, SEM VISTA", tom: "neutra", p: ate(c.t_foto - 0.3, c.t_para - 0.4) },
    { id: "ou", pos: T, texto: "SHHH…", tom: "neutra", p: ate(c.t_ouvir - 0.7, c.t_vizinho - 0.5) },
    { id: "vz", pos: T, texto: "O VIZINHO DE CIMA", tom: "acento", p: ate(c.t_vizinho - 0.3, c.t_geladeira - 0.45) },
    { id: "ge", pos: T, texto: "A GELADEIRA", tom: "acento", p: ate(c.t_geladeira - 0.25, c.t_elevador - 0.4) },
    { id: "el", pos: T, texto: "O ELEVADOR", tom: "acento", p: ate(c.t_elevador - 0.2, c.p_calor - 0.9) },
    { id: "ca", pos: T, texto: "O CALOR DA JANELA", tom: "alerta", p: ate(c.p_calor - 0.4, c.p_vento - 0.6) },
    { id: "vn", pos: T, texto: "O VENTO", tom: "acento", p: ate(c.p_vento - 0.3, c.v_mostrando - 1.1) },
    { id: "mo", pos: T, texto: "“OLHA ESTA SALA!”", tom: "neutra", p: ate(c.v_mostrando - 0.6, c.v_mora - 0.7) },
    { id: "de", pos: T, texto: "SÓ DEPOIS DA MUDANÇA", tom: "alerta", p: ate(c.v_descobre - 0.6, c.a_sozinho - 0.8) },
    { id: "mi", pos: T, texto: "1 MINUTO POR CÔMODO", tom: "acento", p: ate(c.a_minuto - 0.4, c.a_tres - 0.5) },
    { id: "tr", pos: T, texto: "3 ANOTAÇÕES", tom: "neutra", p: ate(c.a_tres - 0.3, c.a_ouviu - 0.6) },
    { id: "n1", pos: T, texto: "1. O QUE OUVIU", tom: "acento", p: ate(c.a_ouviu - 0.4, c.a_sentiu - 0.45) },
    { id: "n2", pos: T, texto: "2. O QUE SENTIU", tom: "acento", p: ate(c.a_sentiu - 0.25, c.a_horas - 0.45) },
    { id: "n3", pos: T, texto: "3. A QUE HORAS", tom: "acento", p: ate(c.a_horas - 0.25, c.a_conte - 0.3) },
    { id: "co", pos: T, texto: "A BOA E A RUIM", tom: "neutra", p: ate(c.a_conte + 0.1, c.d_casa - 0.6) },
    { id: "fo", pos: T, texto: "A FOTO: A CASA", tom: "neutra", p: ate(c.d_casa - 0.3, c.d_silencio - 0.4) },
    { id: "si", pos: T, texto: "O SILÊNCIO: MORAR NELA", tom: "acento", p: ate(c.d_silencio - 0.15, c.cta_quer - 0.2) },
  ];
};
