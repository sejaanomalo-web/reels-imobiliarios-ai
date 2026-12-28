import React from "react";
import { C, DS, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A } from "../../NOV26/kit";
import { LINHA, Prancha, TRACO, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0202-18 — "A cidade em cima de árvores" (grade 02/02/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: a igreja e os troncos na lama; pedra e cidade por cima; quase sem oxigênio; a foto que só pega a igreja.
 * Folha 2 (mergulho): a casa em corte; telhado, fiação e canos com o ano de cada um. Desenhos ilustrativos; fontes na Parte A do roteiro.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */
const Tr: React.FC<{ d: string; p: number; cor?: string; w?: number; fill?: string }> = ({ d, p, cor = LINHA, w = TRACO + 2, fill = "none" }) => p < 0.01 ? null : <path d={d} pathLength={1} strokeDasharray={p > 0.99 ? undefined : `${p} 1.01`} stroke={cor} strokeWidth={w} fill={p > 0.6 ? fill : "none"} strokeLinecap="round" strokeLinejoin="round" />;

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Igreja com cúpula em elevação (base em 0, 460 × 330). */
export const Igreja: React.FC<{ p?: number; cor?: string }> = ({ p = 1, cor = C.text }) => <g><Tr d="M-230 0 V-120 H-150 V-170 H150 V-120 H230 V0 Z M-150 -170 V0 M150 -170 V0" p={p} cor={cor} w={11} fill={ESC} /><Tr d="M-112 -170 Q-112 -286 0 -292 Q112 -286 112 -170 Z M-20 -292 V-322 H20 V-292 M0 -322 V-352" p={p} cor={cor} w={11} fill={ESC} /><g opacity={p} {...LJ} stroke={cor} strokeWidth={8}><path d="M-44 0 V-84 Q-44 -124 0 -124 Q44 -124 44 -84 V0 M-190 -30 V-80 M190 -30 V-80 M-96 -30 V-80 M96 -30 V-80" /></g></g>;
/** Fileira de troncos na lama: `n` por linha, `p` enfia um a um. */
export const Troncos: React.FC<{ x: number; y: number; w: number; h: number; n: number; p: number; cor?: string }> = ({ x, y, w, h, n, p, cor = A.hex }) => <g>{Array.from({ length: n }, (_, i) => { const k = Math.max(0, Math.min(1, p * (n * 0.4 + 1) - i * 0.4)), cx = x + (i + 0.5) * w / n; return k < 0.02 ? null : <path key={i} d={`M${cx} ${y - (1 - k) * 60} V${y - (1 - k) * 60 + h - 26} L${cx} ${y - (1 - k) * 60 + h}`} stroke={cor} strokeWidth={Math.min(20, w / n * 0.62)} strokeLinecap="round" opacity={k} />; })}</g>;
/** Casa em corte (640 × 560, canto superior do corpo em -320,-120): `tel`, `fia`, `can` acendem o que segura. */
export const Corte: React.FC<{ p?: number; tel?: number; fia?: number; can?: number; cor?: string }> = ({ p = 1, tel = 0, fia = 0, can = 0, cor = C.text }) => <g><Tr d="M-280 -110 V230 H280 V-110" p={p} cor={cor} w={12} fill={ESC} /><Tr d="M-330 -100 L0 -290 L330 -100" p={p} cor={tel > 0.5 ? A.hex : cor} w={tel > 0.5 ? 22 : 12} /><g opacity={p} {...LJ} stroke={C.muted} strokeWidth={8}><path d="M0 -110 V230 M-280 -110 H280 M-280 206 H280" /><path d="M-240 200 V130 H-60 V200 M-220 130 V96 H-80 V130" /><rect x={70} y={96} width={160} height={104} /></g>{fia > 0.02 ? <g opacity={fia} {...LJ} stroke={A.hex} strokeWidth={13}><path d="M-250 -84 H250 M-150 -84 V-30 M150 -84 V-30" /><circle cx={-150} cy={-10} r={20} fill={A.hex} /><circle cx={150} cy={-10} r={20} fill={A.hex} /></g> : null}{can > 0.02 ? <path d="M250 -40 V40 H110 V92 M250 40 V222 H-250" {...LJ} stroke={A.hex} strokeWidth={15} opacity={can} /> : null}</g>;

/* ------------------------------------------------ 1 · Veneza ------------------------------------------------ */
export const Veneza: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const mg = prog(t, c.v_piso - 1.1, 0.6, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, c.v_piso - 1.45, 0.25);
  const ig = 1 - prog(t, c.t_veneza - 0.12, 0.25), obra = prog(t, c.t_veneza - 0.12, 0.25) * (1 - prog(t, c.p_apodreceu - 1.3, 0.3)), mad = prog(t, c.p_apodreceu - 1.0, 0.35) * (1 - prog(t, c.v_fotografa - 1.4, 0.3)), foto = prog(t, c.v_fotografa - 1.1, 0.35);
  const lm = prog(t, c.t_lama - 0.4, 0.4), tr = prog(t, c.t_enfiaram, 2.6, ease.linear), pe = prog(t, c.t_pedra - 0.5, 0.35, ease.out), ci = prog(t, c.t_cidade - 0.6, 0.6), ox = prog(t, c.p_oxigenio - 0.4, 0.3), an = prog(t, c.p_devagar - 0.3, 1.6, ease.linear);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.05 }, { t: c.h_igreja, s: 1.0, e: ease.inOut }, { t: c.h_troncos, s: 1.02, e: ease.inOut }, { t: c.t_lama, s: 1.0, e: ease.inOut }, { t: c.t_enfiaram, s: 1.02, e: ease.inOut }, { t: c.t_pedra, s: 1.0, e: ease.inOut }, { t: c.t_cidade, s: 1.02, e: ease.inOut }, { t: c.p_apodreceu, s: 1.0, e: ease.inOut }, { t: c.p_oxigenio, s: 1.02, e: ease.inOut }, { t: c.p_seculos, s: 1.0, e: ease.inOut }, { t: c.v_fotografa, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {ig > 0.01 ? <g opacity={ig}><g transform="translate(540 430)"><Igreja p={prog(t, -0.4, 0.6)} /></g><path d="M80 440 H1000" stroke={C.muted} strokeWidth={9} /><Troncos x={300} y={458} w={480} h={150} n={19} p={prog(t, 0.5, 1.5, ease.linear)} /><Troncos x={300} y={600} w={480} h={110} n={19} p={prog(t, 1.2, 1.5, ease.linear)} /><Tt x={540} y={782} s={70} cor={A.hex} o={prog(t, 1.4, 0.3)}>+ de 1 milhão</Tt></g> : null}
            {obra > 0.01 ? <g opacity={obra}><rect x={90} y={420} width={900} height={340} fill="#59606E" opacity={0.3 + 0.2 * lm} /><g opacity={0.28 * (1 - ci) * (1 - pe)} transform="translate(540 414) scale(0.78)"><Igreja /></g><path d="M90 420 H990" stroke={C.muted} strokeWidth={9} /><Tt x={210} y={730} s={56} cor={C.text} o={lm}>lama</Tt><Troncos x={130} y={440} w={820} h={230} n={24} p={tr} />
              {pe > 0.01 ? <rect x={110} y={376 - 40 * (1 - pe)} width={860} height={52} rx={6} fill={C.text} opacity={pe} /> : null}{pe > 0.5 ? <Tt x={540} y={416} s={44} cor={DS.cor.fundo.base}>pedra</Tt> : null}
              <g opacity={ci}><g transform="translate(540 370) scale(0.72)"><Igreja p={ci} /></g><Tr d="M130 370 V230 H230 V190 H330 V370 M230 230 V370 M750 370 V200 H850 V250 H950 V370 M850 250 V370" p={ci} cor={C.text} w={10} fill={ESC} /><path d="M170 270 V300 M280 230 V260 M280 290 V320 M800 240 V270 M800 300 V330 M900 290 V320" {...LJ} stroke={C.muted} strokeWidth={10} /></g></g> : null}
            {mad > 0.01 ? <g opacity={mad}><rect x={90} y={190} width={900} height={190} fill="#3A4A60" opacity={0.55} /><rect x={90} y={380} width={900} height={330} fill="#59606E" opacity={0.45} /><path d="M90 190 q56 -22 112 0 t112 0 t112 0 t112 0 t112 0 t112 0 t112 0 t112 0" {...LJ} stroke={C.text} strokeWidth={9} /><Tt x={230} y={306} s={60}>água</Tt><Tt x={225} y={670} s={60}>lama</Tt><Troncos x={400} y={240} w={300} h={420} n={4} p={1} cor={C.text} />
              <g opacity={ox}><rect x={720} y={420} width={270} height={150} rx={20} fill={ESC} stroke={A.hex} strokeWidth={9} /><Tt x={855} y={480} s={46} cor={A.hex}>quase sem</Tt><Tt x={855} y={540} s={46} cor={A.hex}>oxigênio</Tt></g><g opacity={prog(t, c.p_devagar - 0.4, 0.25)}><path d="M160 770 H920" stroke={C.muted} strokeWidth={14} strokeLinecap="round" /><path d={`M160 770 H${160 + 760 * an}`} stroke={A.hex} strokeWidth={14} strokeLinecap="round" /></g></g> : null}
            {foto > 0.01 ? <g opacity={foto}><g transform="translate(540 420) scale(0.95)"><Igreja /></g><path d="M80 430 H1000" stroke={C.muted} strokeWidth={9} /><path d="M250 120 V70 H320 M760 70 H830 V120 M830 370 V415 H760 M320 415 H250 V370" {...LJ} stroke={A.hex} strokeWidth={14} opacity={prog(t, c.v_fotografa - 0.3, 0.2)} /><g opacity={0.35 + 0.65 * prog(t, c.v_troncos - 0.3, 0.2)}><Troncos x={300} y={452} w={480} h={230} n={19} p={1} cor={t > c.v_troncos - 0.3 ? C.warn : C.muted} /></g><Tt x={540} y={768} s={58} cor={C.warn} o={prog(t, c.v_troncos - 0.3, 0.2)}>ninguém fotografa</Tt></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={C.warn} strokeWidth={9} /><Tt x={540} y={688} s={62} cor={C.text}>seu imóvel</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, c.t_veneza - 0.25, 0.2))} size={58}>EM CIMA <G>DE TRONCOS</G></TituloFolha>
      <TituloFolha p={prog(t, c.t_veneza - 0.03, 0.25) * (1 - prog(t, c.p_apodreceu - 1.3, 0.2))} size={58}>VENEZA, <G>POR BAIXO</G></TituloFolha>
      <TituloFolha p={prog(t, c.p_apodreceu - 1.0, 0.3) * (1 - prog(t, c.v_fotografa - 1.4, 0.2))} size={58}>ESTRAGA, MAS <G>DEVAGAR</G></TituloFolha>
      <TituloFolha p={prog(t, c.v_fotografa - 1.1, 0.3) * (1 - prog(t, c.v_piso - 1.4, 0.2))} size={58}>NA FOTO, <G>SÓ A IGREJA</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · o que segura a casa ------------------------------------------------ */
export const Segura: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_piso - 0.65, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const casa = 1 - prog(t, c.a_informado - 1.9, 0.3), fic = prog(t, c.a_informado - 1.55, 0.3) * (1 - prog(t, c.d_pintura - 0.25, 0.25)), pf = prog(t, c.d_pintura - 0.1, 0.3);
  const bo = prog(t, ini + 0.2, 0.3) * (1 - prog(t, c.a_tres - 0.5, 0.3)), sg = prog(t, c.v_segura - 0.5, 0.25) * (1 - prog(t, c.a_tres - 0.5, 0.3)), tel = prog(t, c.a_telhado - 0.3, 0.2), fia = prog(t, c.a_fiacao - 0.3, 0.2), can = prog(t, c.a_canos - 0.3, 0.2);
  const Q3: [string, number, number][] = [["telhado", tel, 200], ["fiação", fia, 380], ["canos", can, 560]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.v_segura, s: 1.0, e: ease.inOut }, { t: c.a_tres, s: 1.02, e: ease.inOut }, { t: c.a_telhado, s: 1.0, e: ease.inOut }, { t: c.a_fiacao, s: 1.02, e: ease.inOut }, { t: c.a_canos, s: 1.0, e: ease.inOut }, { t: c.a_nota, s: 1.02, e: ease.inOut }, { t: c.a_informado, s: 1.0, e: ease.inOut }, { t: c.d_segura, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {casa > 0.01 ? <g opacity={casa}><g transform={`translate(${540 - 190 * prog(t, c.a_tres - 0.4, 0.4, ease.inOut)} 440) scale(${1.1 - 0.16 * prog(t, c.a_tres - 0.4, 0.4, ease.inOut)})`}><Corte tel={tel} fia={fia} can={can} /></g>
            <g opacity={bo}><Tt x={395} y={400} s={50} cor={A.hex}>pintura ok</Tt><Tt x={705} y={510} s={50} cor={A.hex}>piso ok</Tt></g><g opacity={sg}><rect x={230} y={706} width={620} height={96} rx={18} fill={ESC} stroke={C.warn} strokeWidth={9} /><Tt x={540} y={772} s={56} cor={C.warn}>e o que segura?</Tt></g>
            {Q3.map(([n, k, y]) => <g key={n} opacity={k} transform={`translate(${40 * (1 - k)} 0)`}><rect x={700} y={y - 70} width={290} height={140} rx={20} fill={DS.cor.acento.deep} stroke={A.hex} strokeWidth={10} /><Tt x={845} y={y - 8} s={52}>{n}</Tt><Tt x={845} y={y + 48} s={46} cor={A.hex}>de que ano?</Tt></g>)}</g> : null}
          {fic > 0.01 ? <g opacity={fic}><rect x={110} y={110} width={860} height={610} rx={26} fill={ESC} stroke={A.hex} strokeWidth={12} />{([["telhado", "2019 · nota"], ["canos", "2015 · foto"], ["fiação", "não informado"]] as [string, string][]).map(([n, v], i) => <g key={n} transform={`translate(0 ${240 + i * 175})`}><path d="M160 56 H920" stroke={C.muted} strokeWidth={6} opacity={i < 2 ? 1 : 0} /><Tt x={280} y={18} s={64}>{n}</Tt><Tt x={705} y={18} s={62} cor={i === 2 ? C.warn : A.hex} o={i === 2 ? prog(t, c.a_informado - 0.4, 0.2) : 1}>{v}</Tt></g>)}</g> : null}
          {pf > 0.01 ? <g opacity={pf}><g transform="translate(300 420) scale(0.8)"><Igreja cor={C.text} /></g><path d="M80 430 H520" stroke={C.muted} strokeWidth={8} /><Troncos x={120} y={450} w={360} h={200} n={14} p={prog(t, c.d_segura - 0.8, 0.8, ease.linear)} /><g transform="translate(770 440) scale(0.66)"><Corte tel={prog(t, c.d_segura - 0.5, 0.2)} fia={prog(t, c.d_segura - 0.3, 0.2)} can={prog(t, c.d_segura - 0.1, 0.2)} /></g><Tt x={540} y={760} s={66} cor={A.hex} o={prog(t, c.d_segura - 0.2, 0.25)}>o que segura</Tt></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.a_tres - 0.6, 0.2))} size={58}>TUDO <G>PINTADO</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_tres - 0.3, 0.3) * (1 - prog(t, c.a_informado - 1.9, 0.2))} size={58}>PERGUNTE <G>TRÊS ANOS</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_informado - 1.55, 0.3) * (1 - prog(t, c.d_pintura - 0.25, 0.2))} size={58}>NA <G>FICHA</G></TituloFolha>
      <TituloFolha p={prog(t, c.d_pintura - 0.05, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>O QUE <G>VENDE A CASA</G></TituloFolha>
    </div>
  );
};
