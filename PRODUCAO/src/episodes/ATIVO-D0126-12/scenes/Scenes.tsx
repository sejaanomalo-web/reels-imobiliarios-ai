import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0126-12 — "E se o cardápio não tivesse preço?" (grade 26/01/2027 · 12h · E SE…? · Maquete 3D).
 * Um só mundo: o cardápio gigante com o lugar do preço vazio → o garçom longe → o cliente vai para o restaurante ao lado → o cardápio
 * vira um anúncio e escorrega para fora → preço, condomínio e faixa se encaixam → cardápio × imóvel. Hipótese autoral, sem número real.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dados", chip: "HIPÓTESE", titulo: <>Um cardápio <G>sem preço</G></> },
  { de: ini(tl, "garcom") + 0.1, atm: "explicacao", chip: "NA MESA", titulo: <>Você <G>chamaria</G>?</> },
  { de: ini(tl, "lado") + 0.1, atm: "explicacao", chip: "MAIS FÁCIL", titulo: <>Ir comer <G>ao lado</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "NO CELULAR", titulo: <>O cliente <G>desliza</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "dados", chip: "NOS SEUS ANÚNCIOS", titulo: <>Escreva o <G>valor</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "SEM PREÇO", titulo: <>Os dois parecem <G>caros</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d: number, ay: number): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, ay + 0.46 * d, d], alvo: [x, ay, 0] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 12.4, 1.3), fov: 40 },
  { t: c.h_consulte, ...est(0, 11.7, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_garcom, ...est(0.05, 12.4, 1.25), fov: 40, e: ease.inOut },
  { t: c.t_caro, ...est(0, 11.9, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_fechar, ...est(0.1, 12.6, 1.25), fov: 40, e: ease.inOut },
  { t: c.p_lado, ...est(0.3, 12.0, 1.25), fov: 40, e: ease.inOut },
  { t: c.v_valor, ...est(0, 12.2, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_dedo, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_consulta, ...est(-0.1, 12.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_valor, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_proprietario, ...est(0.1, 12.5, 1.25), fov: 40, e: ease.inOut },
  { t: c.a_faixa, ...est(0.05, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_cabe, ...est(0, 12.3, 1.25), fov: 40, e: ease.inOut },
  { t: c.d_preco, ...est(0, 12.0, 1.3), fov: 40, e: ease.inOut },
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
/** Encaixe do preço: vazio (moldura escura) ou preenchido em verde com `k`. */
const Vaga: React.FC<{ x: number; y: number; w: number; h?: number; k: number }> = ({ x, y, w, h = 0.17, k }) => <group position={[x, y, 0.05]}><Cb p={[0, 0, 0]} a={[w, h, 0.03]} cor={ESCURO} b={0.1} />{k > 0.02 ? <Cb p={[0, 0, 0.02 + 0.25 * (1 - k)]} a={[w * 0.9, h * 0.78, 0.05]} cor={A.hex} b={0.35 + 0.5 * k} /> : null}</group>;
/** Painel em pé (1,5 × 2,0): cardápio com quatro pratos ou ficha de imóvel. `k` preenche os preços; `fx` = faixa. */
export const Painel: React.FC<{ tipo: "menu" | "imovel"; k?: number; k2?: number; fx?: number; s?: number }> = ({ tipo, k = 0, k2 = 0, fx = 0, s = 1 }) => <group scale={s}><Cb p={[0, 1.06, 0]} a={[1.62, 2.08, 0.07]} cor={MADEIRA} b={0.15} /><Cb p={[0, 1.06, 0.035]} a={[1.46, 1.92, 0.05]} cor={PAPEL} b={0.35} /><Cb p={[0, 0.02, 0]} a={[1.2, 0.08, 0.5]} cor={ACO} b={0.1} />
  <group position={[0, 0, 0.05]}>{tipo === "menu" ? <><Cb p={[0, 1.84, 0.02]} a={[0.7, 0.09, 0.03]} cor={ESCURO} b={0.1} />{[1.5, 1.14, 0.78, 0.42].map((y, i) => <group key={y}><mesh position={[-0.52, y, 0.03]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.12, 0.12, 0.04, 28]} /><Mt cor={ACO} b={0.15} /></mesh><mesh position={[-0.52, y, 0.055]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.07, 0.07, 0.03, 24]} /><Mt cor={i % 2 ? MADEIRA : "#59606E"} b={0.2} /></mesh><Cb p={[-0.14, y + 0.03, 0.02]} a={[0.36, 0.06, 0.02]} cor="#59606E" b={0.05} /><Vaga x={0.42} y={y} w={0.42} k={k} /></group>)}</>
   : <><Cb p={[0, 1.42, 0.02]} a={[1.24, 0.96, 0.04]} cor="#3A4A60" b={0.2} /><Cb p={[0, 1.27, 0.1]} a={[0.5, 0.42, 0.16]} cor={PAPEL} b={0.4} /><mesh position={[0, 1.6, 0.1]} rotation={[0, Math.PI / 4, 0]} scale={[1, 1, 0.5]}><coneGeometry args={[0.44, 0.28, 4]} /><Mt cor={MADEIRA} b={0.3} /></mesh><Cb p={[0, 1.17, 0.19]} a={[0.13, 0.22, 0.02]} cor={ESCURO} b={0.1} />
     {fx > 0.02 ? <group position={[0, 0.66, 0.06]}><Cb p={[0, 0, 0]} a={[1.1 * fx, 0.1, 0.04]} cor={A.hex} b={0.7} />{[-1, 1].map((q) => <mesh key={q} position={[q * 0.55 * fx, 0, 0.02]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.12, 0.12, 0.07, 26]} /><Mt cor={A.hex} b={0.8} /></mesh>)}</group> : <Vaga x={0} y={0.66} w={1.1} h={0.24} k={k} />}<Vaga x={-0.18} y={0.32} w={0.74} h={0.16} k={k2} /></>}</group></group>;
/** Restaurante pequeno com toldo e cardápio aceso na parede. */
const Ao: React.FC<{ ac: number }> = ({ ac }) => <group><Cb p={[0, 0.62, -0.3]} a={[1.25, 1.24, 0.7]} cor={PAPEL} b={0.12} /><Cb p={[0, 1.12, 0.2]} a={[1.36, 0.08, 0.42]} cor={ac > 0.4 ? A.hex : MADEIRA} b={0.2 + 0.5 * ac} /><Cb p={[-0.32, 0.4, 0.07]} a={[0.34, 0.78, 0.04]} cor={ESCURO} b={0.1} /><Cb p={[0.3, 0.6, 0.07]} a={[0.44, 0.56, 0.04]} cor="#59606E" b={0.1} />{[0.76, 0.6, 0.44].map((y) => <Cb key={y} p={[0.38, y, 0.1]} a={[0.18, 0.08, 0.03]} cor={A.hex} b={0.3 + 0.6 * ac} />)}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const dur = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.3)), fim = prog(t, c.d_preco - 0.7, 0.4);
  const menu1 = 1 - prog(t, c.v_valor - 1.0, 0.35, ease.in), viz = prog(t, c.p_fechar - 0.7, 0.5, ease.out) * (1 - prog(t, c.v_valor - 1.0, 0.3)), vai = prog(t, c.p_lado - 1.5, 1.4, ease.inOut);
  const an = prog(t, c.v_valor - 0.65, 0.45, ease.out), des = prog(t, c.v_dedo - 0.45, 0.6, ease.inOut), volta = prog(t, c.a_consulta - 1.6, 0.5, ease.out);
  const tira = prog(t, c.a_proprietario + 0.15, 0.3), fx = prog(t, c.a_faixa - 0.25, 0.45, ease.out) * (1 - fim), val = prog(t, c.a_valor - 0.25, 0.3, ease.out) * (1 - tira), cond = prog(t, c.a_condominio - 0.2, 0.3, ease.out) * (1 - fim);
  const garcom = dur(c.t_garcom - 0.8, c.p_fechar - 0.6), dono = dur(c.a_proprietario - 0.4, c.a_cabe - 0.9), chama = dur(c.t_garcom - 0.4, c.t_caro - 0.6);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <mesh position={[0, 0.0, 0.1]} receiveShadow><boxGeometry args={[6.0, 0.05, 4.6]} /><Mt cor="#59606E" /></mesh>
        {menu1 > 0.02 ? <group position={[-0.15 - 0.55 * viz, 0.03, 0]} rotation={[0, 0.12, 0]} scale={menu1}><Painel tipo="menu" k={0} /></group> : null}
        {viz > 0.02 ? <group position={[1.3, 0.03, -0.1]} scale={1.15 * viz}><Ao ac={vai} /></group> : null}
        {garcom > 0.02 ? <Boneco pos={[1.45, 0.03, -0.5]} rot={-0.6} escala={0.95 * garcom} surge={1} gravata acende={0.05} pose="pe" /> : null}
        {menu1 > 0.02 ? <Boneco pos={[-1.6 + 2.35 * vai, 0.03, 0.95]} rot={0.6 + (vai > 0.02 && vai < 0.98 ? 0.9 : 0) - 0.4 * vai} escala={1.0 * menu1} surge={1} acende={0.12 + 0.5 * vai} pose={chama > 0.5 ? "bracos" : t > c.h_cardapio - 0.3 && t < c.t_garcom - 0.6 ? "aponta" : "pe"} /> : null}
        {an > 0.02 && des < 0.98 ? <group position={[-0.1 - 3.2 * des, 0.03, 0]} rotation={[0, 0.1, 0]} scale={an * (1 - 0.6 * des)}><Painel tipo="imovel" /></group> : null}
        {des > 0.02 && volta < 0.98 ? <group position={[-0.1 + 3.2 * (1 - des), 0.03, 0]} rotation={[0, 0.1, 0]} scale={(0.4 + 0.6 * des) * (1 - volta)}><Painel tipo="imovel" k={1} k2={1} /></group> : null}
        {an > 0.02 && volta < 0.98 ? <Boneco pos={[1.45, 0.03, 0.9]} rot={-0.6} escala={an * (1 - volta)} surge={1} acende={0.2} pose="aponta" /> : null}
        {volta > 0.02 ? <group position={[0.05 + 0.85 * fim, 0.03, 0]} rotation={[0, 0.06 - 0.16 * fim, 0]} scale={volta * (1 - 0.1 * fim)}><Painel tipo="imovel" k={val} k2={cond} fx={fx} /></group> : null}
        {volta > 0.02 ? <Boneco pos={[-1.5 - 0.25 * fim, 0.03, 0.95]} rot={0.6} escala={1.0 * volta * (1 - 0.98 * fim)} surge={1} gravata acende={0.5} pose={t < c.a_proprietario - 0.4 || (t > c.a_faixa - 0.4 && t < c.a_cabe - 0.5) ? "aponta" : "pe"} /> : null}
        {dono > 0.02 ? <Boneco pos={[1.6, 0.03, 0.7]} rot={-0.7} escala={0.98 * dono} surge={1} acende={0.05 + 0.4 * fx} pose={t < c.a_faixa - 0.3 ? "bracos" : "pe"} /> : null}
        {t > c.a_cabe - 0.9 && fim < 0.98 ? <Boneco pos={[1.55, 0.03, 0.9]} rot={-0.6} escala={prog(t, c.a_cabe - 0.8, 0.3) * (1 - fim)} surge={1} acende={0.2 + 0.6 * prog(t, c.a_cabe - 0.2, 0.3)} pose={t > c.a_cabe - 0.2 ? "bracos" : "pe"} /> : null}
        {fim > 0.02 ? <group position={[-0.9, 0.03, 0]} rotation={[0, 0.16, 0]} scale={0.9 * fim}><Painel tipo="menu" k={0} /></group> : null}
        {fim > 0.02 ? <Boneco pos={[0, 0.03, 1.35]} rot={t < c.d_imovel - 0.3 ? -0.5 : 0.5} escala={0.72 * fim} surge={1} acende={0.15} pose="pe" /> : null}
        <ConeLuz pos={[0, 0.05, 0.3]} alt={6} raio={2.0} p={0.6 * prog(t, 0.1, 0.4)} verde={Math.min(1, 0.7 * fx + 0.6 * vai * viz)} />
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
    { id: "co", pos: T, texto: "PREÇO: CONSULTE", tom: "alerta", p: ate(c.h_consulte - 0.25, c.t_garcom - 0.75) },
    { id: "ga", pos: T, texto: "CHAMAR O GARÇOM?", tom: "neutra", p: ate(c.t_garcom - 0.25, c.t_caro - 0.65) },
    { id: "ca", pos: T, texto: "E SE FOR CARO?", tom: "alerta", p: ate(c.t_caro - 0.35, c.p_fechar - 0.95) },
    { id: "ob", pos: T, texto: "“OBRIGADO, TCHAU”", tom: "neutra", p: ate(c.p_fechar - 0.1, c.p_lado - 0.95) },
    { id: "la", pos: T, texto: "AQUI TEM PREÇO", tom: "acento", p: ate(c.p_lado - 0.45, c.v_valor - 1.1) },
    { id: "sv", pos: T, texto: "ANÚNCIO SEM VALOR", tom: "alerta", p: ate(c.v_valor - 0.25, c.v_dedo - 0.75) },
    { id: "de", pos: T, texto: "UM DEDO: PRÓXIMO", tom: "alerta", p: ate(c.v_dedo - 0.4, c.a_consulta - 1.8) },
    { id: "sc", pos: T, texto: "PREÇO SOB CONSULTA", tom: "alerta", p: ate(c.a_consulta - 0.5, c.a_valor - 0.5) },
    { id: "va", pos: T, texto: "VALOR", tom: "acento", p: ate(c.a_valor - 0.2, c.a_condominio - 0.4) },
    { id: "cd", pos: T, texto: "+ CONDOMÍNIO", tom: "acento", p: ate(c.a_condominio - 0.15, c.a_proprietario - 0.55) },
    { id: "nd", pos: T, texto: "O DONO NÃO DEIXA?", tom: "neutra", p: ate(c.a_proprietario - 0.3, c.a_motivo - 0.85) },
    { id: "mo", pos: T, texto: "PERGUNTE O MOTIVO", tom: "neutra", p: ate(c.a_motivo - 0.6, c.a_faixa - 0.6) },
    { id: "fx", pos: T, texto: "FAIXA: 480 A 500 MIL", tom: "acento", p: ate(c.a_faixa - 0.3, c.a_cabe - 1.1) },
    { id: "cb", pos: T, texto: "JÁ SABE SE CABE", tom: "acento", p: ate(c.a_cabe - 0.8, c.d_preco - 0.8) },
    { id: "f1", pos: [-0.9, 2.65, -0.4], texto: "CARDÁPIO", tom: "alerta", p: ate(c.d_preco - 0.3, c.cta_quer - 0.1) },
    { id: "f2", pos: [0.95, 2.65, -0.4], texto: "IMÓVEL", tom: "alerta", p: ate(c.d_imovel - 0.2, c.cta_quer - 0.1) },
  ];
};
