import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0308-18 — "A ponte que continuou sem o engenheiro" (grade 08/03/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: ponte pela metade e o engenheiro de cama, trabalho debaixo do rio, Emily leva os papéis até a obra, ponte aberta em 1883, a cama do corretor.
 * Folha 2 (mergulho): obra parada e sem receber, doze pagamentos do INSS, acidente, trinta dias, colega com a lista, comissão combinada, ponte em pé. Desenhos simplificados.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Ponte com duas torres (900 × 440; tabuleiro em 0): `p` 0–1 constrói da esquerda para a direita. */
export const Pnt: React.FC<{ x: number; y: number; s?: number; p: number; cor?: string }> = ({ x, y, s = 1, p, cor = C.text }) => { const tor = (k: number, on: boolean) => <g key={k} opacity={on ? 1 : 0.35}><path d={`M${k - 52} 130 V-300 H${k + 52} V130 Z`} stroke={on ? cor : C.muted} strokeDasharray={on ? "none" : "22 18"} fill={ESC} /><path d={`M${k - 28} -20 V-170 Q${k - 28} -206 ${k - 14} -224 Q${k} -206 ${k} -170 V-20 M${k} -20 V-170 Q${k} -206 ${k + 14} -224 Q${k + 28} -206 ${k + 28} -170 V-20`} stroke={on ? cor : C.muted} strokeWidth={8} /></g>; const ate = -450 + 900 * p; return <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} strokeWidth={12}><path d={`M-450 0 H${ate}`} stroke={cor} strokeWidth={16} />{p < 0.99 ? <path d={`M${ate + 30} 0 H450`} stroke={C.muted} strokeDasharray="22 18" strokeWidth={9} /> : null}<path d={`M-450 -10 L-250 -296${p > 0.55 ? " Q0 190 250 -296 L450 -10" : ""}`} stroke={cor} strokeWidth={9} />{p > 0.55 ? [-160, -96, -32, 32, 96, 160].map((k) => <path key={k} d={`M${k} 0 V${-52 - (k * k) / 175}`} stroke={cor} strokeWidth={6} />) : null}{tor(-250, true)}{tor(250, p > 0.55)}</g>; };
/** Pessoa deitada na cama (380 × 190; chão em 0). */
const Cma: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = C.text }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={13}><path d="M-190 0 V-170 M-190 -46 H190 V0 M190 -46 V-96" /><circle cx={-122} cy={-96} r={34} fill={ESC} /><path d="M-76 -50 Q-60 -112 10 -108 H140 Q176 -104 180 -50" fill={ESC} /></g>;
/** Mulher em linha (~120 × 290; pés em 0). */
const Mlh: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = A.hex }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={12}><circle cx={30} cy={-272} r={14} fill={ESC} /><circle cy={-248} r={33} fill={ESC} /><path d="M-26 -206 H26 L34 -128 L74 0 H-74 L-34 -128 Z" fill={ESC} /><path d="M-26 -198 L-56 -130 M26 -198 L62 -150" /></g>;
/** Rolo de papéis em linha (100 × 70). */
const Rol: React.FC<{ x: number; y: number; cor?: string }> = ({ x, y, cor = A.hex }) => <g transform={`translate(${x} ${y})`} {...LJ} stroke={cor} strokeWidth={10}><rect x={-46} y={-60} width={92} height={120} rx={8} fill={ESC} /><path d="M-24 -28 H24 M-24 0 H24 M-24 28 H6" strokeWidth={8} /></g>;
/** Água em ondas numa largura. */
const Agu: React.FC<{ y: number; x0?: number; x1?: number }> = ({ y, x0 = 110, x1 = 970 }) => <path d={`M${x0} ${y} ${Array.from({ length: Math.round((x1 - x0) / 86) }, () => "q21.5 -20 43 0 t43 0").join(" ")}`} {...LJ} stroke={C.muted} strokeWidth={9} />;
/** Casa de frente em linha, com a obra pela metade: `n` 0–1 completa. */
const Cob: React.FC<{ x: number; y: number; s?: number; n: number }> = ({ x, y, s = 1, n }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={C.text} strokeWidth={13}><path d="M-130 0 V-170 H130 V0 Z" fill={ESC} /><path d="M-166 -160 L0 -296 L166 -160" stroke={n > 0.5 ? C.text : C.warn} strokeDasharray={n > 0.5 ? "none" : "24 20"} /><path d="M-32 0 V-96 H32 V0" strokeWidth={10} /></g>;
/** Pessoa em linha (~100 de altura em s = 1, base em 0). */
const Gt: React.FC<{ x: number; y: number; s?: number; cor: string }> = ({ x, y, s = 1, cor }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={6}><circle cy={-86} r={14} fill={ESC} /><path d="M-22 0 V-40 Q-22 -64 0 -64 Q22 -64 22 -40 V0" fill={ESC} /></g>;

/* ------------------------------------------------ 1 · a ponte e o engenheiro ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, X = c.v_obra + 0.15;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 1.05, 0.2), seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const rio = seg("rio") - 0.05, emi = seg("emily") - 0.05, abr = c.p_abriu - 2.6, vir = seg("virada") - 0.05, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(-0.5, rio), q2 = w(rio, emi), q3 = w(emi, abr), q4 = w(abr, vir), q5 = prog(t, vir, 0.25);
  const leva = prog(t, c.p_emily - 0.4, Math.max(1, c.p_ordens - c.p_emily + 0.9), ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.04 }, { t: c.h_brooklyn, s: 1.0, e: ease.inOut }, { t: c.h_onze, s: 1.02, e: ease.inOut }, { t: c.t_rio, s: 1.0, e: ease.inOut }, { t: c.t_ponte, s: 1.02, e: ease.inOut }, { t: c.p_emily, s: 1.0, e: ease.inOut }, { t: c.p_ordens, s: 1.02, e: ease.inOut }, { t: c.p_abriu, s: 1.0, e: ease.inOut }, { t: c.v_cama, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q1 > 0.01 ? <g opacity={q1}><Pnt x={540} y={390} s={0.88} p={0.3 + 0.3 * prog(t, c.h_onze - 1.4, 1.5, ease.inOut)} cor={li(c.h_brooklyn) > 0.5 ? A.hex : C.text} /><Agu y={505} /><Cma x={300} y={750} s={0.92} cor={C.warn} /><Tt x={720} y={680} s={92} cor={A.hex} o={li(c.h_onze)}>11 anos</Tt><Tt x={720} y={752} s={54} cor={C.text} o={li(c.h_onze)}>de obra</Tt></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><path d="M400 440 V110 H680 V440" {...LJ} stroke={C.text} strokeWidth={13} fill={ESC} /><Agu y={300} x0={90} x1={390} /><Agu y={300} x0={700} x1={990} /><path d="M320 700 V440 H760 V700" {...LJ} stroke={li(c.t_rio) > 0.5 ? A.hex : C.text} strokeWidth={15} fill={ESC} /><path d="M90 706 H990" {...LJ} stroke={C.muted} strokeWidth={12} /><Gt x={450} y={694} s={1.55} cor={li(c.t_ponte) > 0.5 ? C.warn : C.text} /><Gt x={630} y={694} s={1.55} cor={C.text} /><Tt x={205} y={420} s={54} cor={C.text}>o rio</Tt><Tt x={540} y={772} s={54} cor={C.warn} o={li(c.t_ponte)}>daqui, ele não voltou</Tt></g> : null}
            {q3 > 0.01 ? <g opacity={q3}><path d="M90 640 H990" {...LJ} stroke={C.text} strokeWidth={12} /><Cma x={250} y={634} s={0.8} cor={C.warn} /><g transform="translate(860 634)"><path d="M-60 0 V-430 H60 V0 Z M-32 -110 V-290 Q-32 -330 0 -350 Q32 -330 32 -290 V-110" {...LJ} stroke={li(c.p_ordens) > 0.5 ? A.hex : C.text} strokeWidth={12} fill={ESC} /></g><Mlh x={500 + 165 * leva} y={634} s={1.05} /><Rol x={575 + 165 * leva} y={470} /><Tt x={470} y={262} s={64} cor={A.hex} o={li(c.p_emily)}>Emily Roebling</Tt><Tt x={540} y={748} s={56} cor={C.text} o={li(c.p_ordens)}>leva as ordens até a obra</Tt></g> : null}
            {q4 > 0.01 ? <g opacity={q4}><Pnt x={540} y={470} s={0.95} p={0.6 + 0.4 * prog(t, abr + 0.2, 1.8, ease.inOut)} cor={li(c.p_abriu) > 0.5 ? A.hex : C.text} /><Agu y={600} /><Tt x={540} y={734} s={98} cor={li(c.p_abriu) > 0.5 ? A.hex : C.text}>1883</Tt></g> : null}
            {q5 > 0.01 ? <g opacity={q5}><path d="M90 640 H990" {...LJ} stroke={C.text} strokeWidth={12} /><Cma x={330} y={634} s={1.2} cor={li(c.v_cama) > 0.5 ? C.warn : C.text} />{[0, 1, 2].map((i) => <g key={i} opacity={0.3 + 0.7 * li(c.v_cama - 0.9 + i * 0.3)}><rect x={620 + i * 122} y={400} width={104} height={120} rx={14} {...LJ} stroke={C.warn} strokeWidth={11} fill={ESC} /><Tt x={672 + i * 122} y={484} s={62} cor={C.text}>{i + 1}</Tt></g>)}<Tt x={794} y={352} s={58} cor={C.text}>meses</Tt><Tt x={330} y={350} s={64} cor={C.warn} o={li(c.v_cama)}>você</Tt></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={60} cor={C.text}>e a sua</Tt><Tt x={540} y={730} s={60} cor={C.text}>obra?</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, rio - 0.12, 0.2))} size={58}>ELE PAROU. <G>A OBRA, NÃO</G></TituloFolha>
      <TituloFolha p={prog(t, rio + 0.13, 0.3) * (1 - prog(t, emi - 0.12, 0.2))} size={58}>DEBAIXO <G>DO RIO</G></TituloFolha>
      <TituloFolha p={prog(t, emi + 0.13, 0.3) * (1 - prog(t, abr - 0.12, 0.2))} size={58}>QUEM IA <G>ERA ELA</G></TituloFolha>
      <TituloFolha p={prog(t, abr + 0.13, 0.3) * (1 - prog(t, vir - 0.12, 0.2))} size={58}>A PONTE <G>ABRIU</G></TituloFolha>
      <TituloFolha p={prog(t, vir + 0.13, 0.3) * (1 - prog(t, X - 1.0, 0.2))} size={58}>E SE FOR <G>VOCÊ?</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · o plano do corretor ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_obra - 0.3, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const ins = c.a_inss - 1.3, aci = c.a_acidente - 0.95, tri = c.a_trinta - 1.35, col = c.a_colega - 1.9, com = c.a_comissao - 1.35, des = c.d_ponte - 0.35, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, ins), q2 = w(ins, aci), q3 = w(aci, tri), q4 = w(tri, col), q5 = w(col, com), q6 = w(com, des), q7 = prog(t, des, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  const pag = 12 * prog(t, c.a_doze - 1.1, 1.3, ease.linear), dia = 30 * prog(t, tri + 0.2, 1.4, ease.linear);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_autonomo, s: 1.0, e: ease.inOut }, { t: c.a_inss, s: 1.02, e: ease.inOut }, { t: c.a_doze, s: 1.0, e: ease.inOut }, { t: c.a_acidente, s: 1.02, e: ease.inOut }, { t: c.a_trinta, s: 1.0, e: ease.inOut }, { t: c.a_colega, s: 1.02, e: ease.inOut }, { t: c.a_clientes, s: 1.0, e: ease.inOut }, { t: c.a_comissao, s: 1.02, e: ease.inOut }, { t: c.d_ponte, s: 1.0, e: ease.inOut }, { t: c.d_seguinte, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><path d="M90 600 H990" {...LJ} stroke={C.text} strokeWidth={12} /><Cob x={310} y={594} s={1.35} n={0} /><Tt x={310} y={720} s={62} cor={C.warn}>obra parada</Tt><g opacity={0.3 + 0.7 * li(c.a_autonomo + 0.4)}><circle cx={770} cy={400} r={130} {...LJ} stroke={C.text} strokeWidth={14} fill={ESC} /><Tt x={770} y={444} s={130} cor={C.text}>$</Tt><path d="M660 510 L880 290" {...LJ} stroke={C.warn} strokeWidth={22} /><Tt x={770} y={720} s={62} cor={C.warn}>não recebe</Tt></g></g> : null}
          {q2 > 0.01 ? <g opacity={q2}><Tt x={540} y={176} s={92} cor={li(c.a_inss) > 0.5 ? A.hex : C.text}>INSS</Tt><Tt x={540} y={256} s={56} cor={C.text}>quem contribui pode pedir</Tt>{Array.from({ length: 12 }, (_, i) => { const on = pag > i + 0.5; return <g key={i}><rect x={137 + (i % 6) * 138} y={330 + Math.floor(i / 6) * 160} width={116} height={136} rx={16} {...LJ} stroke={on ? A.hex : C.muted} strokeWidth={11} fill={ESC} /><path d={`M${168 + (i % 6) * 138} ${398 + Math.floor(i / 6) * 160} l18 18 l36 -40`} {...LJ} stroke={A.hex} strokeWidth={13} opacity={on ? 1 : 0} /></g>; })}<Tt x={540} y={742} s={62} cor={A.hex} o={li(c.a_doze)}>em geral, 12 pagamentos</Tt></g> : null}
          {q3 > 0.01 ? <g opacity={q3}><rect x={250} y={150} width={580} height={420} rx={30} {...LJ} stroke={A.hex} strokeWidth={14} fill={ESC} /><path d="M540 220 V420 M440 320 H640" {...LJ} stroke={C.warn} strokeWidth={44} /><Tt x={540} y={524} s={68} cor={C.text}>acidente</Tt><Tt x={540} y={700} s={64} cor={A.hex} o={li(c.a_acidente)}>não precisa das 12</Tt></g> : null}
          {q4 > 0.01 ? <g opacity={q4}>{Array.from({ length: 30 }, (_, i) => { const on = dia > i + 0.5; return <rect key={i} x={132 + (i % 10) * 83} y={170 + Math.floor(i / 10) * 116} width={68} height={92} rx={12} {...LJ} stroke={on ? A.hex : C.muted} strokeWidth={10} fill={on ? aa(0.16) : ESC} />; })}<Tt x={540} y={600} s={68} cor={A.hex}>peça em até 30 dias</Tt><Tt x={540} y={710} s={56} cor={C.warn} o={li(c.a_trinta + 0.9)}>depois, só conta do pedido</Tt></g> : null}
          {q5 > 0.01 ? <g opacity={q5}><path d="M90 640 H990" {...LJ} stroke={C.text} strokeWidth={12} /><Gt x={200} y={634} s={2.6} cor={C.text} /><Tt x={200} y={740} s={60} cor={C.text}>você</Tt><Gt x={880} y={634} s={2.6} cor={li(c.a_colega) > 0.5 ? A.hex : C.muted} /><Tt x={880} y={740} s={60} cor={A.hex} o={li(c.a_colega)}>colega</Tt><rect x={345} y={130} width={390} height={440} rx={22} {...LJ} stroke={A.hex} strokeWidth={13} fill={ESC} /><Tt x={540} y={212} s={56} cor={C.text}>clientes</Tt>{["visitou", "proposta", "banco"].map((k, i) => { const q = li(c.a_clientes - 1.0 + i * 0.4); return <g key={k} opacity={0.35 + 0.65 * q}><circle cx={400} cy={292 + i * 98} r={20} {...LJ} stroke={A.hex} strokeWidth={9} fill={q > 0.5 ? A.hex : ESC} /><Tt x={575} y={310 + i * 98} s={54} cor={C.text}>{k}</Tt></g>; })}</g> : null}
          {q6 > 0.01 ? <g opacity={q6}><circle cx={540} cy={360} r={200} {...LJ} stroke={A.hex} strokeWidth={15} fill={ESC} /><path d="M540 160 V560" {...LJ} stroke={A.hex} strokeWidth={13} strokeDasharray="26 22" /><Tt x={445} y={384} s={60} cor={C.text}>você</Tt><Tt x={640} y={384} s={52} cor={C.text}>colega</Tt><Tt x={540} y={696} s={62} cor={A.hex} o={li(c.a_comissao)}>comissão combinada</Tt></g> : null}
          {q7 > 0.01 ? <g opacity={q7}><Pnt x={540} y={470} s={0.95} p={1} cor={li(c.d_ponte) > 0.5 ? A.hex : C.text} /><Agu y={600} /><Gt x={200} y={462} s={1.0} cor={C.text} /><Gt x={880} y={462} s={1.0} cor={C.text} /><Tt x={540} y={734} s={70} cor={A.hex} o={li(c.d_seguinte - 1.6)}>e no dia seguinte?</Tt></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, ins - 0.12, 0.2))} size={58}>QUEM CONTINUA <G>A SUA?</G></TituloFolha>
      <TituloFolha p={prog(t, ins + 0.13, 0.3) * (1 - prog(t, aci - 0.12, 0.2))} size={58}>TEM <G>UM AUXÍLIO</G></TituloFolha>
      <TituloFolha p={prog(t, aci + 0.13, 0.3) * (1 - prog(t, tri - 0.12, 0.2))} size={58}>EM CASO <G>DE ACIDENTE</G></TituloFolha>
      <TituloFolha p={prog(t, tri + 0.13, 0.3) * (1 - prog(t, col - 0.12, 0.2))} size={58}>PEÇA <G>LOGO</G></TituloFolha>
      <TituloFolha p={prog(t, col + 0.13, 0.3) * (1 - prog(t, com - 0.12, 0.2))} size={58}>ESCOLHA <G>A SUA EMILY</G></TituloFolha>
      <TituloFolha p={prog(t, com + 0.13, 0.3) * (1 - prog(t, des - 0.12, 0.2))} size={58}>COMBINEM <G>AGORA</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>ALGUÉM <G>SABIA</G></TituloFolha>
    </div>
  );
};
