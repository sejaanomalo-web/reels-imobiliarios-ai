import React from "react";
import type { Timeline } from "../../types";
import { A, CamNoir, Figura, Halo, Holofote, IconeTraco, NOIR, Pilula, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0107-15 — "O confeito marrom" (grade 07/01/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Camarim com a tigela e um confeito proibido → a linha escondida no meio do contrato → o vocalista explica: tigela errada, palco conferido →
 * era um teste de leitura → a mensagem da visita que termina com um pedido pequeno → respondeu ou ligue → entregue não é lida.
 * Fontes: Wikipedia (Van Halen, Contract riders) e Snopes. Sem marca nem nome na tela; placa de carro fictícia.
 */
const CHAO = 1190;
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const L = "rgba(244,244,242,0.6)";
const F0 = { fontFamily: "Manrope", fontWeight: 800 } as const;
const POS: [number, number][] = [[-118, -8], [-72, -14], [-24, -10], [24, -16], [72, -10], [118, -8], [-94, -44], [-46, -50], [2, -48], [50, -52], [98, -44], [-66, -80], [-18, -88], [30, -86], [74, -78], [-34, -118], [12, -122]];
/** Tigela de confeitos; `mau` 0→1 pinta o confeito proibido. */
export const Tigela: React.FC<{ x: number; y: number; s?: number; mau: number; o?: number }> = ({ x, y, s = 1, mau, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>{POS.map(([a, b], i) => { const m = i === 9; return <circle key={i} cx={a} cy={b} r={26} fill={m && mau > 0.5 ? NOIR.vermelho : i % 3 === 0 ? NOIR.branco : i % 3 === 1 ? "#B9BBC0" : "#8A8D94"} stroke="#0B0B0C" strokeWidth={4} />; })}
    <path d="M-176 -6 H176 C168 92 96 132 0 132 C-96 132 -168 92 -176 -6 Z" fill={FUNDO} stroke={NOIR.branco} strokeWidth={8} strokeLinejoin="round" />{mau > 0.02 ? <circle cx={50} cy={-52} r={46 + 5 * mau} fill="none" stroke={NOIR.vermelho} strokeWidth={8} opacity={mau} /> : null}</g>
);
const Espelho: React.FC<{ t: number }> = ({ t }) => <g stroke={NOIR.branco} fill="none" strokeWidth={6}><rect x={300} y={520} width={480} height={360} rx={22} />{[...Array(5)].flatMap((_, i) => [[340 + i * 100, 520], [340 + i * 100, 880]]).concat([[300, 610], [300, 700], [300, 790], [780, 610], [780, 700], [780, 790]]).map(([x, y], i) => <circle key={i} cx={x} cy={y} r={17} fill={NOIR.branco} opacity={0.72 + 0.28 * Math.abs(Math.sin(t * 2 + i))} stroke="none" />)}</g>;
const Palco: React.FC<{ t: number; ok: number }> = ({ t, ok }) => <g stroke={NOIR.branco} fill="none" strokeWidth={6} strokeLinejoin="round"><path d="M420 1120 V600 H980 V1120 M420 640 H980" />{Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${420 + i * 40} ${i % 2 ? 600 : 640} L${460 + i * 40} ${i % 2 ? 640 : 600}`} strokeWidth={4} />)}<rect x={380} y={1120} width={640} height={64} fill={FUNDO} />{[520, 700, 880].map((x, i) => <g key={x}><path d={`M${x - 28} 662 h56 l12 50 h-80 Z`} fill={FUNDO} /><path d={`M${x - 36} 716 L${x - 96} 1110 H${x + 96} L${x + 36} 716 Z`} fill={ok > i / 3 ? A.hex : NOIR.branco} stroke="none" opacity={0.1 + 0.04 * Math.sin(t * 3 + i)} /></g>)}</g>;

export const Exposicao: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const e1 = 1 - prog(t, c.t_frescura - 0.6, 0.3);
  const e2 = prog(t, c.t_frescura - 0.45, 0.35) * (1 - prog(t, c.p_vocalista - 0.45, 0.3));
  const e3 = prog(t, c.p_vocalista - 0.35, 0.3) * (1 - prog(t, c.v_doce - 1.15, 0.35));
  const e4 = prog(t, c.v_doce - 1.0, 0.35) * (1 - prog(t, c.a_mensagem - 0.75, 0.3));
  const e5 = prog(t, c.a_mensagem - 0.6, 0.35) * (1 - prog(t, c.d_entregue - 0.85, 0.3));
  const e6 = prog(t, c.d_entregue - 0.7, 0.35);
  const mau = prog(t, c.h_marrom - 0.85, 0.25);
  const acha = prog(t, c.t_contrato + 0.5, 0.5), leu = prog(t, c.v_leu - 1.0, 0.3), lig = prog(t, c.a_ligue - 0.75, 0.3), resp = prog(t, c.a_respondeu - 0.15, 0.25) * (1 - lig), lida = prog(t, c.d_lida - 0.6, 0.3);
  const rola = 900 * (1 - prog(t, c.t_contrato - 0.4, 1.0, ease.inOut));
  const linhas: [string, number][] = [["Endereço", c.a_endereco], ["Horário", c.a_horario], ["Documento", c.a_documento]];
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[
        { t: 0, s: 1.0, y: 0 },
        { t: c.h_tigela, s: 1.03, y: 0, e: ease.inOut },
        { t: c.h_marrom, s: 1.07, y: 0, e: ease.inOut },
        { t: c.t_frescura - 0.4, s: 1.0, y: 0, e: ease.inOut },
        { t: c.t_eletrica, s: 1.04, e: ease.inOut },
        { t: c.p_vocalista, s: 1.0, e: ease.inOut },
        { t: c.p_palco, s: 1.05, e: ease.inOut },
        { t: c.v_doce, s: 1.0, e: ease.inOut },
        { t: c.v_leu, s: 1.05, e: ease.inOut },
        { t: c.a_endereco, s: 1.0, e: ease.inOut },
        { t: c.a_pedido, s: 1.03, e: ease.inOut },
        { t: c.a_ligue, s: 1.0, e: ease.inOut },
        { t: c.d_lida, s: 1.04, e: ease.inOut },
      ]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · o camarim */}
          {e1 > 0.01 ? (
            <g opacity={e1} transform="translate(54 98) scale(0.9)"><Halo x={540} y={760} r={360} p={0.55} /><Espelho t={t} />
              <path d="M200 1096 H880 M250 1096 V1190 M830 1096 V1190" stroke={NOIR.branco} strokeWidth={8} strokeLinecap="round" />
              <Tigela x={540} y={960} s={1.0} mau={mau} />
              <Figura t={t} x={150} y={CHAO} s={1.08} pose={t > c.h_marrom - 0.4 ? "apontando" : "pe"} tom="luz" /><Figura t={t} x={930} y={CHAO} s={1.08} pose="pe" tom="luz" flip /></g>
          ) : null}
          {/* 2 · a linha no meio do contrato */}
          {e2 > 0.01 ? (
            <g opacity={e2} transform="translate(54 88) scale(0.9)"><Halo x={540} y={820} r={380} p={0.4} />
              <defs><clipPath id="ctr"><rect x={250} y={486} width={580} height={700} rx={14} /></clipPath></defs>
              <rect x={246} y={482} width={588} height={708} rx={18} fill={FUNDO} stroke={NOIR.branco} strokeWidth={7} />
              <g clipPath="url(#ctr)"><g transform={`translate(0 ${-rola % 900})`}>{Array.from({ length: 44 }, (_, i) => { const y = 530 + i * 46; const m = i === 7; return m ? null : <path key={i} d={`M300 ${y} h${[470, 430, 480, 360][i % 4]}`} stroke={NOIR.branco} strokeWidth={13} strokeLinecap="round" opacity={0.34 - 0.16 * acha} />; })}</g>
                <g opacity={acha}><rect x={274} y={820} width={532} height={66} rx={14} fill={FUNDO} stroke={NOIR.vermelho} strokeWidth={7} /><circle cx={318} cy={853} r={17} fill={NOIR.vermelho} /><path d="M356 853 H768" stroke={NOIR.vermelho} strokeWidth={13} strokeLinecap="round" /></g></g></g>
          ) : null}
          {/* 3 · o vocalista e o palco */}
          {e3 > 0.01 ? (
            <g opacity={e3}><Holofote x={210} chao={CHAO} w={380} p={0.5} />
              <g opacity={0.35 + 0.65 * prog(t, c.p_palco - 1.0, 0.4)}><Palco t={t} ok={prog(t, c.p_palco - 0.2, 0.9)} /></g>
              {t < c.p_palco - 0.7 ? <g opacity={prog(t, c.p_tigela - 0.7, 0.3) * (1 - prog(t, c.p_palco - 1.0, 0.25))}><circle cx={700} cy={850} r={235} fill={FUNDO} stroke={L} strokeWidth={5} /><Tigela x={700} y={880} s={0.95} mau={prog(t, c.p_tigela - 0.7, 0.3)} /></g> : null}
              <Figura t={t} x={210} y={CHAO} s={1.2} pose={t > c.p_palco - 0.9 ? "apontando" : "bracosAbertos"} tom="luz" /></g>
          ) : null}
          {/* 4 · não era o doce */}
          {e4 > 0.01 ? (
            <g opacity={e4}><Halo x={540} y={830} r={360} p={0.7} cor={leu > 0.5 ? A.hex : "#FFFFFF"} />
              <Tigela x={540} y={880} s={1.35} mau={1 - leu} o={1 - leu} />
              {leu > 0.01 ? <g opacity={leu} transform="translate(540 850)"><rect x={-180} y={-250} width={360} height={490} rx={20} fill={FUNDO} stroke={A.hex} strokeWidth={9} />{[-180, -124, -68, -12, 44].map((y, i) => <path key={y} d={`M-130 ${y} h${[260, 220, 250, 200, 240][i]}`} stroke={A.hex} strokeWidth={14} strokeLinecap="round" strokeDasharray={270} strokeDashoffset={270 * (1 - prog(t, c.v_leu - 0.85 + i * 0.1, 0.25))} />)}<circle cx={0} cy={152} r={56} fill={A.hex} opacity={prog(t, c.v_leu - 0.1, 0.2)} /><path d="M-24 152 l17 18 l32 -36" fill="none" stroke="#01290B" strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" opacity={prog(t, c.v_leu - 0.1, 0.2)} /></g> : null}</g>
          ) : null}
          {/* 5 · a mensagem da visita */}
          {e5 > 0.01 ? (
            <g opacity={e5} transform="translate(54 88) scale(0.9)"><Halo x={540} y={830} r={380} p={0.45} cor={A.hex} />
              <g opacity={1 - 0.8 * lig}><rect x={210} y={500} width={660} height={690} rx={54} fill={FUNDO} stroke={NOIR.branco} strokeWidth={8} /><path d="M480 532 H600" stroke={L} strokeWidth={10} strokeLinecap="round" />
                <rect x={256} y={572} width={568} height={388} rx={30} fill="none" stroke={L} strokeWidth={5} />
                {linhas.map(([k, at], i) => { const p = prog(t, at - 0.25, 0.25); return <g key={k} opacity={p}><circle cx={312} cy={628 + i * 78} r={17} fill={NOIR.branco} /><text x={352} y={646 + i * 78} fill={NOIR.branco} {...F0} fontSize={52}>{k}</text></g>; })}
                <g opacity={prog(t, c.a_pedido - 0.25, 0.25)}><rect x={280} y={852} width={520} height={86} rx={20} fill={A.hex} /><text x={540} y={912} textAnchor="middle" fill="#01290B" {...F0} fontSize={50}>{t > c.a_placa - 0.3 ? "Placa do carro?" : "Me responde…"}</text></g>
                {resp > 0.01 ? <g opacity={resp} transform={`translate(660 1062) scale(${0.8 + 0.2 * resp})`}><path d="M-160 -50 H160 q26 0 26 26 V24 q0 26 -26 26 H-160 q-26 0 -26 -26 V-24 q0 -26 26 -26 Z" fill={A.hex} /><text y={18} textAnchor="middle" fill="#01290B" {...F0} fontSize={52}>BRA2E19</text></g> : null}</g>
              {lig > 0.01 ? <g opacity={lig}>{[0, 1, 2].map((i) => { const k = (t * 0.9 + i / 3) % 1; return <circle key={i} cx={540} cy={840} r={110 + 120 * k} fill="none" stroke={A.hex} strokeWidth={7} opacity={(1 - k) * 0.7} />; })}<circle cx={540} cy={840} r={112} fill={A.hex} /><g transform="translate(540 840) scale(4.4)"><IconeTraco nome="telefone" cor="#01290B" w={2.8} /></g></g> : null}</g>
          ) : null}
          {/* 6 · entregue não é lida */}
          {e6 > 0.01 ? (
            <g opacity={e6}><Holofote x={lida > 0.5 ? 770 : 310} chao={CHAO} w={440} p={0.5} cor={lida > 0.5 ? A.hex : "#FFFFFF"} />
              {[0, 1].map((i) => { const x = 310 + i * 460; const v = i === 1; const o = v ? 0.3 + 0.7 * lida : 1 - 0.55 * lida; return <g key={i} opacity={o}><path d={`M${x - 180} 600 h360 q28 0 28 28 v160 q0 28 -28 28 h-150 l-40 46 l-16 -46 h-154 q-28 0 -28 -28 v-160 q0 -28 28 -28 Z`} fill={FUNDO} stroke={v && lida > 0.5 ? A.hex : NOIR.branco} strokeWidth={8} strokeLinejoin="round" />{v ? <g stroke={lida > 0.5 ? A.hex : L} strokeWidth={9} fill="none"><path d={`M${x - 96} 708 Q${x} 620 ${x + 96} 708 Q${x} 796 ${x - 96} 708 Z`} strokeLinejoin="round" /><circle cx={x} cy={708} r={25} fill={lida > 0.5 ? A.hex : "none"} /></g> : <path d={`M${x - 52} 710 l34 36 l70 -80`} fill="none" stroke={NOIR.branco} strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" />}</g>; })}
              <Figura t={t} x={310} y={CHAO} s={1.12} pose="pe" tom={lida > 0.5 ? "apagado" : "luz"} /><Figura t={t} x={770} y={CHAO} s={1.12} pose="celular" tom={lida > 0.5 ? "verde" : "cinza"} flip /></g>
          ) : null}
        </svg>
        <Pilula t={t} at={c.t_palco - 0.2} ate={c.p_vocalista - 0.75} x={300} y={1130} texto="PESO DO PALCO" tom="branco" size={36} />
        <Pilula t={t} at={c.t_eletrica - 0.55} ate={c.p_vocalista - 0.75} x={770} y={1130} texto="PARTE ELÉTRICA" tom="branco" size={36} />
        <Pilula t={t} at={c.p_lido - 0.3} ate={c.p_palco - 1.1} x={700} y={1125} texto="NINGUÉM LEU" tom="vermelho" size={42} />
        <Pilula t={t} at={c.a_ligue - 0.55} ate={c.d_entregue - 1.0} x={540} y={1110} texto="NÃO RESPONDEU?" tom="branco" size={42} />
        <Pilula t={t} at={c.d_entregue - 0.2} ate={c.cta_quer - 0.3} x={310} y={530} texto="ENTREGUE" tom="branco" size={42} />
        <Pilula t={t} at={c.d_lida - 0.35} ate={c.cta_quer - 0.3} x={770} y={530} texto="LIDA" tom="verde" size={42} />
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={c.h_marrom - 1.3} linhas={[{ texto: "A EXIGÊNCIA", size: 80 }, { texto: "DA BANDA", cor: "verde", size: 96 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.h_marrom - 0.95} ate={c.t_frescura - 0.95} linhas={[{ texto: "NENHUM", size: 80 }, { texto: "MARROM", cor: "vermelho", size: 104 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.t_frescura - 0.45} ate={c.t_contrato - 0.7} linhas={[{ texto: "FRESCURA?", size: 100 }]} top={300} respiro={20} />
      <TituloNoir t={t} at={c.t_contrato - 0.35} ate={c.p_vocalista - 0.7} linhas={[{ texto: "NO MEIO", size: 80 }, { texto: "DO CONTRATO", cor: "vermelho", size: 90 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.p_vocalista - 0.3} ate={c.p_tigela - 0.85} linhas={[{ texto: "O VOCALISTA", size: 80 }, { texto: "EXPLICOU", cor: "verde", size: 96 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.p_tigela - 0.5} ate={c.p_palco - 1.15} linhas={[{ texto: "TINHA MARROM?", cor: "vermelho", size: 86 }]} top={300} respiro={20} />
      <TituloNoir t={t} at={c.p_palco - 0.8} ate={c.v_doce - 1.25} linhas={[{ texto: "CONFIRA", size: 80 }, { texto: "O PALCO INTEIRO", cor: "verde", size: 76 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.v_doce - 0.75} ate={c.v_leu - 1.3} linhas={[{ texto: "NÃO ERA O DOCE", size: 82 }]} top={300} respiro={20} />
      <TituloNoir t={t} at={c.v_leu - 0.95} ate={c.a_mensagem - 0.85} linhas={[{ texto: "ERA SABER", size: 80 }, { texto: "QUEM LEU", cor: "verde", size: 104 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_mensagem - 0.4} ate={c.a_pedido - 0.8} linhas={[{ texto: "A MENSAGEM", size: 80 }, { texto: "DA VISITA", cor: "verde", size: 96 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_pedido - 0.45} ate={c.a_respondeu - 0.6} linhas={[{ texto: "TERMINE COM UM", size: 74 }, { texto: "PEDIDO PEQUENO", cor: "verde", size: 78 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_respondeu - 0.25} ate={c.a_ligue - 0.95} linhas={[{ texto: "RESPONDEU?", size: 80 }, { texto: "LEU TUDO", cor: "verde", size: 100 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_ligue - 0.6} ate={c.d_entregue - 1.0} linhas={[{ texto: "LIGUE", cor: "verde", size: 110 }]} top={300} respiro={20} />
      <TituloNoir t={t} at={c.d_entregue - 0.5} ate={c.cta_quer - 0.2} linhas={[{ texto: "ENTREGUE", size: 80 }, { texto: "NÃO É LIDA", cor: "verde", size: 96 }]} top={270} respiro={20} />
    </div>
  );
};
