import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0420-18 — "A senha de quatro números" (grade 20/04/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: senha com seis casas, duas riscadas; caixa de Londres, 1967; mesa da cozinha, seis × quatro; as duas casas caem.
 * Folha 2 (mergulho): anúncio com quinze itens; ler uma vez; café e dez minutos; o que você lembra?; ficou sobe, sumiu vai para a ficha; bairro e preço; três pessoas; cabeça × ficha.
 * Desenhos ilustrativos, fora de escala. Fontes na Parte A do roteiro.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Pessoa (base em 0). */
const Gt: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={15}><circle cy={-226} r={42} fill={ESC} /><path d="M-70 0 V-96 Q-70 -156 0 -156 Q70 -156 70 -96 V0 Z" fill={ESC} /></g>;
/** Senha com seis casas (centro em 0, ~820 × 200): `q` riscos 0–1, `c` queda das duas 0–1. */
export const Snh: React.FC<{ q: number; c?: number; x?: number; y?: number; s?: number }> = ({ q, c = 0, x = 540, y = 490, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}>{[0, 1, 2, 3, 4, 5].map((i) => { const fora = i > 3, kk = fora && q > 0.1 ? C.warn : q > 0.9 ? A.hex : C.text; return <g key={i} transform={`translate(${-350 + i * 140 + 140 * c * (fora ? 0 : 1)} ${fora ? 240 * c : 0})`} opacity={fora ? 1 - c : 1}><rect x={-58} y={-84} width={116} height={168} rx={18} {...LJ} stroke={kk} strokeWidth={15} fill={ESC} /><circle r={22} fill={kk} />{fora && q > 0.02 ? <path d={`M-50 70 L${-50 + 100 * q} ${70 - 140 * q}`} {...LJ} stroke={C.warn} strokeWidth={19} /> : null}</g>; })}</g>;
/** Folha do anúncio (centro em 0, 420 × 540) com 15 itens: `n` quantos acesos. */
const Anc: React.FC<{ x: number; y: number; s?: number; n: number; k: string }> = ({ x, y, s = 1, n, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-210} y={-270} width={420} height={540} rx={22} {...LJ} stroke={k} strokeWidth={16} fill={ESC} />{Array.from({ length: 15 }, (_, i) => <path key={i} d={`M${-160 + (i % 3) * 116} ${-200 + Math.floor(i / 3) * 100} h84`} {...LJ} stroke={i < n ? A.hex : C.muted} strokeWidth={17} />)}</g>;
/** Xícara (base em 0). */
const Xc: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={15}><path d="M62 -96 Q118 -96 110 -56 Q102 -24 54 -28" /><path d="M-76 -116 H76 L56 -18 Q52 0 36 0 H-36 Q-52 0 -56 -18 Z" fill={ESC} /><path d="M-96 18 H96" /><path d="M-24 -140 q14 -22 0 -42 M22 -140 q14 -22 0 -42" strokeWidth={11} /></g>;

/* ------------------------------------------------ 1 · a senha ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0, X = seg("acao") + 0.55;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 0.95, 0.2);
  const cai = seg("caixa") - 0.05, coz = seg("cozinha") - 0.05, vir = seg("virada") - 0.05, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q0 = w(-0.5, cai), q1 = w(cai, coz), q2 = w(coz, vir), q3 = prog(t, vir, 0.25);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text), nota = prog(t, c.t_caixa + 0.5, 1.0, ease.out);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.03 }, { t: c.h_seis, s: 1.0, e: ease.inOut }, { t: c.h_cortou, s: 1.02, e: ease.inOut }, { t: c.t_caixa, s: 1.0, e: ease.inOut }, { t: c.t_londres, s: 1.02, e: ease.inOut }, { t: c.p_guardava, s: 1.0, e: ease.inOut }, { t: c.p_caroline, s: 1.02, e: ease.inOut }, { t: c.p_quatro, s: 1.0, e: ease.inOut }, { t: c.v_decorar, s: 1.02, e: ease.inOut }, { t: c.v_cortou, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q0 > 0.01 ? <g opacity={q0}><Snh q={prog(t, c.h_cortou - 0.3, 0.5)} y={440} /><Tt x={540} y={650} s={64} cor={li(c.h_cortou) > 0.5 ? A.hex : C.text}>{li(c.h_cortou) > 0.5 ? "ficaram quatro" : "eram seis"}</Tt></g> : null}
            {q1 > 0.01 ? <g opacity={q1}><path d="M230 220 H850 V760 H230 Z" {...LJ} stroke={C.text} strokeWidth={17} fill={ESC} /><rect x={320} y={290} width={250} height={150} rx={12} {...LJ} stroke={on(c.t_caixa)} strokeWidth={14} fill={ESC} />{[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <rect key={i} x={630 + (i % 3) * 56} y={292 + Math.floor(i / 3) * 52} width={38} height={38} rx={8} fill={C.muted} />)}<path d="M320 530 H760" {...LJ} stroke={on(c.t_caixa)} strokeWidth={22} /><g opacity={nota}><rect x={400} y={536} width={280} height={20 + 130 * nota} rx={8} {...LJ} stroke={A.hex} strokeWidth={13} fill={ESC} /><circle cx={540} cy={546 + 70 * nota} r={30} {...LJ} stroke={A.hex} strokeWidth={11} /></g><Tt x={445} y={384} s={46} cor={on(c.t_londres)}>{li(c.t_londres + 1.2) > 0.5 ? "1967" : "Londres"}</Tt></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><Gt x={250} y={760} s={1.2} k={on(c.p_guardava)} /><Gt x={830} y={760} s={1.2} k={on(c.p_caroline)} /><path d="M370 600 H710 M420 600 V756 M660 600 V756" {...LJ} stroke={C.muted} strokeWidth={17} /><Xc x={540} y={572} s={0.62} k={C.muted} /><g opacity={li(c.p_guardava)}><path d="M150 200 H360 V350 H290 L250 400 L226 350 H150 Z" {...LJ} stroke={A.hex} strokeWidth={14} fill={ESC} /><Tt x={255} y={306} s={92} cor={A.hex}>6</Tt></g><g opacity={li(c.p_quatro - 0.6)}><path d="M720 200 H930 V350 H854 L830 400 L790 350 H720 Z" {...LJ} stroke={A.hex} strokeWidth={14} fill={ESC} /><Tt x={825} y={306} s={92} cor={A.hex}>4</Tt></g></g> : null}
            {q3 > 0.01 ? <g opacity={q3}><Snh q={1} c={prog(t, c.v_cortou - 0.2, 0.8, ease.inOut)} y={440} /></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={54} cor={C.text}>e o seu</Tt><Tt x={540} y={730} s={62} cor={C.text}>anúncio?</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.3) * (1 - prog(t, cai - 0.12, 0.2))} size={56}>ERAM SEIS, <G>ELA CORTOU DOIS</G></TituloFolha>
      <TituloFolha p={prog(t, cai + 0.13, 0.3) * (1 - prog(t, coz - 0.12, 0.2))} size={56}>O PRIMEIRO CAIXA, <G>1967</G></TituloFolha>
      <TituloFolha p={prog(t, coz + 0.13, 0.3) * (1 - prog(t, vir - 0.12, 0.2))} size={56}>NA MESA <G>DA COZINHA</G></TituloFolha>
      <TituloFolha p={prog(t, vir + 0.13, 0.3) * (1 - prog(t, X - 0.95, 0.2))} size={56}>ELE CORTOU <G>A SENHA</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · o teste da cozinha ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const ini = seg("acao") + 0.15, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const tes = c.a_teste - 0.9, caf = c.a_cafe - 0.6, per = c.a_pergunte - 0.5, fic = c.a_ficou - 0.5, bai = c.a_bairro - 1.3, tre = c.a_tres - 1.0, end = seg("desfecho") - 0.05, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, tes), q2 = w(tes, caf), q3 = w(caf, per), q4 = w(per, fic), q5 = w(fic, bai), q6 = w(bai, tre), q7 = w(tre, end), q0 = prog(t, end, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text), giro = 60 * prog(t, c.a_cafe + 0.9, 1.1, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_quinze, s: 1.0, e: ease.inOut }, { t: c.a_teste, s: 1.02, e: ease.inOut }, { t: c.a_leia, s: 1.0, e: ease.inOut }, { t: c.a_cafe, s: 1.02, e: ease.inOut }, { t: c.a_pergunte, s: 1.0, e: ease.inOut }, { t: c.a_ficou, s: 1.02, e: ease.inOut }, { t: c.a_sumiu, s: 1.0, e: ease.inOut }, { t: c.a_bairro, s: 1.02, e: ease.inOut }, { t: c.a_tres, s: 1.0, e: ease.inOut }, { t: c.d_cabeca, s: 1.02, e: ease.inOut }, { t: c.d_ficha, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><Anc x={350} y={480} s={1.0} n={Math.round(15 * prog(t, c.a_quinze - 0.5, 0.9))} k={C.text} /><Tt x={760} y={500} s={190} cor={on(c.a_quinze)}>15</Tt><Tt x={760} y={580} s={52} cor={C.text}>informações</Tt></g> : null}
          {q2 > 0.01 ? <g opacity={q2}><Gt x={270} y={740} s={1.3} k={on(c.a_teste)} /><Gt x={830} y={740} s={1.3} k={C.text} /><Anc x={440} y={600} s={0.34} n={15} k={on(c.a_leia)} /><g opacity={li(c.a_leia)}><path d="M330 210 H780 V350 H460 L380 400 L396 350 H330 Z" {...LJ} stroke={A.hex} strokeWidth={14} fill={ESC} /><Tt x={555} y={302} s={60} cor={A.hex}>uma vez só</Tt></g></g> : null}
          {q3 > 0.01 ? <g opacity={q3}><Xc x={300} y={600} s={1.5} k={on(c.a_cafe)} /><circle cx={760} cy={430} r={160} {...LJ} stroke={C.text} strokeWidth={17} fill={ESC} /><path d="M760 430 V320" {...LJ} stroke={A.hex} strokeWidth={17} transform={`rotate(${giro} 760 430)`} /><path d="M760 430 H826" {...LJ} stroke={C.text} strokeWidth={17} /><circle cx={760} cy={430} r={13} fill={C.text} /><Tt x={760} y={680} s={72} cor={giro > 30 ? A.hex : C.text}>10 minutos</Tt></g> : null}
          {q4 > 0.01 ? <g opacity={q4}><path d="M170 240 H910 V560 H480 L380 680 L400 560 H170 Z" {...LJ} stroke={on(c.a_pergunte)} strokeWidth={17} fill={ESC} /><Tt x={540} y={380} s={80} cor={on(c.a_pergunte)}>o que você</Tt><Tt x={540} y={482} s={80} cor={on(c.a_pergunte)}>lembra?</Tt></g> : null}
          {q5 > 0.01 ? <g opacity={q5}>{([["ficou", "começo", c.a_ficou, -1], ["sumiu", "ficha", c.a_sumiu, 1]] as [string, string, number, number][]).map(([a, b, k, d], i) => <g key={a} transform={`translate(${310 + i * 460} 0)`} opacity={0.35 + 0.65 * li(k)}><rect x={-180} y={210} width={360} height={540} rx={24} {...LJ} stroke={on(k)} strokeWidth={15} fill={ESC} /><Tt x={0} y={306} s={72} cor={on(k)}>{a}</Tt><path d={d < 0 ? "M0 600 V380 m-64 64 l64 -64 l64 64" : "M0 370 V590 m-64 -64 l64 64 l64 -64"} {...LJ} stroke={on(k)} strokeWidth={26} /><Tt x={0} y={704} s={66} cor={on(k)}>{b}</Tt></g>)}</g> : null}
          {q6 > 0.01 ? <g opacity={q6}>{([["bairro", c.a_bairro], ["preço", c.a_bairro + 0.7]] as [string, number][]).map(([a, k], i) => <g key={a} transform={`translate(160 ${240 + i * 250})`}><rect width={760} height={200} rx={22} {...LJ} stroke={li(k) > 0.5 ? C.warn : C.text} strokeWidth={16} fill={ESC} /><Tt x={300} y={128} s={92} cor={li(k) > 0.5 ? C.warn : C.text}>{a}</Tt><Tt x={630} y={146} s={140} cor={li(k) > 0.5 ? C.warn : C.muted}>?</Tt></g>)}</g> : null}
          {q7 > 0.01 ? <g opacity={q7}>{[0, 1, 2].map((i) => { const k = c.a_tres - 0.3 + i * 0.35; return <g key={i}><Gt x={250 + i * 290} y={620} s={1.25} k={on(k)} /><path d={`M${216 + i * 290} 700 l24 28 l50 -60`} {...LJ} stroke={A.hex} strokeWidth={20} opacity={li(k)} /></g>; })}</g> : null}
          {q0 > 0.01 ? <g opacity={q0}><path d="M220 740 V640 Q130 560 150 420 Q176 230 350 230 Q520 230 540 410 L586 510 H540 V600 Q540 640 490 640 H440 V740" {...LJ} stroke={on(c.d_cabeca)} strokeWidth={18} fill={ESC} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M260 ${340 + i * 66} h180`} {...LJ} stroke={A.hex} strokeWidth={22} opacity={li(c.d_cabeca - 0.6 + i * 0.12)} />)}<g opacity={0.3 + 0.7 * li(c.d_ficha)}><Anc x={780} y={480} s={0.7} n={0} k={on(c.d_ficha)} /><Tt x={780} y={744} s={60} cor={on(c.d_ficha)}>ficha</Tt></g></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, tes - 0.12, 0.2))} size={56}>NO SEU ANÚNCIO, <G>QUINZE</G></TituloFolha>
      <TituloFolha p={prog(t, tes + 0.13, 0.3) * (1 - prog(t, caf - 0.12, 0.2))} size={56}>LEIA PARA <G>ALGUÉM</G></TituloFolha>
      <TituloFolha p={prog(t, caf + 0.13, 0.3) * (1 - prog(t, per - 0.12, 0.2))} size={56}>MUDE DE <G>ASSUNTO</G></TituloFolha>
      <TituloFolha p={prog(t, per + 0.13, 0.3) * (1 - prog(t, fic - 0.12, 0.2))} size={56}>DEPOIS, <G>PERGUNTE</G></TituloFolha>
      <TituloFolha p={prog(t, fic + 0.13, 0.3) * (1 - prog(t, bai - 0.12, 0.2))} size={56}>O QUE FICOU <G>SOBE</G></TituloFolha>
      <TituloFolha p={prog(t, bai + 0.13, 0.3) * (1 - prog(t, tre - 0.12, 0.2))} size={56}>CONSERTE <G>PRIMEIRO</G></TituloFolha>
      <TituloFolha p={prog(t, tre + 0.13, 0.3) * (1 - prog(t, end - 0.12, 0.2))} size={56}>REPITA COM <G>TRÊS PESSOAS</G></TituloFolha>
      <TituloFolha p={prog(t, end + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={56}>CABE <G>NA CABEÇA</G></TituloFolha>
    </div>
  );
};
