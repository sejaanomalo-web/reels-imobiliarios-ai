import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Contorno, LINHA, Prancha, SeloPlanta, TRACO, TituloFolha, clamp01, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0105-18 — "A escada de entulho" (grade 05/01/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: a escada em elevação; o primeiro degrau ganha azulejo, os vizinhos riem → os cacos saem do entulho para os degraus → 215 degraus, 125 m
 * → AZULEJO CERTO riscado, O QUE TINHA aceso. Folha 2: o estúdio que falta (câmera, luz, cenário) apaga, o celular acende, a pergunta do cliente
 * vira resposta de 30 s e cada resposta vira um degrau. Fonte: Wikipedia (Escadaria Selarón). Desenho ilustrativo, sem retrato do artista.
 */
const M = "JetBrains Mono";
const TOP = 380;
const fade = (p: number) => clamp01(p * 1.5);
const TELA = { x: 90, y: 60, w: 900, h: 744 };
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const R: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: C.warn }}>{children}</span>;
const Rot: React.FC<{ x: number; y: number; texto: string; p: number; cor?: string; size?: number; anchor?: "middle" | "end" | "start" }> = ({ x, y, texto, p, cor = C.muted, size = 24, anchor = "middle" }) => (
  <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily={M} fontWeight={700} fontSize={size} letterSpacing="0.06em" opacity={fade(p)}>{texto}</text>
);

/** Pessoa em símbolo de planta: cabeça e ombros. */
const Gente: React.FC<{ x: number; y: number; s?: number; cor?: string; cheio?: boolean; o?: number }> = ({ x, y, s = 1, cor = C.text, cheio = false, o = 1 }) => o < 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><path d="M-25 28 C-25 -3 25 -3 25 28 Z" fill={cheio ? cor : "#07080A"} stroke={cor} strokeWidth={5} strokeLinejoin="round" /><circle cy={-16} r={13} fill={cheio ? cor : "#07080A"} stroke={cor} strokeWidth={5} /></g>
);

/** Azulejo desenhado (lado 1, origem no centro). `v` escolhe o padrão. */
export const Azulejo: React.FC<{ x: number; y: number; w: number; h: number; v: number; o?: number }> = ({ x, y, w, h, v, o = 1 }) => {
  const k = v % 5; const cheio = k === 0, claro = k === 2;
  return (
    <g transform={`translate(${x} ${y})`} opacity={o}><rect x={-w / 2} y={-h / 2} width={w} height={h} fill={cheio ? A.hex : claro ? C.text : "#0B0F1C"} stroke="#07080A" strokeWidth={3} />
      {k === 0 ? <circle r={h * 0.24} fill="#01290B" /> : k === 1 ? <path d={`M0 ${-h * 0.34} L${w * 0.32} 0 L0 ${h * 0.34} L${-w * 0.32} 0 Z`} fill="none" stroke={C.text} strokeWidth={4} /> : k === 2 ? <path d={`M${-w * 0.36} ${h * 0.3} L0 ${-h * 0.3} L${w * 0.36} ${h * 0.3}`} fill="none" stroke="#0B0F1C" strokeWidth={5} /> : k === 3 ? <path d={`M${-w * 0.3} ${-h * 0.28} L${w * 0.3} ${h * 0.28} M${w * 0.3} ${-h * 0.28} L${-w * 0.3} ${h * 0.28}`} stroke={A.hex} strokeWidth={4} /> : <circle r={h * 0.27} fill="none" stroke={C.text} strokeWidth={4} />}</g>
  );
};
const CACOS = ["M-30 -22 L18 -30 L34 6 L4 28 L-26 16 Z", "M-26 -26 L28 -16 L20 26 L-18 22 Z", "M-32 -6 L-4 -30 L30 -14 L22 22 L-14 28 Z"];
/** Caco de azulejo. */
export const Caco: React.FC<{ x: number; y: number; s?: number; v?: number; rot?: number; on?: boolean; o?: number }> = ({ x, y, s = 1, v = 0, rot = 0, on = false, o = 1 }) => o < 0.01 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}><path d={CACOS[v % 3]} fill={on ? A.hex : v % 2 ? C.text : "#59606E"} stroke="#07080A" strokeWidth={4} strokeLinejoin="round" /><path d="M-14 -6 L2 -16 L16 0 L0 14 Z" fill="none" stroke={on ? "#01290B" : v % 2 ? "#0B0F1C" : C.text} strokeWidth={4} strokeLinejoin="round" /></g>
);
const N = 14, HD = 43, BASE = 782;
const larg = (i: number) => 470 - i * 15;
/** Escada vista de frente: `f(i)` = quanto de azulejo o degrau i já tem. */
export const Escada: React.FC<{ f: (i: number) => number; p?: number }> = ({ f, p = 1 }) => (
  <g>{Array.from({ length: N }, (_, i) => { const w = larg(i), y = BASE - (i + 1) * HD, n = 10; const k = f(i); const e = prog(p, i / N * 0.7, 0.3); return e < 0.01 ? null : (
    <g key={i} opacity={e}><rect x={540 - w / 2} y={y} width={w} height={HD} fill="#0D1326" stroke={LINHA} strokeWidth={TRACO} />
      {k > 0.01 ? Array.from({ length: n }, (_, j) => (j < k * n ? <Azulejo key={j} x={540 - w / 2 + (j + 0.5) * (w / n)} y={y + HD / 2 + 2} w={w / n - 2} h={HD - 7} v={i * 3 + j * 2 + (i % 3)} /> : null)) : null}
      <path d={`M${540 - w / 2 - 6} ${y} H${540 + w / 2 + 6}`} stroke={C.text} strokeWidth={5} /></g>); })}</g>
);

/* ------------------------------------------------ 1 · a escada ------------------------------------------------ */
const CARD = { x: 516, y: BASE - HD, w: 48, h: 40 };
export const Rua: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const mg = prog(t, c.a_camera - 0.95, 0.65, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA);
  const casa = prog(t, -0.4, 0.7, ease.out);
  const ri = prog(t, c.h_riram - 0.35, 0.25) * (1 - prog(t, c.t_rio - 0.35, 0.25));
  const pilha = prog(t, c.t_quebrado - 0.7, 0.35) * (1 - prog(t, c.p_duzentos - 0.3, 0.35));
  const cheia = prog(t, c.p_duzentos - 0.3, 1.4, ease.inOut), cota = prog(t, c.p_duzentos + 0.4, 0.5);
  const foto = prog(t, c.p_foto - 1.6, 0.35) * (1 - prog(t, c.v_certo - 1.3, 0.3));
  const ct = prog(t, c.v_certo - 0.7, 0.3) * (1 - prog(t, c.v_tinha - 0.45, 0.2)), risca = prog(t, c.v_certo + 0.05, 0.25), tin = prog(t, c.v_tinha - 0.3, 0.3);
  const painel = Math.max(ct, tin);
  const f = (i: number) => (i === 0 ? prog(t, c.h_azulejo - 0.35, 0.9) : i < 4 ? Math.max(prog(t, c.t_quebrado + 0.1 + i * 0.42, 0.5), 0) : prog(cheia, ((i - 4) / (N - 4)) * 0.75, 0.25));
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.09, x: 0, y: -22 }, { t: c.h_riram, s: 1.0, x: 0, y: 0, e: ease.inOut }, { t: c.t_selaron, s: 1.04, x: 14, e: ease.inOut }, { t: c.t_entulho, s: 1.06, x: -18, y: -14, e: ease.inOut }, { t: c.p_duzentos + 0.9, s: 1.0, x: 0, y: 0, e: ease.inOut }, { t: c.v_tinha, s: 1.04, e: ease.inOut }, { t: c.a_camera - 1.6, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <g transform={m.transform} opacity={m.opacity}>
            <g opacity={m.outros}>
              <Contorno {...TELA} p={prog(t, -0.5, 0.8, ease.out)} />
              {/* casas dos dois lados */}
              <g fill="none" stroke={LINHA} strokeWidth={TRACO + 1} strokeLinejoin="round" opacity={casa}>
                <path d={`M108 ${BASE} V330 H282 V${BASE} M96 330 L195 262 L294 330`} /><path d={`M798 ${BASE} V250 H972 V${BASE} M786 250 L885 184 L984 250`} />
                <rect x={158} y={380} width={74} height={86} /><rect x={848} y={300} width={74} height={86} /><rect x={848} y={452} width={74} height={86} />
                <path d={`M160 ${BASE} V640 a36 36 0 0 1 72 0 V${BASE}`} stroke={A.hex} />
              </g>
              <path d={`M98 ${BASE} H982`} stroke={LINHA} strokeWidth={TRACO + 4} pathLength={1} strokeDasharray={`${casa} 1.01`} />
              <Rot x={195} y={600} texto="A CASA" p={prog(t, c.h_escada, 0.3) * (1 - prog(t, c.h_riram - 0.4, 0.2))} cor={A.hex} size={32} />
              <g opacity={1 - 0.62 * painel}><Escada f={f} p={prog(t, -0.5, 0.9)} /></g>
              {/* vizinhos rindo */}
              {ri > 0.01 ? ([[195, 428, 0], [885, 348, 1], [885, 500, 2]] as [number, number, number][]).map(([x, y, i]) => <g key={i} opacity={fade(ri)} transform={`translate(0 ${-7 * Math.abs(Math.sin(t * 9 + i))})`}><Gente x={x} y={y} s={1.0} cor={C.warn} /><Rot x={x} y={y + 82} texto="HA HA HA" p={ri} cor={C.warn} size={32} /></g>) : null}
              {/* entulho e cacos que viram degrau */}
              {pilha > 0.01 ? <g opacity={fade(pilha)} transform={`translate(0 ${24 * (1 - pilha)})`}><path d={`M770 ${BASE - 4} L812 690 L852 706 L884 640 L926 688 L948 676 L980 ${BASE - 4} Z`} fill="#0B0F1C" stroke={C.text} strokeWidth={5} strokeLinejoin="round" />{[[822, 742, 0], [872, 700, 1], [915, 738, 2], [868, 758, 3], [945, 756, 1], [890, 668, 4]].map(([x, y, v], i) => <Caco key={i} x={x} y={y} v={v} s={0.72} rot={i * 47} />)}<Rot x={878} y={600} texto="ENTULHO" p={prog(t, c.t_entulho - 0.2, 0.25)} cor={C.text} size={36} /></g> : null}
              {t > c.t_quebrado - 0.3 && t < c.p_duzentos ? Array.from({ length: 9 }, (_, i) => { const a = c.t_quebrado - 0.1 + i * 0.2, k = prog(t, a, 0.55, ease.inOut); if (k <= 0 || k >= 1) return null; const gx = 420 + (i % 4) * 80, gy = BASE - HD * (1.5 + (i % 3)); return <Caco key={i} x={880 + (gx - 880) * k} y={690 + (gy - 690) * k - 130 * Math.sin(Math.PI * k)} v={i} s={0.8} rot={k * 260} on={i % 2 === 0} />; }) : null}
              {/* 215 degraus, 125 m */}
              {cota > 0.01 ? <g opacity={fade(cota) * (1 - painel)}><path d={`M746 ${BASE} V${BASE - (BASE - 180) * cota}`} stroke={A.hex} strokeWidth={5} /><path d={`M730 ${BASE} H762 M730 ${BASE - (BASE - 180) * cota} H762`} stroke={A.hex} strokeWidth={5} /></g> : null}
              <Rot x={885} y={600} texto="125 M" p={cota * (1 - painel)} cor={A.hex} size={44} />
              {foto > 0.01 ? <rect x={262} y={682} width={556} height={98} rx={12} fill="rgba(7,8,10,0.86)" opacity={foto} /> : null}
              {foto > 0.01 ? [0, 1, 2, 3, 4].map((i) => { const x = 318 + i * 111; const fl = ((t * 1.7 + i * 0.37) % 1) < 0.16; return <g key={i} opacity={fade(foto)}><Gente x={x} y={738} s={1.15} />{fl ? <circle cx={x + 20} cy={690} r={24} fill={C.text} opacity={0.85} /> : null}</g>; }) : null}
              {/* a escolha */}
              {painel > 0.01 ? (
                <g opacity={fade(painel)}><rect x={330} y={215} width={420} height={400} rx={14} fill="rgba(7,8,10,0.94)" stroke={tin > 0.4 ? A.hex : C.text} strokeWidth={6} />
                  {tin < 0.4 ? <g><g transform="translate(540 370) scale(2)"><rect x={-56} y={-56} width={112} height={112} fill="none" stroke={C.text} strokeWidth={4} strokeDasharray="10 7" /><path d="M0 -40 L40 0 L0 40 L-40 0 Z" fill="none" stroke={C.text} strokeWidth={4} strokeDasharray="10 7" /></g><path d={`M410 500 L${410 + 260 * risca} ${500 - 260 * risca}`} stroke={C.warn} strokeWidth={14} strokeLinecap="round" /><Rot x={540} y={570} texto="O CERTO" p={ct} cor={C.text} size={46} /></g>
                    : <g><Caco x={540} y={378} s={3.7 * (0.8 + 0.2 * tin)} on rot={-6} /><Rot x={540} y={570} texto="O QUE TINHA" p={tin} cor={A.hex} size={46} /></g>}</g>
              ) : null}
            </g>
            {mg > 0.01 ? <g opacity={clamp01(mg * 4)}><Azulejo x={540} y={BASE - HD / 2} w={48} h={40} v={3} /></g> : null}
          </g>
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, c.h_riram - 0.6, 0.2))} size={58}>AZULEJO NA <G>ESCADA</G></TituloFolha>
      <TituloFolha p={prog(t, c.h_riram - 0.35, 0.35) * (1 - prog(t, c.t_rio - 0.4, 0.2))} size={58}>OS VIZINHOS <R>RIRAM</R></TituloFolha>
      <TituloFolha p={prog(t, c.t_rio - 0.15, 0.35) * (1 - prog(t, c.t_selaron - 0.6, 0.2))} size={58}>RIO, <G>1990</G></TituloFolha>
      <TituloFolha p={prog(t, c.t_selaron - 0.35, 0.35) * (1 - prog(t, c.t_quebrado - 0.7, 0.2))} size={58}>JORGE <G>SELARÓN</G></TituloFolha>
      <TituloFolha p={prog(t, c.t_quebrado - 0.45, 0.35) * (1 - prog(t, c.p_duzentos - 0.55, 0.2))} size={58}>FEITA DE <G>CACOS</G></TituloFolha>
      <TituloFolha p={prog(t, c.p_duzentos - 0.3, 0.35) * (1 - prog(t, c.v_certo - 1.2, 0.2))} size={58}>HOJE: <G>215 DEGRAUS</G></TituloFolha>
      <TituloFolha p={prog(t, c.v_certo - 0.95, 0.35) * (1 - prog(t, c.v_tinha - 0.55, 0.2))} size={58}>ELE <R>NÃO ESPEROU</R></TituloFolha>
      <TituloFolha p={prog(t, c.v_tinha - 0.35, 0.35) * (1 - prog(t, c.a_camera - 1.0, 0.15))} size={58}><G>COMEÇOU</G> ASSIM MESMO</TituloFolha>
      <SeloPlanta texto="DESENHO ILUSTRATIVO" p={prog(t, 0.4, 0.4) * (1 - prog(t, c.a_camera - 1.5, 0.3))} />
    </div>
  );
};

/* ------------------------------------------------ 2 · o estúdio e a escada de vídeos ------------------------------------------------ */
export const Estudio: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_camera - 0.55;
  if (t < ini - 0.05 || t > c.cta_quer + 0.4) return null;
  const sai = prog(t, c.cta_quer - 0.2, 0.5);
  const base = prog(t, ini - 0.2, 0.45, ease.out);
  const falta = prog(t, c.a_material - 0.4, 0.4), cel = prog(t, c.a_celular - 0.55, 0.4, ease.out);
  const per = prog(t, c.a_pergunta - 0.35, 0.3), resp = prog(t, c.a_responda - 0.25, 0.3), tr = prog(t, c.a_trinta - 0.2, 1.3), sem = prog(t, c.a_nome - 0.4, 0.3);
  const esc = prog(t, c.a_amanha - 0.45, 0.45, ease.inOut);
  const nDeg = 1 + (t > c.a_amanha + 0.3 ? 1 : 0) + Math.floor(5.01 * prog(t, c.d_inteira - 0.45, 0.9));
  const caco = prog(t, c.d_caco - 0.3, 0.3);
  const itens: [string, number][] = [["CÂMERA", 225], ["LUZ", 540], ["CENÁRIO", 855]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - sai) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_celular, s: 1.05, y: -8, e: ease.inOut }, { t: c.a_pergunta, s: 1.0, y: 0, e: ease.inOut }, { t: c.a_trinta, s: 1.04, x: -12, e: ease.inOut }, { t: c.a_amanha, s: 1.0, x: 0, e: ease.inOut }, { t: c.d_caco, s: 1.05, x: 22, y: -16, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <Contorno {...TELA} p={base} />
          {esc < 0.99 ? (
            <g opacity={1 - esc}>
              {/* o que falta */}
              <g opacity={1 - 0.8 * falta}>
                {itens.map(([k, x], i) => { const p = prog(t, ini + 0.1 + i * 0.18, 0.25); return <g key={k} opacity={fade(p)}><g transform={`translate(${x} 215)`} fill="none" stroke={C.text} strokeWidth={6} strokeDasharray="13 9" strokeLinejoin="round" strokeLinecap="round">
                  {i === 0 ? <g><rect x={-62} y={-62} width={92} height={66} rx={8} /><path d="M30 -42 L62 -60 V2 L30 -14 M-16 4 L-52 86 M-16 4 L20 86 M-16 4 V86" /></g> : i === 1 ? <g><path d="M-52 -66 H52 L34 -2 H-34 Z M0 -2 V86 M-36 86 H36" /></g> : <g><rect x={-92} y={-66} width={184} height={122} /><path d="M-92 24 L-34 -20 L8 12 L48 -26 L92 10" /></g>}</g>
                  <Rot x={x} y={348} texto={k} p={p} cor={C.warn} size={36} /></g>; })}
              </g>
              {falta < 0.99 ? <g opacity={fade(prog(t, ini + 0.4, 0.3)) * (1 - falta)}><Gente x={540} y={560} s={2.9} /><Rot x={540} y={700} texto="VOCÊ, ESPERANDO" p={1} cor={C.text} size={40} /></g> : null}
              {/* o celular */}
              {cel > 0.01 ? <g transform={`translate(${540 + 210 * per} 575) scale(${0.7 + 0.3 * cel})`} opacity={fade(cel)}><rect x={-104} y={-190} width={208} height={380} rx={30} fill="#07080A" stroke={A.hex} strokeWidth={10} /><rect x={-82} y={-158} width={164} height={316} rx={8} fill={aa(0.12)} />
                {resp < 0.5 ? <g><circle r={50} fill="none" stroke={A.hex} strokeWidth={8} /><circle r={30} fill={A.hex} /></g> : <g><circle cx={-50} cy={-124} r={13} fill={C.warn} opacity={(t * 1.6) % 1 < 0.6 ? 1 : 0.25} /><g transform="translate(0 -18) scale(1.6)"><Gente x={0} y={0} s={1.3} cor={A.hex} cheio /></g><text y={128} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={48} fill={C.text}>{`0:${String(Math.round(30 * tr)).padStart(2, "0")}`}</text></g>}
                {resp > 0.01 ? <path d="M0 -218 H92 a42 42 0 0 1 42 42 V176 a42 42 0 0 1 -42 42 H-92 a42 42 0 0 1 -42 -42 V-176 a42 42 0 0 1 42 -42 Z" fill="none" stroke={A.hex} strokeWidth={12} pathLength={1} strokeDasharray={`${tr} 1.01`} /> : null}</g> : null}
              {/* a pergunta do cliente */}
              {per > 0.01 ? <g opacity={fade(per)} transform={`translate(${-30 * (1 - per)} 0)`}><path d="M150 430 H520 a22 22 0 0 1 22 22 V640 a22 22 0 0 1 -22 22 H226 L168 716 V662 H150 a22 22 0 0 1 -22 -22 V452 a22 22 0 0 1 22 -22 Z" fill="#07080A" stroke={C.text} strokeWidth={7} strokeLinejoin="round" />
                {sem < 0.5 ? <text x={160} y={490} fontFamily={F.sans} fontWeight={700} fontSize={34} fill={C.text} opacity={0.75}>Cliente</text> : <g><rect x={156} y={458} width={176 * sem} height={40} fill={A.hex} /></g>}
                <text x={160} y={560} fontFamily={F.sans} fontWeight={800} fontSize={48} fill={C.text}>O condomínio</text><text x={160} y={620} fontFamily={F.sans} fontWeight={800} fontSize={48} fill={C.text}>inclui a água?</text></g> : null}
            </g>
          ) : null}
          {/* cada resposta, um degrau */}
          {esc > 0.01 ? (
            <g opacity={esc}>
              {Array.from({ length: 7 }, (_, i) => { const on = i < nDeg; const x = 116 + i * 121, h = (i + 1) * 88; const pri = i === 0 && caco > 0.3; return <g key={i}><rect x={x} y={790 - h} width={121} height={h} fill={on ? (pri ? aa(0.3) : aa(0.09)) : "none"} stroke={on ? A.hex : LINHA} strokeWidth={on ? 6 : 3} strokeDasharray={on ? undefined : "10 10"} opacity={on ? 1 : 0.35} />{on ? <g transform={`translate(${x + 60} ${790 - h + 44})`}>{pri ? null : <path d="M-14 -20 L20 0 L-14 20 Z" fill={A.hex} />}</g> : null}</g>; })}
              {caco > 0.01 ? <Caco x={176} y={746} s={1.0 + 0.25 * caco} on o={caco} rot={-8} /> : null}
              {caco > 0.01 ? <circle cx={176} cy={746} r={64 + 6 * Math.sin(t * 6)} fill="none" stroke={A.hex} strokeWidth={7} opacity={caco} /> : null}
              <Rot x={330} y={170} texto={t < c.d_inteira - 0.5 ? "2 RESPOSTAS" : "7 RESPOSTAS"} p={prog(t, c.a_amanha + 0.3, 0.25)} cor={C.text} size={46} />
              <Rot x={330} y={235} texto="1 POR DIA" p={prog(t, c.a_amanha + 0.3, 0.25)} cor={A.hex} size={40} />
            </g>
          ) : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.35) * (1 - prog(t, c.a_material - 0.5, 0.2))} size={58}>ESPERANDO O <R>ESTÚDIO?</R></TituloFolha>
      <TituloFolha p={prog(t, c.a_material - 0.25, 0.35) * (1 - prog(t, c.a_pergunta - 0.6, 0.2))} size={58}>JÁ ESTÁ NO <G>CELULAR</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_pergunta - 0.35, 0.35) * (1 - prog(t, c.a_responda - 0.5, 0.2))} size={58}>PEGUE <G>UMA PERGUNTA</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_responda - 0.25, 0.35) * (1 - prog(t, c.a_nome - 0.6, 0.2))} size={58}>RESPONDA EM <G>30 S</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_nome - 0.4, 0.3) * (1 - prog(t, c.a_amanha - 0.45, 0.15))} size={58}>SEM O <G>NOME</G> DELE</TituloFolha>
      <TituloFolha p={prog(t, c.a_amanha - 0.25, 0.35) * (1 - prog(t, c.d_inteira - 0.6, 0.2))} size={58}>AMANHÃ, <G>OUTRA</G></TituloFolha>
      <TituloFolha p={prog(t, c.d_inteira - 0.4, 0.35)} size={58}>COMEÇA COM <G>UM CACO</G></TituloFolha>
      <SeloPlanta texto="EXEMPLO ILUSTRATIVO" p={prog(t, c.a_pergunta, 0.4) * (1 - prog(t, c.cta_quer - 0.4, 0.3))} />
    </div>
  );
};
