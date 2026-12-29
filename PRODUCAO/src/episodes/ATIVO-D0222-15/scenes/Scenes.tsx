import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0222-15 — "O semáforo de quem confunde as cores" (grade 22/02/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Semáforo quase igual → pela posição → duas pistas → tabela sem palavra → aponta o vendido → escreva → planta e mapa → teste em preto e branco → palavra tira a dúvida.
 * Tabela e semáforo ilustrativos. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Semáforo (~200 × 480, centro em 0): `c` 0–1 cores confundidas; `v`/`g` luz vermelha e verde acesas 0–1. */
export const Sem: React.FC<{ c: number; v: number; g: number }> = ({ c, v, g }) => <g><path d="M0 240 V330" {...L} stroke={NOIR.branco} strokeWidth={20} /><rect x={-100} y={-240} width={200} height={480} rx={48} {...L} stroke={NOIR.branco} strokeWidth={14} fill={FUNDO} />{[0, 1, 2].map((i) => { const on = i === 0 ? v : i === 2 ? g : 0, cor = i === 0 ? VIVA : A.hex, y = -150 + i * 150; return <g key={i}><circle cy={y} r={58} {...L} stroke={NOIR.cinza} strokeWidth={9} />{on > 0.02 ? <><circle cy={y} r={50} fill={cor} opacity={on * (1 - c)} /><circle cy={y} r={50} fill="#C9CDD4" opacity={on * c * 0.85} /></> : null}</g>; })}</g>;
/** Bonequinho simples (~56 × 130). */
const Bq: React.FC<{ x: number; y: number; cor: string }> = ({ x, y, cor }) => <g transform={`translate(${x} ${y})`}><circle cy={-104} r={18} fill={cor} /><path d="M-22 -70 Q-22 -82 0 -82 Q22 -82 22 -70 V-34 H12 V0 H-12 V-34 H-22 Z" fill={cor} /></g>;
const EST = "LVLRVLLVVRLV";
/** Tabela de unidades 4 × 3 (~680 × 420, centro em 0): `cz` 0–1 em cinza, `al`/`av` 0–1 verdes e vermelhos entram, `tx` 0–12 palavras. */
export const Tab: React.FC<{ cz?: number; al?: number; av?: number; tx?: number; alvo?: number }> = ({ cz = 0, al = 1, av = 1, tx = 0, alvo = 0 }) => <g><rect x={-350} y={-226} width={700} height={452} rx={30} {...L} stroke={NOIR.branco} strokeWidth={13} fill={FUNDO} />{EST.split("").map((q, i) => { const x = -249 + (i % 4) * 166, y = -140 + Math.floor(i / 4) * 140, ve = q === "L", on = ve ? al : av, cor = ve ? A.hex : q === "V" ? VIVA : "#C9CDD4"; return <g key={i} transform={`translate(${x} ${y})`}><rect x={-72} y={-56} width={144} height={112} rx={18} {...L} stroke={NOIR.cinza} strokeWidth={6} /><rect x={-72} y={-56} width={144} height={112} rx={18} fill={cor} opacity={on * (1 - cz)} /><rect x={-72} y={-56} width={144} height={112} rx={18} fill="#8E9096" opacity={on * cz} />{tx > i ? <Tx x={0} y={14} s={q === "L" ? 44 : 34} cor={ve && cz < 0.5 ? DS.cor.acento.ink : DS.cor.fundo.preto}>{q === "L" ? "livre" : q === "V" ? "vendido" : "reserva"}</Tx> : null}{alvo > 0.02 && i === 5 + 2 ? <rect x={-82} y={-66} width={164} height={132} rx={24} {...L} stroke={VIVA} strokeWidth={13} opacity={alvo} /> : null}</g>; })}</g>;
/** Planta (~360 × 360) com palavras `o` 0–1. */
const Pln: React.FC<{ o: number }> = ({ o }) => <g><path d="M-180 -180 H180 V180 H-180 Z M0 -180 V180 M-180 10 H0 M0 -40 H180" {...L} stroke={NOIR.branco} strokeWidth={12} /><Tx x={-90} y={-70} s={44} o={o}>sala</Tx><Tx x={-90} y={112} s={40} o={o}>quarto</Tx><Tx x={90} y={-94} s={40} o={o}>cozinha</Tx><Tx x={90} y={86} s={40} o={o}>varanda</Tx></g>;
/** Mapa (~360 × 360) com palavras `o` 0–1. */
const Mpa: React.FC<{ o: number }> = ({ o }) => <g><path d="M-180 -180 H180 V180 H-180 Z" {...L} stroke={NOIR.branco} strokeWidth={12} /><path d="M-180 60 Q-40 0 180 80 M-20 -180 Q30 0 -40 180" {...L} stroke={NOIR.cinza} strokeWidth={13} /><circle cx={-100} cy={-104} r={18} fill={A.hex} /><Tx x={-96} y={-44} s={40} o={o}>escola</Tx><circle cx={100} cy={-60} r={18} fill={A.hex} /><Tx x={100} y={2} s={40} o={o}>metrô</Tx><circle cx={76} cy={118} r={18} fill={VIVA} /><Tx x={70} y={166} s={38} o={o}>obra</Tx></g>;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const dir = c.t_daltonismo - 0.45, pis = c.p_pistas - 0.5, tab = c.v_tabela - 1.1, apo = c.a_aponta - 1.9, esc = c.a_escreva - 0.8, pla = c.a_planta - 0.7, tes = c.a_teste - 0.45, fim = c.d_cor - 0.5;
  const s1 = w(-0.5, dir - 0.2), s2 = w(dir, pis - 0.2), s3 = w(pis, tab - 0.2), s4 = w(tab, apo - 0.2), s5 = w(apo, esc - 0.2), s6 = w(esc, pla - 0.2), s7 = w(pla, tes - 0.2), s8 = w(tes, fim - 0.2), s9 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3), gr = prog(t, c.h_iguais - 1.2, 0.8), cz8 = prog(t, c.a_preto - 0.4, 0.5);
  const anda = prog(t, c.t_dirigem - 0.6, 1.0, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_doze, s: 1.0, e: ease.inOut }, { t: c.h_verde, s: 1.02, e: ease.inOut }, { t: c.h_iguais, s: 1.0, e: ease.inOut }, { t: c.t_dirigem, s: 1.02, e: ease.inOut }, { t: c.t_posicao, s: 1.0, e: ease.inOut }, { t: c.p_pistas, s: 1.02, e: ease.inOut }, { t: c.p_lugar, s: 1.0, e: ease.inOut }, { t: c.v_tabela, s: 1.02, e: ease.inOut }, { t: c.v_vendido, s: 1.0, e: ease.inOut }, { t: c.v_escrito, s: 1.02, e: ease.inOut }, { t: c.a_aponta, s: 1.0, e: ease.inOut }, { t: c.a_vendido, s: 1.02, e: ease.inOut }, { t: c.a_escreva, s: 1.0, e: ease.inOut }, { t: c.a_livre, s: 1.02, e: ease.inOut }, { t: c.a_planta, s: 1.0, e: ease.inOut }, { t: c.a_teste, s: 1.02, e: ease.inOut }, { t: c.a_preto, s: 1.0, e: ease.inOut }, { t: c.a_entender, s: 1.02, e: ease.inOut }, { t: c.d_cor, s: 1.0, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · quase iguais */}
          {s1 > 0.01 ? <g opacity={s1}><Halo x={540} y={800} r={480} p={0.6} /><g transform="translate(540 790) scale(0.86)"><Sem c={gr} v={1} g={1} /></g>{Array.from({ length: 12 }, (_, i) => <Bq key={i} x={128 + i * 75} y={1190} cor={i === 7 && li(c.h_doze) > 0.5 ? A.hex : NOIR.cinza} />)}</g> : null}
          {/* 2 · pela posição */}
          {s2 > 0.01 ? <g opacity={s2}><Halo x={620} y={820} r={480} p={0.6} /><path d="M80 1180 H1000" {...L} stroke={NOIR.cinza} strokeWidth={9} /><g transform="translate(560 840)"><Sem c={1} v={li(c.t_cima) * (1 - li(c.t_embaixo)) + 0.25} g={li(c.t_embaixo) + 0.25} /></g><g transform={`translate(${60 + 190 * anda} 1172)`}><path d="M-130 -40 V-92 L-84 -100 L-46 -160 H52 L92 -100 L134 -90 V-40 Z" {...L} stroke={NOIR.branco} strokeWidth={13} fill={FUNDO} /><circle cx={-72} cy={-32} r={30} {...L} stroke={NOIR.branco} strokeWidth={13} fill={FUNDO} /><circle cx={74} cy={-32} r={30} {...L} stroke={NOIR.branco} strokeWidth={13} fill={FUNDO} /></g><g opacity={li(c.t_cima)}><Tx x={830} y={690} s={52} cor={VIVA}>em cima</Tx><Tx x={830} y={746} s={44}>pare</Tx></g><g opacity={li(c.t_embaixo)}><Tx x={830} y={986} s={52} cor={A.hex}>embaixo</Tx><Tx x={830} y={1042} s={44}>siga</Tx></g></g> : null}
          {/* 3 · duas pistas */}
          {s3 > 0.01 ? <g opacity={s3}><Halo x={540} y={860} r={480} p={0.5} />{[0, 1].map((i) => { const a = i === 0 ? li(c.p_pistas + 0.9) : li(c.p_lugar), per = i === 0 ? li(c.p_outra - 1.0) : 0, ok = i === 1 ? li(c.p_outra) : 0; return <g key={i} transform={`translate(${i ? 772 : 308} 850)`} opacity={(0.3 + 0.7 * a) * (1 - 0.55 * per)}><rect x={-200} y={-250} width={400} height={500} rx={34} {...L} stroke={per > 0.5 ? VIVA : ok > 0.5 ? A.hex : NOIR.branco} strokeWidth={13} fill={ok > 0.5 ? DS.cor.acento.deep : FUNDO} />{i === 0 ? <><circle cx={-64} cy={-50} r={66} fill={VIVA} /><circle cx={78} cy={-50} r={66} fill={A.hex} /></> : <g transform="translate(0 -56) scale(0.58)"><Sem c={1} v={1} g={0.2} /></g>}<Tx x={0} y={200} s={62}>{i ? "o lugar" : "a cor"}</Tx>{per > 0.02 ? <path d={`M-150 ${-190} L${-150 + 300 * per} ${-190 + 280 * per}`} {...L} stroke={VIVA} strokeWidth={18} /> : null}</g>; })}</g> : null}
          {/* 4 · a tabela do lançamento */}
          {s4 > 0.01 ? <g opacity={s4}><Halo x={540} y={860} r={480} p={0.5} /><g transform="translate(540 830) scale(1.16)"><Tab al={li(c.v_livre)} av={li(c.v_vendido)} /></g><Tx x={540} y={1180} s={56} cor={VIVA} o={li(c.v_escrito)}>nada escrito</Tx></g> : null}
          {/* 5 · como ele vê */}
          {s5 > 0.01 ? <g opacity={s5}><Halo x={600} y={840} r={480} p={0.5} /><path d="M80 1180 H1000" {...L} stroke={NOIR.cinza} strokeWidth={9} /><g transform="translate(630 790) scale(0.98)"><Tab cz={prog(t, apo + 0.25, 0.5)} alvo={li(c.a_vendido)} /></g><Figura t={t} x={180} y={1174} s={1.3} pose={t > c.a_graca - 0.6 ? "cabisbaixo" : "apontando"} tom="luz" /><Tx x={650} y={1110} s={54} cor={VIVA} o={li(c.a_vendido)}>já foi vendido</Tx></g> : null}
          {/* 6 · escreva */}
          {s6 > 0.01 ? <g opacity={s6}><Halo x={540} y={860} r={500} p={0.6} cor={A.hex} /><g transform="translate(540 850) scale(1.24)"><Tab tx={0.01 + 12 * prog(t, c.a_escreva - 0.1, 2.2, ease.linear)} /></g></g> : null}
          {/* 7 · planta e mapa */}
          {s7 > 0.01 ? <g opacity={s7}><Halo x={540} y={860} r={480} p={0.5} /><g transform="translate(300 830) scale(1.08)"><Pln o={li(c.a_planta)} /></g><g transform="translate(780 830) scale(1.08)"><Mpa o={li(c.a_mapa - 0.6)} /></g><Tx x={300} y={1110} s={54}>planta</Tx><Tx x={780} y={1110} s={54}>mapa</Tx></g> : null}
          {/* 8 · teste em preto e branco */}
          {s8 > 0.01 ? <g opacity={s8}><Halo x={540} y={860} r={480} p={0.6} cor={A.hex} /><rect x={120} y={570} width={840} height={560} rx={56} {...L} stroke={NOIR.branco} strokeWidth={16} fill={FUNDO} /><g transform="translate(540 850) scale(1.02)"><Tab cz={cz8} tx={12} /></g>{li(c.a_entender) > 0.02 ? <g transform="translate(910 610)" opacity={li(c.a_entender)}><circle r={62} fill={A.hex} /><path d="M-26 0 L-7 22 L30 -22" {...L} stroke={DS.cor.acento.ink} strokeWidth={17} /></g> : null}</g> : null}
          {/* 9 · cor e palavra */}
          {s9 > 0.01 ? <g opacity={s9}><Halo x={540} y={860} r={500} p={0.6} cor={A.hex} /><g transform="translate(300 850)"><rect x={-185} y={-185} width={370} height={370} rx={44} fill={A.hex} /></g><path d="M516 850 H580 M556 824 L584 850 L556 876" {...L} stroke={NOIR.branco} strokeWidth={13} opacity={li(c.d_palavra)} /><g transform="translate(790 850)" opacity={0.25 + 0.75 * li(c.d_palavra)}><rect x={-185} y={-185} width={370} height={370} rx={44} fill={A.hex} />{li(c.d_palavra) > 0.3 ? <Tx x={0} y={38} s={118} cor={DS.cor.acento.ink}>livre</Tx> : null}</g><Tx x={300} y={1120} s={52}>chama</Tx><Tx x={790} y={1120} s={52} cor={A.hex} o={li(c.d_palavra)}>explica</Tx></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={dir - 0.2} linhas={[{ texto: "1 EM CADA 12", size: 80 }, { texto: "PODE CONFUNDIR", cor: "verde", size: 86 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={dir + 0.25} ate={pis - 0.2} linhas={[{ texto: "E ELES DIRIGEM", size: 80 }, { texto: "PELA POSIÇÃO", cor: "verde", size: 92 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={pis + 0.25} ate={tab - 0.2} linhas={[{ texto: "DUAS PISTAS", size: 88 }, { texto: "PARA UM AVISO", cor: "verde", size: 86 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={tab + 0.25} ate={apo - 0.2} linhas={[{ texto: "A TABELA", size: 90 }, { texto: "DO LANÇAMENTO", cor: "verde", size: 84 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={apo + 0.25} ate={esc - 0.2} linhas={[{ texto: "PARA ELE", size: 90 }, { texto: "PODE SER ASSIM", cor: "verde", size: 84 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={esc + 0.25} ate={pla - 0.2} linhas={[{ texto: "ESCREVA", size: 90 }, { texto: "A PALAVRA", cor: "verde", size: 96 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={pla + 0.25} ate={tes - 0.2} linhas={[{ texto: "FAÇA IGUAL", size: 86 }, { texto: "NOS OUTROS", cor: "verde", size: 90 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={tes + 0.25} ate={fim - 0.2} linhas={[{ texto: "TESTE A TELA EM", size: 78 }, { texto: "PRETO E BRANCO", cor: "verde", size: 84 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "A PALAVRA", size: 88 }, { texto: "TIRA A DÚVIDA", cor: "verde", size: 88 }]} top={250} respiro={20} />
    </div>
  );
};
