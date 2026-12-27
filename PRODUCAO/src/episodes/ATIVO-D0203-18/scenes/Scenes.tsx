import React from "react";
import { C, DS, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A } from "../../NOV26/kit";
import { LINHA, Prancha, TRACO, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0203-18 — "A ilha que só existia no mapa" (grade 03/02/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: a carta com a ilha e o navio; um mapa copia o outro; 1.400 metros de fundo; a ilha some.
 * Folha 2 (mergulho): o anúncio copiado de outro; três números conferidos na origem. Mapas ilustrativos; fontes na Parte A do roteiro.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */
const Tr: React.FC<{ d: string; p: number; cor?: string; w?: number; fill?: string }> = ({ d, p, cor = LINHA, w = TRACO + 2, fill = "none" }) => p < 0.01 ? null : <path d={d} pathLength={1} strokeDasharray={p > 0.99 ? undefined : `${p} 1.01`} stroke={cor} strokeWidth={w} fill={p > 0.6 ? fill : "none"} strokeLinecap="round" strokeLinejoin="round" />;

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Carta náutica (w × h, canto em 0) com a ilha comprida; `ilha` é a presença, `trac` deixa só o contorno. */
export const Carta: React.FC<{ w: number; h: number; p?: number; ilha?: number; trac?: number; cor?: string }> = ({ w, h, p = 1, ilha = 1, trac = 0, cor = C.text }) => <g><Tr d={`M0 0 H${w} V${h} H0 Z`} p={p} cor={cor} w={11} fill={ESC} /><g opacity={0.5 * p} {...LJ} stroke={C.muted} strokeWidth={4}>{[1, 2, 3].map((i) => <path key={i} d={`M${w * i / 4} 0 V${h} M0 ${h * i / 4} H${w}`} />)}</g><g transform={`translate(${w / 2} ${h / 2}) scale(${h / 520})`}><path d="M-36 -190 Q26 -206 46 -130 Q70 -60 40 0 Q74 70 44 150 Q20 210 -30 186 Q-66 140 -44 70 Q-76 10 -48 -60 Q-70 -140 -36 -190 Z" {...LJ} stroke={trac > 0.5 ? C.warn : A.hex} strokeWidth={13} strokeDasharray={trac > 0.5 ? "22 20" : undefined} fill={trac > 0.5 ? "none" : DS.cor.acento.deep} opacity={ilha} /></g></g>;
/** Navio de pesquisa (base em 0, 260 de largura). */
export const Navio: React.FC<{ cor?: string }> = ({ cor = C.text }) => <g {...LJ} stroke={cor} strokeWidth={11}><path d="M-150 -44 H150 L112 14 H-116 Z" fill={ESC} /><path d="M-96 -44 V-96 H30 V-44 M-60 -96 V-134 H-6 V-96 M80 -44 V-120 L120 -72" fill={ESC} /></g>;
/** Anúncio copiado (300 × 300, centro em 0) com a metragem. */
export const Anu: React.FC<{ n: string; cor?: string; s?: number }> = ({ n, cor = C.text, s = 1 }) => <g transform={`scale(${s})`}><rect x={-150} y={-160} width={300} height={320} rx={20} fill={ESC} stroke={cor} strokeWidth={10} /><path d="M-90 20 V-60 L0 -124 L90 -60 V20 Z M-24 20 V-30 H24 V20" {...LJ} stroke={cor} strokeWidth={9} /><Tt x={0} y={112} s={76} cor={cor}>{n}</Tt></g>;

/* ------------------------------------------------ 1 · a ilha ------------------------------------------------ */
export const Ilha: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const mg = prog(t, c.v_ilha - 0.5, 0.6, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, c.v_ilha - 0.95, 0.25);
  const ab = 1 - prog(t, c.t_sandy - 0.6, 0.3), car = prog(t, c.t_sandy - 0.3, 0.35) * (1 - prog(t, c.t_cem - 1.2, 0.3)), cop = prog(t, c.t_cem - 0.9, 0.35) * (1 - prog(t, c.p_2012 - 0.8, 0.3)), nav = prog(t, c.p_2012 - 0.5, 0.35) * (1 - prog(t, c.p_sumiu - 1.3, 0.3)), som = prog(t, c.p_sumiu - 1.0, 0.35);
  const some = prog(t, c.h_agua - 0.6, 0.4), nx = 250 + 150 * prog(t, 0.2, 2.6, ease.inOut), fundo = prog(t, c.p_2012 + 1.6, c.p_profundidade - c.p_2012 - 1.8, ease.linear);
  const onda = (y: number, x0: number, k: number) => `M${x0} ${y + 6 * Math.sin(t * 2 + y)}` + " q28 -20 56 0 t56 0".repeat(k);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.05 }, { t: c.h_ilha, s: 1.0, e: ease.inOut }, { t: c.h_agua, s: 1.02, e: ease.inOut }, { t: c.t_sandy, s: 1.0, e: ease.inOut }, { t: c.t_manhattan, s: 1.02, e: ease.inOut }, { t: c.t_cem, s: 1.0, e: ease.inOut }, { t: c.t_copiava, s: 1.02, e: ease.inOut }, { t: c.p_2012, s: 1.0, e: ease.inOut }, { t: c.p_profundidade, s: 1.02, e: ease.inOut }, { t: c.p_sumiu, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {ab > 0.01 ? <g opacity={ab}><g transform="translate(110 90)"><Carta w={860} h={640} p={prog(t, -0.4, 0.6)} ilha={1 - some} /></g><g transform={`translate(${nx} 440) scale(0.86)`}><Navio cor={A.hex} /></g><g opacity={some} {...LJ} stroke={C.text} strokeWidth={10}><path d={onda(330, 600, 2)} /><path d={onda(410, 640, 2)} /><path d={onda(490, 600, 2)} /></g></g> : null}
            {car > 0.01 ? <g opacity={car}><g transform="translate(110 90)"><Carta w={440} h={640} /></g><Tt x={775} y={230} s={62}>ilha Sandy</Tt><Tt x={775} y={296} s={46} cor={C.muted}>Pacífico</Tt><g opacity={prog(t, c.t_manhattan - 0.3, 0.25)}><rect x={590} y={400} width={370} height={230} rx={24} fill={DS.cor.acento.deep} stroke={A.hex} strokeWidth={10} /><Tt x={775} y={492} s={58}>maior que</Tt><Tt x={775} y={574} s={66} cor={A.hex}>Manhattan</Tt></g></g> : null}
            {cop > 0.01 ? <g opacity={cop}>{[0, 1, 2].map((i) => { const k = i === 0 ? 1 : prog(t, c.t_copiava - 0.9 + i * 0.45, 0.3, ease.out); return <g key={i} opacity={Math.max(0.16, k)} transform={`translate(${100 + i * 310 - 60 * (1 - k)} 190)`}><Carta w={260} h={360} />{i < 2 ? <path d="M268 180 H304 M290 164 L306 180 L290 196" {...LJ} stroke={A.hex} strokeWidth={11} opacity={prog(t, c.t_copiava - 0.5 + i * 0.45, 0.2)} /> : null}</g>; })}<Tt x={540} y={690} s={84} cor={A.hex} o={prog(t, c.t_cem - 0.3, 0.25)}>+ de 100 anos</Tt></g> : null}
            {nav > 0.01 ? <g opacity={nav}><rect x={90} y={250} width={900} height={440} fill="#3A4A60" opacity={0.5} /><path d={`M90 250${" q28 -18 56 0 t56 0".repeat(8)}`} {...LJ} stroke={C.text} strokeWidth={9} /><g transform="translate(430 236)"><Navio /></g><path d="M90 690 Q260 660 430 690 T760 684 T990 692" {...LJ} stroke={C.muted} strokeWidth={12} /><path d={`M430 262 V${262 + 412 * fundo}`} stroke={A.hex} strokeWidth={14} strokeDasharray="26 18" /><Tt x={200} y={186} s={64} cor={A.hex} o={prog(t, c.p_2012 - 0.2, 0.2)}>2012</Tt><g opacity={prog(t, c.p_profundidade - 1.1, 0.25)}><Tt x={730} y={460} s={104} cor={A.hex}>1.400 m</Tt><Tt x={730} y={532} s={52}>de água</Tt></g></g> : null}
            {som > 0.01 ? <g opacity={som}><g transform="translate(250 90)"><Carta w={580} h={560} trac={1} ilha={1 - 0.75 * prog(t, c.p_sumiu - 0.2, 0.5)} /></g><Tt x={540} y={752} s={66} cor={C.warn} o={prog(t, c.p_sumiu - 0.3, 0.2)}>apagada do mapa</Tt></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={C.warn} strokeWidth={9} /><Tt x={540} y={688} s={58} cor={C.text}>seu anúncio</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, c.t_sandy - 0.6, 0.2))} size={58}>ESTAVA <G>NO MAPA</G></TituloFolha>
      <TituloFolha p={prog(t, c.t_sandy - 0.3, 0.3) * (1 - prog(t, c.t_cem - 1.2, 0.2))} size={58}>NO DESENHO, <G>ENORME</G></TituloFolha>
      <TituloFolha p={prog(t, c.t_cem - 0.9, 0.3) * (1 - prog(t, c.p_2012 - 0.8, 0.2))} size={58}>UM MAPA <G>COPIAVA</G></TituloFolha>
      <TituloFolha p={prog(t, c.p_2012 - 0.5, 0.3) * (1 - prog(t, c.p_sumiu - 1.3, 0.2))} size={58}>FORAM <G>CONFERIR</G></TituloFolha>
      <TituloFolha p={prog(t, c.p_sumiu - 1.0, 0.3) * (1 - prog(t, c.v_ilha - 0.9, 0.2))} size={58}>DIAS DEPOIS, <G>SUMIU</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · a cópia no anúncio ------------------------------------------------ */
export const Origem: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_ilha - 0.1, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const cad = 1 - prog(t, c.a_tres - 0.9, 0.3), fic = prog(t, c.a_tres - 0.55, 0.3) * (1 - prog(t, c.d_rapido - 1.0, 0.25)), pf = prog(t, c.d_rapido - 0.7, 0.35), erro = prog(t, c.a_bateu - 0.3, 0.15), certo = prog(t, c.a_bateu + 0.7, 0.2);
  const R3: [string, string, number][] = [["área", "matrícula", c.a_matricula], ["condomínio", "boleto", c.a_boleto], ["vaga", "vá até ela", c.a_vaga]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.v_metragem, s: 1.0, e: ease.inOut }, { t: c.v_antigo, s: 1.02, e: ease.inOut }, { t: c.a_copia, s: 1.0, e: ease.inOut }, { t: c.a_tres, s: 1.02, e: ease.inOut }, { t: c.a_matricula, s: 1.0, e: ease.inOut }, { t: c.a_boleto, s: 1.02, e: ease.inOut }, { t: c.a_bateu, s: 1.0, e: ease.inOut }, { t: c.d_rapido, s: 1.02, e: ease.inOut }, { t: c.d_agua, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {cad > 0.01 ? <g opacity={cad}>{[0, 1, 2].map((i) => { const k = i === 0 ? 1 : prog(t, c.v_antigo - 0.4 + (i - 1) * 1.1, 0.3, ease.out); return <g key={i} opacity={Math.max(0.16, k * (1 - 0.18 * i))}><g transform={`translate(${830 - i * 290 + 50 * (1 - k)} ${430})`}><Anu n="82 m²" s={0.86} cor={i === 0 && t > c.v_metragem - 0.2 ? C.warn : C.text} /></g>{i > 0 ? <path opacity={k} d={`M${692 - (i - 1) * 290} 250 q-10 -60 -70 -60 t-70 60 m-18 -26 l18 28 l26 -20`} {...LJ} stroke={C.warn} strokeWidth={11} /> : null}</g>; })}<Tt x={540} y={690} s={58} cor={C.warn} o={prog(t, c.v_antigo - 0.2, 0.25)}>cópia da cópia</Tt></g> : null}
          {fic > 0.01 ? <g opacity={fic}><rect x={90} y={90} width={900} height={650} rx={26} fill={ESC} stroke={A.hex} strokeWidth={12} />{R3.map(([a, b, at], i) => { const k = prog(t, at - 0.25, 0.2); return <g key={a} transform={`translate(0 ${230 + i * 190})`}><path d="M130 66 H950" stroke={C.muted} strokeWidth={6} opacity={i < 2 ? 1 : 0} /><Tt x={315} y={18} s={56}>{a}</Tt><g opacity={k}><rect x={530} y={-54} width={420} height={104} rx={18} fill={DS.cor.acento.deep} stroke={A.hex} strokeWidth={9} />{i === 0 && certo > 0.02 ? <Tt x={740} y={18} s={62} cor={A.hex}>74 m²</Tt> : i === 0 && erro > 0.02 ? <Tt x={740} y={18} s={62} cor={C.warn}>82 m² ✕</Tt> : <Tt x={740} y={18} s={58} cor={A.hex}>{b}</Tt>}</g></g>; })}</g> : null}
          {pf > 0.01 ? <g opacity={pf}><g transform="translate(250 380)"><Anu n="82 m²" s={0.92} cor={C.warn} /></g><g opacity={prog(t, c.d_agua - 1.2, 0.35)}><path d={`M470 440${" q32 -22 64 0 t64 0".repeat(4)}`} {...LJ} stroke={C.text} strokeWidth={10} /><path d={`M470 520${" q32 -22 64 0 t64 0".repeat(4)}`} {...LJ} stroke={C.muted} strokeWidth={10} /><g transform="translate(730 424) scale(1.15)"><Navio cor={A.hex} /></g></g><Tt x={540} y={700} s={66} cor={A.hex} o={prog(t, c.d_agua - 0.4, 0.25)}>quem vai lá, descobre</Tt></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.a_tres - 0.9, 0.2))} size={58}>A ILHA <G>DO ANÚNCIO</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_tres - 0.55, 0.3) * (1 - prog(t, c.d_rapido - 1.0, 0.2))} size={58}>CONFIRA <G>NA ORIGEM</G></TituloFolha>
      <TituloFolha p={prog(t, c.d_rapido - 0.7, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>COPIAR <G>É RÁPIDO</G></TituloFolha>
    </div>
  );
};
