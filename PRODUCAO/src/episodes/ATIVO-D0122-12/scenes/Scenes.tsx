import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A } from "../../NOV26/kit";
import { LINHA, Prancha, TRACO, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0122-12 — "E se você tivesse que apostar?" (grade 22/01/2027 · 12h · E SE…? · Planta técnica v2).
 * Folha 1: o bilhete em branco. Folha 2: as duas linhas do palpite. Folha 3: a planta e a rota que para na lavanderia.
 * Folha 4: o palpite riscado. Folha 5 (mergulho): antes, saída e carro. Folha 6: a pergunta que faltou. Hipótese autoral.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */
const Tr: React.FC<{ d: string; p: number; cor?: string; w?: number; fill?: string }> = ({ d, p, cor = LINHA, w = TRACO + 2, fill = "none" }) => p < 0.01 ? null : <path d={d} pathLength={1} strokeDasharray={p > 0.99 ? undefined : `${p} 1.01`} stroke={cor} strokeWidth={w} fill={p > 0.6 ? fill : "none"} strokeLinecap="round" strokeLinejoin="round" />;
const Ok: React.FC<{ x: number; y: number; p: number }> = ({ x, y, p }) => p < 0.01 ? null : <g transform={`translate(${x} ${y}) scale(${p})`}><circle r={30} fill={A.hex} /><path d="M-13 1 l9 10 l18 -22" fill="none" stroke="#01290B" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" /></g>;

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 390, y: 600, w: 300, h: 220 }, TELA = { x: 60, y: 60, w: 960, h: 760 };
type Linha = { k: string; v?: string; p?: number; risco?: number; cor?: string };
/** Bilhete do palpite (origem no centro, 760 × 520). */
export const Bilhete: React.FC<{ a: Linha; b: Linha; p?: number; txt?: number }> = ({ a, b, p = 1, txt = 1 }) => <g><rect x={-380} y={-260} width={760} height={520} rx={26} fill={ESC} /><Tr d="M-354 -260 H300 L380 -180 V234 Q380 260 354 260 H-354 Q-380 260 -380 234 V-234 Q-380 -260 -354 -260 M300 -260 V-180 H380" p={p} w={13} cor={C.text} />
  {[a, b].map((l, i) => <g key={l.k} transform={`translate(0 ${-110 + i * 210})`} opacity={Math.min(1, p * 1.5) * txt}><text x={-320} y={-40} fill={C.muted} fontFamily={F.sans} fontWeight={800} fontSize={42}>{l.k}</text><path d="M-320 72 H320" stroke={C.muted} strokeWidth={6} strokeDasharray="18 14" />{l.v ? <text x={-320} y={46} fill={l.cor ?? C.text} fontFamily={F.sans} fontWeight={800} fontSize={76} opacity={l.p ?? 1}>{l.v}</text> : null}<Tr d="M-335 30 L170 20" p={l.risco ?? 0} w={14} cor={C.warn} /></g>)}</g>;
/** Apartamento com varanda, cozinha e lavanderia (900 × 700). */
export const Ap: React.FC<{ p?: number; nomes?: boolean; lav?: number; apaga?: number }> = ({ p = 1, nomes = true, lav = 0, apaga = 0 }) => <g>
  {lav > 0.01 ? <rect x={466} y={506} width={428} height={188} fill={A.hex} opacity={0.24 * lav} /> : null}
  <Tr d="M200 700 H0 V0 H900 V700 H320" p={p} w={13} cor={C.text} /><Tr d="M0 170 H120 M320 170 H460 M460 0 V330 M460 450 V700 M460 300 H900 M460 500 H560 M700 500 H900" p={p} w={10} cor={C.text} />
  <Tr d="M28 24 V146 M76 24 V146 M124 24 V146 M340 24 V146 M388 24 V146 M432 24 V146" p={p} w={5} cor={C.muted} />
  {nomes ? <><Tt x={230} y={104} s={44} cor={apaga > 0.5 ? C.muted : C.text} o={p}>VARANDA</Tt><Tt x={120} y={630} s={44} o={p}>SALA</Tt><Tt x={680} y={170} s={44} o={p}>QUARTO</Tt><Tt x={780} y={420} s={44} o={p}>COZINHA</Tt><Tt x={690} y={668} s={44} cor={lav > 0.5 ? A.hex : C.text} o={p}>LAVANDERIA</Tt></> : null}
</g>;
export const ROTA = "M260 780 V250 H390 V390 H630 V590";
const Bala: React.FC<{ x: number; y: number; p: number; s?: number; cor?: string; children: React.ReactNode }> = ({ x, y, p, s = 130, cor = A.hex, children }) => p < 0.02 ? null : <g transform={`translate(${x} ${y}) scale(${p})`}><path d="M-130 -110 H130 Q160 -110 160 -80 V50 Q160 80 130 80 H-20 L-80 140 V80 H-130 Q-160 80 -160 50 V-80 Q-160 -110 -130 -110 Z" fill={ESC} stroke={cor} strokeWidth={12} strokeLinejoin="round" /><Tt x={0} y={32} s={s} cor={cor}>{children}</Tt></g>;

/* ------------------------------------------------ 1 e 2 · o bilhete ------------------------------------------------ */
export const Palpite: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const fim = c.p_porta - 0.5;
  if (t > fim + 0.4) return null;
  const at = prog(t, c.t_papel - 0.5, 0.45, ease.inOut), db = prog(t, c.p_dobra - 0.25, 0.5, ease.inOut), bo = prog(t, c.p_bolso - 0.55, 0.5, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: 1 - prog(t, fim, 0.35) }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.03 }, { t: c.h_visita, s: 1.0, e: ease.inOut }, { t: c.h_dizer, s: 1.04, e: ease.inOut }, { t: c.t_papel, s: 1.0, e: ease.inOut }, { t: c.t_gostar, s: 1.05, e: ease.inOut }, { t: c.p_dobra, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <g transform={`translate(${430 + 110 * at} ${490 - 40 * at + 130 * bo}) rotate(${-5 * (1 - at)}) scale(${(0.92 + 0.14 * at) * (1 - 0.5 * db)} ${(0.92 + 0.14 * at) * (1 - 0.55 * db)})`}>
            <Bilhete p={prog(t, -0.7, 0.8)} txt={1 - prog(t, c.p_dobra - 0.25, 0.2)} a={{ k: "VAI GOSTAR", v: "varanda", p: prog(t, c.t_gostar - 0.25, 0.3), cor: A.hex }} b={{ k: "VAI INCOMODAR", v: "barulho", p: prog(t, c.t_incomodar - 0.25, 0.3), cor: A.hex }} />
          </g>
          <Bala x={825} y={210} p={prog(t, c.h_apostar - 0.35, 0.35, ease.out) * (1 - at)}>?</Bala>
          {bo > 0.02 ? <g opacity={bo}><Tr d="M330 560 V760 Q330 800 370 800 H710 Q750 800 750 760 V560" p={bo} w={13} cor={C.text} /><Tr d="M330 590 H750" p={bo} w={9} cor={C.muted} /><Tt x={540} y={740} s={52}>bolso</Tt></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, c.t_papel - 0.75, 0.2))} size={56}>VOCÊ <G>ACERTARIA</G>?</TituloFolha>
      <TituloFolha p={prog(t, c.t_papel - 0.45, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>SEU <G>PALPITE</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 3 · a rota do cliente ------------------------------------------------ */
export const Porta: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.p_porta - 0.45, fim = c.v_errou - 1.1;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  // comprimento da rota: 530 + 130 + 140 + 240 + 200 = 1240; a curva da varanda fica em 0,43
  const r = 0.43 * prog(t, c.p_porta - 0.1, c.p_varanda - c.p_porta - 0.1, ease.inOut) + 0.57 * prog(t, c.p_varanda + 0.15, c.p_lavanderia - c.p_varanda - 0.1, ease.inOut), chegou = prog(t, c.p_lavanderia - 0.1, 0.25);
  const d = 1240 * r; const P: [number, number][] = [[260, 780], [260, 250], [390, 250], [390, 390], [630, 390], [630, 590]];
  let x = 260, y = 780, falta = d; for (let i = 1; i < P.length; i++) { const [ax, ay] = P[i - 1], [bx, by] = P[i], L = Math.abs(bx - ax) + Math.abs(by - ay), k = Math.min(1, falta / L); x = ax + (bx - ax) * k; y = ay + (by - ay) * k; falta -= L; if (falta <= 0) break; }
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.35)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.p_varanda, s: 1.03, e: ease.inOut }, { t: c.p_lavanderia, s: 1.05, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform="translate(112 50) scale(0.95)">
          <Ap p={prog(t, ini, 0.6)} lav={chegou} apaga={prog(t, c.p_varanda + 0.3, 0.2)} />
          <Tr d={ROTA} p={r} w={15} cor={A.hex} />
          {chegou > 0.02 ? <circle cx={x} cy={y} r={46 + 22 * ((t * 1.2) % 1)} fill="none" stroke={A.hex} strokeWidth={8} opacity={1 - ((t * 1.2) % 1)} /> : null}
          <circle cx={x} cy={y} r={28} fill={A.hex} stroke={ESC} strokeWidth={8} />
          <Tt x={420} y={780} s={44} o={prog(t, ini + 0.3, 0.3)}>o cliente</Tt>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.p_varanda - 0.5, 0.2))} size={58}>ABRA A <G>PORTA</G></TituloFolha>
      <TituloFolha p={prog(t, c.p_varanda - 0.25, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>ELE PAROU <G>ONDE</G>?</TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 4 · o palpite errou ------------------------------------------------ */
export const Erro: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_errou - 0.85;
  const mg = prog(t, c.a_escreva - 1.55, 0.75, ease.linear);
  if (t < ini - 0.05 || mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, c.a_escreva - 2.1, 0.35), ce = prog(t, c.v_conheceu - 0.35, 0.35);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: prog(t, ini, 0.25) }}>
      <Camera drift={5} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.v_errou, s: 1.05, e: ease.inOut }, { t: c.v_conheceu, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros}><g transform={`translate(540 ${410 - 110 * card}) scale(${1.08 - 0.13 * card})`}><Bilhete a={{ k: "VAI GOSTAR", v: "varanda", risco: prog(t, c.v_errou - 0.2, 0.3) }} b={{ k: "ELE GOSTOU", v: "lavanderia", p: ce, cor: A.hex }} /></g><g transform={`translate(${860 - 30 * card} ${600 - 125 * card})`}><Ok x={0} y={0} p={ce} /></g></g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={A.hex} strokeWidth={9} /><Tt x={540} y={690} s={46} cor={A.hex}>3 PASSOS</Tt><path d="M430 734 H650 M430 776 H590" stroke={C.muted} strokeWidth={9} strokeLinecap="round" /></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.v_conheceu - 0.75, 0.2))} size={58}>O PALPITE <G>ERROU</G></TituloFolha>
      <TituloFolha p={prog(t, c.v_conheceu - 0.5, 0.3) * (1 - prog(t, c.a_escreva - 1.55, 0.2))} size={58}>AÍ VOCÊ <G>CONHECEU</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 5 e 6 · o método e a pergunta ------------------------------------------------ */
export const Metodo: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_escreva - 1.0, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const des = prog(t, c.d_adivinha - 0.55, 0.35), met = 1 - des;
  const L: [string, string, number][] = [["ANTES", "escreva o palpite", c.a_escreva], ["NA SAÍDA", "gostou? incomodou?", c.a_saida], ["NO CARRO", "confira o papel", c.a_carro]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_escreva, s: 1.03, e: ease.inOut }, { t: c.a_saida, s: 1.0, e: ease.inOut }, { t: c.a_incomodou, s: 1.03, e: ease.inOut }, { t: c.a_acertou, s: 1.0, e: ease.inOut }, { t: c.a_errou, s: 1.03, e: ease.inOut }, { t: c.d_adivinha, s: 1.0, e: ease.inOut }, { t: c.d_perguntar, s: 1.04, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {met > 0.01 ? <g opacity={met}>
            {L.map(([k, v, at], i) => { const p = prog(t, at - 0.3, 0.3); return <g key={k} transform={`translate(0 ${50 + i * 180})`} opacity={0.25 + 0.75 * p}><rect x={110} y={0} width={860} height={150} rx={24} fill={ESC} stroke={p > 0.5 ? A.hex : C.muted} strokeWidth={p > 0.5 ? 10 : 6} /><text x={160} y={62} fill={p > 0.5 ? A.hex : C.muted} fontFamily={F.sans} fontWeight={800} fontSize={46}>{k}</text><text x={160} y={122} fill={C.text} fontFamily={F.sans} fontWeight={800} fontSize={52}>{v}</text><Ok x={900} y={75} p={prog(t, (i === 1 ? c.a_incomodou : at) + 0.35, 0.2)} /></g>; })}
            {([[300, "ACERTOU", "outro parecido", A.hex, c.a_acertou], [780, "ERROU", "mude a busca", C.warn, c.a_errou]] as [number, string, string, string, number][]).map(([x, k, v, cor, at]) => { const p = prog(t, at - 0.25, 0.3); return <g key={k} opacity={0.22 + 0.78 * p}><Tr d={`M${x} 584 V640`} p={1} w={10} cor={p > 0.5 ? cor : C.muted} /><rect x={x - 220} y={640} width={440} height={170} rx={24} fill={ESC} stroke={p > 0.5 ? cor : C.muted} strokeWidth={p > 0.5 ? 10 : 6} /><Tt x={x} y={712} s={52} cor={p > 0.5 ? cor : C.muted}>{k}</Tt><Tt x={x} y={776} s={46}>{v}</Tt></g>; })}
          </g> : null}
          {des > 0.01 ? <g opacity={des}><g transform="translate(540 470) scale(1.02)"><Bilhete a={{ k: "MEU PALPITE", v: "varanda", risco: 1 }} b={{ k: "FALTOU PERGUNTAR", v: "lava em casa?", p: prog(t, c.d_perguntar - 0.7, 0.3), cor: A.hex }} /></g></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.d_adivinha - 0.75, 0.2))} size={58}>NA PRÓXIMA <G>VISITA</G></TituloFolha>
      <TituloFolha p={prog(t, c.d_adivinha - 0.4, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>O PAPEL <G>MOSTRA</G></TituloFolha>
    </div>
  );
};
