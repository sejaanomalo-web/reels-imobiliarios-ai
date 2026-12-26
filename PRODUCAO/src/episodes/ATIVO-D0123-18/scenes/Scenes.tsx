import React from "react";
import { C, DS, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { LINHA, Prancha, TRACO, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0123-18 — "A igreja que ficou 137 anos sem licença" (grade 23/01/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: as torres e o campo da licença vazio. Folha 2: a planta de 1885 e a resposta que não volta. Folha 3: de 1882 a 2019.
 * Folha 4: ida sem volta. Folha 5 (mergulho): o que pedi, para quem, que dia eu cobro. Folha 6: a resposta que o cliente espera.
 * Fontes: NPR, The Art Newspaper, Smithsonian Magazine e site da basílica. Desenho original, simplificado.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */
const Tr: React.FC<{ d: string; p: number; cor?: string; w?: number; fill?: string }> = ({ d, p, cor = LINHA, w = TRACO + 2, fill = "none" }) => p < 0.01 ? null : <path d={d} pathLength={1} strokeDasharray={p > 0.99 ? undefined : `${p} 1.01`} stroke={cor} strokeWidth={w} fill={p > 0.6 ? fill : "none"} strokeLinecap="round" strokeLinejoin="round" />;

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 390, y: 600, w: 300, h: 220 }, TELA = { x: 60, y: 60, w: 960, h: 760 };
const ALT = [250, 350, 430, 430, 350, 250];
/** Torres em linha (base no centro, 640 de largura); `p` = quanto já subiu. */
export const Torres: React.FC<{ p: number; tr?: number; cor?: string }> = ({ p, tr = 1, cor = C.text }) => <g>
  {ALT.map((a, i) => { const x = -265 + i * 106, h = Math.max(20, a * p), w = 44; return <g key={i}><Tr d={`M${x - w} 0 V${-h * 0.45} C${x - w} ${-h * 0.78} ${x - 16} ${-h * 0.92} ${x} ${-h} C${x + 16} ${-h * 0.92} ${x + w} ${-h * 0.78} ${x + w} ${-h * 0.45} V0`} p={tr} w={11} cor={cor} />{p > 0.45 ? [0.3, 0.42, 0.54, 0.66].map((k) => <Tr key={k} d={`M${x - w * 0.42} ${-h * k} H${x + w * 0.42}`} p={tr} w={7} cor={C.muted} />) : null}{p > 0.92 ? <circle cx={x} cy={-h - 14} r={11} fill="none" stroke={cor} strokeWidth={7} opacity={tr} /> : null}</g>; })}
  <Tr d="M-360 0 H360 M-60 0 V-66 Q0 -140 60 -66 V0" p={tr} w={12} cor={cor} /></g>;
/** Campo LICENÇA (640 × 130); vazio em vermelho ou preenchido em verde. */
export const Licenca: React.FC<{ v?: string; p?: number }> = ({ v, p = 1 }) => p < 0.02 ? null : <g opacity={p}><rect x={-330} y={-65} width={660} height={130} rx={20} fill={ESC} stroke={v ? A.hex : C.warn} strokeWidth={10} strokeDasharray={v ? undefined : "26 18"} /><text x={-296} y={18} fill={C.text} fontFamily={F.sans} fontWeight={800} fontSize={52}>LICENÇA</text><Tt x={170} y={22} s={60} cor={v ? A.hex : C.warn}>{v ?? "—"}</Tt></g>;
/** Seta reta com ponta. */
const Seta: React.FC<{ x1: number; x2: number; y: number; p: number; cor: string; tr?: boolean }> = ({ x1, x2, y, p, cor, tr = false }) => { const d = Math.sign(x2 - x1); return p < 0.02 ? null : tr ? <path d={`M${x1} ${y} H${x2} M${x2 - 34 * d} ${y - 28} L${x2} ${y} L${x2 - 34 * d} ${y + 28}`} fill="none" stroke={cor} strokeWidth={10} strokeDasharray="20 18" strokeLinecap="round" opacity={p} /> : <Tr d={`M${x1} ${y} H${x2} M${x2 - 34 * d} ${y - 28} L${x2} ${y} L${x2 - 34 * d} ${y + 28}`} p={p} w={13} cor={cor} />; };
const Cx: React.FC<{ x: number; y: number; w: number; h: number; cor?: string; children?: React.ReactNode }> = ({ x, y, w, h, cor = C.text, children }) => <g transform={`translate(${x} ${y})`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={20} fill={ESC} stroke={cor} strokeWidth={10} />{children}</g>;

/* ------------------------------------------------ 1 · sem licença ------------------------------------------------ */
export const Igreja: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const fim = c.t_gaudi - 1.0;
  if (t > fim + 0.4) return null;
  const an = prog(t, c.h_anos - 1.6, 1.5, ease.inOut), li = prog(t, c.h_licenca - 0.25, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: 1 - prog(t, fim, 0.35) }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.03 }, { t: c.h_anos, s: 1.0, e: ease.inOut }, { t: c.h_licenca, s: 1.04, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform="translate(540 500)"><Torres p={1} tr={prog(t, -0.8, 1.0)} /></g>
          <Tr d="M200 556 V596 M880 556 V596 M200 576 H880" p={an} w={8} cor={A.hex} /><Tt x={540} y={630} s={56} cor={A.hex} o={an}>{`${Math.round(137 * an)} anos em obra`}</Tt>
          <g transform="translate(540 736)"><Licenca p={li} /></g>
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, c.h_licenca - 0.6, 0.2))} size={58}>EM OBRA, EM <G>BARCELONA</G></TituloFolha>
      <TituloFolha p={prog(t, c.h_licenca - 0.35, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>E SEM <G>LICENÇA</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · o pedido de 1885 ------------------------------------------------ */
export const Pedido: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.t_gaudi - 0.85, fim = c.p_obra - 0.65;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const vai = prog(t, c.t_pedido - 0.3, 0.8, ease.inOut), mudo = prog(t, c.t_ninguem - 0.25, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.35)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.t_planta, s: 1.04, e: ease.inOut }, { t: c.t_pedido, s: 1.0, e: ease.inOut }, { t: c.t_ninguem, s: 1.04, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <Cx x={780} y={300} w={340} h={360} cor={mudo > 0.5 ? C.warn : C.text}><Tt x={0} y={-90} s={46}>conselho</Tt><Tt x={0} y={-36} s={46}>da cidade</Tt><Tr d="M-120 40 H120 M-90 40 V140 M90 40 V140" p={1} w={9} cor={C.muted} /></Cx>
          <g transform={`translate(${290 + 190 * vai} ${300 + 30 * Math.sin(Math.PI * vai)}) scale(${1 - 0.35 * vai})`}><Cx x={0} y={0} w={380} h={460} cor={A.hex}><g transform="translate(0 70) scale(0.42)"><Torres p={1} tr={prog(t, ini, 0.6)} /></g><Tr d="M-140 170 C-110 110 -90 200 -60 160 C-30 120 -10 200 30 150 C60 120 80 190 140 140" p={prog(t, c.t_gaudi - 0.2, 0.6)} w={11} cor={A.hex} /><Tt x={0} y={-160} s={54} cor={A.hex}>1885</Tt></Cx></g>
          <Seta x1={760} x2={320} y={640} p={mudo} cor={C.warn} tr /><Tt x={540} y={740} s={58} cor={C.warn} o={mudo}>ninguém respondeu</Tt>
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.t_ninguem - 0.6, 0.2))} size={58}>O <G>PEDIDO</G> DE GAUDÍ</TituloFolha>
      <TituloFolha p={prog(t, c.t_ninguem - 0.35, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>E A <G>RESPOSTA</G>?</TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 3 · a obra seguiu ------------------------------------------------ */
export const Obra: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.p_obra - 0.5, fim = c.v_pedir - 0.6;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const k = prog(t, c.p_obra - 0.1, c.p_dezenove - c.p_obra - 0.2, ease.linear), ok = prog(t, c.p_dezenove - 0.3, 0.3), ano = Math.round(1885 + 134 * k);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.35)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.p_torres, s: 1.03, e: ease.inOut }, { t: c.p_mundo, s: 1.0, e: ease.inOut }, { t: c.p_dezenove, s: 1.05, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <g transform="translate(540 470)"><Torres p={0.2 + 0.8 * prog(t, c.p_torres - 0.4, 1.2, ease.inOut)} /></g>
          {Array.from({ length: 12 }, (_, i) => { const p = prog(t, c.p_mundo - 0.4 + i * 0.05, 0.25); return <g key={i} transform={`translate(${160 + i * 69} 516) scale(${p})`}><circle cy={-24} r={11} fill={C.muted} /><path d="M0 -10 V20" stroke={C.muted} strokeWidth={14} strokeLinecap="round" /></g>; })}
          <Tr d="M120 600 H960" p={1} w={8} cor={C.muted} /><path d={`M120 600 H${120 + 840 * k}`} stroke={A.hex} strokeWidth={14} strokeLinecap="round" /><circle cx={120 + 840 * k} cy={600} r={20} fill={A.hex} stroke={ESC} strokeWidth={7} />
          <Tt x={Math.min(880, Math.max(200, 120 + 840 * k))} y={664} s={56} cor={A.hex}>{`${ano}`}</Tt>
          <g transform="translate(540 760)"><Licenca v={ok > 0.5 ? "2019" : undefined} p={prog(t, c.p_licenca - 0.3, 0.3)} /></g>
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.p_licenca - 0.6, 0.2))} size={58}>A OBRA <G>SEGUIU</G></TituloFolha>
      <TituloFolha p={prog(t, c.p_licenca - 0.35, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>A LICENÇA SAIU <G>QUANDO</G>?</TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 4 · ida sem volta ------------------------------------------------ */
export const Volta: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_pedir - 0.45;
  const mg = prog(t, c.a_pedidos - 1.0, 0.75, ease.linear);
  if (t < ini - 0.05 || mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, c.a_pedidos - 1.4, 0.3), cb = prog(t, c.v_cobrar - 0.25, 0.4);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: prog(t, ini, 0.25) }}>
      <Camera drift={5} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.v_pedir, s: 1.04, e: ease.inOut }, { t: c.v_cobrar, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros}><Cx x={210} y={290} w={240} h={240} cor={A.hex}><Tt x={0} y={20} s={56} cor={A.hex}>você</Tt></Cx><Cx x={870} y={290} w={240} h={240}><Tt x={0} y={20} s={56}>eles</Tt></Cx>
            <Tt x={540} y={176} s={50}>pedido</Tt><Seta x1={360} x2={720} y={220} p={prog(t, c.v_pedir - 0.2, 0.4)} cor={C.text} />
            <Seta x1={720} x2={360} y={370} p={prog(t, c.v_pedir + 0.5, 0.3) * (1 - cb)} cor={C.warn} tr /><Tt x={540} y={450} s={50} cor={C.warn} o={prog(t, c.v_pedir + 0.5, 0.3) * (1 - cb)}>resposta?</Tt>
            <Seta x1={720} x2={360} y={370} p={cb} cor={A.hex} /><Tt x={540} y={450} s={58} cor={A.hex} o={cb}>cobrou, voltou</Tt></g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={A.hex} strokeWidth={9} /><Tt x={540} y={690} s={46} cor={A.hex}>A LISTA</Tt><path d="M430 734 H650 M430 776 H590" stroke={C.muted} strokeWidth={9} strokeLinecap="round" /></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.v_cobrar - 0.65, 0.2))} size={58}>PEDIR NÃO <G>RESOLVEU</G></TituloFolha>
      <TituloFolha p={prog(t, c.v_cobrar - 0.4, 0.3) * (1 - prog(t, c.a_pedidos - 1.0, 0.2))} size={58}>FALTOU <G>COBRAR</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 5 e 6 · a lista e a resposta ------------------------------------------------ */
export const Tabela: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_pedidos - 0.45, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const des = prog(t, c.d_gaudi - 0.6, 0.35), met = 1 - des, volta = prog(t, c.d_cliente - 0.2, 0.4);
  const R: [string, string, string, number][] = [["documento", "dono", "seg", c.a_documento], ["certidão", "cartório", "qua", c.a_certidao], ["análise", "banco", "sex", c.a_banco]];
  const H: [number, string, number][] = [[250, "O QUE PEDI", c.a_pedi], [570, "PARA QUEM", c.a_quem], [856, "COBRO", c.a_cobro]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_documento, s: 1.03, e: ease.inOut }, { t: c.a_banco, s: 1.0, e: ease.inOut }, { t: c.a_pedi, s: 1.03, e: ease.inOut }, { t: c.a_cobro, s: 1.05, e: ease.inOut }, { t: c.d_gaudi, s: 1.0, e: ease.inOut }, { t: c.d_cliente, s: 1.04, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {met > 0.01 ? <g opacity={met}>
            <Tr d="M90 60 H990 V760 H90 Z M90 200 H990 M90 386 H990 M90 573 H990 M410 60 V760 M730 60 V760" p={prog(t, ini, 0.6)} w={9} cor={C.muted} />
            {H.map(([x, k, at], i) => { const p = prog(t, at - 0.25, 0.25); return p < 0.02 ? null : <g key={k} opacity={p}><rect x={[94, 414, 734][i]} y={64} width={[312, 312, 252][i]} height={132} fill={aa(0.18)} /><Tt x={x} y={147} s={46} cor={A.hex}>{k}</Tt></g>; })}
            {R.map(([a, b, d, at], i) => { const p = prog(t, at - 0.3, 0.3), q = prog(t, c.a_cobro - 0.15 + 0.18 * i, 0.25), y = 310 + i * 187; return <g key={a}><Tt x={250} y={y} s={48} o={p}>{a}</Tt><Tt x={570} y={y} s={50} o={p}>{b}</Tt>{q > 0.02 ? <g transform={`translate(856 ${y - 18}) scale(${q})`}><rect x={-92} y={-48} width={184} height={96} rx={20} fill={A.hex} /><Tt x={0} y={20} s={56} cor={DS.cor.acento.ink}>{d}</Tt></g> : null}</g>; })}
          </g> : null}
          {des > 0.01 ? <g opacity={des}><g opacity={1 - 0.65 * volta} transform="translate(540 440) scale(0.86)"><Torres p={1} cor={C.muted} /></g><Tt x={540} y={520} s={52} cor={C.muted} o={1 - volta}>1926, sem resposta</Tt>
            {volta > 0.02 ? <g opacity={volta}><Cx x={280} y={650} w={390} h={170} cor={A.hex}><Tt x={0} y={20} s={58} cor={A.hex}>seu cliente</Tt></Cx><Seta x1={940} x2={520} y={650} p={volta} cor={A.hex} /><Tt x={730} y={594} s={54} cor={A.hex}>resposta</Tt></g> : null}</g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.a_lista - 0.7, 0.2))} size={58}>E OS <G>SEUS</G> PEDIDOS?</TituloFolha>
      <TituloFolha p={prog(t, c.a_lista - 0.45, 0.3) * (1 - prog(t, c.d_gaudi - 0.8, 0.2))} size={58}>UMA LISTA, <G>3 COLUNAS</G></TituloFolha>
      <TituloFolha p={prog(t, c.d_gaudi - 0.4, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>ELE NÃO VAI <G>ESPERAR</G></TituloFolha>
    </div>
  );
};
