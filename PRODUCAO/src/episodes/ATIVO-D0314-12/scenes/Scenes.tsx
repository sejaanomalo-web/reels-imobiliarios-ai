import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, Casa, ConeLuz, Instituicao, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0314-12 — "E se o dono perdeu a escritura?" (grade 14/03/2027 · 12h · E SE…? · Maquete 3D).
 * Gaveta vazia → casa ligada ao cartório → livro que guarda e certidão → casa ainda no nome antigo → matrícula na captação → nome conferido, segue ou para → busca na rede de cartórios → folha entrando no registro → advogado → papel volta, registro não.
 * Hipótese ilustrativa. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>Cadê a <G>escritura?</G></> },
  { de: ini(tl, "calma") + 0.1, atm: "explicacao", chip: "CALMA", titulo: <>Quem prova é o <G>registro</G></> },
  { de: ini(tl, "livro") + 0.1, atm: "solucao", chip: "NO CARTÓRIO", titulo: <>O livro <G>guarda</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "tensao", chip: "O SUSTO", titulo: <>Nunca <G>registrou?</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "NA CAPTAÇÃO", titulo: <>Peça a <G>matrícula</G></> },
  { de: c.a_nome - 1.0, atm: "neutra", chip: "LEIA", titulo: <>De quem <G>é?</G></> },
  { de: c.a_busca - 2.5, atm: "explicacao", chip: "SEM PISTA", titulo: <>Busca pelo <G>CPF</G></> },
  { de: c.a_registrar - 2.2, atm: "solucao", chip: "FALTA UM PASSO", titulo: <>Leve ao <G>registro</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "dilema", chip: "NO FIM", titulo: <>Papel ou <G>registro?</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d: number, ay: number): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, ay + 0.46 * d, d], alvo: [x, ay, 0] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 11.7, 1.3), fov: 40 },
  { t: c.h_venda, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_perdi, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_dono, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_gaveta, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_registro, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_livro, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_certidao, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_descobre, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_antigo, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_captacao, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_matricula, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_nome, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_seguir, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_outra, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_busca, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_registrar, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_advogado, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_perdido, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_existe, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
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
const AL = DS.cor.alerta.hex;
/** Cômoda de três gavetas (1,5 × 1,45): `ab` 0–1 abre a de cima, que está vazia. */
export const Cmd: React.FC<{ ab: number }> = ({ ab }) => <group><Cb p={[0, 0.72, 0]} a={[1.5, 1.4, 0.8]} cor="#8E9096" b={0.3} /><Cb p={[0, 1.45, 0]} a={[1.62, 0.09, 0.92]} cor="#C9CDD4" b={0.4} />{[0.28, 0.7].map((y) => <group key={y}><Cb p={[0, y, 0.42]} a={[1.32, 0.34, 0.06]} cor="#C9CDD4" b={0.4} /><Cb p={[0, y, 0.48]} a={[0.3, 0.06, 0.06]} cor="#59606E" b={0.2} /></group>)}<group position={[0, 1.12, 0.42 + 0.62 * ab]}><Cb p={[0, 0, 0]} a={[1.32, 0.34, 0.06]} cor={PAPEL} b={0.5} /><Cb p={[0, 0, 0.06]} a={[0.3, 0.06, 0.06]} cor="#59606E" b={0.2} />{ab > 0.05 ? <><Cb p={[0, -0.14, -0.34 * ab]} a={[1.24, 0.04, 0.64 * ab]} cor="#59606E" b={0.1} /><Cb p={[-0.63, 0, -0.34 * ab]} a={[0.05, 0.3, 0.64 * ab]} cor="#C9CDD4" b={0.3} /><Cb p={[0.63, 0, -0.34 * ab]} a={[0.05, 0.3, 0.64 * ab]} cor="#C9CDD4" b={0.3} /></> : null}</group></group>;
/** Contorno do papel que falta (0,7 × 0,9). */
const Vaz: React.FC<{ cor?: string }> = ({ cor = AL }) => <group>{[[0, 0.45, 0.7, 0.06], [0, -0.45, 0.7, 0.06], [-0.35, 0, 0.06, 0.96], [0.35, 0, 0.06, 0.96]].map(([x, y, a, b], i) => <Cb key={i} p={[x, y, 0]} a={[a, b, 0.06]} cor={cor} b={0.95} />)}</group>;
/** Folha em pé (0,85 × 1,15): `k` cor do cabeçalho; `nm` 0–1 acende a linha do nome; `se` selo. */
export const Flh: React.FC<{ k?: string; nm?: number; nc?: string; se?: boolean }> = ({ k = "#8E9096", nm = 0, nc = A.hex, se }) => <group><Cb p={[0, 0.6, 0]} a={[0.85, 1.15, 0.06]} cor={PAPEL} b={0.55} /><Cb p={[0, 1.06, 0.04]} a={[0.85, 0.22, 0.03]} cor={k} b={k === "#8E9096" ? 0.2 : 0.9} /><Cb p={[0, 0.8, 0.04]} a={[0.66, 0.05 + 0.09 * nm, 0.02 + 0.02 * nm]} cor={nm > 0.4 ? nc : "#8E9096"} b={0.2 + 0.7 * nm} />{[0.62, 0.48, 0.34].map((y) => <Cb key={y} p={[0, y, 0.04]} a={[0.62, 0.05, 0.02]} cor="#8E9096" b={0.2} />)}{se ? <mesh position={[0.24, 0.17, 0.06]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.12, 0.12, 0.05, 24]} /><Mt cor={A.hex} b={1} /></mesh> : null}</group>;
/** Livro do cartório aberto (2,3 × 1,5), inclinado para a câmera: `ac` 0–1 acende uma linha; `va` deixa um vão. */
export const Lvr: React.FC<{ ac?: number; va?: number }> = ({ ac = 0, va = 0 }) => <group position={[0, 0.5, 0]} rotation={[0.85, 0, 0]}><Cb p={[0, -0.08, 0]} a={[2.4, 0.08, 1.6]} cor="#59606E" b={0.2} />{[-1, 1].map((l) => <group key={l} position={[l * 0.58, 0, 0]} rotation={[0, 0, l * -0.05]}><Cb p={[0, 0.02, 0]} a={[1.1, 0.12, 1.45]} cor={PAPEL} b={0.5} />{[-0.5, -0.28, -0.06, 0.16, 0.38].map((z, i) => <Cb key={z} p={[0, 0.09, z]} a={[0.86, 0.02, 0.07]} cor={l > 0 && i === 2 && va > 0.4 ? AL : l > 0 && i === 2 && ac > 0.4 ? A.hex : "#8E9096"} b={l > 0 && i === 2 && (ac > 0.4 || va > 0.4) ? 1 : 0.2} />)}</group>)}</group>;
/** Contas de luz entre dois pontos no chão. */
const Fio: React.FC<{ x0: number; x1: number; z: number; on: number; t: number }> = ({ x0, x1, z, on, t }) => <group>{Array.from({ length: 7 }, (_, i) => { const k = (t * 0.18 + i / 7) % 1; return <mesh key={i} position={[x0 + (x1 - x0) * k, 0.2, z]}><sphereGeometry args={[0.07, 14, 10]} /><Mt cor={on > 0.5 ? A.hex : "#8E9096"} b={0.3 + 0.7 * on} /></mesh>; })}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iC = ini(tl, "calma") - 0.05, iL = ini(tl, "livro") - 0.05, iV = ini(tl, "virada") - 0.05, iA = ini(tl, "acao") - 0.05, iN = c.a_nome - 1.05, iB = c.a_busca - 2.55, iR = c.a_registrar - 2.25, iF = ini(tl, "desfecho") - 0.05;
  const pula = (k: number) => prog(t, k - 0.35, 0.35, ease.out);
  const entra = prog(t, c.a_registrar - 0.6, 1.0, ease.inOut);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0]} a={[4.0, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {t < iC ? <>
          <group position={[-0.85, 0.08, -0.25]} rotation={[0, 0.25, 0]} scale={0.95}><Cmd ab={prog(t, 0.2, 1.2, ease.out)} /></group>
          <Casa pos={[1.2, 0.08, -0.65]} escala={0.95} surge={1} acende={0.3 + 0.4 * pula(c.h_venda)} mat="argila" duasAguas />
          <Boneco pos={[0.55, 0.08, 0.6]} rot={-0.5} escala={1.0} surge={1} gravata={false} acende={0.5} mat="argila" pose={t > c.h_perdi - 0.3 ? "bracos" : "pe"} />
          {pula(c.h_perdi) > 0.03 ? <group position={[-0.6, 2.05 + 0.05 * Math.sin(t * 2), 0.1]} scale={0.75 * pula(c.h_perdi)}><Vaz /></group> : null}
        </> : null}
        {t > iC && t < iL ? <>
          <Casa pos={[-1.2, 0.08, -0.45]} escala={0.95} surge={1} acende={0.2 + 0.6 * pula(c.t_dono)} mat="argila" duasAguas />
          <Instituicao pos={[0.95, 0.08, -0.45]} escala={0.85} surge={1} acende={0.15 + 0.8 * pula(c.t_registro)} />
          <Fio x0={-1.2} x1={1.0} z={0.65} on={pula(c.t_registro)} t={t} />
          {t < c.t_registro - 0.2 ? <group position={[-0.1, 0.08, 0.75]} scale={0.7}><Flh k={pula(c.t_gaveta) > 0.5 ? AL : "#8E9096"} /></group> : null}
        </> : null}
        {t > iL && t < iV ? <>
          <group position={[-0.55 * pula(c.p_certidao), 0.1, 0]} scale={1.15}><Lvr ac={pula(c.p_livro)} /></group>
          {pula(c.p_certidao) > 0.03 ? <group position={[1.4, 0.08, 0.35]} scale={1.05 * pula(c.p_certidao)}><Flh k={A.hex} se /></group> : null}
        </> : null}
        {t > iV && t < iA ? <>
          <Casa pos={[0.55, 0.08, -0.55]} escala={1.15} surge={1} acende={0.35} mat="argila" duasAguas />
          <Boneco pos={[-1.35, 0.08, 0.25]} rot={0.4} escala={1.05} surge={1} gravata={false} acende={0.5} mat="argila" pose={t > c.v_descobre - 0.3 ? "bracos" : "pe"} />
          <group position={[-0.65, 0.08, 0.6]} scale={0.75}><Flh k={pula(c.v_descobre) > 0.5 ? AL : A.hex} /></group>
          {pula(c.v_antigo - 0.9) > 0.03 ? <><Boneco pos={[1.5, 0.08, 0.55]} rot={-0.4} escala={1.05 * pula(c.v_antigo - 0.9)} surge={1} gravata={false} acende={0.3} mat="grafite" /><Cb p={[0.62, 0.62, 0.35]} a={[0.85 * pula(c.v_antigo - 0.9), 0.32, 0.06]} cor={AL} b={0.9} /></> : null}
        </> : null}
        {t > iA && t < iN ? <>
          <Instituicao pos={[-0.85, 0.08, -0.55]} escala={0.8} surge={1} acende={0.2 + 0.6 * pula(c.a_matricula)} />
          <Boneco pos={[0.35, 0.08, 0.55]} rot={0.4} escala={1.0} surge={1} acende={0.7} mat="aceso" pose="aponta" />
          <group position={[1.3, 0.08, 0.05]} scale={1.2}><Flh k={pula(c.a_matricula) > 0.5 ? A.hex : "#8E9096"} /></group>
        </> : null}
        {t > iN && t < iB ? <>
          <group position={[-0.95, 0.08, -0.1]} scale={1.5}><Flh k="#C9CDD4" nm={pula(c.a_nome)} nc={pula(c.a_outra) > 0.5 ? AL : A.hex} /></group>
          {([[0.55, c.a_seguir, A.hex], [1.45, c.a_outra, AL]] as [number, number, string][]).map(([x, k, cor], i) => { const v = pula(k - 0.4); return <group key={x} position={[x, 0.08, 0.2]}><Cb p={[0, 0.5, 0]} a={[0.78, 1.0, 0.12]} cor={v > 0.4 ? cor : "#8E9096"} b={0.15 + 0.7 * v} />{i ? <Cb p={[0, 0.5, 0.08]} a={[0.5, 0.14, 0.06]} cor={PAPEL} b={0.8} /> : <><group position={[-0.14, 0.42, 0.08]} rotation={[0, 0, 0.8]}><Cb p={[0, 0, 0]} a={[0.1, 0.26, 0.06]} cor={PAPEL} b={0.8} /></group><group position={[0.08, 0.52, 0.08]} rotation={[0, 0, -0.65]}><Cb p={[0, 0, 0]} a={[0.1, 0.48, 0.06]} cor={PAPEL} b={0.8} /></group></>}</group>; })}
        </> : null}
        {t > iB && t < iR ? <>
          {([[-1.35, -0.7], [0, -0.8], [1.35, -0.7], [-0.75, 0.35], [0.9, 0.35]] as [number, number][]).map(([x, z], i) => <Instituicao key={x} pos={[x, 0.08, z]} escala={0.4 + (i === 4 ? 0.12 * pula(c.a_busca + 0.4) : 0)} surge={1} acende={i === 4 ? 0.1 + 0.9 * pula(c.a_busca + 0.4) : 0.1 + 0.25 * Math.max(0, Math.sin(t * 3 - i))} />)}
          <group position={[0, 0.12, 1.05]}><Cb p={[0, 0.2, 0]} a={[1.3, 0.36, 0.1]} cor={PAPEL} b={0.55} />{[0, 1, 2, 3, 4].map((i) => <Cb key={i} p={[-0.48 + i * 0.24, 0.2, 0.07]} a={[0.15, 0.17, 0.03]} cor={t > iB + 0.6 + i * 0.35 ? A.hex : "#8E9096"} b={t > iB + 0.6 + i * 0.35 ? 0.9 : 0.2} />)}</group>
        </> : null}
        {t > iR && t < iF ? <>
          <Instituicao pos={[0.65, 0.08, -0.55]} escala={1.0} surge={1} acende={0.2 + 0.7 * entra} />
          <Boneco pos={[-1.35, 0.08, 0.35]} rot={0.6} escala={1.0} surge={1} gravata={false} acende={0.5} mat="argila" pose="aponta" />
          <group position={[-0.7 + 1.35 * entra, 0.08, 0.65 - 0.2 * entra]} scale={0.85}><Flh k={A.hex} se /></group>
          {pula(c.a_advogado) > 0.03 ? <Boneco pos={[1.55, 0.08, 0.65]} rot={-0.6} escala={1.05 * pula(c.a_advogado)} surge={1} acende={0.5} mat="grafite" /> : null}
        </> : null}
        {t > iF ? <>
          <group position={[-1.25, 0.08, 0.05]} scale={1.2 * Math.max(0.02, pula(c.d_perdido + 0.2))}><Flh k={A.hex} se /></group>
          <group position={[0.7, 0.1, 0]} scale={0.95}><Lvr va={pula(c.d_existe)} /></group>
        </> : null}
        <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.8} p={0.5} verde={(t > iL && t < iV) || (t > iR && t < iF) ? 0.5 : 0} />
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
  const T: V3 = [0.0, 2.75, -0.4];
  return [
    { id: "a1", pos: T, texto: "NO DIA DA VENDA", tom: "neutra", p: ate(0.2, c.h_perdi - 0.75) },
    { id: "a2", pos: T, texto: "PERDI A ESCRITURA", tom: "alerta", p: ate(c.h_perdi - 0.3, c.t_dono - 2.3) },
    { id: "b1", pos: T, texto: "A CASA TEM DONO", tom: "acento", p: ate(c.t_dono - 0.3, c.t_gaveta - 0.9) },
    { id: "b2", pos: T, texto: "NÃO É O DA GAVETA", tom: "neutra", p: ate(c.t_gaveta - 0.4, c.t_registro - 0.25) },
    { id: "b3", pos: T, texto: "É O DO CARTÓRIO", tom: "acento", p: ate(c.t_registro + 0.2, c.p_livro - 2.3) },
    { id: "p1", pos: T, texto: "TUDO ESTÁ NO LIVRO", tom: "neutra", p: ate(c.p_livro - 0.8, c.p_certidao - 0.7) },
    { id: "p2", pos: T, texto: "A CERTIDÃO VALE IGUAL", tom: "acento", p: ate(c.p_certidao - 0.2, c.v_descobre - 2.6) },
    { id: "v1", pos: T, texto: "ELE TEM O PAPEL", tom: "neutra", p: ate(c.v_descobre - 1.6, c.v_descobre - 0.6) },
    { id: "v2", pos: T, texto: "MAS NÃO REGISTROU", tom: "alerta", p: ate(c.v_descobre - 0.1, c.v_antigo - 1.5) },
    { id: "v3", pos: T, texto: "CONTINUA NO NOME ANTIGO", tom: "alerta", p: ate(c.v_antigo - 1.0, c.a_captacao - 1.7) },
    { id: "d1", pos: T, texto: "NÃO ESPERE A VENDA", tom: "neutra", p: ate(c.a_captacao - 1.1, c.a_matricula - 0.4) },
    { id: "d2", pos: T, texto: "NO REGISTRO DE IMÓVEIS", tom: "acento", p: ate(c.a_matricula + 0.1, c.a_nome - 1.15) },
    { id: "d3", pos: T, texto: "O NOME DELE?", tom: "neutra", p: ate(c.a_nome - 0.4, c.a_seguir - 0.75) },
    { id: "d4", pos: T, texto: "PODE SEGUIR", tom: "acento", p: ate(c.a_seguir - 0.3, c.a_outra - 0.35) },
    { id: "d5", pos: T, texto: "PARE E PROCURE", tom: "alerta", p: ate(c.a_outra + 0.1, c.a_busca - 2.65) },
    { id: "d6", pos: T, texto: "NÃO LEMBRA QUAL?", tom: "neutra", p: ate(c.a_busca - 2.1, c.a_busca - 0.8) },
    { id: "d7", pos: T, texto: "ACHA ONDE FOI FEITA", tom: "acento", p: ate(c.a_busca - 0.3, c.a_registrar - 2.35) },
    { id: "d8", pos: T, texto: "CERTIDÃO NA MÃO", tom: "neutra", p: ate(c.a_registrar - 1.8, c.a_registrar - 0.6) },
    { id: "d9", pos: T, texto: "AGORA, SIM", tom: "acento", p: ate(c.a_registrar - 0.1, c.a_advogado - 0.75) },
    { id: "da", pos: T, texto: "CHAME UM ADVOGADO", tom: "neutra", p: ate(c.a_advogado - 0.3, c.d_perdido - 0.6) },
    { id: "e1", pos: T, texto: "O PAPEL VOLTA", tom: "acento", p: ate(c.d_perdido - 0.1, c.d_existe - 1.5) },
    { id: "e2", pos: T, texto: "REGISTRO, SÓ SE EXISTIR", tom: "alerta", p: ate(c.d_existe - 0.9, c.cta_quer - 0.1) },
  ];
};
