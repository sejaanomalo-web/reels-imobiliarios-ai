import React from "react";
import { C, DS, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A } from "../../NOV26/kit";
import { LINHA, Prancha, TRACO, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0131-18 — "Vinte e cinco mil ruas de cabeça" (grade 31/01/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: o táxi preto e a malha de ruas; os anos de estudo; dois lugares e a rota recitada; 1865 até hoje.
 * Folha 2 (mergulho): a ligação, o "um minutinho", os cinco imóveis em voz alta. Malha ilustrativa; fontes na Parte A do roteiro.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */
const Tr: React.FC<{ d: string; p: number; cor?: string; w?: number; fill?: string }> = ({ d, p, cor = LINHA, w = TRACO + 2, fill = "none" }) => p < 0.01 ? null : <path d={d} pathLength={1} strokeDasharray={p > 0.99 ? undefined : `${p} 1.01`} stroke={cor} strokeWidth={w} fill={p > 0.6 ? fill : "none"} strokeLinecap="round" strokeLinejoin="round" />;

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 440, y: 420, w: 200, h: 320 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Casa em elevação (base em 0, 300 de largura). */
export const Casa: React.FC<{ x: number; y: number; s?: number; cor?: string; p?: number }> = ({ x, y, s = 1, cor = C.text, p = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><Tr d="M-120 0 V-130 L0 -230 L120 -130 V0 Z" p={p} cor={cor} w={11} fill={ESC} /><Tr d="M-30 0 V-86 H30 V0 M-92 -96 H-52 V-56 H-92 Z M52 -96 H92 V-56 H52 Z" p={p} cor={cor} w={8} /></g>;
/** Táxi clássico em elevação (base das rodas em 0, 560 de largura). */
export const Taxi: React.FC<{ x: number; y: number; s?: number; cor?: string; p?: number; luz?: number }> = ({ x, y, s = 1, cor = C.text, p = 1, luz = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><Tr d="M-270 -46 V-120 Q-266 -150 -226 -154 L-150 -164 L-96 -250 Q-88 -262 -70 -262 H120 Q142 -262 152 -244 L190 -160 Q262 -152 268 -110 V-46 Z" p={p} cor={cor} w={12} fill={DS.cor.fundo.preto} /><Tr d="M-118 -164 L-70 -236 H10 V-164 Z M34 -164 V-236 H116 L150 -164 Z M22 -164 V-60 M-120 -150 V-60" p={p} cor={cor} w={8} /><g opacity={p}><rect x={-46} y={-300} width={104} height={38} rx={8} fill={luz > 0.5 ? A.hex : ESC} stroke={cor} strokeWidth={8} />{[-168, 172].map((k) => <g key={k}><circle cx={k} cy={-44} r={52} fill={DS.cor.fundo.base} stroke={cor} strokeWidth={12} /><circle cx={k} cy={-44} r={20} fill="none" stroke={cor} strokeWidth={8} /></g>)}<circle cx={-252} cy={-112} r={12} fill={A.hex} /></g></g>;
/** Malha de ruas (ilustrativa): cresce do centro com `p`. */
const RUAS = ["M540 420 H60", "M540 420 H1020", "M540 420 V80", "M540 420 V760", "M540 420 L200 100", "M540 420 L900 90", "M540 420 L170 740", "M540 420 L930 740", "M330 220 H760 L860 420 L740 620 H330 L230 420 Z", "M130 160 H420 M660 150 H980 M100 610 H360 M700 690 H1000", "M200 100 V300 L80 520 M900 90 L960 330 V560", "M420 80 L330 220 M660 80 L760 220 M330 620 L400 770 M740 620 L680 770", "M60 300 H230 M850 300 H1020 M60 700 H300 M860 550 H1020", "M430 220 V620 M650 220 V620 M280 320 H810 M280 520 H810"];
export const Malha: React.FC<{ p: number; cor?: string; o?: number }> = ({ p, cor = LINHA, o = 0.6 }) => <g opacity={o}>{RUAS.map((d, i) => <Tr key={i} d={d} p={Math.max(0, Math.min(1, p * RUAS.length * 0.55 - i * 0.5))} cor={cor} w={i < 9 ? 8 : 6} />)}</g>;
const ROTA = "M230 420 L330 220 H430 V320 H650 V520 H740 L740 620 L930 740";
const Pino: React.FC<{ x: number; y: number; l: string; p: number }> = ({ x, y, l, p }) => p < 0.01 ? null : <g transform={`translate(${x} ${y - 40 * (1 - p)})`} opacity={p}><path d="M0 0 Q-50 -56 -50 -96 A50 50 0 0 1 50 -96 Q50 -56 0 0 Z" fill={A.hex} stroke={DS.cor.acento.deep} strokeWidth={7} /><Tt x={0} y={-76} s={56} cor={DS.cor.acento.ink}>{l}</Tt></g>;
/** Celular em elevação (centro em 0, 330 × 540). */
export const Fone: React.FC<{ cor?: string; children?: React.ReactNode }> = ({ cor = C.text, children }) => <g><rect x={-165} y={-270} width={330} height={540} rx={44} fill={ESC} stroke={cor} strokeWidth={12} /><path d="M-36 -238 H36" stroke={cor} strokeWidth={9} strokeLinecap="round" />{children}</g>;

/* ------------------------------------------------ 1 · Londres ------------------------------------------------ */
export const Londres: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const mg = prog(t, c.v_toca - 1.1, 0.6, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, c.v_toca - 1.5, 0.25);
  const tx = 1 - prog(t, c.t_ruas - 1.3, 0.35), ma = prog(t, c.h_decorar - 0.8, 2.6, ease.inOut), cal = prog(t, c.t_anos - 0.9, 0.3) * (1 - prog(t, c.t_examinador - 0.7, 0.3)), ex = prog(t, c.t_examinador - 0.4, 0.3) * (1 - prog(t, c.p_sessenta - 1.5, 0.3)), rot = prog(t, c.t_recita - 0.4, 1.7, ease.inOut), li = prog(t, c.p_sessenta - 1.1, 0.35), gps = prog(t, c.p_gps - 0.35, 0.3);
  const mapa = 1 - prog(t, c.p_sessenta - 1.5, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.05 }, { t: c.h_taxi, s: 1.0, e: ease.inOut }, { t: c.h_decorar, s: 1.02, e: ease.inOut }, { t: c.t_ruas, s: 1.0, e: ease.inOut }, { t: c.t_anos, s: 1.02, e: ease.inOut }, { t: c.t_examinador, s: 1.0, e: ease.inOut }, { t: c.t_recita, s: 1.02, e: ease.inOut }, { t: c.t_mapa, s: 1.0, e: ease.inOut }, { t: c.p_sessenta, s: 1.02, e: ease.inOut }, { t: c.p_gps, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {mapa > 0.01 ? <g opacity={mapa * (1 - 0.86 * cal)}><Malha p={ma} cor={LINHA} o={0.35 + 0.35 * prog(t, c.t_ruas - 0.9, 0.4)} />
              {tx > 0.01 ? <g opacity={tx}><Taxi x={540} y={640} s={1.15} p={prog(t, -0.3, 0.8)} luz={prog(t, c.h_taxi, 0.2)} /></g> : null}
              <g opacity={prog(t, c.t_ruas - 0.9, 0.3) * (1 - prog(t, c.t_anos - 1.2, 0.25))}><rect x={230} y={330} width={620} height={190} rx={24} fill={ESC} stroke={A.hex} strokeWidth={10} /><Tt x={540} y={452} s={88} cor={A.hex}>25 mil ruas</Tt></g>
              {ex > 0.01 ? <g opacity={ex}><Tr d={ROTA} p={rot} cor={A.hex} w={18} /><Pino x={230} y={420} l="A" p={prog(t, c.t_examinador - 0.1, 0.25, ease.out)} /><Pino x={930} y={740} l="B" p={prog(t, c.t_examinador + 0.5, 0.25, ease.out)} /><g opacity={prog(t, c.t_mapa - 0.3, 0.25)}><rect x={560} y={96} width={400} height={110} rx={20} fill={ESC} stroke={A.hex} strokeWidth={9} /><Tt x={760} y={172} s={64} cor={A.hex}>sem mapa</Tt></g></g> : null}</g> : null}
            {cal > 0.01 ? <g opacity={cal}>{[0, 1, 2, 3].map((i) => { const k = prog(t, c.t_anos - 0.6 + i * 0.22, 0.25, ease.out); return <g key={i} opacity={k} transform={`translate(${200 + i * 226} ${440 + 30 * (1 - k)})`}><rect x={-94} y={-120} width={188} height={240} rx={16} fill={ESC} stroke={i === 3 ? C.muted : A.hex} strokeWidth={10} strokeDasharray={i === 3 ? "20 16" : undefined} /><path d="M-94 -62 H94 M-44 -142 V-98 M44 -142 V-98" stroke={i === 3 ? C.muted : A.hex} strokeWidth={9} /><Tt x={0} y={62} s={96} cor={i === 3 ? C.muted : C.text}>{i + 1}</Tt></g>; })}<Tt x={540} y={690} s={68} cor={A.hex}>anos de estudo</Tt></g> : null}
            {li > 0.01 ? <g opacity={li}><path d="M150 610 H930" stroke={C.muted} strokeWidth={9} /><Tr d="M150 610 H930" p={prog(t, c.p_sessenta + 0.6, 1.4, ease.inOut)} cor={A.hex} w={14} /><circle cx={190} cy={610} r={24} fill={A.hex} /><circle cx={890} cy={610} r={24} fill={prog(t, c.p_sessenta + 1.8, 0.1) > 0.5 ? A.hex : ESC} stroke={A.hex} strokeWidth={9} /><Tt x={240} y={710} s={86} cor={A.hex}>1865</Tt><Tt x={860} y={710} s={76} cor={C.text}>hoje</Tt><Taxi x={250 + 260 * prog(t, c.p_sessenta + 0.4, 1.6, ease.inOut)} y={560} s={0.72} luz={1} /><g opacity={gps} transform="translate(860 330) scale(0.72)"><Fone cor={C.text}><path d="M0 120 Q-84 20 -84 -44 A84 84 0 0 1 84 -44 Q84 20 0 120 Z" fill="none" stroke={C.text} strokeWidth={12} /><circle cx={0} cy={-44} r={30} fill={C.text} /></Fone></g></g> : null}
          </g>
          <g opacity={card}><g transform="translate(540 580) scale(0.59)"><Fone cor={A.hex} /></g></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, c.t_ruas - 1.3, 0.2))} size={58}>DECORAR <G>LONDRES</G></TituloFolha>
      <TituloFolha p={prog(t, c.t_ruas - 1.0, 0.3) * (1 - prog(t, c.t_examinador - 0.7, 0.2))} size={58}>RUA <G>POR RUA</G></TituloFolha>
      <TituloFolha p={prog(t, c.t_examinador - 0.4, 0.3) * (1 - prog(t, c.p_sessenta - 1.5, 0.2))} size={58}>A PROVA <G>É FALADA</G></TituloFolha>
      <TituloFolha p={prog(t, c.p_sessenta - 1.1, 0.3) * (1 - prog(t, c.v_toca - 1.5, 0.2))} size={58}>DESDE 1865, <G>ATÉ HOJE</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · os cinco imóveis ------------------------------------------------ */
const ITENS: [string, string, number][] = [["rua", "a_rua", 0], ["andar", "a_andar", 0], ["sol", "a_andar", 0.55], ["vaga", "a_vaga", 0], ["condomínio", "a_condominio", 0]];
export const Cinco: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_toca - 0.65, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const lig = 1 - prog(t, c.a_precisa - 0.9, 0.3), nao = prog(t, c.a_precisa - 0.6, 0.3) * (1 - prog(t, c.a_cinco - 0.65, 0.25)), cin = prog(t, c.a_cinco - 0.4, 0.35) * (1 - prog(t, c.a_voz - 1.1, 0.3)), voz = prog(t, c.a_voz - 0.8, 0.35) * (1 - prog(t, c.d_taxista - 0.9, 0.3)), pf = prog(t, c.d_taxista - 0.6, 0.35);
  const toca = t < c.v_sol - 1.4 ? 5 * Math.sin(t * 40) : 0, sol = prog(t, c.v_sol - 0.5, 0.25), mi = prog(t, c.v_minutinho - 0.35, 0.25), tv = prog(t, c.a_travou - 0.2, 0.2), vf = prog(t, c.a_travou + 0.9, 0.3), cf = prog(t, c.d_cinco - 0.4, 0.4);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.v_sol, s: 1.0, e: ease.inOut }, { t: c.v_minutinho, s: 1.02, e: ease.inOut }, { t: c.a_precisa, s: 1.0, e: ease.inOut }, { t: c.a_cinco, s: 1.02, e: ease.inOut }, { t: c.a_voz, s: 1.0, e: ease.inOut }, { t: c.a_andar, s: 1.02, e: ease.inOut }, { t: c.a_condominio, s: 1.0, e: ease.inOut }, { t: c.a_travou, s: 1.02, e: ease.inOut }, { t: c.d_taxista, s: 1.0, e: ease.inOut }, { t: c.d_cinco, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {lig > 0.01 ? <g opacity={lig}><g transform={`translate(${270 + toca} 420) scale(1.12)`}><Fone><Tt x={0} y={-90} s={58} cor={C.text}>Cliente</Tt><circle cx={0} cy={90} r={62} fill={A.hex} /><path d="M-26 74 Q0 46 26 74 M-26 74 L-30 98 M26 74 L30 98" {...LJ} stroke={DS.cor.acento.ink} strokeWidth={12} /></Fone></g>
            <g opacity={sol}><path d="M520 200 H960 V350 H600 L540 400 L548 350 H520 Z" fill={ESC} stroke={C.text} strokeWidth={10} strokeLinejoin="round" /><Tt x={740} y={298} s={74}>Pega sol?</Tt></g><g opacity={mi}><path d="M510 480 H970 V640 H510 Z" fill={ESC} stroke={C.warn} strokeWidth={10} strokeLinejoin="round" /><Tt x={740} y={582} s={62} cor={C.warn}>um minutinho…</Tt>{[0, 1, 2].map((i) => <circle key={i} cx={680 + i * 60} cy={710 - 14 * Math.max(0, Math.sin(t * 7 - i * 0.9))} r={15} fill={C.warn} />)}</g></g> : null}
          {nao > 0.01 ? <g opacity={nao}><Malha p={1} o={0.28} /><rect x={210} y={320} width={660} height={200} rx={24} fill={ESC} stroke={C.muted} strokeWidth={10} /><Tt x={540} y={450} s={92} cor={C.muted}>25 mil ruas</Tt><path d="M190 540 L890 300" stroke={C.warn} strokeWidth={20} strokeLinecap="round" opacity={prog(t, c.a_precisa + 0.1, 0.2)} /></g> : null}
          {cin > 0.01 ? <g opacity={cin}>{[0, 1, 2, 3, 4].map((i) => { const k = prog(t, c.a_cinco - 0.2 + i * 0.16, 0.25, ease.out); return <g key={i} opacity={k}><Casa x={150 + i * 195} y={500 + 30 * (1 - k)} s={0.72} cor={A.hex} /></g>; })}<Tt x={540} y={650} s={62} cor={C.text} o={prog(t, c.a_cinco + 1.0, 0.3)}>os que você mais oferece</Tt></g> : null}
          {voz > 0.01 ? <g opacity={voz}><Casa x={270} y={560} s={1.5} cor={tv > 0.5 ? C.text : A.hex} /><Tt x={270} y={690} s={54} cor={C.muted}>sem olhar</Tt>{ITENS.map(([n, q, d], i) => { const k = prog(t, c[q] + d - 0.2, 0.2), er = i === 4 && tv > 0.5; return <g key={n} transform={`translate(0 ${150 + i * 132})`}><rect x={500} y={-52} width={470} height={108} rx={20} fill={ESC} stroke={er ? C.warn : k > 0.5 ? A.hex : C.muted} strokeWidth={9} opacity={0.4 + 0.6 * k} /><Tt x={735} y={22} s={62} cor={er ? C.warn : k > 0.5 ? A.hex : C.muted} o={0.35 + 0.65 * k}>{er ? "condomínio?" : n}</Tt></g>; })}{vf > 0.01 ? <g opacity={vf}><rect x={90} y={96} width={360} height={104} rx={20} fill={A.hex} /><Tt x={270} y={166} s={54} cor={DS.cor.acento.ink}>volte na ficha</Tt></g> : null}</g> : null}
          {pf > 0.01 ? <g opacity={pf}><g opacity={1 - 0.65 * cf}><Malha p={1} o={0.3} /><Taxi x={540} y={390} s={0.95} luz={1} /></g>{[0, 1, 2, 3, 4].map((i) => { const k = Math.max(0, Math.min(1, cf * 3 - i * 0.45)); return <g key={i} opacity={k}><Casa x={150 + i * 195} y={690} s={0.8} cor={A.hex} /></g>; })}</g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.a_precisa - 0.9, 0.2))} size={58}>A CLIENTE <G>PERGUNTA</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_precisa - 0.6, 0.3) * (1 - prog(t, c.a_voz - 1.1, 0.2))} size={58}>COMECE <G>COM CINCO</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_voz - 0.8, 0.3) * (1 - prog(t, c.d_taxista - 0.9, 0.2))} size={58}>EM VOZ ALTA, <G>SEM OLHAR</G></TituloFolha>
      <TituloFolha p={prog(t, c.d_taxista - 0.6, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>CINCO <G>DE CABEÇA</G></TituloFolha>
    </div>
  );
};
