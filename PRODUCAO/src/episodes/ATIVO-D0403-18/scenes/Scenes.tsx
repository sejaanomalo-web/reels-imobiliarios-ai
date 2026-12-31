import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0403-18 — "A cidade que queima por baixo" (grade 03/04/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: corte do chão com casas em cima e fogo na camada de carvão; lixão que passa para a mina; dezesseis anos de tentativas; apagar × mudar os moradores.
 * Folha 2 (mergulho): mancha na parede, já consertei × quantas vezes, uma vez com nota, três remendos sem causa, soma do gasto, de onde vem a água, ficha, mancha que volta.
 * Desenhos ilustrativos, fora de escala.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Chama (base em 0, ~130 × 200). */
const Fog: React.FC<{ x: number; y: number; s?: number; t?: number; k?: string }> = ({ x, y, s = 1, t = 0, k = C.warn }) => <g transform={`translate(${x} ${y}) scale(${s * (1 + 0.05 * Math.sin(t * 9 + x))} ${s * (1 + 0.09 * Math.sin(t * 11 + x * 2))})`}><path d="M0 0 C-62 -6 -70 -76 -28 -122 C-30 -92 -12 -84 -6 -100 C-14 -150 8 -180 28 -198 C24 -150 74 -112 64 -56 C58 -20 36 -2 0 0 Z" {...LJ} stroke={k} strokeWidth={14} fill={ESC} /></g>;
/** Casa (base em 0, ~180 × 180). */
const Lar: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={14}><path d="M-70 0 V-96 H70 V0 Z" fill={ESC} /><path d="M-94 -88 L0 -176 L94 -88" /><rect x={-18} y={-54} width={36} height={54} /></g>;
/** Corte do chão: casas em cima, camada de carvão e fogo embaixo. `f` 0–1 fogo, `k` cor do chão. */
export const Cor: React.FC<{ t: number; f: number; k: string }> = ({ t, f, k }) => <g>{[220, 420, 640, 860].map((x, i) => <Lar key={x} x={x} y={318} s={[1, 1.16, 0.96, 1.1][i]} k={C.text} />)}<path d="M80 326 H1000" {...LJ} stroke={k} strokeWidth={20} /><path d="M80 470 Q300 430 540 470 T1000 460 V720 Q760 748 540 720 T80 730 Z" {...LJ} stroke={C.muted} strokeWidth={14} fill={ESC} /><g opacity={f}>{[180, 330, 480, 630, 780, 920].map((x, i) => <Fog key={x} x={x} y={706} s={[1, 0.8, 1.06, 0.84, 1, 0.7][i]} t={t} />)}</g></g>;
/** Pessoa (~44 × 100, base em 0). */
const Gt: React.FC<{ x: number; y: number; s?: number; cor: string }> = ({ x, y, s = 1, cor }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={5}><circle cy={-86} r={14} fill={ESC} /><path d="M-22 0 V-40 Q-22 -64 0 -64 Q22 -64 22 -40 V0 Z" fill={ESC} /></g>;
/** Balão de fala (canto em 0): `e` ponta à direita. */
const Bla: React.FC<{ x: number; y: number; w: number; h: number; k: string; e?: boolean }> = ({ x, y, w, h, k, e }) => <path transform={`translate(${x} ${y})`} d={`M36 0 H${w - 36} Q${w} 0 ${w} 36 V${h - 36} Q${w} ${h} ${w - 36} ${h} ${e ? `H${w - 90} L${w - 120} ${h + 64} L${w - 180} ${h}` : `H180 L120 ${h + 64} L90 ${h}`} H36 Q0 ${h} 0 ${h - 36} V36 Q0 0 36 0 Z`} {...LJ} stroke={k} strokeWidth={15} fill={ESC} />;
/** Mancha (centro em 0, ~300 × 220). */
const Mnc: React.FC<{ x: number; y: number; s?: number; k: string; f?: string }> = ({ x, y, s = 1, k, f = "none" }) => s < 0.02 ? null : <path transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={15} fill={f} d="M-140 10 Q-160 -60 -84 -74 Q-50 -120 14 -96 Q84 -124 112 -62 Q166 -40 138 20 Q146 84 76 82 Q30 124 -30 92 Q-116 104 -140 10 Z" />;

/* ------------------------------------------------ 1 · a cidade ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0, X = seg("acao") + 0.75;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 0.95, 0.2);
  const min = seg("mina") - 0.05, ten = seg("tentativas") - 0.05, vir = seg("virada") - 0.05, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(-0.5, min), q2 = w(min, ten), q3 = w(ten, vir), q4 = prog(t, vir, 0.25);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  const al = (k: number) => (li(k) > 0.5 ? C.warn : C.text);
  const chama = 1.5 - 1.0 * prog(t, c.p_apagar - 0.2, 1.4, ease.inOut) + 1.2 * prog(t, c.p_voltava - 0.5, 0.6, ease.out);
  const anos = Math.max(1, Math.round(16 * prog(t, c.p_apagar - 0.1, 1.5, ease.linear)));
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.03 }, { t: c.h_fogo, s: 1.0, e: ease.inOut }, { t: c.h_chao, s: 1.02, e: ease.inOut }, { t: c.t_lixao, s: 1.0, e: ease.inOut }, { t: c.t_carvao, s: 1.02, e: ease.inOut }, { t: c.p_apagar, s: 1.0, e: ease.inOut }, { t: c.p_voltava, s: 1.02, e: ease.inOut }, { t: c.v_caro, s: 1.0, e: ease.inOut }, { t: c.v_moradores, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q1 > 0.01 ? <g opacity={q1}><Cor t={t} f={0.35 + 0.65 * li(c.h_fogo)} k={on(c.h_chao)} /></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><Tt x={540} y={130} s={76} cor={C.text}>Centralia, 1962</Tt><path d="M80 380 H1000" {...LJ} stroke={C.text} strokeWidth={18} /><g opacity={0.35 + 0.65 * li(c.t_lixao)}><path d="M130 376 Q170 280 250 296 Q300 236 360 300 Q420 300 440 376 Z" {...LJ} stroke={al(c.t_lixao)} strokeWidth={16} fill={ESC} /><g opacity={li(c.t_lixao)}><Fog x={280} y={296} s={0.62} t={t} /></g><Tt x={620} y={330} s={70} cor={al(c.t_lixao)}>lixão</Tt></g><path d="M290 396 V520 Q290 600 400 600" {...LJ} stroke={C.warn} strokeWidth={20} pathLength={1} strokeDasharray={`${prog(t, c.t_carvao - 1.5, 1.2, ease.inOut)} 2`} /><g opacity={0.35 + 0.65 * li(c.t_carvao)}><path d="M430 500 H990 V730 H430 Z" {...LJ} stroke={al(c.t_carvao)} strokeWidth={16} fill={ESC} /><Tt x={650} y={590} s={64} cor={C.text}>carvão</Tt><g opacity={li(c.t_carvao)}>{[530, 700, 880].map((x, i) => <Fog key={x} x={x} y={726} s={[0.5, 0.56, 0.76][i]} t={t} />)}</g></g></g> : null}
            {q3 > 0.01 ? <g opacity={q3}><Fog x={330} y={690} s={Math.max(0.3, chama * 1.5)} t={t} k={C.warn} /><path d="M110 712 H560" {...LJ} stroke={C.muted} strokeWidth={17} /><Tt x={780} y={420} s={280} cor={li(c.p_voltava) > 0.5 ? C.warn : C.text}>{String(anos)}</Tt><Tt x={780} y={530} s={84} cor={C.text}>anos</Tt><g opacity={li(c.p_voltava)}><Tt x={780} y={680} s={80} cor={C.warn}>e voltava</Tt></g></g> : null}
            {q4 > 0.01 ? <g opacity={q4}><path d="M100 640 H980" {...LJ} stroke={C.muted} strokeWidth={17} />{[["apagar", 480, c.v_caro], ["mudar", 60, c.v_moradores]].map(([a, h, k0], i) => { const k = Number(k0), hh = Number(h) * prog(t, k - 0.5, 0.5, ease.out); return <g key={String(a)} opacity={0.35 + 0.65 * li(k)}><rect x={180 + i * 440} y={636 - hh} width={280} height={hh} {...LJ} stroke={i ? on(k) : al(k)} strokeWidth={17} fill={ESC} /><Tt x={320 + i * 440} y={730} s={74} cor={C.text}>{String(a)}</Tt></g>; })}<Tt x={320} y={380} s={68} cor={C.warn} o={li(c.v_caro + 0.2)}>663 mi</Tt><Tt x={320} y={460} s={48} cor={C.text} o={li(c.v_caro + 0.2)}>de dólares</Tt><g opacity={li(c.v_moradores + 0.1)}><Lar x={760} y={440} s={1.1} k={A.hex} /><Tt x={760} y={540} s={84} cor={A.hex}>42 mi</Tt></g></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={58} cor={C.text}>no seu</Tt><Tt x={540} y={730} s={58} cor={C.text}>imóvel</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.3) * (1 - prog(t, min - 0.12, 0.2))} size={56}>FOGO <G>EMBAIXO DA CIDADE</G></TituloFolha>
      <TituloFolha p={prog(t, min + 0.13, 0.3) * (1 - prog(t, ten - 0.12, 0.2))} size={56}>COMEÇOU NUM <G>LIXÃO</G></TituloFolha>
      <TituloFolha p={prog(t, ten + 0.13, 0.3) * (1 - prog(t, vir - 0.12, 0.2))} size={56}>TENTARAM <G>APAGAR</G></TituloFolha>
      <TituloFolha p={prog(t, vir + 0.13, 0.3) * (1 - prog(t, X - 0.95, 0.2))} size={56}>SAIU MAIS BARATO <G>MUDAR</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · a mancha que volta ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const ini = seg("acao") + 0.35, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const con = c.a_consertei - 1.2, uma = c.a_uma + 0.4, tre = c.a_tres - 0.35, som = c.a_some + 0.2, agu = c.a_agua - 2.4, fic = c.a_ficha - 1.1, des = seg("desfecho") - 0.05, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, con), q2 = w(con, uma), q3 = w(uma, tre), q4 = w(tre, som), q5 = w(som, agu), q6 = w(agu, fic), q7 = w(fic, des), q8 = prog(t, des, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  const al = (k: number) => (li(k) > 0.5 ? C.warn : C.text);
  const pinga = (t * 0.9) % 1;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_mancha, s: 1.0, e: ease.inOut }, { t: c.a_consertei, s: 1.02, e: ease.inOut }, { t: c.a_vezes, s: 1.0, e: ease.inOut }, { t: c.a_nota, s: 1.02, e: ease.inOut }, { t: c.a_tres, s: 1.0, e: ease.inOut }, { t: c.a_causa, s: 1.02, e: ease.inOut }, { t: c.a_agua, s: 1.0, e: ease.inOut }, { t: c.a_ficha, s: 1.02, e: ease.inOut }, { t: c.d_volta, s: 1.0, e: ease.inOut }, { t: c.d_adiado, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><path d="M120 90 H940 V720 H120 Z M120 660 H940" {...LJ} stroke={C.text} strokeWidth={18} fill={ESC} /><rect x={180} y={420} width={200} height={300} {...LJ} stroke={C.muted} strokeWidth={14} fill={ESC} /><Mnc x={650} y={330} s={1.3 * li(c.a_mancha)} k={C.warn} f="rgba(7,8,10,0.4)" /></g> : null}
          {q2 > 0.01 ? <g opacity={q2}><Gt x={250} y={740} s={2.6} cor={C.text} /><Gt x={810} y={740} s={2.6} cor={on(c.a_vezes)} /><Bla x={90} y={110} w={440} h={200} k={C.text} /><Tt x={310} y={236} s={61} cor={C.text}>já consertei</Tt><g opacity={li(c.a_vezes - 0.2)}><Bla x={560} y={160} w={410} h={230} k={A.hex} e /><Tt x={765} y={262} s={74} cor={A.hex}>quantas</Tt><Tt x={765} y={346} s={74} cor={A.hex}>vezes?</Tt></g></g> : null}
          {q3 > 0.01 ? <g opacity={q3}><Tt x={300} y={500} s={330} cor={A.hex}>1</Tt><Tt x={300} y={620} s={80} cor={C.text}>vez</Tt><g opacity={0.35 + 0.65 * li(c.a_nota - 0.6)}><path d="M560 130 H930 V700 l-46 -34 l-46 34 l-46 -34 l-46 34 l-47 -34 l-46 34 l-46 -34 l-47 34 Z" {...LJ} stroke={on(c.a_nota)} strokeWidth={17} fill={ESC} /><Tt x={745} y={250} s={88} cor={on(c.a_nota)}>nota</Tt><path d="M620 330 H870 M620 400 H870" {...LJ} stroke={C.muted} strokeWidth={16} /><Tt x={745} y={540} s={72} cor={C.text} o={li(c.a_nota + 0.5)}>e data</Tt></g></g> : null}
          {q4 > 0.01 ? <g opacity={q4}>{[0, 1, 2].map((i) => <g key={i} opacity={0.25 + 0.75 * li(c.a_tres - 0.05 + i * 0.3)}><rect x={90 + i * 306} y={150} width={280} height={320} rx={20} {...LJ} stroke={al(c.a_tres + i * 0.3)} strokeWidth={16} fill={ESC} /><Mnc x={230 + i * 306} y={300} s={0.62 + i * 0.07} k={C.warn} /><Tt x={230 + i * 306} y={446} s={56} cor={C.text}>{`${i + 1}ª`}</Tt></g>)}<g opacity={li(c.a_causa - 0.7)}><Tt x={530} y={650} s={104} cor={C.warn}>e a causa?</Tt></g></g> : null}
          {q5 > 0.01 ? <g opacity={q5}>{[0, 1, 2].map((i) => <g key={i} opacity={0.3 + 0.7 * li(som + 0.45 + i * 0.3)}><rect x={130 + i * 280} y={120} width={240} height={280} rx={18} {...LJ} stroke={C.text} strokeWidth={16} fill={ESC} /><Tt x={250 + i * 280} y={296} s={104} cor={C.text}>R$</Tt></g>)}<path d="M130 470 H930" {...LJ} stroke={A.hex} strokeWidth={18} opacity={li(som + 1.3)} /><g opacity={li(som + 1.4)}><Tt x={530} y={640} s={130} cor={A.hex}>= quanto?</Tt></g></g> : null}
          {q6 > 0.01 ? <g opacity={q6}><path d="M130 90 V730 M320 90 V730" {...LJ} stroke={C.text} strokeWidth={18} /><path d="M225 90 V730" {...LJ} stroke={C.muted} strokeWidth={34} /><circle cx={225} cy={360} r={118} {...LJ} stroke={on(c.a_agua)} strokeWidth={22} fill="none" /><path d="M306 446 L430 560" {...LJ} stroke={on(c.a_agua)} strokeWidth={34} /><path d="M225 330 q-26 40 0 60 q26 -20 0 -60" {...LJ} stroke={C.warn} strokeWidth={14} fill={ESC} transform={`translate(${14 + 30 * pinga} ${200 * pinga})`} opacity={1 - pinga} /><Gt x={540} y={740} s={3} cor={A.hex} /><Tt x={760} y={230} s={76} cor={C.text}>de onde</Tt><Tt x={760} y={320} s={76} cor={on(c.a_agua)}>vem a água?</Tt><g opacity={li(c.a_agua + 1.0)}><Tt x={800} y={560} s={58} cor={C.muted}>pintura:</Tt><Tt x={800} y={636} s={68} cor={C.warn}>só depois</Tt></g></g> : null}
          {q7 > 0.01 ? <g opacity={q7}><rect x={150} y={80} width={760} height={660} rx={30} {...LJ} stroke={on(c.a_ficha)} strokeWidth={18} fill={ESC} /><Tt x={530} y={186} s={84} cor={on(c.a_ficha)}>ficha</Tt><path d="M210 230 H850" {...LJ} stroke={C.muted} strokeWidth={14} />{["o que era", "quem resolveu", "quando"].map((a, i) => { const k = c.a_ficha + 0.5 + i * 0.75; return <g key={a} opacity={0.3 + 0.7 * li(k)}><circle cx={250} cy={326 + i * 146} r={34} {...LJ} stroke={on(k)} strokeWidth={14} />{li(k) > 0.5 ? <path d={`M235 ${328 + i * 146} l11 12 l20 -24`} {...LJ} stroke={A.hex} strokeWidth={13} /> : null}<Tt x={580} y={352 + i * 146} s={72} cor={C.text}>{a}</Tt></g>; })}</g> : null}
          {q8 > 0.01 ? <g opacity={q8}><rect x={130} y={90} width={800} height={470} rx={20} {...LJ} stroke={C.text} strokeWidth={18} fill={ESC} /><Mnc x={530} y={330} s={1.5 * prog(t, c.d_volta - 0.3, 0.6, ease.out)} k={C.warn} /><g opacity={li(c.d_adiado - 0.5)}><Tt x={530} y={700} s={104} cor={C.warn}>só adiado</Tt></g></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, con - 0.12, 0.2))} size={56}>OLHE A <G>SUA PAREDE</G></TituloFolha>
      <TituloFolha p={prog(t, con + 0.13, 0.3) * (1 - prog(t, uma - 0.12, 0.2))} size={56}>NÃO PARE NO <G>JÁ CONSERTEI</G></TituloFolha>
      <TituloFolha p={prog(t, uma + 0.13, 0.3) * (1 - prog(t, tre - 0.12, 0.2))} size={56}>NÃO VOLTOU? <G>GUARDE</G></TituloFolha>
      <TituloFolha p={prog(t, tre + 0.13, 0.3) * (1 - prog(t, som - 0.12, 0.2))} size={56}>TRÊS VEZES? <G>FALTA A CAUSA</G></TituloFolha>
      <TituloFolha p={prog(t, som + 0.13, 0.3) * (1 - prog(t, agu - 0.12, 0.2))} size={56}>SOME O QUE <G>JÁ GASTOU</G></TituloFolha>
      <TituloFolha p={prog(t, agu + 0.13, 0.3) * (1 - prog(t, fic - 0.12, 0.2))} size={56}>ACHE A <G>ORIGEM</G></TituloFolha>
      <TituloFolha p={prog(t, fic + 0.13, 0.3) * (1 - prog(t, des - 0.12, 0.2))} size={56}>ESCREVA <G>NA FICHA</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={56}>SE VOLTA, <G>NÃO CONSERTOU</G></TituloFolha>
    </div>
  );
};
