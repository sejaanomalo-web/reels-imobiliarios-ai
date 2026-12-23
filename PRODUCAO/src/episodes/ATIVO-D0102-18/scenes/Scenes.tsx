import React from "react";
import type { Timeline } from "../../types";
import { F } from "../../../theme";
import { A, aa, CamNoir, Figura, Halo, Holofote, Icone, NOIR, Pilula, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0102-18 — "A roda de Florence" (grade 02/01/2027 · 18h · HISTÓRIA QUE ENSINA · Pictograma cinematográfico).
 * Plano contínuo: a enfermeira com a lamparina diante da tabela → soldados em pictograma: doença × ferimento → as tabelas empilham →
 * viram uma roda de 12 fatias, a parte evitável acende → a coroa → tabela = roda → a roda se abre numa régua de preços: os parecidos
 * juntos, o do proprietário na ponta → ele vê sozinho. Fonte: Wikipedia, McGill e History of Information. Fatias e preços ilustrativos.
 */
const CHAO = 1190;
type P = { t: number; tl: Timeline };
const L = "rgba(244,244,242,0.75)";
/** raios ilustrativos: [ferimento, doença evitável] por mês */
export const FATIAS: [number, number][] = [[40, 74], [44, 92], [52, 118], [60, 150], [70, 196], [84, 228], [92, 262], [80, 240], [66, 190], [54, 146], [46, 108], [40, 82]];
const setor = (r: number, i: number) => { const a0 = (i * Math.PI) / 6 - Math.PI / 2, a1 = a0 + Math.PI / 6; return `M0 0 L${r * Math.cos(a0)} ${r * Math.sin(a0)} A${r} ${r} 0 0 1 ${r * Math.cos(a1)} ${r * Math.sin(a1)} Z`; };
/** Roda de 12 fatias (área polar). `p` abre fatia a fatia, `verde` acende a parte evitável, `uma` destaca só um mês. */
export const Roda: React.FC<{ x: number; y: number; s?: number; p: number; verde: number; uma?: number; gira?: number }> = ({ x, y, s = 1, p, verde, uma = 0, gira = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${gira})`}>
    <circle r={272} fill="none" stroke={L} strokeWidth={2.5} strokeDasharray="4 10" opacity={0.7 * Math.min(1, p * 2)} />
    {FATIAS.map(([f, d], i) => {
      const k = Math.min(1, Math.max(0, p * 1.9 - i * 0.075)); if (k <= 0.01) return null;
      const g = Math.min(1, Math.max(0, verde * 1.7 - i * 0.06)); const ap = uma > 0 && i !== 6 ? 1 - 0.7 * uma : 1;
      return <g key={i} opacity={ap}><path d={setor(d * k, i)} fill={g > 0 ? aa(0.12 + 0.78 * g) : "rgba(12,12,12,0.95)"} stroke={g > 0.5 ? "#050505" : NOIR.branco} strokeWidth={4} strokeLinejoin="round" /><path d={setor(f * k, i)} fill={NOIR.branco} stroke="#050505" strokeWidth={3} strokeLinejoin="round" /></g>;
    })}
  </g>
);
/** Folha de tabela em linha fina. */
export const Tabela: React.FC<{ x: number; y: number; w?: number; h?: number; p?: number; rot?: number; cheia?: number }> = ({ x, y, w = 440, h = 460, p = 1, rot = 0, cheia = 1 }) => p <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={Math.min(1, p * 1.4)}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={8} fill="rgba(10,10,10,0.97)" stroke={NOIR.branco} strokeWidth={4.5} />
    {[1, 2, 3].map((i) => <line key={`c${i}`} x1={-w / 2 + (i * w) / 4} x2={-w / 2 + (i * w) / 4} y1={-h / 2} y2={h / 2} stroke={L} strokeWidth={2.5} opacity={0.6} />)}
    {Array.from({ length: 8 }, (_, l) => <g key={l}><line x1={-w / 2} x2={w / 2} y1={-h / 2 + ((l + 1) * h) / 9} y2={-h / 2 + ((l + 1) * h) / 9} stroke={L} strokeWidth={l === 0 ? 4 : 2} opacity={0.6} />
      {[0, 1, 2, 3].map((k) => <line key={k} x1={-w / 2 + (k * w) / 4 + 16} x2={-w / 2 + (k * w) / 4 + 16 + (24 + ((l * 37 + k * 53) % 48)) * (w / 440) * cheia} y1={-h / 2 + ((l + 1.5) * h) / 9} y2={-h / 2 + ((l + 1.5) * h) / 9} stroke={L} strokeWidth={7} strokeLinecap="round" />)}</g>)}
  </g>
);
/** Lamparina (a enfermeira ficou conhecida pela lâmpada). */
const Lamparina: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><Halo x={0} y={0} r={120 + 6 * Math.sin(t * 7)} p={0.6} /><path d="M-20 -26 H20 L26 26 H-26 Z M-13 -26 q13 -30 26 0" fill="rgba(8,8,8,0.9)" stroke={NOIR.branco} strokeWidth={5} strokeLinejoin="round" /><path d={`M0 14 q-13 -13 0 -${30 + 3 * Math.sin(t * 9)} q13 17 0 30 Z`} fill={NOIR.branco} /></g>
);
const Coroa: React.FC<{ x: number; y: number; p: number }> = ({ x, y, p }) => p <= 0.01 ? null : (
  <g transform={`translate(${x} ${y})`} opacity={p}><Halo x={0} y={0} r={130} p={0.5} /><path d="M-68 40 L-80 -34 L-38 2 L0 -56 L38 2 L80 -34 L68 40 Z" fill="rgba(8,8,8,0.95)" stroke={NOIR.branco} strokeWidth={6} strokeLinejoin="round" pathLength={1} strokeDasharray={`${p} 1.01`} /><line x1={-66} y1={62} x2={66} y2={62} stroke={NOIR.branco} strokeWidth={6} strokeLinecap="round" /></g>
);
/** Régua de preços: parecidos em branco, o do proprietário na ponta. */
export const Regua: React.FC<{ y: number; p: number; par: number; dele: number; verde?: number; anda?: number }> = ({ y, p, par, dele, verde = 0, anda = 0 }) => {
  const x0 = 130, W = 820; const cor = verde > 0.5 ? A.hex : NOIR.vermelho; const xd = x0 + W * (0.9 - 0.27 * anda);
  const casa = (x: number, k: number, c: string, s = 1) => <g transform={`translate(${x} ${y - 62}) scale(${s * k})`} opacity={k}><path d="M-30 34 V-6 L0 -34 L30 -6 V34 Z" fill="rgba(8,8,8,0.96)" stroke={c} strokeWidth={5.5} strokeLinejoin="round" /><line y1={36} y2={58} stroke={c} strokeWidth={5} /></g>;
  return (
    <g>
      <line x1={x0} x2={x0 + W * p} y1={y} y2={y} stroke={NOIR.branco} strokeWidth={7} strokeLinecap="round" />
      {Array.from({ length: 21 }, (_, i) => { const u = i / 20; return u <= p ? <line key={i} x1={x0 + W * u} x2={x0 + W * u} y1={y} y2={y + (i % 5 === 0 ? 42 : 22)} stroke={NOIR.branco} strokeWidth={i % 5 === 0 ? 6 : 3.5} strokeLinecap="round" /> : null; })}
      {[0.2, 0.3, 0.37, 0.46, 0.55].map((u, i) => { const k = Math.min(1, Math.max(0, par * 1.8 - i * 0.2)); return k > 0.01 ? <g key={i}>{casa(x0 + W * u, k, NOIR.branco)}</g> : null; })}
      {dele > 0.01 ? <g><Halo x={xd} y={y - 66} r={120} p={0.6 * dele} cor={cor} />{casa(xd, dele, cor, 1.45)}</g> : null}
    </g>
  );
};

export const Florence: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const sold = prog(t, c.t_guerra - 0.2, 0.4) * (1 - prog(t, c.t_relatorios - 0.6, 0.4));
  const pilha = prog(t, c.t_relatorios - 0.3, 0.3) * (1 - prog(t, c.p_roda - 0.9, 0.5));
  const h1 = 1 - prog(t, c.t_guerra - 0.5, 0.4);
  const troca = prog(t, c.h_desenho - 0.35, 0.5, ease.inOut);
  const roda = prog(t, c.p_roda - 0.5, 0.9, ease.out) * (1 - prog(t, c.a_proprietario - 0.6, 0.4));
  const verde = prog(t, c.p_maior - 0.2, 0.9);
  const uma = prog(t, c.p_fatia - 0.1, 0.35) * (1 - prog(t, c.p_maior - 0.4, 0.35));
  const rainha = prog(t, c.p_rainha - 0.5, 0.5, ease.inOut);
  const par = prog(t, c.v_numeros - 0.4, 0.5, ease.inOut);
  const met = prog(t, c.a_proprietario - 0.35, 0.45);
  const ve = prog(t, c.d_sozinho - 0.4, 0.5);
  const muda = prog(t, c.d_conversa - 0.3, 0.6, ease.inOut);
  const enf = 1 - prog(t, c.v_numeros - 0.5, 0.35);
  const xEnf = 230;
  const rx = 640 + 0 * rainha + 130 * par, ry = 720 + 70 * rainha - 30 * par, rs = 1 - 0.22 * rainha + 0.0 * par;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[
        { t: 0, s: 1.06, y: 10 },
        { t: c.h_tabela, s: 1.0, y: 0, e: ease.inOut },
        { t: c.h_desenho + 0.4, s: 1.04, e: ease.inOut },
        { t: c.t_doenca, s: 1.0, e: ease.inOut },
        { t: c.t_tabelas, s: 1.05, y: 10, e: ease.inOut },
        { t: c.p_roda, s: 1.0, y: 0, e: ease.inOut },
        { t: c.p_evitar, s: 1.04, y: 10, e: ease.inOut },
        { t: c.p_rainha, s: 1.0, y: 0, e: ease.inOut },
        { t: c.v_enxergava, s: 1.03, e: ease.inOut },
        { t: c.a_proprietario, s: 1.0, e: ease.inOut },
        { t: c.a_marque, s: 1.03, y: -6, e: ease.inOut },
        { t: c.d_conversa, s: 1.0, y: 0, e: ease.inOut },
      ]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <Holofote x={540} chao={CHAO} w={820} p={0.5} cor={muda > 0.5 ? A.hex : "#FFFFFF"} />
          <line x1={-600} y1={CHAO} x2={1680} y2={CHAO} stroke="rgba(244,244,242,0.3)" strokeWidth={2} strokeDasharray="3 9" />
          {/* gancho: a tabela vira desenho */}
          {h1 > 0.01 ? <g opacity={h1}><g opacity={1 - troca} transform={`translate(${650 * troca * 0.05} 0)`}><Tabela x={690} y={760} w={520} h={560} p={prog(t, -0.4, 0.4)} cheia={prog(t, -0.3, 1.6)} /></g><Roda x={690} y={760} p={prog(t, c.h_desenho - 0.25, 0.7, ease.out)} verde={prog(t, c.h_desenho - 0.05, 0.7)} /></g> : null}
          {/* soldados: doença × ferimento (proporção ilustrativa) */}
          {sold > 0.01 ? (
            <g opacity={sold}>
              {Array.from({ length: 12 }, (_, i) => <Figura key={`d${i}`} t={t} x={170 + (i % 4) * 118} y={730 + Math.floor(i / 4) * 170} s={0.5} pose="pe" tom={t > c.t_doenca - 0.2 + i * 0.03 ? "luz" : "apagado"} p={prog(t, c.t_guerra - 0.1 + i * 0.03, 0.3)} />)}
              {Array.from({ length: 3 }, (_, i) => <Figura key={`f${i}`} t={t} x={880} y={730 + i * 170} s={0.5} pose="pe" tom={t > c.t_ferimento - 0.2 + i * 0.05 ? "cinza" : "apagado"} p={prog(t, c.t_guerra + 0.2 + i * 0.05, 0.3)} />)}
              <line x1={700} x2={700} y1={600} y2={1080} stroke={L} strokeWidth={3} strokeDasharray="6 12" />
            </g>
          ) : null}
          {/* a pilha de tabelas cobre tudo e recolhe para o centro da roda */}
          {pilha > 0.01 ? Array.from({ length: 9 }, (_, i) => {
            const k = prog(t, c.t_relatorios - 0.3 + i * 0.27, 0.25, ease.out); const jx = [0, -150, 160, -60, 190, -190, 90, -110, 20][i], jy = [0, 60, -50, -110, 90, -40, 120, 110, -10][i], jr = [0, -7, 6, 4, -5, 8, -3, 5, -2][i];
            const rec = prog(t, c.p_roda - 0.95, 0.5, ease.inOut);
            return <g key={i} transform={`translate(${(640 - 640) * rec} 0)`} opacity={1 - rec}><Tabela x={650 + jx * (1 - rec)} y={760 + jy * (1 - rec) - 60 * (1 - k)} w={440 * (1 - 0.5 * rec)} h={460 * (1 - 0.5 * rec)} rot={jr} p={k} /></g>;
          }) : null}
          {/* a roda */}
          {roda > 0.01 ? <g opacity={Math.min(1, roda * 2)}><Halo x={rx} y={ry} r={420} p={0.4 * verde} cor={A.hex} /><Roda x={rx} y={ry} s={rs} p={roda} verde={verde} uma={uma} gira={3 * Math.sin(t * 0.5)} /></g> : null}
          <Coroa x={640} y={545} p={rainha * (1 - par)} />
          {/* os mesmos números: tabela e roda lado a lado */}
          {par > 0.01 && met < 0.99 ? <g opacity={par * (1 - met)}><g opacity={1 - 0.45 * prog(t, c.v_enxergava - 0.4, 0.4)}><Tabela x={280} y={760} w={330} h={400} p={1} /></g>{[-16, 16].map((d) => <line key={d} x1={482} x2={536} y1={760 + d} y2={760 + d} stroke={NOIR.branco} strokeWidth={10} strokeLinecap="round" />)}
            {[0, 1, 2, 3, 4].map((i) => <Figura key={i} t={t + i} x={250 + i * 145} y={CHAO} s={0.42} pose={t > c.v_enxergava - 0.2 + i * 0.05 ? "comemorando" : "pe"} tom="luz" p={prog(t, c.v_enxergava - 1.4 + i * 0.08, 0.3)} />)}</g> : null}
          {/* Florence com a lamparina */}
          {enf > 0.01 && sold < 0.5 ? <g opacity={enf * (1 - sold * 2)}><Figura t={t} x={xEnf} y={CHAO} s={1.05} pose="apontando" tom="luz" /><path d={`M${xEnf - 40} ${CHAO - 322} q40 -26 80 0 l-8 26 h-64 Z`} fill="#050505" stroke={NOIR.branco} strokeWidth={5} strokeLinejoin="round" /><Lamparina x={xEnf + 108} y={CHAO - 178} t={t} /></g> : null}
          {/* a conversa com o proprietário */}
          {met > 0.01 ? (
            <g opacity={met}>
              <Regua y={790} p={prog(t, c.a_regua - 0.4, 0.8, ease.inOut)} par={prog(t, c.a_parecidos - 0.4, 0.9)} dele={prog(t, c.a_marque - 0.15, 0.35)} verde={muda} anda={0} />
              <Figura t={t} x={250} y={CHAO} s={0.92} pose={t > c.a_regua - 0.4 && t < c.d_sozinho ? "apontando" : "pe"} tom="luz" />
              <Halo x={820} y={CHAO - 150} r={210} p={0.55 * ve} cor={A.hex} />
              <Figura t={t} x={820} y={CHAO} s={0.92} pose={ve > 0.5 ? "apontando" : t > c.a_caro - 0.2 && t < c.a_regua ? "cabisbaixo" : "pe"} tom={ve > 0.5 ? "verde" : "cinza"} flip={ve <= 0.5} />
              <Icone nome="chat" x={540} y={1040} r={62} tom="verde" p={muda} brilho />
            </g>
          ) : null}
        </svg>
        <Pilula t={t} at={c.t_doenca - 0.15} ate={c.t_relatorios - 0.6} x={345} y={1140} texto="DOENÇA" tom="branco" size={36} />
        <Pilula t={t} at={c.t_ferimento - 0.15} ate={c.t_relatorios - 0.6} x={860} y={1140} texto="FERIMENTO" tom="cinza" size={32} />
        <Pilula t={t} at={c.t_tabelas - 0.35} ate={c.p_florence + 0.6} x={650} y={1100} texto="QUEM IA LER?" tom="vermelho" size={36} />
        <Pilula t={t} at={c.p_fatia - 0.05} ate={c.p_maior - 0.45} x={660} y={1100} texto="1 FATIA = 1 MÊS" tom="branco" size={34} />
        <Pilula t={t} at={c.p_evitar - 0.4} ate={c.p_rainha - 0.5} x={660} y={1100} texto="DAVA PARA EVITAR" tom="verde" size={36} />
        <Pilula t={t} at={c.p_rainha - 0.1} ate={c.v_numeros - 0.5} x={660} y={1100} texto="ATÉ A RAINHA" tom="branco" size={36} />
        <Pilula t={t} at={c.a_caro - 0.2} ate={c.a_regua - 0.4} x={540} y={760} texto="“ESTÁ CARO”" tom="vermelho" size={52} />
        <Pilula t={t} at={c.a_parecidos - 0.1} ate={c.cta_quer} x={410} y={655} texto="PARECIDOS" tom="branco" size={30} />
        <Pilula t={t} at={c.a_marque - 0.05} ate={c.d_conversa - 0.35} x={866} y={625} texto="O DELE" tom="vermelho" size={34} />
        <Pilula t={t} at={c.d_conversa - 0.25} ate={c.cta_quer} x={866} y={625} texto="O DELE" tom="verde" size={34} />
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={c.t_guerra - 0.6} linhas={[{ texto: "1858: A TABELA", size: 62 }, { texto: "VIROU DESENHO", cor: "verde", size: 82 }]} top={280} respiro={20} />
      <TituloNoir t={t} at={c.t_guerra - 0.3} ate={c.t_relatorios - 0.6} linhas={[{ texto: "MAIS DOENÇA", size: 80 }, { texto: "DO QUE FERIMENTO", cor: "vermelho", size: 66 }]} top={280} respiro={20} />
      <TituloNoir t={t} at={c.t_relatorios - 0.3} ate={c.p_florence - 0.3} linhas={[{ texto: "QUEM LÊ", size: 66 }, { texto: "TANTA TABELA?", cor: "vermelho", size: 82 }]} top={280} respiro={20} />
      <TituloNoir t={t} at={c.p_florence - 0.1} ate={c.v_numeros - 0.5} linhas={[{ texto: "FLORENCE NIGHTINGALE", size: 54 }, { texto: "DESENHOU A RODA", cor: "verde", size: 72 }]} top={280} respiro={20} />
      <TituloNoir t={t} at={c.v_numeros - 0.25} ate={c.a_proprietario - 0.55} linhas={[{ texto: "OS MESMOS NÚMEROS,", size: 58 }, { texto: "AGORA VISÍVEIS", cor: "verde", size: 78 }]} top={280} respiro={20} />
      <TituloNoir t={t} at={c.a_proprietario - 0.3} ate={c.d_sozinho - 0.45} linhas={[{ texto: "COM O DONO,", size: 62 }, { texto: "DESENHE A RÉGUA", cor: "verde", size: 74 }]} top={280} respiro={20} />
      <TituloNoir t={t} at={c.d_sozinho - 0.2} ate={c.cta_quer - 0.2} linhas={[{ texto: "ELE VÊ SOZINHO", size: 62 }, { texto: "ONDE ESTÁ", cor: "verde", size: 92 }]} top={280} respiro={20} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 1204, textAlign: "center", fontFamily: F.mono, fontWeight: 700, fontSize: 24, letterSpacing: "0.12em", color: NOIR.cinza, opacity: Math.max(luz(t, c.t_doenca, c.t_relatorios - 0.6, 0.3, 0.3), luz(t, c.p_fatia, c.p_rainha - 0.4, 0.3, 0.3), luz(t, c.a_parecidos, c.cta_quer - 0.3, 0.3, 0.3)) }}>PROPORÇÕES ILUSTRATIVAS</div>
    </div>
  );
};
