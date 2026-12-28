import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0202-15 — "O último olho da cozinha" (grade 02/02/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * O prato parado sob a luz do passe → molho, borda, mesa certa → quem fez não enxerga → a proposta com o apartamento errado → quatro itens lidos
 * em voz alta por outra pessoa → o prato e a folha sob a mesma luz. Dados ilustrativos; fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
/** Luminária pendente com cone; `on` acende. */
export const Lum: React.FC<{ x: number; y: number; on: number; h?: number }> = ({ x, y, on, h = 330 }) => <g transform={`translate(${x} ${y})`}><path d={`M-70 20 L-190 ${h} H190 L70 20 Z`} fill={NOIR.branco} opacity={0.13 * on} /><path d="M0 -60 V-34 M-84 24 Q-78 -34 0 -34 Q78 -34 84 24 Z" {...L} fill={on > 0.5 ? NOIR.branco : FUNDO} /></g>;
/** Prato (300 de largura, base em 0): comida, `molho`, `suja` na borda. */
export const Prato: React.FC<{ molho?: number; suja?: number; cor?: string }> = ({ molho = 1, suja = 0, cor = NOIR.branco }) => <g><ellipse cx={0} cy={0} rx={160} ry={40} {...L} stroke={cor} fill={FUNDO} /><path d="M-92 -6 Q-84 -92 0 -92 Q84 -92 92 -6 Z" {...L} stroke={cor} fill={FUNDO} /><path d="M-30 -96 q-8 -26 14 -40 M20 -96 q-8 -26 14 -40" {...L} stroke={cor} strokeWidth={8} />{molho > 0.02 ? <path d="M-74 -46 q18 -30 36 0 t36 0 t36 0 t34 0" {...L} stroke={A.hex} strokeWidth={13} opacity={molho} /> : null}{suja > 0.02 ? <g fill={NOIR.vermelho} opacity={suja}><circle cx={128} cy={2} r={14} /><circle cx={106} cy={18} r={8} /></g> : null}</g>;
/** Balcão do passe. */
const Balcao: React.FC = () => <g><path d="M90 1010 H990" {...L} strokeWidth={14} /><path d="M130 1010 V1138 M950 1010 V1138" {...L} stroke={NOIR.cinza} strokeWidth={8} /></g>;
/** Folha da proposta (420 × 500, centro em 0): quatro linhas; `ok` acende as marcas; `erro` pinta a unidade. */
export const Folha: React.FC<{ ok?: number; erro?: number; s?: number }> = ({ ok = 0, erro = 0, s = 1 }) => <g transform={`scale(${s})`}><rect x={-240} y={-270} width={480} height={540} rx={24} {...L} fill={FUNDO} /><Tx x={0} y={-198} s={56}>PROPOSTA</Tx>{(["nome", "unidade 25", "valor", "prazo"]).map((n, i) => { const k = Math.max(0, Math.min(1, ok - i)), ruim = erro > 0.5 && i === 1; return <g key={n} transform={`translate(0 ${-116 + i * 104})`}><rect x={-206} y={-42} width={412} height={84} rx={16} {...L} strokeWidth={7} stroke={ruim ? NOIR.vermelho : k > 0.5 ? A.hex : NOIR.cinza} fill={k > 0.5 ? DS.cor.acento.deep : FUNDO} /><Tx x={-120} y={18} s={52} anchor="start" cor={ruim ? NOIR.vermelho : NOIR.branco}>{n}</Tx><path d="M-184 0 L-166 18 L-138 -18" {...L} stroke={A.hex} strokeWidth={11} opacity={k} /></g>; })}</g>;

export const Passe: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const w = (a: number, b: number) => prog(t, a, 0.35) * (1 - prog(t, b, 0.3));
  const bal = 1 - prog(t, c.p_cozinhou - 1.35, 0.3), olho = w(c.p_cozinhou - 1.2, c.v_proposta - 1.1), pro = w(c.v_proposta - 0.75, c.a_monte - 0.5), con = w(c.a_monte - 0.15, c.a_sozinho - 0.45), so = w(c.a_sozinho - 0.15, c.d_cozinha - 1.0), fim = prog(t, c.d_cozinha - 0.65, 0.35);
  const chega = prog(t, 0.1, 1.5, ease.out), volta = prog(t, c.t_molho + 0.1, 0.3, ease.inOut) * (1 - prog(t, c.t_suja - 1.0, 0.3, ease.inOut)), vai = prog(t, c.t_vai - 0.5, 0.7, ease.in);
  const molho = t < c.t_molho - 0.5 ? 1 : prog(t, c.t_suja - 1.1, 0.1), suja = prog(t, c.t_suja - 0.4, 0.2) * (1 - prog(t, c.t_suja + 0.35, 0.3)), px = -80 + 620 * chega - 330 * volta + 640 * vai;
  const lab = prog(t, c.t_balcao - 0.4, 0.3), err = prog(t, c.v_errado - 0.6, 0.2), voa = prog(t, c.v_mandou - 0.2, 0.9, ease.inOut);
  const ok = prog(t, c.a_nome - 0.2, 0.2) + prog(t, c.a_numero - 0.2, 0.2) + prog(t, c.a_valor - 0.2, 0.2) + prog(t, c.a_prazo - 0.2, 0.2);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[
        { t: 0, s: 1.05, y: 0 },
        { t: c.h_olha, s: 1.0, e: ease.inOut },
        { t: c.t_balcao, s: 1.03, e: ease.inOut },
        { t: c.t_luz, s: 1.0, e: ease.inOut },
        { t: c.t_molho, s: 1.03, e: ease.inOut },
        { t: c.t_suja, s: 1.0, e: ease.inOut },
        { t: c.t_vai, s: 1.03, e: ease.inOut },
        { t: c.p_cozinhou, s: 1.0, e: ease.inOut },
        { t: c.p_enxerga, s: 1.03, e: ease.inOut },
        { t: c.v_proposta, s: 1.0, e: ease.inOut },
        { t: c.v_errado, s: 1.03, e: ease.inOut },
        { t: c.a_outra, s: 1.0, e: ease.inOut },
        { t: c.a_nome, s: 1.03, e: ease.inOut },
        { t: c.a_valor, s: 1.0, e: ease.inOut },
        { t: c.a_volta, s: 1.03, e: ease.inOut },
        { t: c.a_sozinho, s: 1.0, e: ease.inOut },
        { t: c.d_cozinha, s: 1.03, e: ease.inOut },
        { t: c.d_confere, s: 1.0, e: ease.inOut },
      ]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · o prato para no passe */}
          {bal > 0.01 ? <g opacity={bal}><Halo x={540} y={880} r={460} p={0.5} /><Lum x={540} y={640} on={chega > 0.8 ? 1 : 0.3} /><g transform="translate(0 0)"><Figura t={t} x={800} y={1130} s={0.95} pose={t > c.h_olha - 0.5 ? "apontando" : "pe"} tom="luz" flip p={prog(t, c.h_olha - 0.9, 0.3) * (1 - vai)} /></g><Balcao /><g transform={`translate(${px} 962)`}><Prato molho={molho} suja={suja} /></g>
            <Tx x={215} y={1192} s={48} cor={NOIR.cinza} o={lab}>cozinha</Tx><Tx x={890} y={1192} s={48} cor={NOIR.cinza} o={lab}>salão</Tx>
            <Tx x={248} y={700} s={58} cor={NOIR.vermelho} o={prog(t, c.t_molho - 0.3, 0.2) * (1 - prog(t, c.t_suja - 0.8, 0.2))}>falta molho</Tx><Tx x={248} y={700} s={58} cor={NOIR.vermelho} o={suja}>borda suja</Tx><Tx x={248} y={700} s={58} cor={A.hex} o={prog(t, c.t_vai - 0.5, 0.2)}>agora vai</Tx></g> : null}
          {/* 2 · quem fez não vê */}
          {olho > 0.01 ? <g opacity={olho}><Halo x={540} y={860} r={460} p={0.5} /><Figura t={t} x={220} y={1130} s={1.1} pose="cabisbaixo" tom="cinza" /><Figura t={t} x={860} y={1130} s={1.1} pose="apontando" tom="verde" flip /><Balcao /><g transform="translate(540 962)"><Prato suja={1} /></g><Tx x={230} y={650} s={56} cor={NOIR.cinza}>cozinhou</Tx><Tx x={850} y={650} s={56} cor={A.hex}>confere</Tx><circle cx={668} cy={966} r={54} {...L} stroke={A.hex} opacity={prog(t, c.p_enxerga - 0.6, 0.3)} /></g> : null}
          {/* 3 · a proposta com erro */}
          {pro > 0.01 ? <g opacity={pro}><Halo x={600} y={860} r={440} p={0.5} /><path d="M60 1138 H1020" stroke={NOIR.cinza} strokeWidth={7} opacity={0.6} /><Figura t={t} x={220} y={1130} s={1.15} pose={err > 0.5 ? "cabisbaixo" : "celular"} tom="verde" /><g transform={`translate(${650 + 50 * Math.sin(Math.PI * voa)} ${910 - 30 * Math.sin(Math.PI * voa)}) rotate(${6 * Math.sin(Math.PI * voa)})`}><Folha erro={err} s={0.84} /></g></g> : null}
          {/* 4 · o seu passe */}
          {con > 0.01 ? <g opacity={con}><Halo x={420} y={860} r={460} p={0.5} cor={A.hex} /><Lum x={400} y={646} on={1} h={480} /><g transform="translate(400 930)"><Folha ok={ok} s={0.8} /></g><Figura t={t} x={830} y={1130} s={1.2} pose="apontando" tom="luz" flip p={prog(t, c.a_outra - 0.4, 0.3)} />{[0, 1, 2].map((i) => <path key={i} d={`M${734 - i * 26} ${748 - i * 14} q-20 ${28 + i * 14} 0 ${56 + i * 28}`} {...L} stroke={A.hex} strokeWidth={9} opacity={prog(t, c.a_outra + 0.4, 0.3) * (0.4 + 0.6 * Math.max(0, Math.sin(t * 6 - i)))} />)}</g> : null}
          {/* 5 · sozinho */}
          {so > 0.01 ? <g opacity={so}><Halo x={680} y={860} r={440} p={0.5} cor={A.hex} /><path d="M60 1138 H1020" stroke={NOIR.cinza} strokeWidth={7} opacity={0.6} /><Figura t={t} x={250} y={1130} s={1.2} pose="pe" tom="verde" /><rect x={560} y={600} width={280} height={500} rx={44} {...L} fill={FUNDO} /><path d="M660 640 H740" {...L} strokeWidth={8} />{[0, 1, 2, 3, 4].map((i) => { const h = 40 + 70 * Math.abs(Math.sin(t * 5 + i * 1.1)); return <path key={i} d={`M${620 + i * 40} ${840 - h} V${840 + h}`} {...L} stroke={A.hex} strokeWidth={15} />; })}<Tx x={700} y={1046} s={44} cor={A.hex}>lendo…</Tx></g> : null}
          {/* 6 · o prato e a folha */}
          {fim > 0.01 ? <g opacity={fim}><Halo x={540} y={860} r={480} p={0.6} cor={A.hex} /><Lum x={290} y={640} on={1} /><Lum x={760} y={646} on={prog(t, c.d_confere - 0.5, 0.3)} h={480} /><path d="M90 1010 H490" {...L} strokeWidth={14} /><g transform="translate(290 962)"><Prato suja={1 - prog(t, c.d_confere - 0.5, 0.3)} /></g><g transform="translate(760 930)"><Folha ok={4 * prog(t, c.d_confere - 0.6, 0.5)} s={0.8} /></g></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={c.t_balcao - 1.6} linhas={[{ texto: "O PRATO PARA.", size: 88 }, { texto: "ALGUÉM OLHA", cor: "verde", size: 96 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.t_balcao - 1.2} ate={c.p_cozinhou - 1.4} linhas={[{ texto: "ENTRE COZINHA E SALÃO:", size: 64 }, { texto: "O PASSE", cor: "verde", size: 116 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.p_cozinhou - 1.05} ate={c.v_proposta - 1.1} linhas={[{ texto: "QUEM FEZ", size: 92 }, { texto: "NÃO ENXERGA", cor: "verde", size: 96 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.v_proposta - 0.7} ate={c.a_monte - 0.5} linhas={[{ texto: "A SUA PROPOSTA", size: 84 }, { texto: "FOI DIRETO", cor: "verde", size: 100 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_monte - 0.1} ate={c.a_nome - 0.9} linhas={[{ texto: "MONTE O", size: 84 }, { texto: "SEU PASSE", cor: "verde", size: 108 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_nome - 0.5} ate={c.a_sozinho - 0.45} linhas={[{ texto: "EM VOZ ALTA:", size: 88 }, { texto: "QUATRO ITENS", cor: "verde", size: 96 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_sozinho - 0.1} ate={c.d_cozinha - 1.0} linhas={[{ texto: "ESTÁ SOZINHO?", size: 84 }, { texto: "O CELULAR LÊ", cor: "verde", size: 96 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.d_cozinha - 0.6} ate={c.cta_quer - 0.2} linhas={[{ texto: "QUEM CONFERE", size: 88 }, { texto: "VÊ", cor: "verde", size: 120 }]} top={270} respiro={20} />
    </div>
  );
};
