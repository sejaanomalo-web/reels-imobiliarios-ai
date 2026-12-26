import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A } from "../../NOV26/kit";
import { LINHA, Prancha, TRACO, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0121-15 — "A costura feita para desmanchar" (grade 21/01/2027 · 15h · FORA DA BOLHA · Planta técnica v2).
 * Folha 1: o molde do paletó alinhavado e a linha que se solta. Folha 2: o ponto largo de perto. Folha 3: a prova, ombro e manga.
 * Folha 4: errar agora × errar depois. Folha 5 (mergulho): o rascunho de quatro linhas. Folha 6: o contrato já provado.
 * Fontes: King & Allen, Permanent Style e Wikipedia (Tack).
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */
const Tr: React.FC<{ d: string; p: number; cor?: string; w?: number; fill?: string }> = ({ d, p, cor = LINHA, w = TRACO + 2, fill = "none" }) => p < 0.01 ? null : <path d={d} pathLength={1} strokeDasharray={p > 0.99 ? undefined : `${p} 1.01`} stroke={cor} strokeWidth={w} fill={p > 0.6 ? fill : "none"} strokeLinecap="round" strokeLinejoin="round" />;
const Ok: React.FC<{ x: number; y: number; p: number }> = ({ x, y, p }) => p < 0.01 ? null : <g transform={`translate(${x} ${y}) scale(${p})`}><circle r={30} fill={A.hex} /><path d="M-13 1 l9 10 l18 -22" fill="none" stroke="#01290B" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" /></g>;

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 390, y: 560, w: 300, h: 240 }, TELA = { x: 60, y: 60, w: 960, h: 760 };
/** Alinhavo: tracejado largo que aparece com `p`. */
const Alin: React.FC<{ d: string; p: number; cor?: string; w?: number; n?: number }> = ({ d, p, cor = A.hex, w = 11, n = 14 }) => { if (p < 0.02) return null; const u = 100 / n, k = Math.max(1, Math.round(n * p)); const dash = Array.from({ length: k }, () => `${u * 0.6} ${u * 0.4}`).join(" "); return <path d={d} pathLength={100} strokeDasharray={`${dash} 0 200`} fill="none" stroke={cor} strokeWidth={w} strokeLinecap="round" />; };
const LAP = "M-70 -260 L-118 -110 L0 50 L118 -110 L70 -260";
/** Molde do paletó (origem no centro, 700 × 560). `ombro`/`manga` = quanto a linha errada foi corrigida. */
export const Paleto: React.FC<{ p?: number; al?: number; ombro?: number; manga?: number; cor?: string }> = ({ p = 1, al = 0, ombro = 1, manga = 1, cor = C.text }) => { const o = 26 * (1 - ombro), m = 60 * (1 - manga); return <g>
  <Tr d={`M-70 -260 L-205 ${-212 - o} L-188 280 H188 L205 -212 L70 -260`} p={p} w={13} cor={cor} />
  <Tr d={LAP} p={p} w={10} cor={cor} /><Tr d="M0 50 V280" p={p} w={8} cor={C.muted} />
  <Tr d={`M-205 ${-212 - o} C-280 -190 -300 -120 -340 170 L-244 196 L-196 -40`} p={p} w={13} cor={cor} />
  <Tr d={`M205 -212 C280 -190 300 -120 ${340 + m * 0.2} ${170 + m} L${244 + m * 0.2} ${196 + m} L196 -40`} p={p} w={13} cor={cor} />
  <Alin d="M-170 -170 L-156 250 H156 L170 -170" p={al} /><Alin d="M-268 -130 L-300 140" p={al} n={6} /><Alin d="M268 -130 L300 140" p={al} n={6} />
</g>; };
const Agulha: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => <g transform={`translate(${x} ${y}) rotate(${r})`} stroke={C.text} fill="none" strokeLinecap="round"><path d="M0 0 L0 -120" strokeWidth={11} /><ellipse cy={-138} rx={10} ry={20} strokeWidth={8} /></g>;

/* ------------------------------------------------ 1 · feita para desmanchar ------------------------------------------------ */
export const Costura: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const fim = c.t_alinhavo - 0.7;
  if (t > fim + 0.4) return null;
  const cose = prog(t, -0.3, 1.9, ease.linear), solta = prog(t, c.h_desmanchada - 0.35, 0.5);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: 1 - prog(t, fim, 0.35) }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.03 }, { t: c.h_desmanchada - 0.6, s: 1.0, e: ease.inOut }, { t: c.h_desmanchada, s: 1.05, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform="translate(540 400) scale(1.12)">
          <Paleto p={prog(t, -0.7, 0.7)} al={cose * (1 - solta)} />
          {solta < 0.5 ? <Agulha x={-160 + 320 * cose} y={250 - 90 * Math.abs(Math.sin(t * 9))} r={24} /> : null}
          {solta > 0.02 ? <path d={`M150 250 q60 ${40 + 20 * Math.sin(t * 6)} 90 -20 t90 10 t70 -40`} fill="none" stroke={A.hex} strokeWidth={10} strokeLinecap="round" opacity={solta} /> : null}
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, fim, 0.2))} size={56}>FEITA PARA <G>DESMANCHAR</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · o alinhavo de perto ------------------------------------------------ */
export const Alinhavo: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.t_alinhavo - 0.6, fim = c.p_prova - 0.75;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const seg = prog(t, c.t_segurar - 0.35, 0.4);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.35)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.t_alinhavo, s: 1.05, e: ease.inOut }, { t: c.t_largos, s: 1.0, e: ease.inOut }, { t: c.t_segurar, s: 1.04, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <Tr d="M110 130 H970 V330 H110 Z" p={prog(t, ini, 0.6)} w={12} cor={C.text} /><Tr d="M150 290 H930 V520 H150 Z" p={prog(t, ini + 0.15, 0.6)} w={12} cor={C.muted} />
          <Alin d="M130 310 H950" p={prog(t, c.t_alinhavo - 0.4, 1.3, ease.linear)} w={20} n={8} />
          <g opacity={prog(t, c.t_largos - 0.2, 0.25)}><path d="M130 250 H192 M130 228 V272 M192 228 V272" stroke={A.hex} strokeWidth={8} /><Tt x={350} y={216} s={52} cor={A.hex}>ponto largo</Tt></g>
          <Tt x={540} y={440} s={52} o={prog(t, c.t_largos + 0.75, 0.25)}>linha fraca</Tt>
          <g opacity={seg} transform="translate(540 690) scale(0.5)"><Paleto al={1} /></g>
          <Tt x={860} y={700} s={46} cor={C.muted} o={seg}>só segura</Tt>
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>O NOME É <G>ALINHAVO</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 3 · a prova ------------------------------------------------ */
export const Prova: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.p_prova - 0.45, fim = c.v_barato - 1.35;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const arr = prog(t, c.p_puxa + 0.35, 0.7, ease.inOut), ok = prog(t, c.p_puxa + 0.95, 0.25);
  const Alvo: React.FC<{ x: number; y: number; k: string; at: number; tx: number; ty: number }> = ({ x, y, k, at, tx, ty }) => { const p = prog(t, at - 0.2, 0.25); return p < 0.02 ? null : <g opacity={p}><circle cx={x} cy={y} r={62} fill="none" stroke={ok > 0.5 ? A.hex : C.warn} strokeWidth={11} strokeDasharray="22 16" /><Tt x={tx} y={ty} s={54} cor={ok > 0.5 ? A.hex : C.warn}>{ok > 0.5 ? "certo" : k}</Tt></g>; };
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.35)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.p_ombro, s: 1.05, e: ease.inOut }, { t: c.p_manga, s: 1.05, e: ease.inOut }, { t: c.p_puxa + 0.6, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform="translate(540 390)">
          <Paleto al={1} ombro={arr} manga={arr} />
          <Alvo x={-205} y={-226} k="aperta" at={c.p_ombro} tx={-350} ty={-290} />
          <Alvo x={312} y={212} k="sobra" at={c.p_manga} tx={320} ty={340} />
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>AÍ VOCÊ <G>PROVA</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 4 · barato × caro ------------------------------------------------ */
export const Preco: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_barato - 1.05;
  const mg = prog(t, c.a_rascunho - 1.0, 0.75, ease.linear);
  if (t < ini - 0.05 || mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, c.a_venda - 0.75, 0.35);
  const Cx: React.FC<{ x: number; a: string; b: string; cor: string; at: number }> = ({ x, a, b, cor, at }) => { const p = prog(t, at - 0.25, 0.3, ease.out); return <g opacity={p} transform={`translate(${x} 270) scale(${0.85 + 0.15 * p})`}><rect x={-215} y={-150} width={430} height={300} rx={26} fill={ESC} stroke={cor} strokeWidth={11} /><Tt x={0} y={-46} s={48}>{a}</Tt><Tt x={0} y={72} s={92} cor={cor}>{b}</Tt></g>; };
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: prog(t, ini, 0.25) }}>
      <Camera drift={5} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.v_barato, s: 1.05, e: ease.inOut }, { t: c.v_caro, s: 1.04, e: ease.inOut }, { t: c.a_venda, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros}><Cx x={300} a="na prova" b="barato" cor={A.hex} at={c.v_barato - 0.6} /><Cx x={780} a="depois" b="caro" cor={C.warn} at={c.v_caro - 0.7} /><g opacity={1 - card}><g transform="translate(300 640) scale(0.5)" opacity={prog(t, c.v_barato - 0.4, 0.3)}><Paleto al={1} /></g><g transform="translate(780 640) scale(0.5)" opacity={prog(t, c.v_caro - 0.5, 0.3)}><Paleto cor={C.warn} manga={0} ombro={0} /></g></g></g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={A.hex} strokeWidth={9} /><Alin d="M415 665 H665" p={1} w={8} n={8} /><Tt x={540} y={645} s={42} cor={A.hex}>RASCUNHO</Tt><path d="M425 715 H655 M425 755 H590" stroke={C.muted} strokeWidth={9} strokeLinecap="round" /></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.a_venda - 0.8, 0.2))} size={58}>QUANTO CUSTA <G>ERRAR</G>?</TituloFolha>
      <TituloFolha p={prog(t, c.a_venda - 0.55, 0.3) * (1 - prog(t, c.a_rascunho - 1.0, 0.2))} size={58}>PROVE <G>A VENDA</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 5 · o rascunho e o contrato ------------------------------------------------ */
export const Rascunho: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_rascunho - 0.4, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const L: [string, number][] = [["PREÇO E PAGAMENTO", c.a_preco], ["DATA DA CHAVE", c.a_chave], ["O QUE FICA", c.a_fica], ["QUEM PAGA O QUÊ", c.a_paga]];
  const ap = prog(t, c.a_apertando - 0.3, 0.3) * (1 - prog(t, c.d_contrato - 0.5, 0.25)), ct = prog(t, c.d_contrato - 0.3, 0.4), pv = prog(t, c.d_provado - 0.25, 0.25);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_preco, s: 1.03, e: ease.inOut }, { t: c.a_paga, s: 1.0, e: ease.inOut }, { t: c.a_apertando, s: 1.05, e: ease.inOut }, { t: c.d_contrato, s: 1.0, e: ease.inOut }, { t: c.d_provado, s: 1.04, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <rect x={130} y={70} width={820} height={720} rx={26} fill={ESC} stroke={ct > 0.5 ? A.hex : C.muted} strokeWidth={ct > 0.5 ? 13 : 6} />
          {ct < 0.98 ? <g opacity={1 - ct}><Alin d="M160 100 H920 V760 H160 Z" p={1} n={44} w={8} /></g> : null}
          <Tt x={540} y={176} s={64} cor={A.hex}>{ct > 0.5 ? "CONTRATO" : "RASCUNHO"}</Tt>
          {L.map(([k, at], i) => { const p = prog(t, at - 0.3, 0.3); const mal = i === 1 && ap > 0.02; return <g key={k} transform={`translate(0 ${270 + i * 130})`} opacity={p}><path d="M200 66 H880" stroke={C.muted} strokeWidth={5} /><text x={200} y={34} fill={mal ? C.warn : C.text} fontFamily={F.sans} fontWeight={800} fontSize={54}>{k}</text>{ct > 0.02 ? <Ok x={850} y={14} p={prog(t, c.d_contrato - 0.2 + i * 0.12, 0.2)} /> : null}</g>; })}
          {ap > 0.02 ? <g opacity={ap}><rect x={180} y={352} width={560} height={96} rx={46} fill="none" stroke={C.warn} strokeWidth={11} strokeDasharray="26 16" /><Tt x={835} y={420} s={44} cor={C.warn}>aperta</Tt></g> : null}
          {pv > 0.02 ? <g opacity={pv} transform="translate(540 800) rotate(-4)"><rect x={-170} y={-58} width={340} height={116} rx={18} fill={ESC} stroke={A.hex} strokeWidth={11} /><Tt x={0} y={22} s={62} cor={A.hex}>PROVADO</Tt></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.a_apertando - 1.3, 0.2))} size={58}>PARA OS <G>DOIS LADOS</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_apertando - 1.05, 0.3) * (1 - prog(t, c.d_contrato - 0.6, 0.2))} size={58}>ONDE ESTÁ <G>APERTANDO</G>?</TituloFolha>
      <TituloFolha p={prog(t, c.d_contrato - 0.35, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>O CONTRATO <G>SERVIU</G></TituloFolha>
    </div>
  );
};
