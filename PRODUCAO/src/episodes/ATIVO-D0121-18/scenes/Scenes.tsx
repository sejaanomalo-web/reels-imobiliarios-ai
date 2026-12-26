import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { C, type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, sp, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0121-18 — "O cartão que nasceu num semáforo" (grade 21/01/2027 · 18h · HISTÓRIA QUE ENSINA · Maquete 3D).
 * Um só mundo: o campo de argila com o semáforo gigante → a discussão em duas línguas → o carrinho parado no sinal → o cartão que todos
 * entendem → travelling até hoje: o semáforo do andamento, com quem resolve e até quando. Sem marca de federação nem rosto real.
 * Fontes: Wikipedia (Ken Aston) e History.com.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const HOJE: V3 = [14, 0, 0];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "memoria", chip: "ORIGEM", titulo: <>O cartão e o <G>semáforo</G></> },
  { de: ini(tl, "copa") + 0.1, atm: "dilema", chip: "COPA DE 1966", titulo: <>Ele <G>não entendeu</G></> },
  { de: ini(tl, "sinal") + 0.1, atm: "memoria", chip: "DEPOIS DO JOGO", titulo: <>A ideia no <G>sinal</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dados", chip: "O QUE MUDOU", titulo: <>Todo mundo <G>vê</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "HOJE", titulo: <>E o seu <G>cliente</G>?</> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "NO SEU AVISO", titulo: <>Dá para ler <G>de longe</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d: number, ay: number): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, ay + 0.46 * d, d], alvo: [x, ay, 0] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0.3, 12.3, 1.25), fov: 40 },
  { t: c.h_semaforo, ...est(0.6, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_copa, ...est(0, 12.3, 1.2), fov: 40, e: ease.inOut },
  { t: c.t_argentino, ...est(-0.3, 11.7, 1.2), fov: 40, e: ease.inOut },
  { t: c.t_discutindo, ...est(-0.1, 12.2, 1.2), fov: 40, e: ease.inOut },
  { t: c.p_arbitros, ...est(0.1, 12.5, 1.2), fov: 40, e: ease.inOut },
  { t: c.p_parou, ...est(0.4, 11.9, 1.25), fov: 40, e: ease.inOut },
  { t: c.p_amarelo, ...est(0.6, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_avisava, ...est(0, 12.4, 1.2), fov: 40, e: ease.inOut },
  { t: c.v_entendesse, ...est(-0.2, 11.9, 1.25), fov: 40, e: ease.inOut },
  { t: c.a_cliente, ...est(HOJE[0], 12.6, 1.2), fov: 40, e: ease.inOut },
  { t: c.a_documento, ...est(HOJE[0], 12.0, 1.2), fov: 40, e: ease.inOut },
  { t: c.a_verde, ...est(HOJE[0], 12.5, 1.25), fov: 40, e: ease.inOut },
  { t: c.a_vermelho, ...est(HOJE[0], 12.0, 1.25), fov: 40, e: ease.inOut },
  { t: c.d_aviso, ...est(HOJE[0], 12.6, 1.2), fov: 40, e: ease.inOut },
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


const PAPEL = "#E9E5DB", ACO = "#7A8390", MESA = "#3A4152";
const Mt: React.FC<{ cor: string; b?: number }> = ({ cor, b = 0 }) => <meshStandardMaterial color={cor} roughness={0.88} emissive={cor} emissiveIntensity={b} />;
const Cb: React.FC<{ p: V3; a: V3; cor: string; b?: number; r?: V3 }> = ({ p, a, cor, b = 0, r = [0, 0, 0] }) => <mesh position={p} rotation={r} castShadow receiveShadow><boxGeometry args={a} /><Mt cor={cor} b={b} /></mesh>;
const Cl: React.FC<{ p: V3; r: number; h: number; cor: string; b?: number; r2?: number }> = ({ p, r, h, cor, b = 0, r2 }) => <mesh position={p} castShadow receiveShadow><cylinderGeometry args={[r2 ?? r, r, h, 32]} /><Mt cor={cor} b={b} /></mesh>;
/** Segundo "vermelho" da fala (o primeiro é o do sinal): 1,68 s depois de "amarelo" na narração congelada. */
const VERM2 = (c: Record<string, number>) => c.p_amarelo + 1.68;
/** Amarelo de argila (material dessaturado, só dentro do objeto). */
const AMB = "#CDB56A";
/** Semáforo (origem no pé). `l` = força do vermelho, do amarelo e do verde. */
export const Semaforo: React.FC<{ l: [number, number, number]; e?: number }> = ({ l, e = 1 }) => <group scale={e}>
  <Cl p={[0, 0.55, 0]} r={0.07} h={1.1} cor={ACO} b={0.12} /><Cb p={[0, 0.04, 0]} a={[0.5, 0.08, 0.5]} cor={ACO} b={0.1} />
  <Cb p={[0, 1.75, 0]} a={[0.62, 1.5, 0.34]} cor={MESA} b={0.12} />
  {([[2.22, C.warn], [1.75, AMB], [1.28, A.hex]] as [number, string][]).map(([y, cor], i) => <group key={y} position={[0, y, 0.18]}><mesh scale={[1, 1, 0.45]}><sphereGeometry args={[0.2, 28, 28]} /><Mt cor={l[i] > 0.5 ? cor : "#22252C"} b={0.08 + 0.75 * l[i]} /></mesh><Cb p={[0, 0.21, 0.08]} a={[0.44, 0.04, 0.2]} cor={MESA} b={0.12} /></group>)}
</group>;
/** Campo com linhas e trave ao fundo. */
export const Campo: React.FC = () => <group><Cb p={[-0.45, 0.03, -0.35]} a={[4.0, 0.05, 2.0]} cor={MESA} b={0.12} />
  {([[-0.45, -1.25, 3.7, 0.05], [-0.45, 0.55, 3.7, 0.05], [-0.45, -0.35, 0.05, 1.8], [-2.3, -0.35, 0.05, 1.8], [1.4, -0.35, 0.05, 1.8]] as number[][]).map(([x, z, a, d], i) => <Cb key={i} p={[x, 0.062, z]} a={[a, 0.02, d]} cor={PAPEL} b={0.3} />)}
  <mesh position={[-0.45, 0.066, -0.35]} rotation={[-Math.PI / 2, 0, 0]}><torusGeometry args={[0.45, 0.025, 10, 48]} /><Mt cor={PAPEL} b={0.3} /></mesh>
  {[-0.95, 0.25].map((z) => <Cl key={z} p={[-2.3, 0.4, z]} r={0.035} h={0.7} cor={PAPEL} b={0.3} />)}<Cb p={[-2.3, 0.75, -0.35]} a={[0.07, 0.07, 1.27]} cor={PAPEL} b={0.3} />
</group>;
const Carro: React.FC = () => <group><Cb p={[0, 0.22, 0]} a={[0.95, 0.24, 0.46]} cor={ACO} b={0.15} /><Cb p={[-0.05, 0.42, 0]} a={[0.52, 0.2, 0.4]} cor={PAPEL} b={0.15} />{[-0.3, 0.3].map((x) => [-0.23, 0.23].map((z) => <group key={`${x}${z}`} position={[x, 0.12, z]} rotation={[Math.PI / 2, 0, 0]}><Cl p={[0, 0, 0]} r={0.12} h={0.07} cor="#22252C" b={0.1} /></group>))}</group>;
/** Balão de fala: `forma` diferente para cada língua. */
const Fala: React.FC<{ p: number; f: "bola" | "cubo" }> = ({ p, f }) => p < 0.02 ? null : <group scale={p}><Cb p={[0, 0, 0]} a={[0.78, 0.42, 0.1]} cor={PAPEL} b={0.32} />{[-0.22, 0, 0.22].map((x) => f === "bola" ? <mesh key={x} position={[x, 0, 0.08]}><sphereGeometry args={[0.07, 16, 16]} /><Mt cor="#22252C" /></mesh> : <Cb key={x} p={[x, 0, 0.08]} a={[0.12, 0.12, 0.08]} cor="#8E2A24" b={0.2} r={[0, 0, 0.785]} />)}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const s = (at: number, d = 0.35) => sp(t, at - d, { damping: 12, stiffness: 170 });
  const X = HOJE[0];
  const mundo = 1 - prog(t, c.a_cliente - 0.95, 0.25), cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const verm2 = VERM2(c);
  // luzes do semáforo do passado
  const giro = (k: number) => t < c.p_parou - 0.6 ? (Math.floor(((t + 0.4) * 1.1) % 3) === k ? 1 : 0) : 0;
  const par = t >= c.p_parou - 0.6 && t < c.p_amarelo - 0.15, am = t >= c.p_amarelo - 0.15 && t < verm2 - 0.1, ve = t >= verm2 - 0.1;
  const luzes: [number, number, number] = [Math.max(giro(0), par || ve ? 1 : 0), Math.max(giro(1), am ? 1 : 0), giro(2)];
  const disc = prog(t, c.t_alemao - 0.5, 0.3) * (1 - prog(t, c.p_arbitros - 0.6, 0.3)), fora = prog(t, c.t_expulso - 0.2, 0.3);
  const cx = -3.2 + 3.35 * prog(t, c.p_arbitros - 0.2, c.p_parou - c.p_arbitros + 0.1, ease.out), carro = prog(t, c.p_arbitros - 0.4, 0.3) * (1 - prog(t, c.v_avisava - 1.0, 0.3));
  const cartao = s(c.v_entendesse - 0.7, 0.35), plateia = s(c.v_avisava - 0.3, 0.4), viu = prog(t, c.v_entendesse - 0.25, 0.4);
  // hoje
  const pais = s(c.a_cliente - 0.4, 0.4), doc = prog(t, c.a_documento - 0.5, 0.3) * (1 - prog(t, c.a_cores - 0.6, 0.3)), sem = s(c.a_cores - 0.1, 0.4);
  const lg = prog(t, c.a_verde - 0.15, 0.15), la = prog(t, c.a_amarelo - 0.15, 0.15), lv = prog(t, c.a_vermelho - 0.15, 0.15), quem = prog(t, c.a_resolve - 1.0, 0.35), longe = prog(t, c.d_aviso - 0.4, 1.4, ease.inOut);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      {mundo > 0.001 ? (
        <group scale={[1, Math.max(0.001, mundo), 1]}>
          <mesh position={[0, 0.0, 0]} receiveShadow><boxGeometry args={[6.0, 0.05, 4.6]} /><Mt cor="#59606E" /></mesh>
          <Campo />
          <Cb p={[0, 0.03, 1.35]} a={[6.0, 0.03, 0.8]} cor="#22252C" b={0.06} />
          <group position={[1.62, 0.04, 0.75]} rotation={[0, -0.25, 0]}><Semaforo l={luzes} e={0.98} /></group>
          {/* juiz (com gravata, para o contraste) e jogador */}
          <group position={[-1.05, 0.05, 0.1]}><Boneco pos={[0, 0, 0]} rot={0.9 - 0.8 * viu} escala={0.92} surge={1} gravata acende={0.18 + 0.3 * viu} pose={cartao > 0.3 ? "bracos" : fora > 0.5 && disc > 0.3 ? "aponta" : "pe"} /></group>
          <group position={[0.25 + 0.04 * Math.sin(t * 9) * disc, 0.05, 0.1]}><Boneco pos={[0, 0, 0]} rot={-0.9} escala={0.92} surge={1} acende={0.12} pose={disc > 0.3 && t > c.t_argentino - 0.2 && t < c.t_expulso ? "bracos" : "pe"} /></group>
          <group position={[-1.05, 1.95, 0.3]}><Fala p={disc} f="bola" /></group><group position={[0.25, 1.95, 0.3]}><Fala p={disc * prog(t, c.t_argentino - 0.3, 0.3)} f="cubo" /></group>
          {/* a plateia no fundo e o cartão no alto */}
          {plateia > 0.02 ? [-2.0, -1.35, -0.7, -0.05, 0.6].map((x, i) => <group key={x} position={[x, 0.05, -1.65]} scale={plateia}><Boneco pos={[0, 0, 0]} rot={(1 - viu) * (i % 2 ? 2.4 : -2.2)} escala={0.72} surge={1} acende={0.1 + 0.35 * viu} pose="pe" /></group>) : null}
          {cartao > 0.02 ? <group position={[-1.05, 2.0, 0.35]} scale={cartao} rotation={[0, 0.12 * Math.sin(t * 2), 0]}><Cb p={[0, 0, 0]} a={[0.42, 0.6, 0.05]} cor={AMB} b={0.75} /></group> : null}
          {carro > 0.02 ? <group position={[cx, 0.04, 1.35]} scale={carro}><Carro /></group> : null}
          <ConeLuz pos={[t < c.t_copa - 0.8 || carro > 0.5 ? 1.3 : -0.4, 0.05, t < c.t_copa - 0.8 || carro > 0.5 ? 0.9 : 0.1]} alt={6} raio={1.6} p={0.6 * prog(t, 0.1, 0.4)} verde={0} />
        </group>
      ) : null}
      {t > c.a_cliente - 1.5 ? (
        <>
          <group scale={[1, Math.max(0.001, cena), 1]}>
            <mesh position={[X, 0.02, 0.2]} receiveShadow><boxGeometry args={[5.4, 0.05, 4.6]} /><Mt cor="#59606E" /></mesh>
            <group position={[X, 0.04, 0]} scale={[1, Math.max(0.001, pais), 1]}>
              <group position={[-1.3, 0, 0.55]}><Boneco pos={[0, 0, 0]} rot={0.7} escala={0.98} surge={1} gravata acende={0.2 + 0.25 * lg} pose={sem > 0.4 || doc > 0.4 ? "aponta" : "pe"} /></group>
              <group position={[1.3 + 0.15 * longe, 0, 0.55 - 1.5 * longe]}><Boneco pos={[0, 0, 0]} rot={-0.7} escala={0.94} surge={1} acende={0.15 + 0.35 * longe} pose={longe > 0.6 ? "bracos" : "pe"} /></group>
              {/* ele diz uma coisa, o cliente entende outra */}
              {doc > 0.02 ? <><group position={[-0.72, 1.75, 0.7]} scale={doc}><Cb p={[0, 0, 0]} a={[0.62, 0.8, 0.07]} cor={PAPEL} b={0.32} />{[0.22, 0.06, -0.1].map((y) => <Cb key={y} p={[0, y, 0.05]} a={[0.42, 0.05, 0.03]} cor={ACO} b={0.1} />)}<Cb p={[0.06, -0.24, 0.07]} a={[0.36, 0.12, 0.05]} cor={C.warn} b={0.4} /></group>
                <group position={[0.85, 1.75, 0.7]} scale={doc * prog(t, c.a_documento + 0.7, 0.3)}><Cb p={[0, 0, 0]} a={[0.7, 0.62, 0.07]} cor={PAPEL} b={0.32} /><Cb p={[-0.12, -0.05, 0.07]} a={[0.1, 0.26, 0.05]} cor={A.hex} b={0.5} r={[0, 0, 0.785]} /><Cb p={[0.08, 0.03, 0.07]} a={[0.1, 0.44, 0.05]} cor={A.hex} b={0.5} r={[0, 0, -0.785]} /></group></> : null}
              {/* o semáforo do andamento */}
              {sem > 0.02 ? <group position={[0, 0, 0.1]} scale={sem}><Semaforo l={[lv, la, lg]} e={1.02} /></group> : null}
              {quem > 0.02 ? [2.27, 1.79, 1.31].map((y, i) => <group key={y} position={[0.72, y, 0.25]} scale={Math.min(1, Math.max(0.001, quem * 1.6 - i * 0.25))}><Cb p={[0, 0, 0]} a={[0.62, 0.32, 0.06]} cor={PAPEL} b={0.32} /><mesh position={[-0.17, 0.0, 0.06]}><sphereGeometry args={[0.07, 16, 16]} /><Mt cor="#22252C" /></mesh><Cb p={[0.1, 0.05, 0.05]} a={[0.26, 0.05, 0.03]} cor={ACO} b={0.1} /><Cb p={[0.06, -0.06, 0.05]} a={[0.18, 0.05, 0.03]} cor={ACO} b={0.1} /></group>) : null}
            </group>
          </group>
          <ConeLuz pos={[X, 0.1, 0.3]} alt={6} raio={1.5} p={0.6 * prog(t, c.a_cliente - 0.4, 0.4) * cena} verde={Math.max(lg * (1 - la), longe)} />
        </>
      ) : null}
      <ModulosSistema t={t} tl={tl} segPergunta="s7" segComente="s7" base={CTA_BASE} />
      <ConeLuz pos={CTA_BASE} alt={6.5} raio={2.6} p={prog(t, c.cta_quer + 0.3, 0.8)} verde={prog(t, c.cta_comment, 0.6)} />
    </>
  );
};

export const holofote = (t: number, c: Record<string, number>, _tl: Timeline) => {
  if (t >= c.cta_quer) return { pos: [CTA_BASE[0] + 0.4, 7.5, CTA_BASE[2] + 2.4] as V3, alvo: CTA_BASE, intensidade: prog(t, c.cta_quer + 0.3, 0.8) };
  if (t >= c.a_cliente - 1.2) return { pos: [HOJE[0], 8, 5] as V3, alvo: HOJE, intensidade: 0.5 * prog(t, c.a_cliente - 1.2, 0.6) };
  return { pos: [0.6, 8, 6] as V3, alvo: [0, 0.8, 0] as V3, intensidade: 0.65 * prog(t, 0.0, 0.4) * (1 - prog(t, c.a_cliente - 1.6, 0.35)) };
};

export const placas = (t: number, c: Record<string, number>, _tl: Timeline): PlacaDef[] => {
  const ate = (de: number, fim: number) => prog(t, de, 0.35) * (1 - prog(t, fim, 0.3));
  const X = HOJE[0]; const T: V3 = [0, 2.95, -0.4], U: V3 = [X, 2.95, -0.4]; const v2 = VERM2(c);
  return [
    { id: "ca", pos: T, texto: "CARTÃO AMARELO", tom: "neutra", p: ate(0.1, c.h_semaforo - 0.5) },
    { id: "se", pos: T, texto: "NASCEU AQUI", tom: "acento", p: ate(c.h_semaforo - 0.2, c.t_copa - 0.6) },
    { id: "al", pos: T, texto: "JUIZ ALEMÃO", tom: "neutra", p: ate(c.t_alemao - 0.5, c.t_argentino - 0.55) },
    { id: "ar", pos: T, texto: "JOGADOR ARGENTINO", tom: "neutra", p: ate(c.t_argentino - 0.2, c.t_expulso - 0.4) },
    { id: "ex", pos: T, texto: "EXPULSO", tom: "alerta", p: ate(c.t_expulso - 0.1, c.t_discutindo - 1.3) },
    { id: "di", pos: T, texto: "E NÃO SAIU", tom: "alerta", p: ate(c.t_discutindo - 0.95, c.p_arbitros - 0.9) },
    { id: "ke", pos: T, texto: "KEN ASTON", tom: "neutra", p: ate(c.p_arbitros - 0.5, c.p_parou - 0.2) },
    { id: "pa", pos: T, texto: "PAROU NO SINAL", tom: "neutra", p: ate(c.p_parou + 0.15, c.p_amarelo - 0.5) },
    { id: "am", pos: T, texto: "AMARELO: CALMA", tom: "neutra", p: ate(c.p_amarelo - 0.15, v2 - 0.4) },
    { id: "ve", pos: T, texto: "VERMELHO: SAIU", tom: "alerta", p: ate(v2 - 0.05, c.v_avisava - 1.0) },
    { id: "av", pos: T, texto: "AVISO JÁ EXISTIA", tom: "neutra", p: ate(c.v_avisava - 0.4, c.v_entendesse - 1.4) },
    { id: "en", pos: T, texto: "FALTAVA ENTENDER", tom: "acento", p: ate(c.v_entendesse - 1.0, c.a_cliente - 1.2) },
    { id: "fa", pos: U, texto: "“FALTA UM DOCUMENTO”", tom: "alerta", p: ate(c.a_documento - 0.5, c.a_documento + 0.75) },
    { id: "ok", pos: U, texto: "ELE OUVIU “TUDO CERTO”", tom: "neutra", p: ate(c.a_documento + 1.1, c.a_cores - 0.9) },
    { id: "tc", pos: U, texto: "TRÊS CORES", tom: "acento", p: ate(c.a_cores - 0.45, c.a_verde - 0.35) },
    { id: "v1", pos: U, texto: "VERDE: PRONTO", tom: "acento", p: ate(c.a_verde + 0.0, c.a_amarelo - 0.45) },
    { id: "v2", pos: U, texto: "AMARELO: FALTA ALGO", tom: "neutra", p: ate(c.a_amarelo - 0.1, c.a_vermelho - 0.45) },
    { id: "v3", pos: U, texto: "VERMELHO: PAROU", tom: "alerta", p: ate(c.a_vermelho - 0.1, c.a_resolve - 1.4) },
    { id: "qu", pos: U, texto: "QUEM E ATÉ QUANDO", tom: "acento", p: ate(c.a_resolve - 1.0, c.d_aviso - 0.6) },
    { id: "lo", pos: U, texto: "AVISO BOM", tom: "acento", p: ate(c.d_aviso - 0.2, c.cta_quer - 0.2) },
  ];
};
