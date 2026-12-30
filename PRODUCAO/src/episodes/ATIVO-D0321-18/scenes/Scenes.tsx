import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0321-18 — "Trinta e dois homens e ela" (grade 21/03/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: formatura com trinta e dois homens e ela acesa, diploma de 1945, usina no projeto com a assinatura do responsável, planta do apartamento sem assinatura.
 * Folha 2 (mergulho): "reformei tudo", pintura × parede, gás e varanda, ART e RRT, três conferências, cópia com o síndico, conta ao comprador, engenheiro que olha, foto bonita × carimbo.
 * Pessoas em pictograma, sem retrato; documentos e assinaturas ilustrativos.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Pessoa (~44 × 100, base em 0): `f` capelo de formatura; `cp` capacete; `m` cabelo preso (ela). */
export const Gt: React.FC<{ x: number; y: number; s?: number; cor: string; f?: boolean; cp?: boolean; m?: boolean }> = ({ x, y, s = 1, cor, f, cp, m }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={5}>{m ? <path d="M-19 -84 Q-22 -108 0 -106 Q22 -108 19 -84" fill={cor} /> : null}<circle cy={-86} r={14} fill={ESC} /><path d="M-22 0 V-40 Q-22 -64 0 -64 Q22 -64 22 -40 V0 Z" fill={ESC} />{f ? <path d="M-28 -104 L0 -116 L28 -104 L0 -92 Z M24 -102 V-84" fill={ESC} /> : null}{cp ? <path d="M-18 -90 Q-18 -108 0 -108 Q18 -108 18 -90 Z M-24 -90 H24" fill={ESC} /> : null}</g>;
/** Assinatura que se desenha: `p` 0–1. */
const Ass: React.FC<{ x: number; y: number; s?: number; p: number; k: string }> = ({ x, y, s = 1, p, k }) => <path d="M0 0 Q26 -62 44 -8 T88 -14 Q104 -48 118 -6 T168 -10 Q190 -40 206 -4 T268 -16" transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={11} strokeDasharray={420} strokeDashoffset={420 * (1 - p)} />;
/** Folha de documento (w × h, canto em x,y) com título. */
const Dcm: React.FC<{ x: number; y: number; w: number; h: number; k: string; ti: string; sz?: number; children?: React.ReactNode }> = ({ x, y, w, h, k, ti, sz = 74, children }) => <g transform={`translate(${x} ${y})`}><rect width={w} height={h} rx={18} {...LJ} stroke={k} strokeWidth={14} fill={ESC} /><Tt x={w / 2} y={40 + sz} s={sz} cor={k}>{ti}</Tt>{children}</g>;
/** Barragem da usina com rio e linha de força. */
const Usi: React.FC<{ k: string; t: number }> = ({ k, t }) => <g {...LJ} stroke={k} strokeWidth={14}><path d="M110 250 L250 120 L350 210 M690 210 L800 110 L950 260" stroke={C.muted} strokeWidth={11} /><path d="M300 210 H740 L700 470 H340 Z" fill={ESC} />{[410, 520, 630].map((x, i) => <g key={x}><path d={`M${x - 26} 250 H${x + 26} V310 H${x - 26} Z`} strokeWidth={10} /><path d={`M${x} 330 V450`} strokeWidth={13} strokeDasharray="26 20" strokeDashoffset={-t * 90 - i * 12} /></g>)}{[0, 1].map((j) => <path key={j} d={`M100 ${510 + j * 44} q 42 -26 84 0 t 84 0 t 84 0 t 84 0 t 84 0 t 84 0 t 84 0 t 84 0 t 84 0 t 84 0`} strokeWidth={11} opacity={0.8 - j * 0.3} />)}</g>;
/** Planta do apartamento (760 × 470, canto em x,y): `r` 0–1 acende a parede mexida. */
export const Apt: React.FC<{ x: number; y: number; s?: number; r: number }> = ({ x, y, s = 1, r }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={C.text} strokeWidth={16}><path d="M0 0 H760 V470 H470 M370 470 H0 V0" /><path d="M300 0 V150 M300 250 V470 M470 300 H760 M470 300 V370" strokeWidth={12} /><path d="M300 150 V250" stroke={r > 0.5 ? A.hex : C.muted} strokeWidth={14} strokeDasharray="22 16" /><path d="M470 300 V0" stroke={r > 0.5 ? A.hex : C.muted} strokeWidth={r > 0.5 ? 18 : 10} strokeDasharray={r > 0.5 ? undefined : "22 16"} /><path d="M370 470 A100 100 0 0 1 470 370" stroke={C.muted} strokeWidth={8} /></g>;
/** Balão (centro em 0): `l` lado do bico. */
const Fal: React.FC<{ x: number; y: number; w: number; h: number; k: string; l?: number; children?: React.ReactNode }> = ({ x, y, w, h, k, l = -1, children }) => <g transform={`translate(${x} ${y})`}><path d={`M${-w / 2 + 28} ${-h / 2} H${w / 2 - 28} Q${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + 28} V${h / 2 - 28} Q${w / 2} ${h / 2} ${w / 2 - 28} ${h / 2} H${l * w * 0.2 + 30} L${l * w * 0.2 + l * 14} ${h / 2 + 52} L${l * w * 0.2 - 30} ${h / 2} H${-w / 2 + 28} Q${-w / 2} ${h / 2} ${-w / 2} ${h / 2 - 28} V${-h / 2 + 28} Q${-w / 2} ${-h / 2} ${-w / 2 + 28} ${-h / 2} Z`} {...LJ} stroke={k} strokeWidth={13} fill={ESC} />{children}</g>;
/** Ícone do serviço (centro em 0, ~120): rolo, parede, gás ou varanda. */
const Srv: React.FC<{ i: number; k: string }> = ({ i, k }) => <g {...LJ} stroke={k} strokeWidth={12}>{i === 0 ? <path d="M-56 -50 H40 V-14 H-56 Z M40 -32 H62 V10 H0 V60" fill={ESC} /> : i === 1 ? <path d="M-60 -52 H60 V52 H-60 Z M-60 -18 H60 M-60 18 H60 M0 -52 V-18 M-30 -18 V18 M30 -18 V18 M0 18 V52" /> : i === 2 ? <path d="M0 -62 Q54 -6 36 32 Q22 60 0 60 Q-22 60 -36 32 Q-54 -6 0 -62 Z M0 6 Q20 30 0 54 Q-20 30 0 6 Z" /> : <path d="M-62 -52 H62 V54 H-62 Z M0 -52 V54 M-62 14 H62 M-44 -28 L-20 -6 M20 -28 L44 -6" />}</g>;

/* ------------------------------------------------ 1 · a formatura ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0, X = seg("acao") + 0.3;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 1.05, 0.2);
  const nom = seg("nome") - 0.05, obr = seg("obra") - 0.05, vir = seg("virada") - 0.05, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(-0.5, nom), q2 = w(nom, obr), q3 = w(obr, vir), q4 = prog(t, vir, 0.25), sem = li(c.v_assinou - 0.65);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.03 }, { t: c.h_formatura, s: 1.0, e: ease.inOut }, { t: c.h_ela, s: 1.02, e: ease.inOut }, { t: c.t_curitiba, s: 1.0, e: ease.inOut }, { t: c.t_primeira, s: 1.02, e: ease.inOut }, { t: c.p_usina, s: 1.0, e: ease.inOut }, { t: c.p_responde, s: 1.02, e: ease.inOut }, { t: c.v_reforma, s: 1.0, e: ease.inOut }, { t: c.v_assinou, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q1 > 0.01 ? <g opacity={q1}>{Array.from({ length: 32 }, (_, i) => { const j = Math.floor(i / 11), n = j === 2 ? 10 : 11, x = 530 + ((i - j * 11) - (n - 1) / 2) * 80; return <g key={i} opacity={prog(t, -0.3 + i * 0.03, 0.2) * (1 - 0.45 * li(c.h_ela))}><Gt x={x} y={220 + j * 130} s={0.98} cor={C.text} f /></g>; })}<g opacity={0.12 + 0.88 * li(c.h_ela)}><Gt x={530} y={712} s={1.6 + 0.25 * li(c.h_ela)} cor={li(c.h_ela) > 0.5 ? A.hex : C.text} f m /></g><Tt x={250} y={640} s={92} cor={C.text}>32</Tt><Tt x={250} y={700} s={48} cor={C.muted}>homens</Tt><Tt x={800} y={670} s={74} cor={A.hex} o={li(c.h_ela)}>e ela</Tt></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><rect x={110} y={110} width={840} height={560} rx={22} {...LJ} stroke={C.text} strokeWidth={15} fill={ESC} /><rect x={144} y={144} width={772} height={492} rx={12} {...LJ} stroke={C.muted} strokeWidth={7} /><Tt x={530} y={250} s={62} cor={C.text}>engenharia civil</Tt><Tt x={530} y={430} s={170} cor={li(c.t_curitiba + 0.9) > 0.5 ? A.hex : C.text}>1945</Tt><Tt x={400} y={560} s={62} cor={li(c.t_curitiba) > 0.5 ? A.hex : C.text}>Curitiba</Tt><g opacity={0.2 + 0.8 * li(c.t_primeira)} transform={`translate(790 560) scale(${1.25 - 0.25 * li(c.t_primeira)})`}><circle r={82} {...LJ} stroke={li(c.t_primeira) > 0.5 ? A.hex : C.muted} strokeWidth={14} fill={ESC} /><Tt x={0} y={24} s={72} cor={li(c.t_primeira) > 0.5 ? A.hex : C.muted}>1ª</Tt></g><Tt x={530} y={752} s={50} cor={A.hex} o={li(c.t_primeira + 0.6)}>engenheira negra do Brasil</Tt></g> : null}
            {q3 > 0.01 ? <g opacity={q3}><Usi k={li(c.p_usina) > 0.5 ? A.hex : C.text} t={t} /><rect x={470} y={600} width={490} height={170} rx={14} {...LJ} stroke={li(c.p_responde) > 0.5 ? A.hex : C.muted} strokeWidth={12} fill={ESC} /><Tt x={715} y={652} s={42} cor={C.text}>responsável</Tt><Ass x={580} y={738} s={1.0} p={prog(t, c.p_responde - 0.9, 0.9, ease.linear)} k={A.hex} /><Tt x={270} y={700} s={52} cor={C.text}>o projeto</Tt></g> : null}
            {q4 > 0.01 ? <g opacity={q4}><Apt x={150} y={90} s={1.0} r={li(c.v_reforma)} /><rect x={470} y={600} width={490} height={170} rx={14} {...LJ} stroke={sem > 0.5 ? C.warn : C.muted} strokeWidth={13} strokeDasharray={sem > 0.5 ? undefined : "24 18"} fill={ESC} /><Tt x={715} y={652} s={42} cor={C.text}>responsável</Tt><Tt x={715} y={748} s={80} cor={C.warn} o={0.2 + 0.8 * sem}>?</Tt><Tt x={280} y={700} s={56} cor={li(c.v_reforma) > 0.5 ? A.hex : C.text}>a reforma</Tt></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={60} cor={C.text}>quem</Tt><Tt x={540} y={730} s={60} cor={C.text}>assinou?</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, nom - 0.12, 0.2))} size={58}>NA <G>FORMATURA</G></TituloFolha>
      <TituloFolha p={prog(t, nom + 0.13, 0.3) * (1 - prog(t, obr - 0.12, 0.2))} size={56}>ENEDINA <G>ALVES MARQUES</G></TituloFolha>
      <TituloFolha p={prog(t, obr + 0.13, 0.3) * (1 - prog(t, vir - 0.12, 0.2))} size={58}>OBRA <G>TEM NOME</G></TituloFolha>
      <TituloFolha p={prog(t, vir + 0.13, 0.3) * (1 - prog(t, X - 1.05, 0.2))} size={58}>E NO <G>APARTAMENTO?</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · quem assinou ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const ini = seg("acao") - 0.1, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const srv = c.a_pintura - 0.55, art = c.a_art - 2.6, tre = c.a_tres - 0.45, sin = c.a_sindico - 1.0, com = c.a_comprador - 1.7, eng = c.a_olhe - 1.5, des = seg("desfecho") - 0.05, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, srv), q2 = w(srv, art), q3 = w(art, tre), q4 = w(tre, sin), q5 = w(sin, com), q6 = w(com, eng), q7 = w(eng, des), q8 = prog(t, des, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_pintura, s: 1.0, e: ease.inOut }, { t: c.a_parede, s: 1.02, e: ease.inOut }, { t: c.a_art, s: 1.0, e: ease.inOut }, { t: c.a_tres, s: 1.02, e: ease.inOut }, { t: c.a_data, s: 1.0, e: ease.inOut }, { t: c.a_sindico, s: 1.02, e: ease.inOut }, { t: c.a_comprador, s: 1.0, e: ease.inOut }, { t: c.a_olhe, s: 1.02, e: ease.inOut }, { t: c.d_mostra, s: 1.0, e: ease.inOut }, { t: c.d_assinada, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><Gt x={260} y={760} s={3.0} cor={C.text} /><Gt x={800} y={760} s={3.0} cor={A.hex} /><Fal x={370} y={200} w={520} h={190} k={C.text}><Tt x={0} y={24} s={66} cor={C.text}>reformei tudo</Tt></Fal><g opacity={0.25 + 0.75 * li(ini + 1.45)}><Fal x={760} y={370} w={360} h={150} k={li(ini + 1.45) > 0.5 ? A.hex : C.text} l={1}><Tt x={0} y={24} s={66} cor={li(ini + 1.45) > 0.5 ? A.hex : C.text}>o quê?</Tt></Fal></g></g> : null}
          {q2 > 0.01 ? <g opacity={q2}>{([["pintura", c.a_pintura], ["parede", c.a_parede], ["gás", c.a_parede + 0.7], ["varanda", c.a_parede + 1.6]] as [string, number][]).map(([a, k], i) => { const on = li(k) > 0.5, z = on ? (i === 0 ? C.text : A.hex) : C.text; return <g key={a} transform={`translate(${110 + (i % 2) * 435} ${84 + Math.floor(i / 2) * 350})`} opacity={(0.4 + 0.6 * li(k)) * (i === 0 ? 1 - 0.45 * li(c.a_parede) : 1)}><rect width={410} height={326} rx={24} {...LJ} stroke={z} strokeWidth={14} fill={ESC} /><g transform="translate(205 108)"><Srv i={i} k={z} /></g><Tt x={205} y={226} s={54} cor={z}>{a}</Tt><Tt x={205} y={290} s={44} cor={i === 0 ? C.muted : A.hex} o={li(k + 0.3)}>{i === 0 ? "sem papel" : "tem que ter"}</Tt></g>; })}</g> : null}
          {q3 > 0.01 ? <g opacity={q3}>{([["ART", "do engenheiro", c.a_art], ["RRT", "do arquiteto", c.a_art + 1.1]] as [string, string, number][]).map(([a, b, k], i) => { const z = li(k) > 0.5 ? A.hex : C.text; return <g key={a} opacity={0.42 + 0.58 * li(k)}><Dcm x={110 + i * 435} y={100} w={410} h={530} k={z} ti={a} sz={120}><path d="M64 214 H346 M64 268 H346 M64 322 H250" {...LJ} stroke={C.muted} strokeWidth={13} /><Ass x={70} y={440} s={1.0} p={prog(t, k - 0.2, 0.6, ease.linear)} k={A.hex} /><path d="M60 470 H350" {...LJ} stroke={C.muted} strokeWidth={8} /></Dcm><Tt x={315 + i * 435} y={722} s={54} cor={z}>{b}</Tt></g>; })}</g> : null}
          {q4 > 0.01 ? <g opacity={q4}>{([["o endereço", c.a_tres + 0.9], ["o serviço", c.a_tres + 1.6], ["a data", c.a_data]] as [string, number][]).map(([a, k], i) => { const on = li(k) > 0.5, z = on ? A.hex : C.text; return <g key={a} transform={`translate(110 ${110 + i * 222})`} opacity={0.42 + 0.58 * li(k)}><rect width={850} height={186} rx={26} {...LJ} stroke={z} strokeWidth={15} fill={ESC} /><circle cx={118} cy={93} r={54} {...LJ} stroke={z} strokeWidth={12} /><path d="M92 95 l20 22 l36 -46" {...LJ} stroke={z} strokeWidth={15} opacity={li(k)} /><Tt x={500} y={120} s={80} cor={z}>{a}</Tt></g>; })}</g> : null}
          {q5 > 0.01 ? <g opacity={q5}><Gt x={290} y={690} s={4.2} cor={li(c.a_sindico) > 0.5 ? A.hex : C.text} /><Tt x={290} y={768} s={52} cor={li(c.a_sindico) > 0.5 ? A.hex : C.text}>síndico</Tt><g opacity={0.35 + 0.65 * li(c.a_sindico + 0.7)}><path d="M540 250 H680 L720 300 H930 V640 H540 Z" {...LJ} stroke={li(c.a_sindico + 0.7) > 0.5 ? A.hex : C.text} strokeWidth={15} fill={ESC} /><Tt x={735} y={440} s={62} cor={C.text}>cópia</Tt><Tt x={735} y={530} s={62} cor={C.text}>da ART</Tt></g></g> : null}
          {q6 > 0.01 ? <g opacity={q6}><Gt x={250} y={760} s={3.0} cor={A.hex} /><Gt x={800} y={760} s={3.0} cor={li(c.a_comprador) > 0.5 ? C.text : C.muted} /><Fal x={530} y={230} w={820} h={260} k={li(c.a_comprador) > 0.5 ? A.hex : C.text}><Tt x={0} y={-12} s={68} cor={C.text}>a reforma não</Tt><Tt x={0} y={76} s={68} cor={li(c.a_comprador) > 0.5 ? A.hex : C.text}>tem assinatura</Tt></Fal><Tt x={800} y={440} s={46} cor={C.text}>comprador</Tt></g> : null}
          {q7 > 0.01 ? <g opacity={q7}><Apt x={110} y={90} s={0.8} r={1} /><Gt x={830} y={760} s={3.5} cor={li(c.a_olhe) > 0.5 ? A.hex : C.text} cp /><g transform={`translate(${486 + 18 * Math.sin(t * 2)} ${230 + 10 * Math.cos(t * 2)})`} opacity={0.35 + 0.65 * li(c.a_olhe)}><circle r={92} {...LJ} stroke={li(c.a_olhe) > 0.5 ? A.hex : C.text} strokeWidth={17} /><path d="M66 66 L150 150" {...LJ} stroke={li(c.a_olhe) > 0.5 ? A.hex : C.text} strokeWidth={26} /></g><rect x={110} y={570} width={530} height={160} rx={24} {...LJ} stroke={li(c.a_olhe + 0.9) > 0.5 ? A.hex : C.muted} strokeWidth={14} fill={ESC} /><Tt x={375} y={636} s={52} cor={C.text}>antes</Tt><Tt x={375} y={700} s={52} cor={li(c.a_olhe + 0.9) > 0.5 ? A.hex : C.text}>da proposta</Tt></g> : null}
          {q8 > 0.01 ? <g opacity={q8}><g opacity={1 - 0.45 * li(c.d_assinada)}><rect x={100} y={130} width={400} height={460} rx={20} {...LJ} stroke={C.text} strokeWidth={14} fill={ESC} /><rect x={136} y={166} width={328} height={290} rx={8} {...LJ} stroke={C.muted} strokeWidth={9} /><path d="M176 410 V340 Q176 316 200 316 H400 Q424 316 424 340 V410 Z M200 316 V270 H400 V316" {...LJ} stroke={C.text} strokeWidth={12} /><path d="M240 520 q 60 34 120 0" {...LJ} stroke={C.text} strokeWidth={14} /><Tt x={300} y={690} s={58} cor={C.text}>bonita</Tt></g><g opacity={0.4 + 0.6 * li(c.d_assinada)}><Dcm x={560} y={130} w={400} h={460} k={li(c.d_assinada) > 0.5 ? A.hex : C.text} ti="ART" sz={100}><path d="M60 206 H340 M60 258 H270" {...LJ} stroke={C.muted} strokeWidth={13} /><Ass x={66} y={376} s={1.0} p={prog(t, c.d_assinada - 0.3, 0.6, ease.linear)} k={A.hex} /><path d="M56 404 H344" {...LJ} stroke={C.muted} strokeWidth={8} /></Dcm><Tt x={760} y={690} s={58} cor={li(c.d_assinada) > 0.5 ? A.hex : C.text}>assinada</Tt></g></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, srv - 0.12, 0.2))} size={58}>PERGUNTE <G>O QUÊ</G></TituloFolha>
      <TituloFolha p={prog(t, srv + 0.13, 0.3) * (1 - prog(t, art - 0.12, 0.2))} size={58}>O QUE <G>MEXERAM?</G></TituloFolha>
      <TituloFolha p={prog(t, art + 0.13, 0.3) * (1 - prog(t, tre - 0.12, 0.2))} size={58}>PEÇA <G>A ASSINATURA</G></TituloFolha>
      <TituloFolha p={prog(t, tre + 0.13, 0.3) * (1 - prog(t, sin - 0.12, 0.2))} size={58}>CONFIRA <G>TRÊS COISAS</G></TituloFolha>
      <TituloFolha p={prog(t, sin + 0.13, 0.3) * (1 - prog(t, com - 0.12, 0.2))} size={58}>EM PRÉDIO, <G>PERGUNTE</G></TituloFolha>
      <TituloFolha p={prog(t, com + 0.13, 0.3) * (1 - prog(t, eng - 0.12, 0.2))} size={58}>NÃO TEM PAPEL? <G>CONTE</G></TituloFolha>
      <TituloFolha p={prog(t, eng + 0.13, 0.3) * (1 - prog(t, des - 0.12, 0.2))} size={58}>UM ENGENHEIRO <G>OLHA</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>BONITA <G>E ASSINADA</G></TituloFolha>
    </div>
  );
};
