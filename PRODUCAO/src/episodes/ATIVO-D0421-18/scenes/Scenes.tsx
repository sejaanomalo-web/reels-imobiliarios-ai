import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0421-18 — "A casa que mandaram salgar" (grade 21/04/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: casa riscada e sal no chão; Vila Rica, 1792; a sentença e o motivo; casa some do chão e fica no papel.
 * Folha 2 (mergulho): lote anunciado; matrícula com casa; banco procura; papel × chão; quem e quando; certidão; cartório; carnê; licença antes da marreta; um dia × mais.
 * Desenhos ilustrativos, fora de escala. Fontes na Parte A do roteiro.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Casa de frente (base em 0, ~340 × 300): `d` tracejada. */
const Cz: React.FC<{ x: number; y: number; s?: number; k: string; d?: boolean; o?: number }> = ({ x, y, s = 1, k, d = false, o = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={16} strokeDasharray={d ? "26 24" : undefined} opacity={o}><path d="M-130 0 V-170 H130 V0 Z" fill={d ? "none" : ESC} /><path d="M-170 -160 L0 -300 L170 -160 Z" fill={d ? "none" : ESC} /><path d="M-34 0 V-96 H34 V0 M-96 -130 H-52 V-86 H-96 Z M52 -130 H96 V-86 H52 Z" strokeWidth={12} /></g>;
/** Casa riscada e o sal caindo no chão (centro em 0, ~820 × 560): `q` risco 0–1, `z` sal 0–1. */
export const Slg: React.FC<{ q: number; z: number; x?: number; y?: number; s?: number }> = ({ q, z, x = 540, y = 490, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-400 200 H400" {...LJ} stroke={C.text} strokeWidth={18} /><Cz x={0} y={190} s={1.3} k={q > 0.5 ? C.muted : C.text} />{q > 0.02 ? <path d={`M-230 200 L${-230 + 460 * q} ${200 - 430 * q}`} {...LJ} stroke={C.warn} strokeWidth={28} /> : null}{z > 0.02 ? Array.from({ length: 22 }, (_, i) => { const u = Math.min(1, Math.max(0, z * 1.8 - ((i * 5) % 7) * 0.13)); return <rect key={i} x={-392 + i * 36} y={-260 + 440 * u + (i % 3) * 8} width={19} height={19} rx={4} fill={A.hex} opacity={u > 0 ? 1 : 0} transform={`rotate(${i * 23} ${-382 + i * 36} ${-250 + 440 * u})`} />; }) : null}</g>;
/** Papel (centro em 0, 400 × 520) com título. */
const Pp: React.FC<{ x: number; y: number; s?: number; k: string; a: string; za?: number; children?: React.ReactNode }> = ({ x, y, s = 1, k, a, za = 56, children }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-200} y={-260} width={400} height={520} rx={22} {...LJ} stroke={k} strokeWidth={16} fill={ESC} /><path d="M-200 -160 H200" {...LJ} stroke={k} strokeWidth={12} /><Tt x={0} y={-190} s={za} cor={k}>{a}</Tt>{children}</g>;
/** Lote vazio (base em 0, ~380 × 130). */
const Lt: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={17}><path d="M-190 0 L-120 -120 H120 L190 0 Z" fill={ESC} /><path d="M-60 -40 l12 -24 l12 24 M30 -50 l12 -24 l12 24" strokeWidth={11} /></g>;

/* ------------------------------------------------ 1 · o sal ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0, X = seg("acao") + 0.55;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 0.95, 0.2);
  const vil = seg("vila") - 0.05, sen = seg("sentenca") - 0.05, vir = seg("virada") - 0.05, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q0 = w(-0.5, vil), q1 = w(vil, sen), q2 = w(sen, vir), q3 = prog(t, vir, 0.25);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text), cai = prog(t, c.v_cai - 0.3, 0.9, ease.in);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.03 }, { t: c.h_derrubar, s: 1.0, e: ease.inOut }, { t: c.h_sal, s: 1.02, e: ease.inOut }, { t: c.t_vila, s: 1.0, e: ease.inOut }, { t: c.t_tiradentes, s: 1.02, e: ease.inOut }, { t: c.p_sentenca, s: 1.0, e: ease.inOut }, { t: c.p_construa, s: 1.02, e: ease.inOut }, { t: c.v_cai, s: 1.0, e: ease.inOut }, { t: c.v_pe, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q0 > 0.01 ? <g opacity={q0}><Slg q={prog(t, c.h_derrubar - 0.2, 0.5)} z={prog(t, c.h_sal - 0.5, 1.2, ease.linear)} /></g> : null}
            {q1 > 0.01 ? <g opacity={q1}><path d="M90 740 Q230 560 360 640 Q520 500 660 620 Q820 520 990 740" {...LJ} stroke={C.muted} strokeWidth={15} /><Cz x={540} y={740} s={1.2} k={on(c.t_tiradentes)} /><path d="M100 740 H980" {...LJ} stroke={C.text} strokeWidth={17} /><rect x={330} y={190} width={420} height={130} rx={18} {...LJ} stroke={on(c.t_vila + 1.4)} strokeWidth={15} fill={ESC} /><Tt x={540} y={284} s={88} cor={on(c.t_vila + 1.4)}>1792</Tt></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><path d="M190 210 H890 V750 H190 Z" {...LJ} stroke={C.text} strokeWidth={17} fill={ESC} /><Tt x={540} y={320} s={64} cor={on(c.p_sentenca)}>a sentença</Tt><path d="M250 366 H830" {...LJ} stroke={C.muted} strokeWidth={11} /><Tt x={540} y={480} s={62} cor={on(c.p_construa - 1.9)}>para que nunca</Tt><Tt x={540} y={572} s={62} cor={on(c.p_construa - 1.1)}>mais se construa</Tt><Tt x={540} y={664} s={62} cor={on(c.p_construa)}>nada aqui</Tt></g> : null}
            {q3 > 0.01 ? <g opacity={q3}><g transform={`translate(0 ${60 * cai})`} opacity={1 - 0.9 * cai}><Cz x={270} y={700} s={1.0} k={li(c.v_cai) > 0.5 ? C.warn : C.text} /></g><path d="M80 712 H460" {...LJ} stroke={C.text} strokeWidth={17} /><Tt x={270} y={772} s={54} cor={C.text}>no chão</Tt><Pp x={770} y={470} s={0.94} k={on(c.v_pe)} a="matrícula" za={60}><Cz x={0} y={190} s={0.96} k={on(c.v_pe)} /></Pp></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={54} cor={C.text}>e o seu</Tt><Tt x={540} y={730} s={72} cor={C.text}>lote?</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.3) * (1 - prog(t, vil - 0.12, 0.2))} size={56}>DERRUBAR <G>E SALGAR</G></TituloFolha>
      <TituloFolha p={prog(t, vil + 0.13, 0.3) * (1 - prog(t, sen - 0.12, 0.2))} size={56}>VILA RICA, <G>ONDE ELE VIVIA</G></TituloFolha>
      <TituloFolha p={prog(t, sen + 0.13, 0.3) * (1 - prog(t, vir - 0.12, 0.2))} size={56}>O MOTIVO <G>DO SAL</G></TituloFolha>
      <TituloFolha p={prog(t, vir + 0.13, 0.3) * (1 - prog(t, X - 0.95, 0.2))} size={56}>CAIU NO CHÃO, <G>NÃO NO PAPEL</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · o papel e o chão ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const ini = seg("acao") + 0.15, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const mat = c.a_matricula - 1.3, ban = c.a_banco - 0.05, cmp = c.a_compare - 1.5, que = c.a_quem - 1.3, cer = c.a_certidao - 0.5, car = c.a_cartorio - 0.9, ipt = c.a_iptu - 1.7, lic = c.a_licenca - 3.6, end = seg("desfecho") - 0.05, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, mat), q2 = w(mat, ban), q3 = w(ban, cmp), q4 = w(cmp, que), q5 = w(que, cer), q6 = w(cer, car), q7 = w(car, ipt), q8 = w(ipt, lic), q9 = w(lic, end), q0 = prog(t, end, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text), ruim = (k: number) => (li(k) > 0.5 ? C.warn : C.text);
  const lupa = 90 * Math.sin((t - ban) * 2.2), bate = prog(t, c.a_cartorio + 0.7, 0.2, ease.in);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_lote, s: 1.0, e: ease.inOut }, { t: c.a_matricula, s: 1.02, e: ease.inOut }, { t: c.a_quartos, s: 1.0, e: ease.inOut }, { t: c.a_banco, s: 1.02, e: ease.inOut }, { t: c.a_compare, s: 1.0, e: ease.inOut }, { t: c.a_quem, s: 1.02, e: ease.inOut }, { t: c.a_certidao, s: 1.0, e: ease.inOut }, { t: c.a_cartorio, s: 1.02, e: ease.inOut }, { t: c.a_iptu, s: 1.0, e: ease.inOut }, { t: c.a_licenca, s: 1.02, e: ease.inOut }, { t: c.a_marreta, s: 1.0, e: ease.inOut }, { t: c.d_derrubar, s: 1.02, e: ease.inOut }, { t: c.d_papel, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><Lt x={540} y={740} s={1.9} k={on(c.a_lote)} /><path d="M540 600 V430" {...LJ} stroke={C.text} strokeWidth={19} /><rect x={360} y={220} width={360} height={210} rx={22} {...LJ} stroke={on(c.a_lote)} strokeWidth={17} fill={ESC} /><Tt x={540} y={312} s={70} cor={on(c.a_lote)}>lote</Tt><Tt x={540} y={390} s={60} cor={C.text}>à venda</Tt></g> : null}
          {q2 > 0.01 ? <g opacity={q2}><path d="M210 200 H870 V760 H210 Z" {...LJ} stroke={C.text} strokeWidth={17} fill={ESC} /><Tt x={540} y={296} s={72} cor={on(c.a_matricula)}>matrícula</Tt><path d="M260 340 H820" {...LJ} stroke={C.muted} strokeWidth={11} /><Cz x={540} y={630} s={0.8} k={ruim(c.a_quartos - 0.9)} /><Tt x={540} y={716} s={62} cor={ruim(c.a_quartos)}>casa, 3 quartos</Tt></g> : null}
          {q3 > 0.01 ? <g opacity={q3}><Cz x={540} y={700} s={1.3} k={C.warn} d /><path d="M130 720 H950" {...LJ} stroke={C.text} strokeWidth={18} /><g transform={`translate(${560 + lupa} 430)`}><circle r={120} {...LJ} stroke={A.hex} strokeWidth={22} /><path d="M86 88 L180 184" {...LJ} stroke={A.hex} strokeWidth={34} /></g></g> : null}
          {q4 > 0.01 ? <g opacity={q4}><Pp x={290} y={480} s={0.94} k={on(c.a_compare)} a="papel" za={64}><Cz x={0} y={180} s={0.96} k={C.text} /></Pp><rect x={602} y={236} width={376} height={488} rx={22} {...LJ} stroke={on(c.a_compare + 0.9)} strokeWidth={15} fill={ESC} /><path d="M602 330 H978" {...LJ} stroke={on(c.a_compare + 0.9)} strokeWidth={11} /><Tt x={790} y={304} s={60} cor={on(c.a_compare + 0.9)}>chão</Tt><Lt x={790} y={650} s={0.84} k={C.text} /><g transform="translate(535 480)" opacity={li(c.a_quem - 1.4)}><circle r={58} fill={C.warn} /><path d="M-28 -14 H28 M-28 16 H28 M18 -38 L-18 38" {...LJ} stroke={C.text} strokeWidth={13} /></g></g> : null}
          {q5 > 0.01 ? <g opacity={q5}>{([["quem?", c.a_quem], ["quando?", c.a_quem + 0.8]] as [string, number][]).map(([a, k], i) => <g key={a} transform={`translate(180 ${230 + i * 260})`}><rect width={720} height={210} rx={24} {...LJ} stroke={on(k)} strokeWidth={17} fill={ESC} /><Tt x={360} y={142} s={110} cor={on(k)}>{a}</Tt></g>)}</g> : null}
          {q6 > 0.01 ? <g opacity={q6}><path d="M210 200 H870 V760 H210 Z" {...LJ} stroke={C.text} strokeWidth={17} fill={ESC} /><Tt x={540} y={306} s={74} cor={on(c.a_certidao)}>certidão</Tt><Tt x={540} y={384} s={60} cor={on(c.a_certidao + 0.5)}>de demolição</Tt><Cz x={430} y={690} s={0.76} k={C.muted} d /><path d="M640 590 l54 60 l112 -136" {...LJ} stroke={A.hex} strokeWidth={34} opacity={li(c.a_certidao + 0.8)} /></g> : null}
          {q7 > 0.01 ? <g opacity={q7}><Pp x={300} y={480} s={1.0} k={on(c.a_cartorio)} a="matrícula" za={60}><Cz x={0} y={120} s={0.72} k={C.muted} d /><Tt x={0} y={210} s={66} cor={bate > 0.5 ? A.hex : C.muted}>{bate > 0.5 ? "lote" : "casa"}</Tt></Pp><g transform={`translate(740 ${400 + 130 * bate})`}><path d="M-44 -190 H44 V-60 H110 V20 H-110 V-60 H-44 Z" {...LJ} stroke={on(c.a_cartorio)} strokeWidth={18} fill={ESC} /></g><path d="M600 580 H880" {...LJ} stroke={C.text} strokeWidth={18} /><Tt x={740} y={690} s={62} cor={on(c.a_cartorio)}>cartório</Tt></g> : null}
          {q8 > 0.01 ? <g opacity={q8}><path d="M170 250 H910 V710 H170 Z" {...LJ} stroke={C.text} strokeWidth={17} fill={ESC} /><path d="M700 250 V710" {...LJ} stroke={C.muted} strokeWidth={12} strokeDasharray="20 20" /><Tt x={430} y={370} s={92} cor={on(c.a_iptu)}>IPTU</Tt><path d="M230 430 H630" {...LJ} stroke={C.muted} strokeWidth={12} /><Tt x={330} y={528} s={60} cor={C.text}>terreno</Tt><Tt x={310} y={634} s={60} cor={ruim(c.a_iptu + 0.9)}>casa</Tt><Tt x={566} y={644} s={84} cor={ruim(c.a_iptu + 0.9)}>?</Tt>{[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${742 + i * 21} 320 V640`} {...LJ} stroke={C.text} strokeWidth={i % 2 ? 7 : 12} />)}</g> : null}
          {q9 > 0.01 ? <g opacity={q9}>{([["1", "licença", c.a_licenca], ["2", "marreta", c.a_marreta]] as [string, string, number][]).map(([n, a, k], i) => <g key={a} transform={`translate(${310 + i * 460} 0)`} opacity={0.3 + 0.7 * li(k)}><rect x={-190} y={200} width={380} height={560} rx={24} {...LJ} stroke={on(k)} strokeWidth={16} fill={ESC} /><Tt x={0} y={306} s={88} cor={on(k)}>{n}</Tt>{i ? <g {...LJ} stroke={on(k)} strokeWidth={17}><path d="M0 620 V440" strokeWidth={28} /><path d="M-96 360 H96 V450 H-96 Z" fill={ESC} /></g> : <g {...LJ} stroke={on(k)} strokeWidth={17}><path d="M-84 360 H84 V620 H-84 Z" fill={ESC} /><path d="M-44 420 H44 M-44 470 H20" strokeWidth={13} /><path d="M-30 550 l24 26 l48 -58" strokeWidth={19} /></g>}<Tt x={0} y={718} s={66} cor={on(k)}>{a}</Tt></g>)}</g> : null}
          {q0 > 0.01 ? <g opacity={q0}>{([["no chão", "1 dia", c.d_derrubar, 0.2], ["no papel", "mais", c.d_papel, 1]] as [string, string, number, number][]).map(([a, b, k, z], i) => <g key={a} transform={`translate(0 ${240 + i * 260})`}><Tt x={250} y={74} s={64} cor={on(k)}>{a}</Tt><rect x={110} y={110} width={860} height={90} rx={20} {...LJ} stroke={C.muted} strokeWidth={12} fill={ESC} /><rect x={110} y={110} width={Math.max(1, 860 * z * prog(t, k - 0.3, 0.8, ease.inOut))} height={90} rx={20} fill={i ? C.warn : A.hex} /><Tt x={860} y={74} s={64} cor={on(k)}>{b}</Tt></g>)}</g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, mat - 0.12, 0.2))} size={56}>LIMPOU TUDO <G>E ANUNCIOU</G></TituloFolha>
      <TituloFolha p={prog(t, mat + 0.13, 0.3) * (1 - prog(t, ban - 0.12, 0.2))} size={56}>O COMPRADOR <G>LÊ: CASA</G></TituloFolha>
      <TituloFolha p={prog(t, ban + 0.13, 0.3) * (1 - prog(t, cmp - 0.12, 0.2))} size={56}>O BANCO PROCURA <G>E NÃO ACHA</G></TituloFolha>
      <TituloFolha p={prog(t, cmp + 0.13, 0.3) * (1 - prog(t, que - 0.12, 0.2))} size={56}>COMPARE PAPEL <G>E CHÃO</G></TituloFolha>
      <TituloFolha p={prog(t, que + 0.13, 0.3) * (1 - prog(t, cer - 0.12, 0.2))} size={56}>PERGUNTE <G>AO DONO</G></TituloFolha>
      <TituloFolha p={prog(t, cer + 0.13, 0.3) * (1 - prog(t, car - 0.12, 0.2))} size={56}>1 · <G>NA PREFEITURA</G></TituloFolha>
      <TituloFolha p={prog(t, car + 0.13, 0.3) * (1 - prog(t, ipt - 0.12, 0.2))} size={56}>2 · <G>NO CARTÓRIO</G></TituloFolha>
      <TituloFolha p={prog(t, ipt + 0.13, 0.3) * (1 - prog(t, lic - 0.12, 0.2))} size={56}>3 · <G>NO CARNÊ</G></TituloFolha>
      <TituloFolha p={prog(t, lic + 0.13, 0.3) * (1 - prog(t, end - 0.12, 0.2))} size={56}>AINDA DE PÉ? <G>ORDEM CERTA</G></TituloFolha>
      <TituloFolha p={prog(t, end + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={56}>O PAPEL <G>DEMORA MAIS</G></TituloFolha>
    </div>
  );
};
