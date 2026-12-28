import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { LINHA, Prancha, SeloPlanta, TRACO, TituloFolha, clamp01, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0108-15 — "Me conta a sua terça-feira" (grade 08/01/2027 · 15h · FORA DA BOLHA · Planta técnica v2).
 * Folha 1: a testemunha e o quadro da cena; perguntas soltas riscadas; do começo ao fim, os detalhes acendem.
 * Folha 2: a ficha "3 quartos" encerra a conversa; a rotina entra na planta. Folha 3: a rota da terça pelos cômodos.
 * Folha 4: seis plantas de três quartos, poucas com a rota encaixada. Fonte: entrevista cognitiva (Geiselman e Fisher; Köhnken et al., 1999).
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

/* ------------------------------------------------ 1 · a testemunha ------------------------------------------------ */
/** O quadro da cena vira a ficha da folha seguinte (mergulho). */
const QUADRO = { x: 350, y: 120, w: 600, h: 470 }, TELA = { x: 190, y: 150, w: 700, h: 430 };
export const Testemunha: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const mg = prog(t, c.p_pergunta - 1.5, 0.85, ease.linear);
  if (mg >= 1) return null;
  const fim = c.p_pergunta - 1.45;
  const m = mergulho(mg, QUADRO, TELA);
  const cli = prog(t, c.h_cliente - 0.45, 0.35) * (1 - prog(t, c.t_entrevista - 0.55, 0.3));
  const cena = prog(t, -0.5, 0.3), apaga = t < c.t_lugar - 0.7 ? 1 - prog(t, c.t_entrevista - 0.55, 0.3) : 1;
  const d1 = t < c.t_lugar - 0.7 ? c.h_testemunha - 0.4 : c.t_lugar - 0.5;
  const passo = t < c.t_lugar - 0.7 ? 0.32 : 0.62;
  const det = (i: number) => prog(t, d1 + i * passo, 0.45, ease.inOut) * apaga;
  const perg = prog(t, c.t_perguntas - 0.75, 0.25) * (1 - prog(t, c.t_lugar - 0.85, 0.3)), risca = prog(t, c.t_perguntas + 0.35, 0.3);
  const certo = (i: number) => prog(t, c.t_certos - 0.55 + i * 0.16, 0.2);
  const linha = prog(t, c.t_comeco - 1.4, 1.9, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.05 }, { t: c.h_detalhes, s: 1.0, e: ease.inOut }, { t: c.t_perguntas, s: 1.03, e: ease.inOut }, { t: c.t_lugar, s: 1.0, e: ease.inOut }, { t: c.t_certos, s: 1.04, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <g transform={m.transform} opacity={m.opacity}><g opacity={m.outros}>
          <Gente x={195} y={430} s={2.7} cheio cor={cli > 0.5 ? A.hex : C.text} /><Rot x={195} y={560} texto={cli > 0.5 ? "CLIENTE" : "TESTEMUNHA"} p={prog(t, -0.3, 0.3)} cor={cli > 0.5 ? A.hex : C.text} size={34} />
          <g opacity={fade(cena)}><path d="M300 330 L350 300 V360 Z" fill="none" stroke={LINHA} strokeWidth={5} strokeLinejoin="round" />
            <Tr d="M370 510 H930" p={det(0)} w={7} />
            <Tr d="M400 510 V230 H560 V510 M440 270 h30 v40 h-30 Z M495 270 h30 v40 h-30 Z M440 345 h30 v40 h-30 Z M495 345 h30 v40 h-30 Z M455 510 V430 H510 V510" p={det(0)} />
            <Tr d="M620 510 V250 Q620 220 650 220 H676 M660 220 h34 l10 26 h-54 Z" p={det(1)} w={6} />
            <Tr d="M700 480 V446 H740 L766 408 H842 L872 446 H914 V480 Z M745 480 a24 24 0 1 0 48 0 M830 480 a24 24 0 1 0 48 0" p={det(2)} w={6} fill={aa(0.0001)} />
            <Tr d="M838 160 a52 52 0 1 0 0.1 0 M838 180 V212 L862 226" p={det(3)} w={6} />
            <Ok x={560} y={230} p={certo(0)} /><Ok x={694} y={286} p={certo(1)} /><Ok x={914} y={420} p={certo(2)} /><Ok x={890} y={176} p={certo(3)} /></g>
          </g>
          <rect x={350} y={120} width={600} height={470} rx={10} fill="none" stroke={cli > 0.5 ? A.hex : LINHA} strokeWidth={7} opacity={fade(cena)} /><g opacity={m.outros}>
          {/* perguntas disparadas, riscadas */}
          {perg > 0.01 ? <g opacity={fade(perg)}>{["QUE COR?", "QUE HORAS?", "QUEM ERA?"].map((k, i) => { const p = prog(t, c.t_perguntas - 0.7 + i * 0.2, 0.25); return <g key={k} opacity={p} transform={`translate(${660 + 60 * (1 - p)} ${210 + i * 140})`}><path d="M-250 0 L-290 -26 V26 Z" fill={C.warn} opacity={0} /><rect x={-230} y={-50} width={460} height={100} rx={12} fill="#07080A" stroke={C.warn} strokeWidth={6} /><text y={18} textAnchor="middle" fill={C.warn} fontFamily={F.sans} fontWeight={800} fontSize={52}>{k}</text></g>; })}<Tr d="M420 130 L900 580" p={risca} cor={C.warn} w={14} /></g> : null}
          {/* do começo */}
          {linha > 0.01 ? <g><path d="M190 690 H920" stroke={C.muted} strokeWidth={5} strokeDasharray="12 14" /><path d={`M190 690 H${190 + 730 * linha}`} stroke={A.hex} strokeWidth={10} strokeLinecap="round" />{[0, 1, 2, 3].map((i) => <circle key={i} cx={190 + i * 243.3} cy={690} r={19} fill={linha >= i / 3 - 0.01 ? A.hex : "#07080A"} stroke={A.hex} strokeWidth={6} />)}<Rot x={190} y={760} texto="COMEÇO" p={1} cor={A.hex} size={38} /><Rot x={920} y={760} texto="FIM" p={prog(linha, 0.9, 0.1)} cor={A.hex} size={38} /></g> : null}
          </g></g>
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, c.h_cliente - 0.6, 0.2))} size={58}>LEMBRAR <G>MAIS DETALHES</G></TituloFolha>
      <TituloFolha p={prog(t, c.h_cliente - 0.35, 0.3) * (1 - prog(t, c.t_entrevista - 0.65, 0.2))} size={58}>SERVE PARA O <G>CLIENTE</G></TituloFolha>
      <TituloFolha p={prog(t, c.t_entrevista - 0.4, 0.3) * (1 - prog(t, c.t_perguntas - 0.75, 0.2))} size={54}>ENTREVISTA <G>COGNITIVA</G></TituloFolha>
      <TituloFolha p={prog(t, c.t_perguntas - 0.5, 0.3) * (1 - prog(t, c.t_lugar - 0.85, 0.2))} size={58}>PERGUNTAS <R>SOLTAS</R></TituloFolha>
      <TituloFolha p={prog(t, c.t_lugar - 0.6, 0.3) * (1 - prog(t, c.t_certos - 0.9, 0.2))} size={58}>CONTE <G>DO COMEÇO</G></TituloFolha>
      <TituloFolha p={prog(t, c.t_certos - 0.65, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>MAIS <G>DETALHES CERTOS</G></TituloFolha>
      <SeloPlanta texto="CENA ILUSTRATIVA" p={prog(t, 0.4, 0.4) * (1 - prog(t, fim - 0.1, 0.3))} />
    </div>
  );
};

/** Casa de três quartos em planta: paredes, portas e cômodos (900×640, origem no canto). */
const PAREDES = "M0 0 H900 V640 H0 Z M0 300 H200 M290 300 H480 M570 300 H620 M710 300 H900 M300 0 V300 M600 0 V300 M430 300 V330 M430 410 V640 M430 440 H480 M570 440 H900";
export const PlantaCasa: React.FC<{ p?: number; cor?: string; w?: number }> = ({ p = 1, cor = LINHA, w = 8 }) => <g><Tr d={PAREDES} p={p} cor={cor} w={w} /></g>;
export const ROTA = "M150 150 C200 200 245 240 245 300 C245 360 250 400 245 452 C270 390 340 370 430 370 C520 370 660 380 665 300 C668 260 680 240 700 224 C670 240 672 270 666 300 C660 385 540 350 525 440 C518 480 540 515 590 532";

/* ------------------------------------------------ 2 · a ficha e a rotina ------------------------------------------------ */
export const Ficha: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.p_pergunta - 0.95, fim = c.a_historia - 0.85;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const rot = prog(t, c.v_rotina - 0.9, 0.5, ease.inOut), tres = prog(t, c.p_tres - 0.15, 0.2), acaba = prog(t, c.p_acaba - 0.35, 0.3) * (1 - prog(t, c.v_numero - 0.6, 0.25));
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.35)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.p_tres, s: 1.05, e: ease.inOut }, { t: c.v_numero, s: 1.0, e: ease.inOut }, { t: c.v_rotina, s: 1.03, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <g opacity={1 - rot}><rect x={190} y={150} width={700} height={430} rx={12} fill="rgba(7,8,10,0.8)" stroke={LINHA} strokeWidth={7} />
            <Rot x={540} y={230} texto="QUANTOS QUARTOS?" p={prog(t, c.p_quartos - 0.6, 0.3)} cor={C.text} size={48} /><path d="M230 262 H850" stroke={C.muted} strokeWidth={4} />
            <text x={540} y={500} textAnchor="middle" fill={C.text} fontFamily={F.sans} fontWeight={800} fontSize={250} opacity={tres} transform={`translate(540 420) scale(${1.4 - 0.4 * tres}) translate(-540 -420)`}>3</text>
            {acaba > 0.01 ? <g opacity={fade(acaba)}><rect x={270} y={610} width={540} height={96} rx={12} fill="#07080A" stroke={C.warn} strokeWidth={7} /><text x={540} y={676} textAnchor="middle" fill={C.warn} fontFamily={F.sans} fontWeight={800} fontSize={54}>FIM DA CONVERSA</text></g> : null}</g>
          {rot > 0.01 ? <g opacity={rot} transform="translate(135 110) scale(0.9)"><PlantaCasa p={prog(t, c.v_rotina - 0.9, 0.9, ease.inOut)} /><Tr d={ROTA} p={prog(t, c.v_rotina - 0.35, 1.0, ease.inOut)} cor={A.hex} w={13} /></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.p_acaba - 0.6, 0.2))} size={58}>A NOSSA <R>PERGUNTA</R></TituloFolha>
      <TituloFolha p={prog(t, c.p_acaba - 0.35, 0.3) * (1 - prog(t, c.v_numero - 0.65, 0.2))} size={58}>E <R>ACABOU ALI</R></TituloFolha>
      <TituloFolha p={prog(t, c.v_numero - 0.4, 0.3) * (1 - prog(t, c.v_rotina - 0.95, 0.2))} size={58}>TRÊS É <R>UM NÚMERO</R></TituloFolha>
      <TituloFolha p={prog(t, c.v_rotina - 0.7, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>QUEM MORA É <G>A ROTINA</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 3 · a terça-feira ------------------------------------------------ */
const Mesa: React.FC<{ p: number }> = ({ p }) => p < 0.01 ? null : <g opacity={fade(p)} stroke={A.hex} strokeWidth={6} fill="none" strokeLinejoin="round"><rect x={120} y={470} width={190} height={100} rx={8} fill={aa(0.18)} />{[155, 215, 275].map((x) => <g key={x}><path d={`M${x - 20} 458 h40 M${x - 20} 582 h40`} strokeWidth={10} strokeLinecap="round" /></g>)}<path d="M185 505 h60 v34 h-60 Z M172 548 h86" /></g>;
const Berco: React.FC<{ p: number; t: number }> = ({ p, t }) => p < 0.01 ? null : <g opacity={fade(p)} stroke={A.hex} strokeWidth={6} fill="none" strokeLinejoin="round"><rect x={680} y={110} width={150} height={100} rx={10} fill={aa(0.18)} /><circle cx={716} cy={160} r={20} /><path d="M746 130 V190 M746 160 H822" />{[0, 1].map((i) => <text key={i} x={820 + i * 26} y={92 - i * 26 - 6 * Math.sin(t * 2 + i)} fill={A.hex} stroke="none" fontFamily={M} fontWeight={700} fontSize={40 - i * 4}>z</text>)}</g>;
const Moto: React.FC<{ p: number }> = ({ p }) => p < 0.01 ? null : <g opacity={fade(p)} stroke={A.hex} strokeWidth={7} fill="none" strokeLinejoin="round" strokeLinecap="round"><circle cx={660} cy={548} r={36} /><circle cx={802} cy={548} r={36} /><path d="M660 548 L700 498 H762 L802 548 M700 498 L734 548 H770 M762 498 L778 466 H804 M690 490 h40" /></g>;
export const Terca: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_historia - 0.6, fim = c.d_quartos - 0.75;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const bal = prog(t, c.a_historia - 0.2, 0.3) * (1 - prog(t, c.a_reuniao - 0.85, 0.3)), casa = prog(t, c.a_reuniao - 0.65, 0.7, ease.inOut);
  const rota = 0.33 * prog(t, c.a_reuniao - 0.2, 0.7, ease.inOut) + 0.34 * prog(t, c.a_crianca - 0.35, 0.7, ease.inOut) + 0.33 * prog(t, c.a_moto - 0.5, 0.7, ease.inOut);
  const nota = prog(t, c.a_anote - 0.3, 0.3);
  const cozinha = prog(t, c.a_reuniao - 0.15, 0.3), crianca = prog(t, c.a_crianca - 0.1, 0.3), moto = prog(t, c.a_moto - 0.25, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.35)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_acorda, s: 1.04, e: ease.inOut }, { t: c.a_reuniao, s: 1.0, e: ease.inOut }, { t: c.a_cozinha, s: 1.05, x: 24, y: -20, e: ease.inOut }, { t: c.a_crianca + 0.3, s: 1.05, x: -24, y: 20, e: ease.inOut }, { t: c.a_moto + 0.2, s: 1.05, x: -24, y: -20, e: ease.inOut }, { t: c.a_anote, s: 1.0, x: 0, y: 0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {bal > 0.01 ? <g opacity={fade(bal)}><path d="M150 130 H930 V400 H420 L360 470 L350 400 H150 Z" fill="rgba(7,8,10,0.85)" stroke={A.hex} strokeWidth={7} strokeLinejoin="round" /><text x={540} y={250} textAnchor="middle" fill={C.text} fontFamily={F.sans} fontWeight={800} fontSize={68}>Me conta a sua</text><text x={540} y={340} textAnchor="middle" fill={A.hex} fontFamily={F.sans} fontWeight={800} fontSize={84}>terça-feira</text>
            <g opacity={fade(prog(t, c.a_acorda - 0.4, 0.3))}><path d="M190 640 H890" stroke={C.muted} strokeWidth={5} strokeDasharray="12 14" /><path d={`M190 640 H${190 + 700 * prog(t, c.a_acorda - 0.2, 1.3, ease.inOut)}`} stroke={A.hex} strokeWidth={10} strokeLinecap="round" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${190 + i * 175} 616 V664`} stroke={LINHA} strokeWidth={6} />)}<Rot x={190} y={720} texto="ACORDA" p={1} cor={C.text} size={38} /><Rot x={890} y={720} texto="DORME" p={1} cor={C.text} size={38} /></g></g> : null}
          {casa > 0.01 ? <g transform="translate(108 90) scale(0.96)"><PlantaCasa p={casa} />
            <Rot x={150} y={52} texto="QUARTO 1" p={casa} size={34} /><Rot x={450} y={52} texto="QUARTO 2" p={casa} size={34} /><Rot x={715} y={52} texto="QUARTO 3" p={casa} size={34} /><Rot x={790} y={382} texto="SALA" p={casa} size={34} /><Rot x={215} y={625} texto="COZINHA" p={casa} cor={cozinha > 0.5 ? A.hex : C.muted} size={34} /><Rot x={735} y={622} texto="VAGA COBERTA" p={casa} cor={moto > 0.5 ? A.hex : C.muted} size={34} />
            <Tr d={ROTA} p={rota} cor={A.hex} w={12} />
            <Mesa p={cozinha} /><Berco p={crianca} t={t} /><Moto p={moto} />
            {nota > 0.01 ? <g><Ok x={330} y={560} p={nota} /><Ok x={862} y={170} p={prog(t, c.a_anote - 0.15, 0.3)} /><Ok x={862} y={500} p={prog(t, c.a_anote, 0.3)} /></g> : null}</g> : null}
          <Rot x={540} y={775} texto={moto > 0.3 ? "MOTO FORA DA CHUVA" : crianca > 0.3 ? "CRIANÇA DORME CEDO" : "REUNIÃO NA MESA"} p={cozinha * (1 - prog(t, c.a_anote - 0.4, 0.2))} cor={A.hex} size={42} />
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.a_interrompa - 0.75, 0.2))} size={58}>PEÇA <G>UMA HISTÓRIA</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_interrompa - 0.5, 0.3) * (1 - prog(t, c.a_reuniao - 0.75, 0.2))} size={58}>NÃO <R>INTERROMPA</R></TituloFolha>
      <TituloFolha p={prog(t, c.a_reuniao - 0.5, 0.3) * (1 - prog(t, c.a_anote - 0.5, 0.2))} size={58}>A ROTINA <G>APARECE</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_anote - 0.25, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>ANOTE E <G>PROCURE ISSO</G></TituloFolha>
      <SeloPlanta texto="ROTINA ILUSTRATIVA" p={prog(t, c.a_reuniao, 0.4) * (1 - prog(t, fim - 0.1, 0.3))} />
    </div>
  );
};

/* ------------------------------------------------ 4 · muitas e poucas ------------------------------------------------ */
export const Poucas: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.d_quartos - 0.5;
  if (t < ini - 0.05 || t > c.cta_quer + 0.4) return null;
  const k = prog(t, c.d_lugar - 0.3, 0.5), z = prog(t, c.d_poucas - 0.4, 0.5, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.3), 1 - prog(t, c.cta_quer - 0.2, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.04 }, { t: c.d_lugar, s: 1.0, e: ease.inOut }, { t: c.d_poucas, s: 1.04, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {Array.from({ length: 6 }, (_, i) => { const on = i === 4; const x = 108 + (i % 3) * 300, y = 130 + Math.floor(i / 3) * 320; const p = prog(t, ini + i * 0.08, 0.4); return <g key={i} transform={`translate(${x} ${y}) scale(${0.29 + (on ? 0.03 * z : 0)})`} opacity={on ? 1 : 1 - 0.72 * k}><PlantaCasa p={p} w={18} cor={on && k > 0.5 ? A.hex : LINHA} />{on ? <Tr d={ROTA} p={prog(t, c.d_lugar - 0.2, 1.0, ease.inOut)} cor={A.hex} w={34} /> : null}</g>; })}
          {Array.from({ length: 6 }, (_, i) => <Rot key={i} x={238 + (i % 3) * 300} y={(i === 4 ? 384 : 362) + Math.floor(i / 3) * 320} texto={i === 4 && k > 0.5 ? "CABE" : "3 QUARTOS"} p={prog(t, ini + 0.2 + i * 0.08, 0.3) * (i === 4 ? 1 : 1 - 0.55 * k)} cor={i === 4 && k > 0.5 ? A.hex : C.text} size={i === 4 && k > 0.5 ? 44 : 36} />)}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.d_lugar - 0.5, 0.2))} size={58}>3 QUARTOS: <R>MUITAS</R></TituloFolha>
      <TituloFolha p={prog(t, c.d_lugar - 0.25, 0.3)} size={58}>A TERÇA DELE: <G>POUCAS</G></TituloFolha>
    </div>
  );
};
