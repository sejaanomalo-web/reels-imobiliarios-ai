import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, Casa, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0224-12 — "E se o seu cliente ganhasse na loteria?" (grade 24/02/2027 · 12h · E SE…? · Maquete 3D).
 * Bilhete aceso → o preço some → piscina apaga, mãe e cozinha acendem → duas coisas ficam → a pergunta, o sublinhado e o valor de volta → a casa com as duas peças.
 * Hipótese; personagens fictícios.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>Ele <G>ganhou</G> hoje</> },
  { de: ini(tl, "sobra") + 0.1, atm: "explicacao", chip: "PODE TUDO", titulo: <>O que ele <G>escolhe</G>?</> },
  { de: ini(tl, "virada") + 0.1, atm: "dados", chip: "O QUE FICOU", titulo: <>Duas <G>coisas</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "FAÇA A PERGUNTA", titulo: <>Tire o <G>preço</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "POR ONDE COMEÇAR", titulo: <>Comece <G>por aqui</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d: number, ay: number): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, ay + 0.46 * d, d], alvo: [x, ay, 0] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 12.0, 1.2), fov: 40 },
  { t: c.h_cliente, ...est(-0.1, 11.8, 1.2), fov: 40, e: ease.inOut },
  { t: c.h_loteria, ...est(0.1, 11.6, 1.2), fov: 40, e: ease.inOut },
  { t: c.t_preco, ...est(0, 12.0, 1.2), fov: 40, e: ease.inOut },
  { t: c.t_comprar, ...est(-0.1, 11.8, 1.2), fov: 40, e: ease.inOut },
  { t: c.p_bairro, ...est(0.1, 11.6, 1.2), fov: 40, e: ease.inOut },
  { t: c.p_mae, ...est(0, 12.0, 1.2), fov: 40, e: ease.inOut },
  { t: c.p_piscina, ...est(-0.1, 11.8, 1.2), fov: 40, e: ease.inOut },
  { t: c.p_cozinha, ...est(0.1, 11.6, 1.2), fov: 40, e: ease.inOut },
  { t: c.p_familia, ...est(0, 12.0, 1.2), fov: 40, e: ease.inOut },
  { t: c.v_dinheiro, ...est(-0.1, 11.8, 1.2), fov: 40, e: ease.inOut },
  { t: c.v_menos, ...est(0.1, 11.6, 1.2), fov: 40, e: ease.inOut },
  { t: c.a_pergunta, ...est(0, 12.0, 1.2), fov: 40, e: ease.inOut },
  { t: c.a_importasse, ...est(-0.1, 11.8, 1.2), fov: 40, e: ease.inOut },
  { t: c.a_mudaria, ...est(0.1, 11.6, 1.2), fov: 40, e: ease.inOut },
  { t: c.a_trocar, ...est(0, 12.0, 1.2), fov: 40, e: ease.inOut },
  { t: c.a_largar, ...est(-0.1, 11.8, 1.2), fov: 40, e: ease.inOut },
  { t: c.a_valor, ...est(0.1, 11.6, 1.2), fov: 40, e: ease.inOut },
  { t: c.a_primeiro, ...est(0, 12.0, 1.2), fov: 40, e: ease.inOut },
  { t: c.a_varanda, ...est(-0.1, 11.8, 1.2), fov: 40, e: ease.inOut },
  { t: c.a_desempatar, ...est(0.1, 11.6, 1.2), fov: 40, e: ease.inOut },
  { t: c.d_trocaria, ...est(0, 12.0, 1.2), fov: 40, e: ease.inOut },
  { t: c.d_nenhum, ...est(-0.1, 11.8, 1.2), fov: 40, e: ease.inOut },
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
/** Pilha do preço (~1,6 de altura em `h` = 1), cor de alerta. */
export const Pil: React.FC<{ h: number }> = ({ h }) => h < 0.04 ? null : <group>{Array.from({ length: 9 }, (_, i) => { const q = Math.max(0, Math.min(1, h * 9 - i)); return q < 0.05 ? null : <mesh key={i} position={[0.03 * Math.sin(i * 2.1), 0.09 + i * 0.18, 0]} scale={[1, q, 1]} castShadow><cylinderGeometry args={[0.36, 0.36, 0.15, 28]} /><Mt cor={i % 2 ? DS.cor.alerta.hex : "#C9CDD4"} b={0.3} /></mesh>; })}</group>;
/** Pedestal redondo com a peça em cima: `on` 0–1 aceso, `af` 0–1 afundado. */
export const Ped: React.FC<{ on: number; af?: number; children: React.ReactNode }> = ({ on, af = 0, children }) => <group position={[0, -0.12 * af, 0]}><mesh position={[0, 0.09, 0]} castShadow receiveShadow><cylinderGeometry args={[0.72, 0.76, 0.18, 40]} /><Mt cor={on > 0.5 ? A.hex : "#59606E"} b={on > 0.5 ? 0.55 : 0.03} /></mesh><group position={[0, 0.18, 0]} scale={[1, 1 - 0.55 * af, 1]}>{children}</group></group>;
/** Casa com piscina. */
export const Pis: React.FC<{ cor: string }> = ({ cor }) => <group><Cb p={[-0.2, 0.3, -0.25]} a={[0.7, 0.6, 0.4]} cor={cor} b={0.1} /><Cb p={[-0.2, 0.63, -0.22]} a={[0.86, 0.07, 0.54]} cor="#59606E" /><Cb p={[0.12, 0.05, 0.3]} a={[0.86, 0.1, 0.42]} cor="#8E9096" /><Cb p={[0.12, 0.11, 0.3]} a={[0.72, 0.03, 0.3]} cor={PAPEL} b={0.5} /><Cb p={[0.42, 0.24, -0.02]} a={[0.05, 0.3, 0.05]} cor="#59606E" /></group>;
/** Mesa grande da cozinha com seis bancos e uma panela. */
export const Mes: React.FC<{ cor: string }> = ({ cor }) => <group><Cb p={[0, 0.42, 0]} a={[1.0, 0.08, 0.5]} cor={cor} b={0.15} />{[-0.4, 0.4].map((x) => <Cb key={x} p={[x, 0.2, 0]} a={[0.08, 0.4, 0.36]} cor="#59606E" />)}{[-0.32, 0, 0.32].map((x) => <React.Fragment key={x}><Cb p={[x, 0.13, 0.42]} a={[0.2, 0.26, 0.18]} cor="#8E9096" /><Cb p={[x, 0.13, -0.42]} a={[0.2, 0.26, 0.18]} cor="#8E9096" /></React.Fragment>)}<mesh position={[0, 0.55, 0]} castShadow><cylinderGeometry args={[0.14, 0.12, 0.18, 24]} /><Mt cor="#3A4A60" b={0.1} /></mesh></group>;
/** Bilhete na mão: `on` 0–1 aceso. */
export const Blh: React.FC<{ on: number }> = ({ on }) => <group rotation={[-0.2, 0, 0.12]}><Cb p={[0, 0, 0]} a={[0.62, 0.36, 0.04]} cor={on > 0.5 ? A.hex : PAPEL} b={on > 0.5 ? 0.8 : 0.3} />{[-0.18, 0, 0.18].map((x) => <Cb key={x} p={[x, 0, 0.03]} a={[0.09, 0.16, 0.02]} cor={on > 0.5 ? DS.cor.acento.deep : "#3A4A60"} />)}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iA = c.a_pergunta - 1.6, iD = c.d_trocaria - 1.4;
  const mae = t > c.p_mae - 0.25 && t < iA ? 1 : t > c.a_largar - 0.3 ? 1 : 0;
  const coz = t > c.p_cozinha - 0.25 && t < iA ? 1 : t > c.a_largar - 0.05 ? 1 : 0;
  const pis = t > c.t_comprar - 0.2 && t < c.p_bairro - 0.4 ? 1 : 0;
  const todos = t > c.t_comprar - 0.2 && t < c.p_bairro - 0.4 ? 1 : 0;
  const af = t < iA ? prog(t, c.p_piscina + 0.25, 0.4) : 1 - prog(t, iA, 0.4) + prog(t, c.a_trocar - 0.2, 0.4);
  const preco = prog(t, 0, 0.6) * (1 - prog(t, c.t_preco + 0.1, 0.6)) + prog(t, c.a_valor - 0.3, 0.6) * (1 - prog(t, iD, 0.4));
  const sub = prog(t, c.a_largar + 0.4, 0.4), var3 = [c.a_varanda, c.a_varanda + 0.45, c.a_varanda + 0.9], per = prog(t, iA + 0.2, 0.5);
  const fr = prog(t, c.a_primeiro - 0.4, 0.6, ease.inOut), cs = prog(t, iD + 0.2, 0.6, ease.out);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, -0.02, 0]} a={[5.0, 0.05, 3.7]} cor="#3A4A60" />
        {cs < 0.98 ? <group position={[-1.5, 0, -0.55]} scale={1 - cs}><Ped on={pis} af={Math.min(1, af)}><Pis cor={af > 0.5 ? "#59606E" : "#C9CDD4"} /></Ped></group> : null}
        {cs > 0.02 ? <group position={[-1.45, 0, -0.45]}><Casa pos={[0, 0, 0]} escala={1.1} surge={cs} acende={0.9 * cs} mat="aceso" duasAguas /></group> : null}
        <group position={[0.02, 0, -0.55 + 0.45 * fr]}><Ped on={Math.max(mae, todos)}><group position={[-0.16, 0, -0.1]}><Casa pos={[0, 0, 0]} escala={0.5} surge={1} acende={mae ? 0.8 : 0.2} mat={mae ? "aceso" : "argila"} duasAguas /></group><Boneco pos={[0.38, 0, 0.26]} rot={-0.2} escala={0.42} surge={1} gravata={false} acende={0.5} mat={mae ? "aceso" : "argila"} pose="pe" /></Ped>{sub > 0.02 ? <Cb p={[0, 0.06, 0.95]} a={[1.3 * sub, 0.08, 0.12]} cor={A.hex} b={0.8} /> : null}</group>
        <group position={[1.52, 0, -0.55 + 0.45 * fr]}><Ped on={Math.max(coz, todos)}><Mes cor={coz ? A.hex : "#C9CDD4"} /></Ped>{sub > 0.02 ? <Cb p={[0, 0.06, 0.95]} a={[1.3 * sub, 0.08, 0.12]} cor={A.hex} b={0.8} /> : null}</group>
        <Boneco pos={[-0.72, 0.03, 0.95]} rot={0.15} escala={0.86} surge={1} gravata={false} acende={0.5} mat={t > c.h_loteria - 0.2 && t < iA ? "aceso" : "argila"} pose={t > c.h_loteria - 0.2 && t < c.p_bairro - 0.5 ? "bracos" : "pe"} />
        {t < iA ? <group position={[-0.72, 1.78, 1.0]} scale={0.7 + 0.3 * prog(t, c.h_loteria - 0.4, 0.3, ease.out)}><Blh on={t > c.h_loteria - 0.2 ? 1 : 0} /></group> : null}
        {preco > 0.03 ? <group position={[t < iA ? 0.78 : -1.75, 0.02, t < iA ? 1.15 : 0.95]}><Pil h={Math.min(1, preco)} /></group> : null}
        {per > 0.02 ? <group position={[0.78, 0.03, 1.2]}><Boneco pos={[0, 0, 0]} rot={-0.5} escala={0.78} surge={per} gravata acende={0.5} mat="aceso" pose={t < c.a_trocar - 0.4 ? "aponta" : "pe"} /></group> : null}
        {t < iD ? var3.map((k, i) => { const q = prog(t, k - 0.3, 0.3, ease.out); return q < 0.03 ? null : <group key={i} position={[1.22 + i * 0.36, 0.02, 1.42]} scale={q}><Cb p={[0, 0.14, 0]} a={[0.32, 0.28, 0.28]} cor={PAPEL} b={0.3} /></group>; }) : null}
        <ConeLuz pos={[0, 0.05, 0.2]} alt={6} raio={2.2} p={0.4} verde={t > iA ? 0.6 : 0} />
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
  const T: V3 = [0.0, 2.3, -0.6];
  return [
    { id: "a1", pos: T, texto: "BILHETE PREMIADO", tom: "acento", p: ate(c.h_cliente - 0.6, c.t_preco - 0.9) },
    { id: "a2", pos: T, texto: "O PREÇO SUMIU", tom: "neutra", p: ate(c.t_preco - 0.4, c.t_comprar - 0.8) },
    { id: "a3", pos: T, texto: "PODE COMPRAR TUDO", tom: "acento", p: ate(c.t_comprar - 0.4, c.p_bairro - 0.8) },
    { id: "b0", pos: T, texto: "MUDA DE BAIRRO?", tom: "neutra", p: ate(c.p_bairro - 0.5, c.p_mae - 0.35) },
    { id: "b1", pos: T, texto: "PERTO DA MÃE", tom: "acento", p: ate(c.p_mae - 0.05, c.p_piscina - 0.8) },
    { id: "b2", pos: T, texto: "PISCINA? NEM PENSOU", tom: "alerta", p: ate(c.p_piscina - 0.4, c.p_cozinha - 0.8) },
    { id: "b3", pos: T, texto: "COZINHA PARA TODOS", tom: "acento", p: ate(c.p_cozinha - 0.4, c.v_dinheiro - 0.6) },
    { id: "v1", pos: T, texto: "ISTO ELE NÃO TROCOU", tom: "acento", p: ate(c.v_dinheiro - 0.1, c.a_pergunta - 1.6) },
    { id: "d1", pos: T, texto: "SE O PREÇO NÃO IMPORTASSE…", tom: "neutra", p: ate(c.a_pergunta - 0.9, c.a_mudaria - 0.4) },
    { id: "d2", pos: T, texto: "O QUE VOCÊ MUDARIA?", tom: "acento", p: ate(c.a_mudaria, c.a_trocar - 0.9) },
    { id: "d3", pos: T, texto: "TROCOU? ERA COSTUME", tom: "neutra", p: ate(c.a_trocar - 0.5, c.a_largar - 1.0) },
    { id: "d4", pos: T, texto: "NÃO LARGOU? SUBLINHE", tom: "acento", p: ate(c.a_largar - 0.6, c.a_valor - 0.9) },
    { id: "d5", pos: T, texto: "AGORA, O VALOR REAL", tom: "alerta", p: ate(c.a_valor - 0.5, c.a_primeiro - 0.8) },
    { id: "d6", pos: T, texto: "ESTAS DUAS PRIMEIRO", tom: "acento", p: ate(c.a_primeiro - 0.4, c.a_varanda - 0.7) },
    { id: "d7", pos: T, texto: "O RESTO DESEMPATA", tom: "neutra", p: ate(c.a_varanda - 0.3, c.d_trocaria - 1.6) },
    { id: "e1", pos: T, texto: "NÃO TROCA POR NADA", tom: "acento", p: ate(c.d_trocaria - 1.0, c.cta_quer - 0.2) },
  ];
};
