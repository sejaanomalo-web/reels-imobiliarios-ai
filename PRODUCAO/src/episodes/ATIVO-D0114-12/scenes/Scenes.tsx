import React from "react";
import type { Timeline } from "../../types";
import { A, CamNoir, Figura, Halo, IconeTraco, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0114-12 — "E se não desse para ver a foto?" (grade 14/01/2027 · 12h · E SE…? · Pictograma cinematográfico).
 * A foto se apaga no celular → a pessoa com bengala ouve a tela → sem descrição, a sala vira um número →
 * a frase explica → a sala volta em traço, item por item → anúncio e mensagem → os dois entendem a mesma sala.
 * Fontes: cartilha de acessibilidade do gov.br e web.dev. O número da imagem é ilustrativo.
 */
const CHAO = 1190;
type P = { t: number; tl: Timeline };
type Nome = React.ComponentProps<typeof IconeTraco>["nome"];
const FUNDO = "rgba(9,9,9,0.97)";
const Ico: React.FC<{ nome: Nome; x: number; y: number; s?: number; cor?: string; p?: number }> = ({ nome, x, y, s = 1, cor, p = 1 }) => p < 0.01 ? null : <g transform={`translate(${x} ${y}) scale(${2.6 * s})`} opacity={p}><IconeTraco nome={nome} cor={cor} w={3.4} /></g>;
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
/** Foto da sala em linha (600 × 380, centrada na origem). Cada item tem a própria opacidade. */
export const Sala: React.FC<{ moldura?: number; janela?: number; piso?: number; mesa?: number; cor?: string; bordas?: string }> = ({ moldura = 1, janela = 1, piso = 1, mesa = 1, cor = NOIR.branco, bordas = NOIR.branco }) => <g fill="none" strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-190} width={600} height={380} rx={26} fill={FUNDO} stroke={bordas} strokeWidth={11} opacity={moldura} /><g stroke={cor} strokeWidth={9} opacity={janela}><rect x={-250} y={-140} width={260} height={150} /><path d="M-163 -140 V10 M-77 -140 V10" /></g><g stroke={cor} strokeWidth={8} opacity={piso}><path d="M-300 70 H300 M-210 70 L-270 190 M-90 70 L-110 190 M40 70 L50 190 M160 70 L200 190" /></g><g stroke={cor} strokeWidth={10} opacity={mesa}><path d="M90 20 H270 M116 20 V120 M244 20 V120 M70 120 V40 M70 84 H100" /><path d="M150 -140 H262 V-6 M206 -140 V-6 M150 -140 V-6" strokeWidth={7} /></g></g>;
/** Celular grande em linha, centrado na origem; `apaga` escurece a foto. */
export const Fone: React.FC<{ s?: number; apaga: number }> = ({ s = 1, apaga }) => <g transform={`scale(${s})`}><rect x={-230} y={-330} width={460} height={660} rx={56} fill={FUNDO} stroke={NOIR.branco} strokeWidth={11} /><path d="M-46 -292 H46" stroke={NOIR.branco} strokeWidth={9} strokeLinecap="round" /><g transform="translate(0 -60) scale(0.64)" opacity={1 - apaga}><Sala /></g>{apaga > 0.01 ? <g opacity={apaga} transform="translate(0 -60)"><rect x={-192} y={-122} width={384} height={244} rx={18} fill="none" stroke={NOIR.cinza} strokeWidth={8} strokeDasharray="20 18" /></g> : null}<g stroke={NOIR.cinza} strokeWidth={14} strokeLinecap="round"><path d="M-170 130 H120 M-170 180 H170 M-170 230 H40" /></g></g>;
/** Bengala longa na mão da figura. */
const Bengala: React.FC<{ x: number; s: number; m: number }> = ({ x, s, m }) => <path d={`M${x + 62 * s} ${CHAO - 210 * s} L${x + (190 + 26 * m) * s} ${CHAO - 4}`} stroke={NOIR.branco} strokeWidth={9} strokeLinecap="round" />;
const Ondas: React.FC<{ x: number; y: number; t: number; p: number }> = ({ x, y, t, p }) => p < 0.01 ? null : <g fill="none" stroke={A.hex} strokeWidth={11} strokeLinecap="round" opacity={p}>{[0, 1, 2].map((i) => <path key={i} d={`M${x + i * 34} ${y - 34 - i * 24} q${26 + i * 12} ${34 + i * 24} 0 ${68 + i * 48}`} opacity={0.35 + 0.65 * Math.abs(Math.sin(t * 5 - i * 0.8))} />)}</g>;
const FRASE = ["Sala com janela larga,", "piso de madeira e espaço para", "a mesa perto da varanda."];

export const SemFoto: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const e1 = 1 - prog(t, c.t_cega - 1.05, 0.3);
  const e2 = prog(t, c.t_cega - 0.8, 0.3) * (1 - prog(t, c.p_sala - 0.75, 0.3));
  const e3 = prog(t, c.p_sala - 0.5, 0.3) * (1 - prog(t, c.v_mostra - 0.75, 0.3));
  const e4 = prog(t, c.v_mostra - 0.5, 0.3) * (1 - prog(t, c.a_foto - 0.8, 0.3));
  const e5 = prog(t, c.a_foto - 0.55, 0.35) * (1 - prog(t, c.a_anuncio - 1.0, 0.3));
  const e6 = prog(t, c.a_anuncio - 0.75, 0.3) * (1 - prog(t, c.d_enxerga - 0.8, 0.3));
  const e7 = prog(t, c.d_enxerga - 0.55, 0.35);
  const ap = prog(t, c.h_ver - 0.2, 0.5), voz = prog(t, c.t_voz - 1.6, 0.3), sem = prog(t, c.t_descricao - 0.4, 0.3), vira = prog(t, c.p_imagem - 0.5, 0.3);
  const j = prog(t, c.a_janela - 0.35, 0.4), pi = prog(t, c.a_piso - 0.35, 0.4), me = prog(t, c.a_mesa - 0.45, 0.4), ol = prog(t, c.d_olhar - 0.5, 0.4);
  const cif = [0, 1, 2, 3].map((i) => prog(t, c.p_quatro - 0.1 + i * 0.36, 0.15));
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[
        { t: 0, s: 1.02, y: 0 },
        { t: c.h_ver, s: 1.04, y: 0, e: ease.inOut },
        { t: c.t_cega, s: 1.0, e: ease.inOut },
        { t: c.t_arquivo, s: 1.03, e: ease.inOut },
        { t: c.p_sala, s: 1.0, e: ease.inOut },
        { t: c.p_quatro + 0.6, s: 1.04, e: ease.inOut },
        { t: c.v_mostra, s: 1.0, e: ease.inOut },
        { t: c.a_mesa, s: 1.03, e: ease.inOut },
        { t: c.a_anuncio, s: 1.0, e: ease.inOut },
        { t: c.d_olhar, s: 1.03, e: ease.inOut },
      ]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · a foto se apaga */}
          {e1 > 0.01 ? <g opacity={e1}><Halo x={650} y={840} r={420} p={0.75 * (1 - 0.7 * ap)} /><g transform="translate(660 850)"><Fone apaga={ap} /></g><Figura t={t} x={230} y={CHAO} s={0.96} pose={ap > 0.5 ? "pe" : "apontando"} /></g> : null}
          {/* 2 · quem ouve a tela */}
          {e2 > 0.01 ? <g opacity={e2}><Halo x={300} y={860} r={330} p={0.5} /><Figura t={t} x={270} y={CHAO} s={1.12} pose="celular" item="celular" tom="verde" /><Bengala x={270} s={1.12} m={Math.sin(t * 2)} /><Ondas x={480} y={800} t={t} p={voz} />
            <g opacity={voz}><rect x={620} y={650} width={360} height={300} rx={34} fill={FUNDO} stroke={sem > 0.5 ? NOIR.vermelho : A.hex} strokeWidth={10} />{sem < 0.99 ? <g opacity={1 - sem}><Ico nome="audio" x={800} y={800} s={1.7} cor={A.hex} /></g> : null}<Tx x={800} y={780} s={52} o={sem}>FOTO SEM</Tx><Tx x={800} y={852} s={52} o={sem}>DESCRIÇÃO</Tx></g></g> : null}
          {/* 3 · a sala vira um número */}
          {e3 > 0.01 ? <g opacity={e3}><Halo x={540} y={800} r={430} p={0.6 * (1 - 0.7 * vira)} /><g transform="translate(540 800) scale(1.35)"><Sala janela={1 - vira} piso={1 - vira} mesa={1 - vira} bordas={vira > 0.5 ? NOIR.vermelho : NOIR.branco} /></g><Tx x={540} y={720} s={96} cor={NOIR.cinza} o={vira}>IMG</Tx>{["4", "8", "2", "1"].map((d, i) => <Tx key={i} x={300 + i * 160} y={920} s={210} o={cif[i]}>{d}</Tx>)}</g> : null}
          {/* 4 · mostra e explica */}
          {e4 > 0.01 ? <g opacity={e4}><Halo x={740} y={800} r={360} p={0.7 * prog(t, c.v_frase - 0.4, 0.4)} cor={A.hex} /><g transform="translate(300 800) scale(0.66)"><Sala /></g><Tx x={300} y={1020} s={58}>MOSTRA</Tx><g opacity={prog(t, c.v_frase - 0.9, 0.3)}><g stroke={A.hex} strokeWidth={26} strokeLinecap="round">{[0, 1, 2].map((i) => <path key={i} d={`M590 ${730 + i * 70} h${[330, 380, 240][i] * prog(t, c.v_frase - 0.7 + i * 0.18, 0.35)}`} />)}</g><Tx x={770} y={1020} s={58} cor={A.hex}>EXPLICA</Tx></g></g> : null}
          {/* 5 · a sala volta pela frase */}
          {e5 > 0.01 ? <g opacity={e5}><Halo x={540} y={720} r={420} p={0.35 + 0.15 * (j + pi + me)} cor={A.hex} /><g transform="translate(540 724)"><Sala janela={j} piso={pi} mesa={me} cor={A.hex} /></g>{FRASE.map((l, i) => <Tx key={l} x={540} y={1000 + i * 74} s={56} o={[j, pi, me][i]}>{l}</Tx>)}</g> : null}
          {/* 6 · no anúncio e na mensagem */}
          {e6 > 0.01 ? <g opacity={e6}><Halo x={540} y={800} r={420} p={0.6} cor={A.hex} /><g opacity={prog(t, c.a_anuncio - 0.35, 0.25)}><rect x={120} y={560} width={390} height={500} rx={30} fill={FUNDO} stroke={NOIR.branco} strokeWidth={10} /><g transform="translate(315 710) scale(0.5)"><Sala /></g><path d="M170 860 H460 M170 910 H460 M170 960 H360" stroke={A.hex} strokeWidth={20} strokeLinecap="round" /></g><Tx x={315} y={1130} s={54} o={prog(t, c.a_anuncio - 0.35, 0.25)}>ANÚNCIO</Tx>
            <g opacity={prog(t, c.a_mensagem - 0.3, 0.25)}><path d="M600 560 H930 q30 0 30 30 V950 q0 30 -30 30 H700 l-60 70 v-70 h-40 q-30 0 -30 -30 V590 q0 -30 30 -30 Z" fill={FUNDO} stroke={NOIR.branco} strokeWidth={10} strokeLinejoin="round" /><g transform="translate(765 690) scale(0.48)"><Sala /></g><path d="M620 830 H905 M620 880 H905 M620 930 H800" stroke={A.hex} strokeWidth={20} strokeLinecap="round" /></g><Tx x={765} y={1130} s={54} o={prog(t, c.a_mensagem - 0.3, 0.25)}>MENSAGEM</Tx></g> : null}
          {/* 7 · os dois entendem a mesma sala */}
          {e7 > 0.01 ? <g opacity={e7}><Halo x={540} y={720} r={430} p={0.8} cor={A.hex} /><g transform="translate(540 716)"><Sala cor={A.hex} />{ol > 0.01 ? <circle cx={180} cy={70} r={118 * ol} fill="none" stroke={NOIR.branco} strokeWidth={10} strokeDasharray="22 16" /> : null}</g><Figura t={t} x={300} y={CHAO} s={0.5} pose="celular" tom="verde" /><Bengala x={300} s={0.5} m={Math.sin(t * 2)} /><g opacity={prog(t, c.d_entende + 0.2, 0.35)}><Figura t={t} x={740} y={CHAO} s={0.5} pose={ol > 0.3 ? "apontando" : "pe"} flip /></g></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={c.t_cega - 1.1} linhas={[{ texto: "E SE NÃO DESSE", size: 80 }, { texto: "PARA VER A FOTO?", cor: "verde", size: 84 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.t_cega - 0.6} ate={c.p_sala - 0.8} linhas={[{ texto: "O CELULAR LÊ", size: 84 }, { texto: "EM VOZ ALTA", cor: "verde", size: 92 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.p_sala - 0.35} ate={c.v_mostra - 0.8} linhas={[{ texto: "A SALA LINDA", size: 84 }, { texto: "VIROU ISTO", cor: "verde", size: 92 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.v_mostra - 0.35} ate={c.a_foto - 0.85} linhas={[{ texto: "A FOTO MOSTRA", size: 80 }, { texto: "A FRASE EXPLICA", cor: "verde", size: 84 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_foto - 0.35} ate={c.a_anuncio - 1.05} linhas={[{ texto: "DESCREVA A", size: 80 }, { texto: "FOTO PRINCIPAL", cor: "verde", size: 86 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_anuncio - 0.55} ate={c.d_enxerga - 0.85} linhas={[{ texto: "A MESMA FRASE", size: 80 }, { texto: "NOS DOIS", cor: "verde", size: 92 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.d_enxerga - 0.35} ate={c.cta_quer - 0.2} linhas={[{ texto: "TODO MUNDO", size: 84 }, { texto: "ENTENDE A SALA", cor: "verde", size: 86 }]} top={270} respiro={20} />
    </div>
  );
};
