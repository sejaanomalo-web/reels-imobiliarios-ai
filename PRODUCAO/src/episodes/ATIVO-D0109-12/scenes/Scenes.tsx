import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { LINHA, Prancha, SeloPlanta, TRACO, TituloFolha, clamp01, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0109-12 — "E se mais uma pessoa fosse morar aqui?" (grade 09/01/2027 · 12h · E SE…? · Planta técnica v2).
 * Folha 1: a planta da família de hoje; alguém chega à porta; o escritório vira quarto, a fila no banheiro, a mesa na sala (mergulho no quarto novo).
 * Folha 2: hoje × amanhã. Folha 3: a rota da visita: menor cômodo → banheiro → canto da mesa. Folha 4: todos encaixados. Hipótese criativa.
 */
const M = "JetBrains Mono";
const TOP = 380;
const fade = (p: number) => clamp01(p * 1.5);
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const R: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: C.warn }}>{children}</span>;
const Rot: React.FC<{ x: number; y: number; texto: string; p: number; cor?: string; size?: number; anchor?: "middle" | "end" | "start" }> = ({ x, y, texto, p, cor = C.muted, size = 34, anchor = "middle" }) => (
  <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily={M} fontWeight={700} fontSize={size} letterSpacing="0.03em" opacity={fade(p)}>{texto}</text>
);
const Gente: React.FC<{ x: number; y: number; s?: number; cor?: string; cheio?: boolean; o?: number }> = ({ x, y, s = 1, cor = C.text, cheio = false, o = 1 }) => o < 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><path d="M-25 28 C-25 -3 25 -3 25 28 Z" fill={cheio ? cor : "#07080A"} stroke={cor} strokeWidth={5} strokeLinejoin="round" /><circle cy={-16} r={13} fill={cheio ? cor : "#07080A"} stroke={cor} strokeWidth={5} /></g>
);

/** Traço que se desenha com `p`. */
const Tr: React.FC<{ d: string; p: number; cor?: string; w?: number; fill?: string }> = ({ d, p, cor = LINHA, w = TRACO + 2, fill = "none" }) => p < 0.01 ? null : <path d={d} pathLength={1} strokeDasharray={p > 0.99 ? undefined : `${p} 1.01`} stroke={cor} strokeWidth={w} fill={p > 0.6 ? fill : "none"} strokeLinecap="round" strokeLinejoin="round" />;
const Ok: React.FC<{ x: number; y: number; p: number }> = ({ x, y, p }) => p < 0.01 ? null : <g transform={`translate(${x} ${y}) scale(${p})`}><circle r={30} fill={A.hex} /><path d="M-13 1 l9 10 l18 -22" fill="none" stroke="#01290B" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" /></g>;

/** Casa em planta (900×640): casal, filho, escritório, sala e banheiro no corredor. */
const PAREDES = "M120 640 H0 V0 H900 V640 H220 M0 270 H110 M210 270 H390 M490 270 H700 M790 270 H900 M330 0 V270 M620 0 V270 M0 370 H180 M320 370 H700 M790 370 H900 M560 370 V640";
export const PlantaFam: React.FC<{ p?: number; cor?: string; w?: number }> = ({ p = 1, cor = LINHA, w = 8 }) => <Tr d={PAREDES} p={p} cor={cor} w={w} />;
export const Mesa: React.FC<{ x: number; y: number; cor?: string; o?: number }> = ({ x, y, cor = LINHA, o = 1 }) => o < 0.01 ? null : <g transform={`translate(${x} ${y})`} opacity={o} fill="none" stroke={cor} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round"><rect x={-68} y={-30} width={136} height={60} rx={6} fill="rgba(7,8,10,0.8)" /><path d="M-24 14 H24 M-18 -14 H18 V6 H-18 Z M-22 46 H22" /></g>;
const Cama: React.FC<{ x: number; y: number; cor?: string; o?: number; w?: number }> = ({ x, y, cor = LINHA, o = 1, w = 100 }) => o < 0.01 ? null : <g transform={`translate(${x} ${y})`} opacity={o} fill="none" stroke={cor} strokeWidth={6} strokeLinejoin="round"><rect x={-w / 2} y={-56} width={w} height={112} rx={8} /><path d={`M${-w / 2} -22 H${w / 2}`} /></g>;
const Banho: React.FC<{ cor?: string }> = ({ cor = LINHA }) => <g fill="none" stroke={cor} strokeWidth={6} strokeLinejoin="round"><rect x={770} y={520} width={100} height={92} rx={8} /><path d="M790 540 L850 594 M850 540 L790 594" strokeWidth={4} /><ellipse cx={612} cy={584} rx={26} ry={32} /></g>;
const T0 = "translate(108 84) scale(0.96)";
const ESC = { x: 108 + 620 * 0.96, y: 84, w: 280 * 0.96, h: 270 * 0.96 }, TELA = { x: 190, y: 150, w: 700, h: 430 };
const Nomes: React.FC<{ p: number; novo?: number; banho?: string; sala?: string }> = ({ p, novo = 0, banho = C.muted, sala = C.muted }) => <g><Rot x={165} y={46} texto="CASAL" p={p} size={34} /><Rot x={475} y={46} texto="FILHO" p={p} size={34} /><Rot x={760} y={46} texto={novo > 0.5 ? "QUARTO NOVO" : "ESCRITÓRIO"} p={p} cor={novo > 0.5 ? A.hex : C.muted} size={32} /><Rot x={280} y={620} texto="SALA" p={p} cor={sala} size={34} /><Rot x={690} y={456} texto="BANHO" p={p} cor={banho} size={34} /></g>;

/* ------------------------------------------------ 1 · quem chega e o que muda ------------------------------------------------ */
export const Chegada: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const mg = prog(t, c.v_hoje - 1.75, 0.85, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, ESC, TELA);
  const des = prog(t, -0.55, 0.9, ease.inOut), chega = prog(t, c.h_pessoa - 0.4, 0.35), vira = prog(t, c.p_escritorio - 0.1, 0.5, ease.inOut);
  const entra = prog(t, c.p_escritorio - 0.5, 1.1, ease.inOut), fila = prog(t, c.p_fila - 1.0, 0.4), mesa = prog(t, c.p_mesa - 0.5, 1.3, ease.inOut);
  const conta = prog(t, c.t_conta - 0.4, 0.3) * (1 - prog(t, c.p_escritorio - 0.4, 0.3));
  /* quem chega: da porta da sala, pelo corredor, até o quarto novo */
  const px = entra < 0.35 ? 170 + 80 * (entra / 0.35) : entra < 0.8 ? 250 + 495 * ((entra - 0.35) / 0.45) : 745;
  const py = entra < 0.35 ? 712 - 392 * (entra / 0.35) : entra < 0.8 ? 320 : 320 - 160 * ((entra - 0.8) / 0.2);
  const mx = 760 - 120 * Math.min(1, mesa * 3) - 420 * Math.max(0, (mesa - 0.33) / 0.67), my = mesa < 0.33 ? 190 + 130 * (mesa / 0.33) : mesa < 0.7 ? 320 : 320 + 180 * ((mesa - 0.7) / 0.3);
  const cand: [string, number, number][] = [["BEBÊ", c.t_bebe, 1.2], ["MÃE", c.t_mae, 1.65], ["FILHO", c.t_filho, 1.65]];
  const some = 1 - prog(t, c.t_planta - 0.5, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.05 }, { t: c.h_pessoa, s: 1.0, e: ease.inOut }, { t: c.t_conta, s: 1.03, e: ease.inOut }, { t: c.p_escritorio, s: 1.0, e: ease.inOut }, { t: c.p_fila, s: 1.04, x: -18, y: -10, e: ease.inOut }, { t: c.p_mesa + 0.6, s: 1.02, x: 0, y: 0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <g transform={m.transform} opacity={m.opacity}><g opacity={m.outros}><g transform={T0}>
            <PlantaFam p={des} /><Nomes p={prog(t, -0.2, 0.3)} novo={vira} banho={fila > 0.5 ? C.warn : C.muted} sala={mesa > 0.8 ? C.warn : C.muted} />
            <Cama x={90} y={150} w={120} /><Cama x={400} y={150} /><Banho cor={fila > 0.5 ? C.warn : LINHA} />
            <Gente x={200} y={160} s={1.35} cheio /><Gente x={272} y={160} s={1.35} cheio /><Gente x={545} y={166} s={1.15} cheio />
            <Cama x={835} y={150} cor={A.hex} o={prog(t, c.p_escritorio + 0.25, 0.3)} />
            <Mesa x={mx} y={my} cor={mesa > 0.02 ? C.warn : LINHA} />
            {/* fila do banheiro no corredor */}
            {[0, 1, 2].map((i) => <Gente key={i} x={690 - i * 78} y={322} s={1.2} cor={C.warn} cheio={i === 0} o={prog(t, c.p_fila - 0.9 + i * 0.2, 0.25) * (1 - prog(t, c.p_mesa - 0.75, 0.25))} />)}
            {conta > 0.01 ? <g opacity={fade(conta)}><rect x={632} y={62} width={256} height={196} fill="rgba(7,8,10,0.85)" stroke={C.warn} strokeWidth={8} strokeDasharray="18 14" /><text x={760} y={214} textAnchor="middle" fill={C.warn} fontFamily={F.sans} fontWeight={800} fontSize={150}>?</text></g> : null}
            {chega > 0.01 ? <g opacity={chega}><circle cx={px} cy={py} r={52 + 10 * Math.sin(t * 5) * (1 - entra)} fill="none" stroke={A.hex} strokeWidth={5} opacity={0.5 * (1 - entra)} /><Gente x={px} y={py} s={1.5} cheio cor={A.hex} /></g> : null}
          </g>
          {cand.map(([k, at, e], i) => { const p = prog(t, at - 0.25, 0.25) * some; return p > 0.01 ? <g key={k} opacity={fade(p)}><Gente x={430 + i * 200} y={750 + (1.65 - e) * 22} s={e * 0.8} cheio cor={A.hex} /><Rot x={430 + i * 200} y={836} texto={k} p={1} cor={A.hex} size={36} /></g> : null; })}
          <Rot x={540} y={800} texto="MESA NA SALA" p={prog(t, c.p_mesa - 0.1, 0.25)} cor={C.warn} size={42} /><Rot x={540} y={800} texto="FILA NO BANHEIRO" p={prog(t, c.p_fila - 0.4, 0.25) * (1 - prog(t, c.p_mesa - 0.5, 0.2))} cor={C.warn} size={42} />
          </g><rect x={ESC.x} y={ESC.y} width={ESC.w} height={ESC.h} fill="none" stroke={A.hex} strokeWidth={6} opacity={prog(t, c.p_escritorio + 0.2, 0.3)} /></g>
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, c.t_bebe - 0.6, 0.2))} size={58}>MAIS <G>UMA PESSOA</G></TituloFolha>
      <TituloFolha p={prog(t, c.t_bebe - 0.35, 0.3) * (1 - prog(t, c.t_planta - 0.6, 0.2))} size={58}>QUEM <G>PODE CHEGAR</G></TituloFolha>
      <TituloFolha p={prog(t, c.t_planta - 0.35, 0.3) * (1 - prog(t, c.p_escritorio - 0.6, 0.2))} size={58}>A CONTA <R>MUDA</R></TituloFolha>
      <TituloFolha p={prog(t, c.p_escritorio - 0.35, 0.3) * (1 - prog(t, c.p_fila - 1.1, 0.2))} size={58}>ESCRITÓRIO VIRA <G>QUARTO</G></TituloFolha>
      <TituloFolha p={prog(t, c.p_fila - 0.85, 0.3) * (1 - prog(t, c.v_hoje - 1.75, 0.2))} size={58}>A CASA <R>APERTA</R></TituloFolha>
      <SeloPlanta texto="PLANTA ILUSTRATIVA" p={prog(t, 0.4, 0.4) * (1 - prog(t, c.v_hoje - 1.75, 0.3))} />
    </div>
  );
};

/* ------------------------------------------------ 2 · hoje × amanhã ------------------------------------------------ */
export const Familias: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_hoje - 1.2, fim = c.a_menor - 1.05;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const am = prog(t, c.v_amanha - 0.6, 0.35), hj = prog(t, c.v_hoje - 0.5, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.35)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.v_hoje, s: 1.03, e: ease.inOut }, { t: c.v_amanha, s: 1.05, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <g opacity={1 - 0.55 * am}><rect x={130} y={150} width={390} height={430} rx={12} fill="rgba(7,8,10,0.8)" stroke={LINHA} strokeWidth={7} /><Rot x={325} y={226} texto="NA VISITA" p={hj} cor={C.text} size={42} /><path d="M160 256 H490" stroke={C.muted} strokeWidth={4} />{[0, 1, 2].map((i) => <Gente key={i} x={216 + i * 110} y={i === 2 ? 432 : 420} s={i === 2 ? 1.5 : 2} cheio o={prog(t, ini + 0.1 + i * 0.12, 0.25)} />)}</g>
          <g opacity={0.35 + 0.65 * am}><rect x={560} y={150} width={390} height={430} rx={12} fill="rgba(7,8,10,0.8)" stroke={am > 0.5 ? A.hex : C.muted} strokeWidth={am > 0.5 ? 9 : 5} /><Rot x={755} y={226} texto="NA MUDANÇA" p={am} cor={A.hex} size={42} /><path d="M590 256 H920" stroke={am > 0.5 ? A.hex : C.muted} strokeWidth={4} />{[0, 1, 2, 3].map((i) => <Gente key={i} x={622 + i * 90} y={i === 2 ? 432 : 420} s={i === 2 ? 1.35 : 1.7} cheio cor={i === 3 ? A.hex : C.text} o={prog(t, c.v_amanha - 0.5 + i * 0.14, 0.25)} />)}</g>
          <Rot x={325} y={650} texto="3 PESSOAS" p={hj} cor={C.text} size={44} /><Rot x={755} y={650} texto="4 PESSOAS" p={am} cor={A.hex} size={44} />
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.v_amanha - 0.7, 0.2))} size={58}>A FAMÍLIA <R>DE HOJE</R></TituloFolha>
      <TituloFolha p={prog(t, c.v_amanha - 0.45, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>A FAMÍLIA <G>DE AMANHÃ</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 3 · o trajeto na visita ------------------------------------------------ */
export const ROTA1 = "M745 160 C742 220 744 270 742 320 C742 360 744 400 740 470";
export const ROTA2 = "M740 470 C742 400 744 340 690 322 C560 312 420 318 280 322 C246 340 250 400 262 452";
export const Trajeto: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_menor - 0.85, fim = c.d_certa - 0.8;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const menor = prog(t, c.a_menor - 0.3, 0.3), perg = prog(t, c.a_chegar - 0.5, 0.3) * (1 - prog(t, c.a_ande - 0.5, 0.3)), r1 = prog(t, c.a_ande - 0.1, c.a_banheiro - c.a_ande + 0.1, ease.inOut), r2 = prog(t, c.a_banheiro + 0.7, c.a_mesa - c.a_banheiro - 0.7, ease.inOut);
  const banho = prog(t, c.a_banheiro - 0.1, 0.25), mesa = prog(t, c.a_mesa - 0.15, 0.25);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.35)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_menor, s: 1.05, x: -24, y: 22, e: ease.inOut }, { t: c.a_dorme, s: 1.05, x: -20, y: 18, e: ease.inOut }, { t: c.a_banheiro, s: 1.05, x: -24, y: -16, e: ease.inOut }, { t: c.a_mesa, s: 1.03, x: 14, y: -10, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <g transform={T0}>
            <rect x={624} y={4} width={272} height={262} fill={aa(0.16)} opacity={menor} />
            <PlantaFam /><Nomes p={1} banho={banho > 0.5 ? A.hex : C.muted} sala={mesa > 0.5 ? A.hex : C.muted} /><Banho cor={banho > 0.5 ? A.hex : LINHA} />
            <Cama x={90} y={150} w={120} /><Cama x={400} y={150} />
            {menor > 0.5 ? <Tr d="M624 4 H896 V266 H790 M700 266 H624 V4" p={menor} cor={A.hex} w={10} /> : null}
            <Tr d={ROTA1} p={r1} cor={A.hex} w={12} /><Tr d={ROTA2} p={r2} cor={A.hex} w={12} />
            <rect x={150} y={468} width={224} height={92} rx={8} fill="none" stroke={A.hex} strokeWidth={6} strokeDasharray="14 12" opacity={mesa} /><Mesa x={262} y={514} cor={A.hex} o={mesa} />
            <Ok x={870} y={236} p={prog(t, c.a_dorme, 0.25)} /><Ok x={740} y={500} p={banho} /><Ok x={404} y={514} p={mesa} />
          </g>
          {perg > 0.01 ? <g opacity={fade(perg)}><path d="M110 330 H730 V560 H110 Z M600 330 L720 268 L672 330 Z" fill="#07080A" stroke={A.hex} strokeWidth={7} strokeLinejoin="round" /><path d="M606 334 H668" stroke="#07080A" strokeWidth={12} /><text x={420} y={428} textAnchor="middle" fill={C.text} fontFamily={F.sans} fontWeight={800} fontSize={50}>Se chegar mais alguém,</text><text x={420} y={508} textAnchor="middle" fill={A.hex} fontFamily={F.sans} fontWeight={800} fontSize={58} opacity={prog(t, c.a_dorme - 0.6, 0.25)}>quem dorme aqui?</text></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.a_ande - 0.6, 0.2))} size={58}>PARE NO <G>MENOR CÔMODO</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_ande - 0.35, 0.3) * (1 - prog(t, c.a_mesa - 0.8, 0.2))} size={58}>ANDE ATÉ <G>O BANHEIRO</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_mesa - 0.55, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>ACHE O CANTO <G>DA MESA</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 4 · continua servindo ------------------------------------------------ */
export const Serve: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.d_certa - 0.5;
  if (t < ini - 0.05 || t > c.cta_quer + 0.4) return null;
  const k = prog(t, c.d_muda - 0.8, 0.4);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.3), 1 - prog(t, c.cta_quer - 0.2, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.05 }, { t: c.d_muda, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={T0}><PlantaFam cor={k > 0.5 ? A.hex : LINHA} /><Nomes p={1} novo={k} /><Banho /><Cama x={90} y={150} w={120} /><Cama x={400} y={150} /><Cama x={835} y={150} cor={A.hex} o={k} /><Mesa x={262} y={514} cor={A.hex} />
          <Gente x={200} y={160} s={1.35} cheio /><Gente x={272} y={160} s={1.35} cheio /><Gente x={545} y={166} s={1.15} cheio /><Gente x={712} y={160} s={1.35} cheio cor={A.hex} o={k} /></g>
          <Rot x={540} y={800} texto="MAIS UM, E AINDA SERVE" p={k} cor={A.hex} size={42} /></Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3)} size={58}>A CASA <G>CONTINUA SERVINDO</G></TituloFolha>
    </div>
  );
};
