import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0422-18 — "A carta que chamou o Brasil de ilha" (grade 22/04/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: carta com a ilha; navios de 22 de abril; o que ele conta e a assinatura; contorno inteiro com um ponto na costa.
 * Folha 2 (mergulho): dez dias na praia; sala aberta e quarto fechado; laje e casa dos fundos; anúncio; lista do que não viu; volto, vídeo ou aviso; ouro; praia e ilha.
 * Contorno e desenhos ilustrativos, fora de escala. Fontes na Parte A do roteiro.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Ilha com coqueiro e mar (centro em 0, ~420 × 280). */
const Ilh: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={16}><path d="M-170 70 Q0 -70 170 70 Z" fill={ESC} /><path d="M10 0 Q0 -80 30 -130 M30 -130 Q-30 -160 -60 -116 M30 -130 Q80 -170 112 -120 M30 -130 Q20 -176 60 -186" /><path d="M-206 112 q34 -26 68 0 t68 0 t68 0 t68 0 t68 0 t68 0" strokeWidth={13} /></g>;
/** A carta com a ilha desenhada (centro em 0, ~620 × 560): `q` ilha acesa 0–1. */
export const Crv: React.FC<{ q: number; x?: number; y?: number; s?: number }> = ({ q, x = 540, y = 480, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-300 -260 Q-270 -290 -240 -260 H300 V230 Q270 270 240 230 H-300 Z" {...LJ} stroke={C.text} strokeWidth={17} fill={ESC} /><path d="M-230 -190 H230 M-230 -130 H100" {...LJ} stroke={C.muted} strokeWidth={13} /><Ilh x={0} y={60} s={1.08} k={q > 0.5 ? A.hex : C.text} /></g>;
/** Navio de velas (base em 0, ~220 × 230). */
const Nav: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={15}><path d="M-110 -50 H110 L76 0 H-76 Z" fill={ESC} /><path d="M0 -50 V-220 M-64 -190 Q-20 -130 -64 -76 H64 Q100 -130 64 -190 Z" fill={ESC} /><path d="M0 -170 V-96 M-32 -134 H38" strokeWidth={13} /></g>;
/** Contorno do país, simplificado (centro em 0, ~600 × 600): `k` cor. */
const Ctn: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M-230 -130 L-150 -160 L-120 -230 L-40 -246 L-10 -190 L70 -226 L96 -170 L170 -140 L290 -84 L304 -30 L250 40 L236 140 L150 190 L134 250 L60 340 L0 286 L32 232 L-20 172 L-36 80 L-126 36 L-206 -6 L-270 -24 L-286 -64 Z" {...LJ} stroke={k} strokeWidth={17} fill={ESC} />;
/** Papel (centro em 0, 400 × 520) com título. */
const Pp: React.FC<{ x: number; y: number; s?: number; k: string; a: string; za?: number; children?: React.ReactNode }> = ({ x, y, s = 1, k, a, za = 56, children }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-200} y={-260} width={400} height={520} rx={22} {...LJ} stroke={k} strokeWidth={16} fill={ESC} /><path d="M-200 -160 H200" {...LJ} stroke={k} strokeWidth={12} /><Tt x={0} y={-190} s={za} cor={k}>{a}</Tt>{children}</g>;

/* ------------------------------------------------ 1 · a carta ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0, X = seg("acao") + 0.55;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 0.95, 0.2);
  const abr = seg("abril") - 0.05, ass = seg("assina") - 0.05, vir = seg("virada") - 0.05, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q0 = w(-0.5, abr), q1 = w(abr, ass), q2 = w(ass, vir), q3 = prog(t, vir, 0.25);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text), vem = prog(t, c.t_navios - 1.6, 2.0, ease.out);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.03 }, { t: c.h_carta, s: 1.0, e: ease.inOut }, { t: c.h_ilha, s: 1.02, e: ease.inOut }, { t: c.t_abril, s: 1.0, e: ease.inOut }, { t: c.t_navios, s: 1.02, e: ease.inOut }, { t: c.t_rei, s: 1.0, e: ease.inOut }, { t: c.p_praia, s: 1.02, e: ease.inOut }, { t: c.p_assina, s: 1.0, e: ease.inOut }, { t: c.p_ilha, s: 1.02, e: ease.inOut }, { t: c.v_mentira, s: 1.0, e: ease.inOut }, { t: c.v_parte, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q0 > 0.01 ? <g opacity={q0}><Crv q={li(c.h_ilha)} /></g> : null}
            {q1 > 0.01 ? <g opacity={q1}><rect x={250} y={180} width={580} height={130} rx={18} {...LJ} stroke={on(c.t_abril)} strokeWidth={15} fill={ESC} /><Tt x={540} y={270} s={74} cor={on(c.t_abril)}>22 abr 1500</Tt>{[0, 1, 2].map((i) => <Nav key={i} x={1180 - (960 - i * 300) * vem + 0} y={[660, 620, 660][i]} s={[1, 1.16, 1][i]} k={on(c.t_navios + i * 0.1)} />)}<path d="M80 720 q50 -36 100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0" {...LJ} stroke={C.text} strokeWidth={16} /></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><path d="M190 200 H890 V760 H190 Z" {...LJ} stroke={C.text} strokeWidth={17} fill={ESC} />{([["praia", c.p_praia], ["águas", c.p_praia + 0.6], ["arvoredo", c.p_praia + 1.2]] as [string, number][]).map(([a, k], i) => <Tt key={a} x={540} y={300 + i * 92} s={64} cor={on(k)}>{a}</Tt>)}<path d="M250 548 H830" {...LJ} stroke={C.muted} strokeWidth={11} /><Tt x={540} y={630} s={54} cor={on(c.p_ilha)}>da vossa Ilha</Tt><Tt x={540} y={706} s={54} cor={on(c.p_ilha)}>de Vera Cruz</Tt></g> : null}
            {q3 > 0.01 ? <g opacity={q3}><Ctn x={530} y={450} s={0.94} k={li(c.v_parte) > 0.5 ? C.muted : C.text} /><circle cx={760} cy={520} r={li(c.v_parte) > 0.5 ? 34 : 18} fill={A.hex} /><path d="M800 520 H870" {...LJ} stroke={A.hex} strokeWidth={13} opacity={li(c.v_parte)} /><Tt x={936} y={512} s={46} cor={li(c.v_parte) > 0.5 ? A.hex : C.text}>ele viu</Tt><Tt x={936} y={566} s={46} cor={li(c.v_parte) > 0.5 ? A.hex : C.text}>isto</Tt></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={54} cor={C.text}>quanto</Tt><Tt x={540} y={730} s={66} cor={C.text}>ele viu?</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.3) * (1 - prog(t, abr - 0.12, 0.2))} size={56}>A PRIMEIRA CARTA: <G>UMA ILHA</G></TituloFolha>
      <TituloFolha p={prog(t, abr + 0.13, 0.3) * (1 - prog(t, ass - 0.12, 0.2))} size={56}>CAMINHA ESCREVE <G>AO REI</G></TituloFolha>
      <TituloFolha p={prog(t, ass + 0.13, 0.3) * (1 - prog(t, vir - 0.12, 0.2))} size={56}>ELE ASSINA <G>DA ILHA</G></TituloFolha>
      <TituloFolha p={prog(t, vir + 0.13, 0.3) * (1 - prog(t, X - 0.95, 0.2))} size={56}>ERA SÓ A PARTE <G>QUE ELE VIU</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · a captação ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const ini = seg("acao") + 0.15, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const sal = c.a_sala - 0.9, laj = c.a_laje - 1.1, anu = c.a_anuncia - 0.1, lis = c.a_lista - 1.5, vol = c.a_volto - 1.5, our = c.a_ouro - 4.0, end = seg("desfecho") - 0.05, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, sal), q2 = w(sal, laj), q3 = w(laj, anu), q4 = w(anu, lis), q5 = w(lis, vol), q6 = w(vol, our), q7 = w(our, end), q0 = prog(t, end, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text), ruim = (k: number) => (li(k) > 0.5 ? C.warn : C.text);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_dez, s: 1.0, e: ease.inOut }, { t: c.a_sala, s: 1.02, e: ease.inOut }, { t: c.a_quarto, s: 1.0, e: ease.inOut }, { t: c.a_laje, s: 1.02, e: ease.inOut }, { t: c.a_fundos, s: 1.0, e: ease.inOut }, { t: c.a_anuncia, s: 1.02, e: ease.inOut }, { t: c.a_lista, s: 1.0, e: ease.inOut }, { t: c.a_forro, s: 1.02, e: ease.inOut }, { t: c.a_quintal, s: 1.0, e: ease.inOut }, { t: c.a_volto, s: 1.02, e: ease.inOut }, { t: c.a_video, s: 1.0, e: ease.inOut }, { t: c.a_falta, s: 1.02, e: ease.inOut }, { t: c.a_ouro, s: 1.0, e: ease.inOut }, { t: c.d_praia, s: 1.02, e: ease.inOut }, { t: c.d_ilha, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><rect x={310} y={190} width={460} height={150} rx={20} {...LJ} stroke={on(c.a_dez)} strokeWidth={16} fill={ESC} /><Tt x={540} y={294} s={84} cor={on(c.a_dez)}>10 dias</Tt><path d="M90 740 Q240 640 420 690 Q510 712 560 752" {...LJ} stroke={on(c.a_dez + 1.2)} strokeWidth={20} /><path d="M560 740 q40 -28 80 0 t80 0 t80 0 t80 0 t80 0" {...LJ} stroke={C.muted} strokeWidth={13} /><Nav x={800} y={700} s={0.7} k={C.text} /><g {...LJ} stroke={C.text} strokeWidth={15}><circle cx={290} cy={520} r={34} fill={ESC} /><path d="M290 556 V620 M250 586 H330 M290 620 L262 668 M290 620 L318 664" /></g></g> : null}
          {q2 > 0.01 ? <g opacity={q2}><path d="M130 200 H950 V760 H130 Z" {...LJ} stroke={C.text} strokeWidth={19} fill={ESC} /><path d="M540 200 V400 M540 560 V760" {...LJ} stroke={C.text} strokeWidth={17} /><rect x={162} y={232} width={346} height={496} fill={li(c.a_sala) > 0.5 ? aa(0.24) : "none"} /><Tt x={334} y={500} s={84} cor={on(c.a_sala)}>sala</Tt><Tt x={752} y={320} s={76} cor={ruim(c.a_quarto)}>quarto</Tt><g {...LJ} stroke={ruim(c.a_quarto)} strokeWidth={19}><path d="M686 490 V440 Q686 380 752 380 Q818 380 818 440 V490" /><path d="M650 490 H854 V660 H650 Z" fill={ESC} /><path d="M752 556 V596" strokeWidth={24} /></g></g> : null}
          {q3 > 0.01 ? <g opacity={q3}><path d="M70 750 H1010" {...LJ} stroke={C.text} strokeWidth={17} /><path d="M130 750 V420 H580 V750" {...LJ} stroke={C.text} strokeWidth={17} fill={ESC} /><path d="M100 400 H610" {...LJ} stroke={ruim(c.a_laje)} strokeWidth={28} /><Tt x={355} y={350} s={70} cor={ruim(c.a_laje)}>laje?</Tt><path d="M200 750 V590 H300 V750 M390 540 H510 V640 H390 Z" {...LJ} stroke={C.muted} strokeWidth={13} /><g opacity={0.35 + 0.65 * li(c.a_fundos - 0.6)}><path d="M700 750 V580 H960 V750 M670 590 L830 470 L990 590" {...LJ} stroke={ruim(c.a_fundos - 0.6)} strokeWidth={17} strokeDasharray="26 22" /><Tt x={830} y={690} s={50} cor={ruim(c.a_fundos - 0.6)}>fundos?</Tt></g></g> : null}
          {q4 > 0.01 ? <g opacity={q4}><path d="M210 200 H870 V760 H210 Z" {...LJ} stroke={on(c.a_anuncia)} strokeWidth={18} fill={ESC} /><Tt x={540} y={304} s={84} cor={on(c.a_anuncia)}>anúncio</Tt><path d="M270 350 H810 V590 H270 Z M270 590 L430 450 L550 560 L640 490 L810 590" {...LJ} stroke={C.text} strokeWidth={14} /><Tt x={540} y={700} s={68} cor={C.text}>casa completa</Tt></g> : null}
          {q5 > 0.01 ? <g opacity={q5}><path d="M170 190 H910 V770 H170 Z" {...LJ} stroke={C.text} strokeWidth={17} fill={ESC} /><Tt x={540} y={284} s={70} cor={on(c.a_lista)}>o que eu não vi?</Tt><path d="M230 326 H850" {...LJ} stroke={C.muted} strokeWidth={11} />{([["quarto fechado", c.a_forro - 1.2], ["forro", c.a_forro], ["quintal até o muro", c.a_quintal]] as [string, number][]).map(([a, k], i) => <g key={a} opacity={0.25 + 0.75 * li(k)}><rect x={230} y={378 + i * 124} width={64} height={64} rx={10} {...LJ} stroke={on(k)} strokeWidth={13} /><text x={330} y={432 + i * 124} fontFamily={F.sans} fontSize={56} fontWeight={800} fill={on(k)}>{a}</text></g>)}</g> : null}
          {q6 > 0.01 ? <g opacity={q6}>{([["volto lá", c.a_volto], ["peço um vídeo", c.a_video], ["escrevo que falta", c.a_falta]] as [string, number][]).map(([a, k], i) => <g key={a} transform={`translate(160 ${190 + i * 196})`} opacity={0.3 + 0.7 * li(k)}><rect width={760} height={166} rx={22} {...LJ} stroke={on(k)} strokeWidth={16} fill={ESC} /><Tt x={380} y={108} s={74} cor={on(k)}>{a}</Tt></g>)}</g> : null}
          {q7 > 0.01 ? <g opacity={q7}><Pp x={540} y={480} s={1.1} k={C.text} a="ao rei" za={66}><Tt x={0} y={-30} s={96} cor={on(c.a_ouro)}>ouro?</Tt><path d="M-140 30 H140" {...LJ} stroke={C.muted} strokeWidth={12} /><Tt x={0} y={118} s={56} cor={on(c.a_ouro - 1.0)}>ainda não</Tt><Tt x={0} y={190} s={56} cor={on(c.a_ouro - 1.0)}>sabemos</Tt></Pp></g> : null}
          {q0 > 0.01 ? <g opacity={q0}><path d="M110 200 H520 V760 H110 Z M560 200 H970 V760 H560 Z" {...LJ} stroke={C.muted} strokeWidth={14} fill={ESC} /><path d="M140 600 Q230 520 330 560 T490 480 M150 660 q34 -24 68 0 t68 0 t68 0 t68 0" {...LJ} stroke={on(c.d_praia)} strokeWidth={17} /><Tt x={315} y={310} s={68} cor={on(c.d_praia)}>a praia</Tt><Ilh x={765} y={560} s={0.84} k={ruim(c.d_ilha)} /><Tt x={765} y={310} s={68} cor={ruim(c.d_ilha)}>a ilha</Tt></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, sal - 0.12, 0.2))} size={56}>DEZ DIAS, <G>SÓ A PRAIA</G></TituloFolha>
      <TituloFolha p={prog(t, sal + 0.13, 0.3) * (1 - prog(t, laj - 0.12, 0.2))} size={56}>“DEPOIS <G>VOCÊ VÊ”</G></TituloFolha>
      <TituloFolha p={prog(t, laj + 0.13, 0.3) * (1 - prog(t, anu - 0.12, 0.2))} size={56}>VOCÊ NÃO SUBIU <G>NEM ENTROU</G></TituloFolha>
      <TituloFolha p={prog(t, anu + 0.13, 0.3) * (1 - prog(t, lis - 0.12, 0.2))} size={56}>E MESMO ASSIM <G>ANUNCIOU</G></TituloFolha>
      <TituloFolha p={prog(t, lis + 0.13, 0.3) * (1 - prog(t, vol - 0.12, 0.2))} size={56}>ANTES, FAÇA <G>UMA LISTA</G></TituloFolha>
      <TituloFolha p={prog(t, vol + 0.13, 0.3) * (1 - prog(t, our - 0.12, 0.2))} size={56}>PARA CADA UM, <G>ESCOLHA</G></TituloFolha>
      <TituloFolha p={prog(t, our + 0.13, 0.3) * (1 - prog(t, end - 0.12, 0.2))} size={56}>NÃO INVENTE <G>O RESTO</G></TituloFolha>
      <TituloFolha p={prog(t, end + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={56}>QUEM VÊ A PRAIA <G>VENDE ILHA</G></TituloFolha>
    </div>
  );
};
