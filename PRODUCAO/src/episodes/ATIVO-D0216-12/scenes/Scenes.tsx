import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0216-12 — "E se o cliente tivesse só um dia?" (grade 16/02/2027 · 12h · E SE…? · Maquete 3D).
 * Boneco com mala e o sol correndo no arco → sete prédios em fila → a cidade em volta → três bairros, dois prédios, volta no escuro → o bairro, só andando.
 * Hipótese autoral; cidade e bairros ilustrativos.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>Só <G>um dia</G></> },
  { de: ini(tl, "mala") + 0.1, atm: "explicacao", chip: "DA MANHÃ À NOITE", titulo: <>De mala <G>na mão</G></> },
  { de: ini(tl, "sete") + 0.1, atm: "tensao", chip: "O ERRO COMUM", titulo: <>Sete <G>salas</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dados", chip: "NA VERDADE", titulo: <>Onde vai <G>viver</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "DIVIDA EM TRÊS", titulo: <>Roteiro de <G>um dia</G></> },
  { de: c.a_embora - 0.5, atm: "dilema", chip: "ANTES DE IR", titulo: <>Volte <G>no escuro</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "NO FIM", titulo: <>O bairro, <G>a pé</G></> },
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
  { t: c.h_cliente, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.h_dia, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
  { t: c.t_manha, ...est(0, 12.1, 1.35), fov: 40, e: ease.inOut },
  { t: c.t_mala, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.t_noite, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
  { t: c.p_sete, ...est(0, 12.1, 1.35), fov: 40, e: ease.inOut },
  { t: c.p_salas, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.p_cidade, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
  { t: c.v_escolhendo, ...est(0, 12.1, 1.35), fov: 40, e: ease.inOut },
  { t: c.v_viver, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_divida, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_bairros, ...est(0, 12.1, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_escola, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_almoco, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_tarde, ...est(0, 12.1, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_embora, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_escuro, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
  { t: c.d_video, ...est(0, 12.1, 1.35), fov: 40, e: ease.inOut },
  { t: c.d_andando, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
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
/** Arco do dia atrás da cidade: `h` 0 manhã, 1 noite; a bola do sol corre pelo arco. */
export const Arco: React.FC<{ h: number }> = ({ h }) => { const an = (k: number): [number, number] => [-1.95 * Math.cos(Math.PI * k), 0.35 + 1.95 * Math.sin(Math.PI * k)]; const [x, y] = an(0.04 + 0.92 * h), n = h > 0.85; return <group position={[0, 0, -1.45]}>{Array.from({ length: 13 }, (_, i) => { const [a, b] = an(0.04 + 0.92 * i / 12); return <Cb key={i} p={[a, b, 0]} a={[0.07, 0.07, 0.07]} cor={i / 12 <= h ? A.hex : "#8E9096"} b={i / 12 <= h ? 0.7 : 0} />; })}<mesh position={[x, y, 0.04]}><sphereGeometry args={[0.2, 24, 24]} /><meshStandardMaterial color={n ? "#8E9096" : PAPEL} emissive={PAPEL} emissiveIntensity={n ? 0.15 : 0.9} /></mesh></group>; };
/** Mala de mão. */
export const Mala: React.FC = () => <group><Cb p={[0, 0.2, 0]} a={[0.36, 0.32, 0.16]} cor={A.hex} b={0.45} /><Cb p={[0, 0.42, 0]} a={[0.16, 0.04, 0.05]} cor="#C9CDD4" />{[-0.07, 0.07].map((x) => <Cb key={x} p={[x, 0.39, 0]} a={[0.03, 0.08, 0.05]} cor="#C9CDD4" />)}<Cb p={[0, 0.2, 0.09]} a={[0.37, 0.04, 0.01]} cor="#1B2433" /></group>;
/** Prédio (0,6 de largura, base em 0): `n` andares, `on` 0 apagado, 1 janelas verdes, 2 vermelhas. */
export const Pd: React.FC<{ n: number; on?: number; cor?: string }> = ({ n, on = 0, cor = PAPEL }) => <group><Cb p={[0, 0.17 * n + 0.1, 0]} a={[0.6, 0.34 * n + 0.2, 0.5]} cor={cor} b={0.08} /><Cb p={[0, 0.34 * n + 0.23, 0]} a={[0.68, 0.07, 0.58]} cor="#59606E" />{Array.from({ length: n * 2 }, (_, i) => <Cb key={i} p={[i % 2 ? 0.14 : -0.14, 0.42 + Math.floor(i / 2) * 0.34 - (n > 1 ? 0 : 0.1), 0.26]} a={[0.15, 0.18, 0.02]} cor={on === 1 ? A.hex : on === 2 ? DS.cor.alerta.hex : "#3A4A60"} b={on > 0 ? 0.7 : 0} />)}<Cb p={[0, 0.12, 0.26]} a={[0.14, 0.2, 0.02]} cor="#1B2433" /></group>;
/** Escola: prédio baixo com bandeira. */
export const Esco: React.FC<{ on?: boolean }> = ({ on = false }) => <group><Cb p={[0, 0.2, 0]} a={[0.76, 0.4, 0.4]} cor={on ? A.hex : PAPEL} b={on ? 0.35 : 0.08} /><Cb p={[0, 0.5, 0]} a={[0.26, 0.24, 0.42]} cor={PAPEL} b={0.08} /><Cb p={[0, 0.65, 0]} a={[0.34, 0.06, 0.48]} cor="#59606E" />{[-0.26, 0.26].map((x) => <Cb key={x} p={[x, 0.22, 0.21]} a={[0.13, 0.14, 0.02]} cor="#1B2433" />)}<Cb p={[0, 0.13, 0.22]} a={[0.13, 0.24, 0.02]} cor="#1B2433" /><Cb p={[0.3, 0.68, 0]} a={[0.03, 0.56, 0.03]} cor="#C9CDD4" /><Cb p={[0.4, 0.88, 0]} a={[0.18, 0.13, 0.02]} cor={A.hex} b={0.6} /></group>;
/** Mercado: caixa com toldo listrado. */
export const Merc: React.FC = () => <group><Cb p={[0, 0.22, 0]} a={[0.7, 0.44, 0.4]} cor={PAPEL} b={0.08} />{[0, 1, 2, 3, 4].map((i) => <Cb key={i} p={[-0.28 + i * 0.14, 0.4, 0.27]} a={[0.14, 0.05, 0.2]} cor={i % 2 ? PAPEL : A.hex} b={i % 2 ? 0.1 : 0.5} />)}<Cb p={[0, 0.17, 0.21]} a={[0.5, 0.26, 0.02]} cor="#1B2433" /></group>;
/** Árvore de argila. */
const Arv: React.FC<{ p: V3; e?: number }> = ({ p, e = 1 }) => <group position={p} scale={e}><Cb p={[0, 0.12, 0]} a={[0.06, 0.24, 0.06]} cor="#59606E" /><mesh position={[0, 0.36, 0]}><sphereGeometry args={[0.18, 20, 20]} /><meshStandardMaterial color="#8E9096" /></mesh></group>;
/** Ônibus (~1,0 de largura). */
export const Onib: React.FC = () => <group><Cb p={[0, 0.3, 0]} a={[1.0, 0.4, 0.36]} cor={A.hex} b={0.4} />{[-0.33, -0.11, 0.11, 0.33].map((x) => <Cb key={x} p={[x, 0.37, 0.19]} a={[0.16, 0.16, 0.02]} cor="#1B2433" />)}{[-0.3, 0.3].map((x) => <Cb key={x} p={[x, 0.08, 0.14]} a={[0.16, 0.16, 0.12]} cor="#59606E" />)}</group>;
/** Celular em pé com um prédio na tela. */
export const Tela: React.FC = () => <group><Cb p={[0, 0.62, 0]} a={[0.8, 1.24, 0.09]} cor="#1B2433" /><Cb p={[0, 0.62, 0.05]} a={[0.68, 1.08, 0.02]} cor={PAPEL} b={0.35} /><Cb p={[0, 0.56, 0.07]} a={[0.36, 0.62, 0.03]} cor="#59606E" />{[0, 1, 2].map((i) => [-0.08, 0.08].map((x) => <Cb key={`${i}${x}`} p={[x, 0.4 + i * 0.17, 0.09]} a={[0.08, 0.1, 0.02]} cor={PAPEL} b={0.4} />))}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const g = (a: number, b: number) => prog(t, a, 0.4, ease.out) * (1 - prog(t, b - 0.35, 0.3));
  const iS = c.p_sete - 0.9, iV = c.v_escolhendo - 1.0, iB = c.a_divida - 0.6, iT = c.a_tarde - 0.6, iN = c.a_embora - 1.0, iF = c.d_video - 0.9;
  const s1 = 1 - prog(t, iS - 0.35, 0.3), s2 = g(iS, iV), s3 = g(iV, iB), s4 = g(iB, iT), s5 = g(iT, iF), s6 = prog(t, iF, 0.4, ease.out);
  const h = t < iS ? 0.03 + 0.97 * prog(t, c.t_manha - 0.2, c.t_noite - c.t_manha + 0.2, ease.inOut) : t < iV ? 0.03 + 0.5 * prog(t, iS, 3.5, ease.linear) : t < iB ? 0.5 : t < iT ? 0.04 + 0.42 * prog(t, c.a_bairros - 0.4, c.a_almoco - c.a_bairros + 0.6, ease.inOut) : t < iF ? 0.5 + 0.2 * prog(t, iT, 2.0, ease.linear) + 0.3 * prog(t, iN, 1.6, ease.inOut) : 0.12;
  const risca = prog(t, c.a_almoco + 0.3, 0.5, ease.inOut), noite = t > iN + 0.8 && t < iF, viv = prog(t, c.v_escolhendo - 0.4, 0.5, ease.out);
  const anda = prog(t, c.d_andando - 1.2, 2.2, ease.linear);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0.0, 0]} a={[4.8, 0.06, 3.4]} cor="#59606E" />
        <Arco h={h} />
        {s1 > 0.01 ? <group scale={[1, s1, 1]}>{[[-1.5, 2], [-0.75, 3], [0.9, 2], [1.6, 3]].map(([x, n]) => <group key={x} position={[x, 0.03, -0.8]}><Pd n={n} cor="#C9CDD4" /></group>)}<Boneco pos={[0, 0.03, 0.8]} rot={0} escala={0.72} surge={1} gravata={false} acende={0.5} mat="argila" pose="pe" /><group position={[0.42, 0.03, 0.95]} scale={1.1}><Mala /></group></group> : null}
        {s2 > 0.01 ? <group>{[0, 1, 2, 3, 4, 5, 6].map((i) => { const v = prog(t, iS + 0.1 + i * 0.12, 0.25, ease.out) * s2; return <group key={i} position={[-1.86 + i * 0.62, 0.03, -0.35]} scale={[0.86, Math.max(0.001, v), 0.86]}><Pd n={3} on={t > c.p_salas - 0.3 ? 2 : 0} /></group>; })}<Boneco pos={[-1.4 + 2.8 * prog(t, iS + 0.6, 3.2, ease.linear), 0.03, 0.85]} rot={Math.PI} escala={0.62 * s2 + 0.001} surge={1} gravata={false} acende={0.5} mat="argila" pose="pe" /></group> : null}
        {s3 > 0.01 ? <group scale={[1, s3, 1]}><group position={[0, 0.03, -0.75]}><Pd n={4} on={0} /></group><group position={[-1.55, 0.03, -0.35]} scale={Math.max(0.001, viv)}><Esco /></group><group position={[1.5, 0.03, -0.35]} scale={Math.max(0.001, prog(t, c.v_escolhendo, 0.4, ease.out))}><Merc /></group><group position={[1.25, 0.03, 0.95]} scale={0.85 * prog(t, c.v_viver - 0.6, 0.4, ease.out) + 0.001}><Onib /></group>{[[-0.75, -0.6], [0.7, -0.6], [-1.9, 0.6]].map(([x, z]) => <Arv key={x} p={[x, 0.03, z]} e={Math.max(0.001, viv)} />)}<Boneco pos={[-0.15, 0.03, 0.75]} rot={0} escala={0.66} surge={1} gravata={false} acende={0.5} mat="argila" pose={t > c.v_viver - 0.3 ? "bracos" : "pe"} /></group> : null}
        {s4 > 0.01 ? <group>{[-1.55, 0, 1.55].map((x, i) => { const v = prog(t, iB + 0.15 + i * 0.22, 0.35, ease.out) * s4, f = i === 1 ? 0 : risca, on = t > c.a_escola - 0.3; return <group key={x} position={[x, 0.03 - 0.02 * f, 0]} scale={[1, Math.max(0.001, v * (1 - 0.93 * f)), 1]}><Cb p={[0, 0.05, 0]} a={[1.42, 0.1, 2.3]} cor={i === 1 && risca > 0.5 ? A.hex : "#3A4A60"} b={i === 1 && risca > 0.5 ? 0.35 : 0.05} /><group position={[0, 0.1, -0.6]}>{i === 0 ? <Pd n={2} cor="#C9CDD4" /> : i === 1 ? <Pd n={3} /> : <Pd n={4} cor="#C9CDD4" />}</group><group position={[-0.1, 0.1, 0.45]} scale={0.9}>{i === 0 ? <Merc /> : i === 1 ? <Esco on={on} /> : <group scale={0.95}><Onib /></group>}</group></group>; })}<Boneco pos={[-1.5 + 1.7 * prog(t, c.a_bairros - 0.2, c.a_almoco - c.a_bairros, ease.inOut), 0.03, 1.42]} rot={0} escala={0.5 * s4 + 0.001} surge={1} gravata={false} acende={0.5} mat="argila" pose="pe" /></group> : null}
        {s5 > 0.01 ? <group scale={[1, s5, 1]}><Cb p={[0, 0.06, -0.1]} a={[3.9, 0.08, 2.4]} cor={noite ? "#1B2433" : "#3A4A60"} b={0.05} />{[-0.95, 0.95].map((x, i) => <group key={x} position={[x, 0.1, -0.35]} scale={1.2}><Pd n={4 - i} on={noite ? (i === 0 ? 1 : 0) : 0} cor={noite && i === 1 ? "#59606E" : PAPEL} /></group>)}<Arv p={[0.05, 0.1, -0.5]} e={1.2} /><Boneco pos={[noite ? -0.25 : 0.1, 0.1, 0.8]} rot={noite ? 0.2 : 0} escala={0.6} surge={1} gravata={false} acende={0.5} mat="argila" pose="pe" /><Boneco pos={[noite ? -1.6 : 0.75, 0.1, 0.8]} rot={noite ? 0.4 : -0.4} escala={0.6} surge={1} gravata acende={0.5} mat="aceso" pose="aponta" /></group> : null}
        {s6 > 0.01 ? <group scale={[1, s6, 1]}><group position={[-1.6, 0.03, 0.25]} scale={1.05 * (1 - 0.35 * prog(t, c.d_andando - 1.3, 0.4))}><Tela /></group><group scale={[1, Math.max(0.001, prog(t, c.d_andando - 1.4, 0.4, ease.out)), 1]}><Cb p={[0.55, 0.05, 0.75]} a={[3.0, 0.05, 0.6]} cor="#3A4A60" />{[0, 1, 2, 3, 4].map((i) => <Cb key={i} p={[-0.6 + i * 0.56, 0.08, 0.75]} a={[0.28, 0.01, 0.05]} cor={PAPEL} b={0.3} />)}<group position={[0.0, 0.03, -0.3]} scale={0.95}><Esco /></group><group position={[0.95, 0.03, -0.3]} scale={0.95}><Merc /></group><group position={[1.75, 0.03, -0.35]}><Pd n={3} on={1} /></group><Arv p={[-0.6, 0.03, -0.2]} e={1.1} /><Boneco pos={[-0.7 + 1.9 * anda, 0.08, 0.75]} rot={Math.PI / 2 - 0.5} escala={0.6} surge={1} gravata={false} acende={0.6} mat="aceso" pose="pe" /></group></group> : null}
        <ConeLuz pos={[0, 0.05, 0.2]} alt={6} raio={2.0} p={noite ? 0.2 : 0.45} verde={s6 > 0.5 ? 0.6 : 0} />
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
  const T: V3 = [0.0, 3.05, -0.6];
  return [
    { id: "a1", pos: T, texto: "ONDE ELE VAI MORAR?", tom: "neutra", p: ate(c.h_cliente - 0.5, c.t_manha - 0.6) },
    { id: "b1", pos: T, texto: "CHEGA DE MANHÃ", tom: "neutra", p: ate(c.t_manha - 0.4, c.t_noite - 0.6) },
    { id: "b2", pos: T, texto: "VAI EMBORA À NOITE", tom: "alerta", p: ate(c.t_noite - 0.4, c.p_sete - 1.2) },
    { id: "c1", pos: T, texto: "7 APARTAMENTOS", tom: "neutra", p: ate(c.p_sete - 0.7, c.p_salas - 0.6) },
    { id: "c2", pos: T, texto: "7 SALAS, NENHUMA RUA", tom: "alerta", p: ate(c.p_salas - 0.4, c.v_escolhendo - 1.3) },
    { id: "v1", pos: T, texto: "NÃO É SÓ UM APARTAMENTO", tom: "neutra", p: ate(c.v_escolhendo - 0.8, c.v_viver - 0.9) },
    { id: "v2", pos: T, texto: "É ONDE ELE VAI VIVER", tom: "acento", p: ate(c.v_viver - 0.7, c.a_divida - 0.8) },
    { id: "d1", pos: T, texto: "MANHÃ: 3 BAIRROS", tom: "acento", p: ate(c.a_bairros - 1.2, c.a_escola - 0.4) },
    { id: "d2", pos: T, texto: "ESCOLA, MERCADO, CAMINHO", tom: "acento", p: ate(c.a_escola - 0.2, c.a_almoco - 0.6) },
    { id: "d3", pos: T, texto: "ALMOÇO: ELE RISCA", tom: "neutra", p: ate(c.a_almoco - 0.4, c.a_tarde - 0.8) },
    { id: "d4", pos: T, texto: "TARDE: SÓ 2 APARTAMENTOS", tom: "acento", p: ate(c.a_tarde - 0.4, c.a_embora - 1.2) },
    { id: "d5", pos: T, texto: "O PREFERIDO, DE NOVO", tom: "acento", p: ate(c.a_embora - 0.9, c.d_video - 1.1) },
    { id: "e1", pos: T, texto: "APARTAMENTO: POR VÍDEO", tom: "neutra", p: ate(c.d_video - 0.7, c.d_andando - 1.4) },
    { id: "e2", pos: T, texto: "BAIRRO: SÓ ANDANDO", tom: "acento", p: ate(c.d_andando - 1.2, c.cta_quer - 0.2) },
  ];
};
