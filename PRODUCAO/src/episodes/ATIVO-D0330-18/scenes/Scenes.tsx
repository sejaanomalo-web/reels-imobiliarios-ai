import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0330-18 — "A construtora que parou tudo" (grade 30/03/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: obra parada e 42 mil compradores; dinheiro que passa de uma obra para outra; giro que para e 700 obras; um cofre só para todos os prédios.
 * Folha 2 (mergulho): um cofre por prédio, dinheiro só daquele prédio, compradores continuam a obra, não é obrigatório, linha na matrícula, comissão, relatório de três em três meses, proteção e não certeza, prédio tracejado e quem guarda o dinheiro.
 * Desenhos ilustrativos, fora de escala; nenhuma obra real é reproduzida.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Prédio em obra (base em 0, 240 de largura): `n` andares prontos de 5; `k` linha; `d` tracejado. */
export const Obr: React.FC<{ x: number; y: number; s?: number; n?: number; k: string; d?: boolean }> = ({ x, y, s = 1, n = 5, k, d }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={12} strokeDasharray={d ? "24 18" : undefined}>{Array.from({ length: 5 }, (_, i) => i < n ? <g key={i}><rect x={-100} y={-86 - i * 84} width={200} height={84} fill={ESC} />{[-50, 0, 50].map((a) => <rect key={a} x={a - 14} y={-62 - i * 84} width={28} height={36} strokeWidth={8} />)}</g> : i === n ? <path key={i} d={`M-100 ${-i * 84 - 2} V${-i * 84 - 70} M0 ${-i * 84 - 2} V${-i * 84 - 70} M100 ${-i * 84 - 2} V${-i * 84 - 70}`} strokeWidth={9} /> : null)}<path d="M-126 0 H126" /></g>;
/** Cofre (centro em 0, 200 × 190). */
export const Cof: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={14}><rect x={-100} y={-95} width={200} height={180} rx={18} fill={ESC} /><circle r={46} cy={-5} /><path d="M0 -51 V41 M-46 -5 H46" strokeWidth={10} /><path d="M-64 85 V104 M64 85 V104" /></g>;
/** Nota de dinheiro (centro em 0). */
const Not: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-76} y={-42} width={152} height={84} rx={10} {...LJ} stroke={k} strokeWidth={12} fill={ESC} /><Tt x={0} y={20} s={56} cor={k}>R$</Tt></g>;
/** Pessoa (~44 × 100, base em 0). */
const Gt: React.FC<{ x: number; y: number; s?: number; cor: string }> = ({ x, y, s = 1, cor }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={5}><circle cy={-86} r={14} fill={ESC} /><path d="M-22 0 V-40 Q-22 -64 0 -64 Q22 -64 22 -40 V0 Z" fill={ESC} /></g>;
/** Folha com título (canto em 0). */
const Fol: React.FC<{ x: number; y: number; w: number; h: number; k?: string; tit: string; sz?: number }> = ({ x, y, w, h, k = C.text, tit, sz = 58 }) => <g><rect x={x} y={y} width={w} height={h} rx={14} {...LJ} stroke={k} strokeWidth={14} fill={ESC} /><Tt x={x + w / 2} y={y + 92} s={sz} cor={k}>{tit}</Tt><path d={`M${x + 50} ${y + 130} H${x + w - 50}`} {...LJ} stroke={C.muted} strokeWidth={10} /></g>;

/* ------------------------------------------------ 1 · um cofre para todos ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0, X = seg("acao") + 0.7;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 1.05, 0.2);
  const obr = seg("obras") - 0.05, par = seg("parou") - 0.05, vir = seg("virada") - 0.05, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(-0.5, obr), q2 = w(obr, par), q3 = w(par, vir), q4 = prog(t, vir, 0.25);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  const al = (k: number) => (li(k) > 0.5 ? C.warn : C.text);
  const leva = prog(t, c.t_outra - 1.1, 1.0, ease.inOut);
  const parou = c.p_setecentas - 1.3;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.03 }, { t: c.h_quebrou, s: 1.0, e: ease.inOut }, { t: c.h_apartamento, s: 1.02, e: ease.inOut }, { t: c.t_encol, s: 1.0, e: ease.inOut }, { t: c.t_outra, s: 1.02, e: ease.inOut }, { t: c.p_girava, s: 1.0, e: ease.inOut }, { t: c.p_setecentas, s: 1.02, e: ease.inOut }, { t: c.v_cofre, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q1 > 0.01 ? <g opacity={q1}><Obr x={300} y={690} s={1.3} n={3} k={al(c.h_quebrou)} /><path d="M130 200 L470 640" {...LJ} stroke={C.warn} strokeWidth={24} opacity={li(c.h_quebrou)} /><g opacity={0.35 + 0.65 * li(c.h_apartamento - 1.2)}>{[0, 1, 2].map((i) => <Gt key={i} x={600 + i * 130} y={500} s={2.1} cor={al(c.h_apartamento - 1.2)} />)}<Tt x={730} y={610} s={84} cor={al(c.h_apartamento - 1.2)}>42 mil</Tt><Tt x={730} y={690} s={54} cor={C.text}>sem apartamento</Tt></g></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><Obr x={270} y={690} s={1.16} n={4} k={on(c.t_encol)} /><Obr x={790} y={690} s={1.16} n={2} k={li(c.t_outra) > 0.5 ? C.warn : C.text} /><g opacity={li(c.t_outra - 1.4)}><path d="M300 190 Q530 60 770 300" {...LJ} stroke={C.muted} strokeWidth={11} strokeDasharray="26 20" /><Not x={290 + 480 * leva} y={190 - 260 * leva * (1 - leva) + 130 * leva} s={1.15} k={leva > 0.6 ? C.warn : A.hex} /></g></g> : null}
            {q3 > 0.01 ? <g opacity={q3}>{Array.from({ length: 18 }, (_, i) => { const z = parou + 0.3 + i * 0.05, k = t > z ? C.warn : t < parou && Math.floor((t - c.p_girava + 0.4) * 6) % 6 === i % 6 ? A.hex : C.muted; return <Obr key={i} x={180 + (i % 6) * 142} y={270 + Math.floor(i / 6) * 180} s={0.42} n={1 + (i * 5) % 3} k={k} />; })}<g opacity={li(c.p_setecentas)}><Tt x={535} y={760} s={92} cor={C.warn}>700 obras</Tt></g></g> : null}
            {q4 > 0.01 ? <g opacity={q4}>{[0, 1, 2, 3].map((i) => <g key={i}><Obr x={190 + i * 230} y={350} s={0.58} n={2 + (i % 3)} k={C.text} /><path d={`M${190 + i * 230} 376 V440 L${470 + i * 44} 500`} {...LJ} stroke={al(c.v_cofre)} strokeWidth={12} /></g>)}<Cof x={535} y={610} s={1.15} k={al(c.v_cofre)} /></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={58} cor={C.text}>separe</Tt><Tt x={540} y={730} s={58} cor={C.text}>os cofres</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, obr - 0.12, 0.2))} size={58}>EM 1999, <G>QUEBROU</G></TituloFolha>
      <TituloFolha p={prog(t, obr + 0.13, 0.3) * (1 - prog(t, par - 0.12, 0.2))} size={58}>O DINHEIRO <G>MUDAVA DE OBRA</G></TituloFolha>
      <TituloFolha p={prog(t, par + 0.13, 0.3) * (1 - prog(t, vir - 0.12, 0.2))} size={58}>E PAROU <G>TUDO JUNTO</G></TituloFolha>
      <TituloFolha p={prog(t, vir + 0.13, 0.3) * (1 - prog(t, X - 1.05, 0.2))} size={58}>ERA UM <G>COFRE SÓ</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · o que procurar ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const ini = seg("acao") + 0.3, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const aqu = c.a_aquele - 2.3, cnt = c.a_continuar - 1.7, obg = c.a_obrigatorio - 0.95, mat = c.a_matricula - 1.95, com = c.a_comissao - 1.1, rel = c.a_relatorio - 0.75, cer = c.a_certeza - 0.95, des = seg("desfecho") - 0.05, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, aqu), q2 = w(aqu, cnt), q3 = w(cnt, obg), q4 = w(obg, mat), q5 = w(mat, com), q6 = w(com, rel), q7 = w(rel, cer), q8 = w(cer, des), q9 = prog(t, des, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  const al = (k: number) => (li(k) > 0.5 ? C.warn : C.text);
  const sp = prog(t, c.a_separar - 0.3, 0.5, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_separar, s: 1.0, e: ease.inOut }, { t: c.a_aquele, s: 1.02, e: ease.inOut }, { t: c.a_continuar, s: 1.0, e: ease.inOut }, { t: c.a_obrigatorio, s: 1.02, e: ease.inOut }, { t: c.a_matricula, s: 1.0, e: ease.inOut }, { t: c.a_comissao, s: 1.02, e: ease.inOut }, { t: c.a_relatorio, s: 1.0, e: ease.inOut }, { t: c.a_certeza, s: 1.02, e: ease.inOut }, { t: c.d_existe, s: 1.0, e: ease.inOut }, { t: c.d_guarda, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}>{[-1, 0, 1].map((i) => <g key={i}><Obr x={530 + i * 290} y={430} s={0.76} n={3 + i} k={C.text} /><path d={`M${530 + i * 290} 446 V500`} {...LJ} stroke={A.hex} strokeWidth={12} opacity={sp} /><Cof x={530 + i * 290 * sp} y={600} s={0.88} k={on(c.a_separar)} /></g>)}<Tt x={530} y={756} s={52} cor={A.hex} o={li(c.a_separar + 1.3)}>patrimônio de afetação</Tt></g> : null}
          {q2 > 0.01 ? <g opacity={q2}><Obr x={280} y={690} s={1.24} n={4} k={on(c.a_aquele)} /><Cof x={780} y={430} s={1.4} k={on(c.a_aquele - 1.0)} /><path d="M450 400 H600 m-34 -32 l34 32 l-34 32 M600 490 H450 m34 -32 l-34 32 l34 32" {...LJ} stroke={on(c.a_aquele)} strokeWidth={16} opacity={0.35 + 0.65 * li(c.a_aquele)} /><Tt x={780} y={680} s={62} cor={on(c.a_aquele)}>só deste</Tt></g> : null}
          {q3 > 0.01 ? <g opacity={q3}><Obr x={310} y={690} s={1.24} n={Math.floor(2 + 3.4 * prog(t, c.a_continuar - 0.4, 0.8, ease.linear))} k={on(c.a_continuar)} />{[0, 1, 2].map((i) => <Gt key={i} x={610 + i * 140} y={686} s={2.7} cor={on(c.a_continuar - 0.9 + i * 0.12)} />)}<Tt x={750} y={340} s={62} cor={on(c.a_continuar)}>compradores</Tt></g> : null}
          {q4 > 0.01 ? <g opacity={q4}><Fol x={250} y={130} w={560} h={600} tit="a lei permite" sz={64} />{["exige?", "não"].map((a, i) => <Tt key={a} x={530} y={420 + i * 190} s={i ? 150 : 84} cor={i ? al(c.a_obrigatorio) : C.text} o={i ? li(c.a_obrigatorio) : 1}>{a}</Tt>)}</g> : null}
          {q5 > 0.01 ? <g opacity={q5}><Fol x={150} y={90} w={760} h={400} tit="matrícula do terreno" sz={58} /><rect x={195} y={280} width={670} height={140} rx={18} {...LJ} stroke={on(c.a_matricula)} strokeWidth={14} fill={li(c.a_matricula) > 0.5 ? aa(0.14) : ESC} /><Tt x={530} y={368} s={50} cor={on(c.a_matricula)}>patrimônio de afetação</Tt>{[["está? mostre", 1.0, 340], ["não? pergunte", 2.6, 340]].map(([a, z, W], i) => { const k = c.a_matricula + Number(z); return <g key={String(a)} opacity={0.3 + 0.7 * li(k)}><rect x={130 + i * 410} y={560} width={390} height={150} rx={18} {...LJ} stroke={i ? al(k) : on(k)} strokeWidth={13} fill={ESC} /><Tt x={325 + i * 410} y={652} s={Number(W) / 7.4} cor={i ? al(k) : on(k)}>{String(a)}</Tt></g>; })}</g> : null}
          {q6 > 0.01 ? <g opacity={q6}>{[0, 1, 2].map((i) => <Gt key={i} x={270 + i * 260} y={560} s={3.3} cor={on(c.a_comissao - 0.2 + i * 0.12)} />)}<rect x={130} y={500} width={800} height={90} rx={14} {...LJ} stroke={C.text} strokeWidth={14} fill={ESC} /><path d="M210 590 V710 M850 590 V710" {...LJ} stroke={C.text} strokeWidth={14} /><Tt x={530} y={690} s={66} cor={on(c.a_comissao)}>comissão</Tt></g> : null}
          {q7 > 0.01 ? <g opacity={q7}><Fol x={140} y={130} w={440} h={590} tit="relatório" sz={68} k={on(c.a_relatorio)} />{[0, 1, 2].map((i) => <rect key={i} x={210 + i * 112} y={640 - (100 + i * 90) * prog(t, c.a_relatorio + i * 0.15, 0.4, ease.out)} width={76} height={(100 + i * 90) * prog(t, c.a_relatorio + i * 0.15, 0.4, ease.out)} fill={A.hex} />)}<g opacity={0.35 + 0.65 * li(c.a_relatorio + 0.9)}><rect x={650} y={270} width={280} height={290} rx={20} {...LJ} stroke={on(c.a_relatorio + 0.9)} strokeWidth={14} fill={ESC} /><path d="M650 350 H930 M720 240 V300 M860 240 V300" {...LJ} stroke={on(c.a_relatorio + 0.9)} strokeWidth={14} /><Tt x={790} y={450} s={84} cor={on(c.a_relatorio + 0.9)}>3</Tt><Tt x={790} y={522} s={52} cor={on(c.a_relatorio + 0.9)}>meses</Tt></g></g> : null}
          {q8 > 0.01 ? <g opacity={q8}><g opacity={0.45 + 0.55 * li(c.a_certeza)}><rect x={130} y={320} width={360} height={190} rx={20} {...LJ} stroke={al(c.a_certeza)} strokeWidth={14} fill={ESC} /><Tt x={310} y={438} s={76} cor={al(c.a_certeza)}>certeza</Tt><path d="M110 530 L510 300" {...LJ} stroke={C.warn} strokeWidth={20} opacity={li(c.a_certeza)} /></g><g opacity={0.35 + 0.65 * li(c.a_certeza + 1.0)}><path d="M760 170 L930 232 V400 Q920 560 760 640 Q600 560 590 400 V232 Z" {...LJ} stroke={on(c.a_certeza + 1.0)} strokeWidth={16} fill={ESC} /><Obr x={760} y={500} s={0.6} n={4} k={on(c.a_certeza + 1.0)} /><Tt x={760} y={736} s={62} cor={on(c.a_certeza + 1.0)}>proteção</Tt></g></g> : null}
          {q9 > 0.01 ? <g opacity={q9}><Obr x={300} y={690} s={1.3} n={5} k={on(c.d_existe)} d /><Cof x={770} y={420} s={1.5} k={on(c.d_guarda)} /><Tt x={770} y={680} s={62} cor={on(c.d_guarda)}>quem guarda</Tt></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, aqu - 0.12, 0.2))} size={58}>UM COFRE <G>POR PRÉDIO</G></TituloFolha>
      <TituloFolha p={prog(t, aqu + 0.13, 0.3) * (1 - prog(t, cnt - 0.12, 0.2))} size={58}>DAQUELE, <G>PARA AQUELE</G></TituloFolha>
      <TituloFolha p={prog(t, cnt + 0.13, 0.3) * (1 - prog(t, obg - 0.12, 0.2))} size={58}>A OBRA <G>CONTINUA</G></TituloFolha>
      <TituloFolha p={prog(t, obg + 0.13, 0.3) * (1 - prog(t, mat - 0.12, 0.2))} size={58}>MAS NÃO É <G>OBRIGATÓRIO</G></TituloFolha>
      <TituloFolha p={prog(t, mat + 0.13, 0.3) * (1 - prog(t, com - 0.12, 0.2))} size={58}>PROCURE <G>ESTA LINHA</G></TituloFolha>
      <TituloFolha p={prog(t, com + 0.13, 0.3) * (1 - prog(t, rel - 0.12, 0.2))} size={58}>FALE COM <G>A COMISSÃO</G></TituloFolha>
      <TituloFolha p={prog(t, rel + 0.13, 0.3) * (1 - prog(t, cer - 0.12, 0.2))} size={58}>PEÇA <G>O RELATÓRIO</G></TituloFolha>
      <TituloFolha p={prog(t, cer + 0.13, 0.3) * (1 - prog(t, des - 0.12, 0.2))} size={58}>NÃO É CERTEZA, <G>É PROTEÇÃO</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>MOSTRE <G>QUEM GUARDA</G></TituloFolha>
    </div>
  );
};
