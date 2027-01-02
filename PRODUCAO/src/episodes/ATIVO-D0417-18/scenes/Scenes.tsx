import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0417-18 — "O apartamento que ninguém abriu" (grade 17/04/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: planta mobiliada com a porta riscada; viagem para o sul e contas pagas; porta aberta, retrato e leilão; casa fechada à espera.
 * Folha 2 (mergulho): a casa da rua; herdeiros e data; cômodo por cômodo e fotos; quatro montes; papel; avaliador; presente recusado; data de entrega e fotos; porta aberta.
 * Desenhos ilustrativos, fora de escala. Fontes na Parte A do roteiro.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Apartamento em planta (x 190–890, y 200–740): `f` móveis 0–1, `p` porta aberta 0–1, `x` porta riscada, `u` cômodos acesos 0–4. */
export const Apt: React.FC<{ f: number; p: number; x: number; u?: number }> = ({ f, p, x, u = 0 }) => <g {...LJ} stroke={C.text}>{([[190, 200, 350, 270], [540, 200, 350, 270], [190, 470, 230, 270], [420, 470, 470, 270]] as [number, number, number, number][]).map(([a, b, w, h], i) => <rect key={i} x={a} y={b} width={w} height={h} strokeWidth={0} fill={u > i ? aa(0.28) : "none"} />)}<path d="M590 740 H190 V200 H890 V740 H710 M540 200 V330 M540 410 V470 M190 470 H270 M350 470 H640 M740 470 H890 M420 470 V560 M420 650 V740" strokeWidth={18} /><g opacity={f} strokeWidth={10} stroke={C.muted}><path d="M230 236 H400 V400 H230 Z M230 290 H400 M250 246 H300 V280 H250 Z M330 246 H380 V280 H330 Z" /><path d="M620 240 H820 V310 H620 Z M640 340 H700 V400 H640 Z M744 340 H804 V400 H744 Z" /><path d="M224 510 H300 V700 H224 Z M224 570 H300 M224 640 H300" /><path d="M800 520 H850 V690 H800 Z M480 540 H600 V640 H480 Z" /><circle cx={450} cy={260} r={26} /></g><path d={`M590 740 L${590 + 120 * Math.cos(p * 1.35)} ${740 - 120 * Math.sin(p * 1.35)}`} stroke={p > 0.5 ? A.hex : C.text} strokeWidth={17} />{x > 0.01 ? <path d="M596 690 L704 790 M704 690 L596 790" stroke={C.warn} strokeWidth={17} opacity={x} /> : null}</g>;
/** Pessoa (base em 0). */
const Gt: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={15}><circle cy={-226} r={42} fill={ESC} /><path d="M-70 0 V-96 Q-70 -156 0 -156 Q70 -156 70 -96 V0 Z" fill={ESC} /></g>;
/** Retrato na moldura (centro em 0, 260 × 340). */
const Ret: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={15}><rect x={-130} y={-170} width={260} height={340} rx={10} fill={ESC} /><rect x={-98} y={-138} width={196} height={276} strokeWidth={9} /><circle cy={-44} r={42} strokeWidth={11} /><path d="M-46 -60 Q-60 -110 0 -112 Q60 -110 46 -60 M-76 120 Q-70 20 0 20 Q70 20 76 120" strokeWidth={11} /></g>;
/** Casa de frente (base em 0, ~300 × 330). */
const Css: React.FC<{ x: number; y: number; s?: number; k: string; f?: string; d?: boolean }> = ({ x, y, s = 1, k, f = ESC, d = true }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={15}><path d="M-130 0 V-190 H130 V0 Z" fill={f} /><path d="M-160 -184 L0 -320 L160 -184" />{d ? <path d="M-36 0 V-104 H36 V0" strokeWidth={11} /> : null}</g>;
/** Mês (centro em 0, 320 × 320): `m` dia aceso de 12. */
const Mes: React.FC<{ x: number; y: number; s?: number; k: string; m: boolean }> = ({ x, y, s = 1, k, m }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={15}><rect x={-160} y={-160} width={320} height={320} rx={14} fill={ESC} /><path d="M-160 -84 H160 M-84 -190 V-130 M84 -190 V-130" />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-130 + (i % 4) * 70} y={-56 + Math.floor(i / 4) * 66} width={48} height={44} strokeWidth={7} fill={m && i === 6 ? A.hex : "none"} />)}</g>;
/** Câmera (centro em 0, 260 × 180). */
const Cma: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={15}><path d="M-130 -60 H-66 L-44 -96 H44 L66 -60 H130 V90 H-130 Z" fill={ESC} /><circle cy={12} r={48} /></g>;

/* ------------------------------------------------ 1 · a porta fechada ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0, X = seg("acao") + 0.75;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 0.95, 0.2);
  const gue = seg("guerra") - 0.05, por = seg("porta") - 0.05, lei = c.p_retrato - 0.5, vir = seg("virada") - 0.05, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q0 = w(-0.5, gue), q1 = w(gue, por), q2 = w(por, lei), q3 = w(lei, vir), q4 = prog(t, vir, 0.25);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.03 }, { t: c.h_paris, s: 1.0, e: ease.inOut }, { t: c.h_dentro, s: 1.02, e: ease.inOut }, { t: c.t_guerra, s: 1.0, e: ease.inOut }, { t: c.t_esvaziar, s: 1.02, e: ease.inOut }, { t: c.t_contas, s: 1.0, e: ease.inOut }, { t: c.p_porta, s: 1.02, e: ease.inOut }, { t: c.p_retrato, s: 1.0, e: ease.inOut }, { t: c.p_leilao, s: 1.02, e: ease.inOut }, { t: c.v_fechada, s: 1.0, e: ease.inOut }, { t: c.v_decidir, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q0 > 0.01 ? <g opacity={q0}><Apt f={0.3 + 0.7 * li(c.h_dentro)} p={0} x={li(c.h_paris + 0.9)} /></g> : null}
            {q1 > 0.01 ? <g opacity={q1}><circle cx={300} cy={280} r={30} {...LJ} stroke={A.hex} strokeWidth={15} fill={ESC} /><Tt x={300} y={232} s={56} cor={C.text}>Paris</Tt><path d="M316 312 Q430 420 400 610" {...LJ} stroke={on(c.t_guerra + 0.8)} strokeWidth={15} strokeDasharray="30 24" strokeDashoffset={-t * 20} /><circle cx={398} cy={650} r={24} fill={li(c.t_guerra + 1.4) > 0.5 ? A.hex : ESC} stroke={on(c.t_guerra + 1.4)} strokeWidth={13} /><Tt x={398} y={742} s={56} cor={on(c.t_guerra + 1.4)}>sul</Tt><g opacity={0.25 + 0.75 * li(c.t_contas)}>{[0, 1, 2].map((i) => <g key={i} transform={`translate(${590 + i * 46} ${280 + i * 50})`}><rect width={250} height={300} rx={12} {...LJ} stroke={on(c.t_contas)} strokeWidth={13} fill={ESC} /></g>)}<path d="M730 440 H880 M730 490 H840" {...LJ} stroke={C.muted} strokeWidth={12} /><Tt x={807} y={610} s={60} cor={on(c.t_contas)}>paga</Tt></g></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><Apt f={1} p={prog(t, c.p_porta - 0.2, 0.7)} x={0} />{Array.from({ length: 16 }, (_, i) => <circle key={i} cx={230 + ((i * 173) % 640)} cy={240 + ((i * 97) % 440) + 8 * Math.sin(t * 1.4 + i)} r={5 + (i % 3) * 2} fill={C.text} opacity={0.55 * li(c.p_porta + 0.6)} />)}</g> : null}
            {q3 > 0.01 ? <g opacity={q3}><Ret x={320} y={470} s={1.36} k={on(c.p_retrato)} /><g opacity={0.2 + 0.8 * li(c.p_leilao)}><path d="M640 320 L740 250 L800 336 L700 406 Z M740 360 L880 560" {...LJ} stroke={on(c.p_leilao)} strokeWidth={19} fill={ESC} /><Tt x={730} y={650} s={52} cor={C.text}>mais de</Tt><Tt x={730} y={724} s={60} cor={on(c.p_leilao)}>€ 2 milhões</Tt></g></g> : null}
            {q4 > 0.01 ? <g opacity={q4}><Css x={540} y={740} s={1.56} k={on(c.v_decidir)} d={false} /><Tt x={540} y={660} s={190} cor={on(c.v_decidir)}>?</Tt></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={54} cor={C.text}>e na sua</Tt><Tt x={540} y={730} s={62} cor={C.text}>rua?</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.3) * (1 - prog(t, gue - 0.12, 0.2))} size={56}>QUASE 70 ANOS <G>FECHADO</G></TituloFolha>
      <TituloFolha p={prog(t, gue + 0.13, 0.3) * (1 - prog(t, por - 0.12, 0.2))} size={56}>ELA FOI EMBORA, <G>MAS PAGOU</G></TituloFolha>
      <TituloFolha p={prog(t, por + 0.13, 0.3) * (1 - prog(t, lei - 0.12, 0.2))} size={56}>EM 2010, <G>ABRIRAM</G></TituloFolha>
      <TituloFolha p={prog(t, lei + 0.13, 0.3) * (1 - prog(t, vir - 0.12, 0.2))} size={56}>O QUADRO <G>FOI A LEILÃO</G></TituloFolha>
      <TituloFolha p={prog(t, vir + 0.13, 0.3) * (1 - prog(t, X - 0.95, 0.2))} size={56}>ESPERANDO <G>ALGUÉM DECIDIR</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · abrir em família ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const ini = seg("acao") + 0.35, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const her = c.a_herdeiros - 1.5, com = c.a_comodo - 0.5, mon = c.a_montes - 0.7, pap = c.a_papel - 0.4, ava = c.a_avaliador - 1.4, pre = c.a_presente - 1.3, dat = c.a_data - 1.0, end = seg("desfecho") - 0.05, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, her), q2 = w(her, com), q3 = w(com, mon), q4 = w(mon, pap), q5 = w(pap, ava), q6 = w(ava, pre), q7 = w(pre, dat), q8 = w(dat, end), q0 = prog(t, end, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_bairro, s: 1.0, e: ease.inOut }, { t: c.a_herdeiros, s: 1.02, e: ease.inOut }, { t: c.a_comodo, s: 1.0, e: ease.inOut }, { t: c.a_fotografem, s: 1.02, e: ease.inOut }, { t: c.a_montes, s: 1.0, e: ease.inOut }, { t: c.a_doa, s: 1.02, e: ease.inOut }, { t: c.a_papel, s: 1.0, e: ease.inOut }, { t: c.a_avaliador, s: 1.02, e: ease.inOut }, { t: c.a_presente, s: 1.0, e: ease.inOut }, { t: c.a_data, s: 1.02, e: ease.inOut }, { t: c.a_fotos, s: 1.0, e: ease.inOut }, { t: c.d_vender, s: 1.02, e: ease.inOut }, { t: c.d_despedir, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><path d="M130 700 H940" {...LJ} stroke={C.muted} strokeWidth={13} />{[0, 1, 2].map((i) => <Css key={i} x={270 + i * 270} y={700} s={0.8 + (i === 1 ? 0.2 : 0)} k={i === 1 ? on(c.a_bairro) : C.muted} f={i === 1 ? aa(0.2) : ESC} />)}<path d="M500 560 L580 640 M580 560 L500 640" {...LJ} stroke={C.warn} strokeWidth={15} opacity={li(c.a_bairro + 0.4)} /></g> : null}
          {q2 > 0.01 ? <g opacity={q2}>{[0, 1, 2].map((i) => <Gt key={i} x={200 + i * 150} y={720} s={0.94} k={on(c.a_herdeiros + 0.12 * i)} />)}<Mes x={776} y={470} s={0.94} k={C.text} m={t > her + 0.5} /></g> : null}
          {q3 > 0.01 ? <g opacity={q3}><Apt f={1} p={1} x={0} u={Math.floor(4.99 * prog(t, c.a_comodo - 0.3, 1.8, ease.linear))} /><g opacity={li(c.a_fotografem)}><Cma x={540} y={480} s={1.1} k={A.hex} /></g></g> : null}
          {q4 > 0.01 ? <g opacity={q4}>{["fica", "vende", "doa", "fora"].map((a, i) => { const k = c.a_montes + 0.35 * i; return <g key={a} transform={`translate(${170 + (i % 2) * 390} ${220 + Math.floor(i / 2) * 270})`} opacity={0.35 + 0.65 * li(k)}><rect width={350} height={240} rx={14} {...LJ} stroke={i === 3 ? (li(k) > 0.5 ? C.warn : C.text) : on(k)} strokeWidth={14} fill={ESC} /><path d="M70 130 H150 V60 H70 Z M150 130 H240 V84 H150 Z M240 130 H290 V40 H240 Z" {...LJ} stroke={C.muted} strokeWidth={10} /><Tt x={175} y={208} s={62} cor={i === 3 ? (li(k) > 0.5 ? C.warn : C.text) : on(k)}>{a}</Tt></g>; })}</g> : null}
          {q5 > 0.01 ? <g opacity={q5}><g {...LJ} stroke={C.text} strokeWidth={14}><path d="M180 290 H480 V720 H180 Z M230 360 H430 M230 420 H430 M230 480 H380" fill={ESC} /></g><g transform={`translate(0 ${30 * (1 - li(c.a_papel + 1.6))})`} {...LJ} stroke={on(c.a_papel + 1.6)} strokeWidth={17}><path d="M440 230 H860 V660 H440 Z" fill={ESC} /><path d="M500 420 H800 M500 480 H740" stroke={C.muted} strokeWidth={13} /><circle cx={770} cy={580} r={44} /></g><Tt x={650} y={340} s={66} cor={on(c.a_papel + 1.6)}>escritura</Tt></g> : null}
          {q6 > 0.01 ? <g opacity={q6}><Ret x={290} y={470} s={1.16} k={C.text} /><g opacity={0.35 + 0.65 * li(c.a_avaliador)}><circle cx={330} cy={440} r={110} {...LJ} stroke={on(c.a_avaliador)} strokeWidth={19} fill={aa(0.14)} /><path d="M412 518 L500 606" {...LJ} stroke={on(c.a_avaliador)} strokeWidth={28} /></g><g {...LJ} stroke={C.muted} strokeWidth={14}><path d="M580 690 V440 H800 V690 Z M800 520 H870 L920 600 V690 H800" fill={ESC} /><circle cx={650} cy={700} r={34} fill={ESC} /><circle cx={860} cy={700} r={34} fill={ESC} /></g><g opacity={li(c.a_avaliador + 0.9)}><Tt x={730} y={350} s={62} cor={A.hex}>1º avalia</Tt></g></g> : null}
          {q7 > 0.01 ? <g opacity={q7}><g {...LJ} stroke={C.text} strokeWidth={17}><path d="M340 420 H740 V710 H340 Z M310 330 H770 V420 H310 Z M540 330 V710 M540 330 Q440 200 410 270 Q400 330 540 330 Q680 330 670 270 Q640 200 540 330" fill={ESC} /></g><path d={`M260 740 L${260 + 560 * li(c.a_presente)} ${740 - 520 * li(c.a_presente)}`} {...LJ} stroke={C.warn} strokeWidth={28} opacity={li(c.a_presente) > 0.02 ? 1 : 0} /></g> : null}
          {q8 > 0.01 ? <g opacity={q8}><Mes x={310} y={480} s={1.14} k={on(c.a_data)} m={li(c.a_data) > 0.5} /><path d="M520 480 H600 m-30 -30 l30 30 l-30 30" {...LJ} stroke={C.text} strokeWidth={17} /><g {...LJ} stroke={on(c.a_data + 1.0)} strokeWidth={16}><rect x={650} y={320} width={260} height={320} fill={ESC} /><path d="M650 320 L716 380 H844 L910 320 M716 380 V570 H844 V380 M716 570 L650 640 M844 570 L910 640" strokeWidth={11} /></g><Tt x={780} y={724} s={56} cor={on(c.a_data + 1.0)}>vazia</Tt><g opacity={li(c.a_fotos)}><Cma x={780} y={476} s={0.74} k={A.hex} /></g></g> : null}
          {q0 > 0.01 ? <g opacity={q0}><Apt f={1 - prog(t, c.d_vender, 0.9)} p={1} x={0} u={li(c.d_despedir) > 0.5 ? 4 : 0} /><Gt x={650} y={690} s={0.7} k={on(c.d_despedir)} /></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, her - 0.12, 0.2))} size={56}>SEU BAIRRO <G>TEM UMA</G></TituloFolha>
      <TituloFolha p={prog(t, her + 0.13, 0.3) * (1 - prog(t, com - 0.12, 0.2))} size={56}>UM DIA COM <G>OS HERDEIROS</G></TituloFolha>
      <TituloFolha p={prog(t, com + 0.13, 0.3) * (1 - prog(t, mon - 0.12, 0.2))} size={56}>CÔMODO <G>POR CÔMODO</G></TituloFolha>
      <TituloFolha p={prog(t, mon + 0.13, 0.3) * (1 - prog(t, pap - 0.12, 0.2))} size={56}>QUATRO <G>MONTES</G></TituloFolha>
      <TituloFolha p={prog(t, pap + 0.13, 0.3) * (1 - prog(t, ava - 0.12, 0.2))} size={56}>PAPEL NÃO <G>SE JOGA</G></TituloFolha>
      <TituloFolha p={prog(t, ava + 0.13, 0.3) * (1 - prog(t, pre - 0.12, 0.2))} size={56}>ANTES DO <G>CAMINHÃO</G></TituloFolha>
      <TituloFolha p={prog(t, pre + 0.13, 0.3) * (1 - prog(t, dat - 0.12, 0.2))} size={56}>VOCÊ NÃO <G>LEVA NADA</G></TituloFolha>
      <TituloFolha p={prog(t, dat + 0.13, 0.3) * (1 - prog(t, end - 0.12, 0.2))} size={56}>MARQUE <G>A ENTREGA</G></TituloFolha>
      <TituloFolha p={prog(t, end + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={56}>PRIMEIRO, <G>A DESPEDIDA</G></TituloFolha>
    </div>
  );
};
