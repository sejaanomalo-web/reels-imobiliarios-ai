import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { type AtmosferaNome } from "../../../theme";
import {
  Boneco, Casa, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0204-12 — "E se vinte corretores tivessem o mesmo imóvel?" (grade 04/02/2027 · 12h · E SE…? · Maquete 3D).
 * Vinte bonecos iguais em volta da casa → o cliente chama qualquer um → o trabalho não aparece → três linhas de trabalho pronto → um já fez.
 * Hipótese autoral.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>Vinte, <G>o mesmo imóvel</G></> },
  { de: ini(tl, "lista") + 0.1, atm: "dilema", chip: "O CLIENTE", titulo: <>Qual <G>chamar?</G></> },
  { de: ini(tl, "semana") + 0.1, atm: "tensao", chip: "NEM É HIPÓTESE", titulo: <>Toda <G>semana</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dados", chip: "O QUE MUDA", titulo: <>O seu <G>trabalho</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "dados", chip: "NO COMEÇO DO ANÚNCIO", titulo: <>Mostre em <G>3 linhas</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "E AGORA", titulo: <>Um já <G>fez</G></> },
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
  { t: c.h_vinte, ...est(0.1, 11.8, 1.25), fov: 40, e: ease.inOut },
  { t: c.h_fotos, ...est(0, 12.3, 1.25), fov: 40, e: ease.inOut },
  { t: c.t_lista, ...est(-0.1, 11.9, 1.25), fov: 40, e: ease.inOut },
  { t: c.t_iguais, ...est(0.1, 11.8, 1.25), fov: 40, e: ease.inOut },
  { t: c.t_primeiro, ...est(0, 12.3, 1.25), fov: 40, e: ease.inOut },
  { t: c.p_hipotese, ...est(-0.1, 11.9, 1.25), fov: 40, e: ease.inOut },
  { t: c.p_exclusividad, ...est(0.1, 11.8, 1.25), fov: 40, e: ease.inOut },
  { t: c.v_igual, ...est(0, 12.3, 1.25), fov: 40, e: ease.inOut },
  { t: c.v_muda, ...est(-0.1, 11.9, 1.25), fov: 40, e: ease.inOut },
  { t: c.v_aparece, ...est(0.1, 11.8, 1.25), fov: 40, e: ease.inOut },
  { t: c.a_mostre, ...est(0, 12.3, 1.25), fov: 40, e: ease.inOut },
  { t: c.a_condominio, ...est(-0.1, 11.9, 1.25), fov: 40, e: ease.inOut },
  { t: c.a_matricula, ...est(0.1, 11.8, 1.25), fov: 40, e: ease.inOut },
  { t: c.a_chave, ...est(0, 12.3, 1.25), fov: 40, e: ease.inOut },
  { t: c.a_verdade, ...est(-0.1, 11.9, 1.25), fov: 40, e: ease.inOut },
  { t: c.d_vinte, ...est(0.1, 11.8, 1.25), fov: 40, e: ease.inOut },
  { t: c.d_um, ...est(0, 12.3, 1.25), fov: 40, e: ease.inOut },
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
/** Vinte corretores iguais em volta da casa, cada um com a mesma placa; `n` já chegaram, `luz` é o índice iluminado, `sem` esconde um. */
export const Roda: React.FC<{ n: number; luz?: number; sem?: number; apaga?: number }> = ({ n, luz = -1, sem = -1, apaga = 0 }) => <group>{Array.from({ length: 20 }, (_, i) => { const a = Math.PI * (0.5 + (i + 0.5) / 10), x = 2.15 * Math.cos(a), z = -0.35 + 1.45 * Math.sin(a), k = Math.max(0, Math.min(1, n - i)), on = i === luz; return k < 0.02 || i === sem ? null : <group key={i} position={[x, 0.04, z]} rotation={[0, Math.atan2(-x, 2.4 - z) * 0.5, 0]} scale={k}><Boneco pos={[0, 0, 0]} escala={0.5} surge={1} acende={on ? 0.9 : 0.12 * (1 - apaga)} mat={on ? "aceso" : apaga > 0.5 ? "grafite" : "argila"} /><Cb p={[0, 0.5, 0.2]} a={[0.34, 0.26, 0.04]} cor={on ? A.hex : apaga > 0.5 ? "#59606E" : PAPEL} b={on ? 0.7 : 0.25} /></group>; })}</group>;
/** Bloco de trabalho pronto com um visto; `p` faz subir. */
const Feito: React.FC<{ x: number; y: number; z: number; p: number }> = ({ x, y, z, p }) => p < 0.02 ? null : <group position={[x, y, z]} scale={[p, p, 1]}><Cb p={[0, 0, 0]} a={[1.5, 0.36, 0.2]} cor={A.hex} b={0.45} /><Cb p={[-0.52, -0.03, 0.12]} a={[0.07, 0.15, 0.04]} cor={PAPEL} b={0.8} r={[0, 0, 0.75]} /><Cb p={[-0.42, 0.02, 0.12]} a={[0.07, 0.25, 0.04]} cor={PAPEL} b={0.8} r={[0, 0, -0.6]} />{[0, 1].map((i) => <Cb key={i} p={[0.16 - 0.08 * i, 0.07 - i * 0.14, 0.12]} a={[0.8 - 0.16 * i, 0.06, 0.03]} cor={PAPEL} b={0.6} />)}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const n = 4 + 16 * prog(t, 0.1, 1.6, ease.linear);
  const cli = prog(t, c.t_lista - 0.8, 0.35), pula = t > c.t_primeiro - 0.4 && t < c.p_hipotese - 0.6 ? [2, 17, 5, 14, 3][Math.floor((t - c.t_primeiro + 0.4) / 0.42) % 5] : -1;
  const eu = prog(t, c.v_muda - 0.5, 0.45, ease.out), apaga = prog(t, c.v_muda - 0.5, 0.3), some = prog(t, c.v_aparece - 0.4, 0.3) * (1 - prog(t, c.a_mostre - 0.4, 0.3)), vem = prog(t, c.d_um - 1.0, 1.2, ease.inOut);
  const f1 = prog(t, c.a_condominio - 0.3, 0.3, ease.out), f2 = prog(t, c.a_matricula - 0.3, 0.3, ease.out), f3 = prog(t, c.a_chave - 0.3, 0.3, ease.out);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <mesh position={[0, 0.0, 0]} receiveShadow><boxGeometry args={[5.0, 0.05, 4.4]} /><Mt cor="#3A4A60" /></mesh>
        <Casa pos={[0, 0.03, -0.55]} escala={1.15} surge={1} acende={0.14 - 0.1 * apaga} mat={apaga > 0.5 ? "grafite" : "argila"} />
        <Roda n={n} luz={pula} sem={eu > 0.02 ? 2 : -1} apaga={apaga} />
        {eu > 0.02 ? <Boneco pos={[1.25, 0.05, 1.0 + 0.2 * eu]} rot={-0.35} escala={0.5 + 0.42 * eu} surge={1} gravata acende={0.85 - 0.6 * some} mat={some > 0.5 ? "argila" : "aceso"} pose={f1 > 0.5 ? "aponta" : "pe"} /> : null}
        <Feito x={0.12} y={0.42} z={1.55} p={f1} /><Feito x={0.12} y={0.84} z={1.55} p={f2} /><Feito x={0.12} y={1.26} z={1.55} p={f3} />
        {cli > 0.02 ? <Boneco pos={[-1.35 + 0.35 * vem, 0.05, 1.45]} rot={t < c.v_igual ? Math.PI * 0.85 + 0.8 * Math.sin(t * 1.7) : 1.2} escala={0.88 * cli} surge={1} acende={0.5 + 0.3 * vem} mat={vem > 0.5 ? "aceso" : "argila"} pose={vem > 0.6 ? "bracos" : pula >= 0 ? "aponta" : "pe"} /> : null}
        <ConeLuz pos={[0.6, 0.05, 1.0]} alt={6} raio={1.5} p={0.35 + 0.3 * eu} verde={0.8 * eu} />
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
  const T: V3 = [0.0, 2.95, -0.6];
  return [
    { id: "vi", pos: T, texto: "20 CORRETORES", tom: "acento", p: ate(0.5, c.h_fotos - 0.5) },
    { id: "fo", pos: T, texto: "MESMA FOTO, MESMO PREÇO", tom: "neutra", p: ate(c.h_fotos - 0.3, c.t_lista - 0.8) },
    { id: "ig", pos: T, texto: "20 ANÚNCIOS IGUAIS", tom: "alerta", p: ate(c.t_iguais - 0.8, c.t_primeiro - 0.7) },
    { id: "qq", pos: T, texto: "CHAMA QUALQUER UM", tom: "alerta", p: ate(c.t_primeiro - 0.4, c.p_hipotese - 0.8) },
    { id: "ex", pos: T, texto: "SEM EXCLUSIVIDADE", tom: "alerta", p: ate(c.p_exclusividad - 0.6, c.v_igual - 1.2) },
    { id: "im", pos: T, texto: "O IMÓVEL: IGUAL", tom: "neutra", p: ate(c.v_igual - 0.4, c.v_muda - 0.6) },
    { id: "tr", pos: T, texto: "O TRABALHO: DIFERENTE", tom: "acento", p: ate(c.v_muda - 0.3, c.v_aparece - 0.8) },
    { id: "na", pos: T, texto: "E NÃO APARECE", tom: "alerta", p: ate(c.v_aparece - 0.5, c.a_mostre - 0.4) },
    { id: "c1", pos: T, texto: "CONDOMÍNIO CONFERIDO", tom: "acento", p: ate(c.a_condominio - 0.3, c.a_matricula - 0.5) },
    { id: "c2", pos: T, texto: "MATRÍCULA LIDA ONTEM", tom: "acento", p: ate(c.a_matricula - 0.3, c.a_chave - 0.5) },
    { id: "c3", pos: T, texto: "CHAVE COMIGO, HOJE ATÉ 18H", tom: "acento", p: ate(c.a_chave - 0.3, c.a_chave + 2.2) },
    { id: "ve", pos: T, texto: "SÓ O QUE VOCÊ FEZ", tom: "neutra", p: ate(c.a_chave + 2.5, c.d_vinte - 0.5) },
    { id: "um", pos: T, texto: "“É COM ELE”", tom: "acento", p: ate(c.d_um - 0.3, c.cta_quer - 0.2) },
  ];
};
