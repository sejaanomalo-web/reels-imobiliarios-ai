import React from "react";
import type { Timeline } from "../../types";
import { A, CamNoir, Figura, Halo, Holofote, IconeTraco, NOIR, Pilula, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0105-15 — "O gorila no exame" (grade 05/01/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * O exame com o gorila no canto → 24 radiologistas, 20 apagam → o nódulo e o gorila em proporção de área → o facho estreito numa coisa só →
 * a visita: a lupa na rachadura, sol e quarto apagados → segunda volta com a pergunta → o gorila estava na sala.
 * Fonte: Drew, Võ e Wolfe, Psychological Science (2013). Exame, gorila e visita em desenho próprio, ilustrativo.
 */
const CHAO = 1190;
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const L = "rgba(244,244,242,0.6)";
/** Gorila de frente, em linha (caixa ~200×210, origem no centro). */
export const Gorila: React.FC<{ x: number; y: number; s?: number; cor?: string; o?: number; cheio?: number; w?: number }> = ({ x, y, s = 1, cor = NOIR.branco, o = 1, cheio = 0, w = 6 }) => o < 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} stroke={cor} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" fill={FUNDO}>
    <path d="M-34 -62 C-78 -58 -100 -24 -102 22 L-104 84 C-104 102 -74 104 -70 86 L-58 40 L-52 100 H-10 L0 62 L10 100 H52 L58 40 L70 86 C74 104 104 102 104 84 L102 22 C100 -24 78 -58 34 -62 Z" />
    <path d="M-40 -58 C-44 -92 -22 -112 0 -112 C22 -112 44 -92 40 -58 C36 -34 18 -26 0 -26 C-18 -26 -36 -34 -40 -58 Z" />
    {cheio > 0.01 ? <g fill={cor} stroke="none" opacity={cheio}><path d="M-34 -62 C-78 -58 -100 -24 -102 22 L-104 84 C-104 102 -74 104 -70 86 L-58 40 L-52 100 H-10 L0 62 L10 100 H52 L58 40 L70 86 C74 104 104 102 104 84 L102 22 C100 -24 78 -58 34 -62 Z" /><path d="M-40 -58 C-44 -92 -22 -112 0 -112 C22 -112 44 -92 40 -58 C36 -34 18 -26 0 -26 C-18 -26 -36 -34 -40 -58 Z" /></g> : null}
    <g stroke={cheio > 0.5 ? "#01290B" : cor} strokeWidth={w * 0.8} fill="none"><path d="M-27 -72 Q-13 -82 0 -73 Q13 -82 27 -72" /><circle cx={-12} cy={-63} r={3} fill={cheio > 0.5 ? "#01290B" : cor} /><circle cx={12} cy={-63} r={3} fill={cheio > 0.5 ? "#01290B" : cor} /><path d="M-13 -44 Q0 -37 13 -44 M-36 -6 Q-18 8 0 -4 Q18 8 36 -6" /></g>
  </g>
);
/** Exame: tela com dois pulmões, brônquios e nódulos. `g` = gorila (0 apagado, 1 aceso). */
export const Exame: React.FC<{ x: number; y: number; s?: number; g: number; go?: number; t: number; p?: number; nod?: number }> = ({ x, y, s = 1, g, go = 1, t, p = 1, nod = 1 }) => p < 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={p} strokeLinejoin="round" strokeLinecap="round" fill="none">
    <rect x={-330} y={-270} width={660} height={540} rx={26} fill={FUNDO} stroke={NOIR.branco} strokeWidth={6} />
    <path d="M0 -226 V-150 M0 -150 L-70 -92 M0 -150 L70 -92" stroke={L} strokeWidth={10} />
    {[-1, 1].map((l) => <g key={l} transform={`scale(${l} 1)`}><path d="M46 -196 C104 -248 176 -206 222 -96 C262 0 278 108 268 190 C262 232 214 226 172 196 C124 164 66 176 52 128 C38 78 46 -30 46 -196 Z" stroke={NOIR.branco} strokeWidth={6} fill="rgba(244,244,242,0.05)" />
      <path d="M70 -92 L128 -40 L176 -78 M128 -40 L150 44 L214 78 M150 44 L112 108" stroke={L} strokeWidth={5} /></g>)}
    {nod > 0.01 ? [[-190, -20], [-110, 60], [96, 92], [-212, 118], [92, -120]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={9 + 1.5 * Math.sin(t * 4 + i)} fill={NOIR.branco} opacity={nod * 0.9} />) : null}
    <Gorila x={178} y={18} s={0.56} cor={g > 0.5 ? A.hex : NOIR.branco} o={go} cheio={g > 0.5 ? 0.9 : 0} w={7} />
  </g>
);
const Lupa: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = NOIR.branco }) => <g transform={`translate(${x} ${y}) scale(${s})`} stroke={cor} strokeLinecap="round"><circle r={42} fill="rgba(244,244,242,0.09)" strokeWidth={8} /><path d="M30 30 L66 66" strokeWidth={14} /></g>;

export const Exposicao: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  /* "Vinte" (não viram): a segunda ocorrência, com maiúscula */
  const tv = tl.captions.flatMap((k) => (k.seg === "s2" ? k.words : [])).find((w) => w.text === "Vinte")?.start ?? c.t_nodulos + 0.9;
  const e1 = 1 - prog(t, c.t_estudo - 0.3, 0.4);
  const est = prog(t, c.t_estudo - 0.15, 0.45) * (1 - prog(t, c.p_quarenta - 0.6, 0.3));
  const tam = prog(t, c.p_quarenta - 0.45, 0.35) * (1 - prog(t, c.v_falta - 0.4, 0.3));
  const vir = prog(t, c.v_falta - 0.25, 0.35) * (1 - prog(t, c.a_visita - 0.4, 0.3));
  const vis = prog(t, c.a_visita - 0.25, 0.35);
  const acha = prog(t, c.h_gorila - 0.35, 0.35);
  const fecha = prog(t, c.v_demais - 0.4, 0.6, ease.inOut);
  const abre = prog(t, c.a_ouve - 0.3, 0.5), fim = prog(t, c.d_acha - 0.45, 0.5);
  const solOn = prog(t, c.a_sol - 0.15, 0.2) * (1 - prog(t, c.a_sol + 0.35, 0.25)), camaOn = prog(t, c.a_silencio - 0.15, 0.2) * (1 - prog(t, c.a_silencio + 0.45, 0.25));
  const v2 = prog(t, c.a_segunda - 0.3, 0.8, ease.inOut);
  const xf = 420 + 115 * v2;
  const cor = (k: number) => (abre > 0.4 ? A.hex : k > 0.4 ? NOIR.branco : "rgba(244,244,242,0.28)");
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[
        { t: 0, s: 1.07, y: 8 },
        { t: c.h_pulmao, s: 1.0, y: 0, e: ease.inOut },
        { t: c.h_medico, s: 1.04, e: ease.inOut },
        { t: c.t_radiologista, s: 1.0, e: ease.inOut },
        { t: tv + 0.4, s: 1.03, e: ease.inOut },
        { t: c.p_nodulo, s: 1.05, e: ease.inOut },
        { t: c.v_falta, s: 1.0, e: ease.inOut },
        { t: c.v_demais + 0.3, s: 1.05, e: ease.inOut },
        { t: c.a_visita + 0.3, s: 1.0, e: ease.inOut },
        { t: c.a_rachadura, s: 1.03, e: ease.inOut },
        { t: c.a_duas, s: 1.0, e: ease.inOut },
        { t: c.a_ouve, s: 1.03, e: ease.inOut },
        { t: c.d_acha, s: 1.0, e: ease.inOut },
      ]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <Holofote x={540} chao={CHAO} w={820} p={0.45} cor={abre > 0.5 ? A.hex : "#FFFFFF"} />
          {/* 1 · o exame e o gorila */}
          {e1 > 0.01 ? <g opacity={e1}><Halo x={728} y={854} r={300} p={0.6 * acha * (1 - prog(t, c.h_medico - 0.4, 0.4))} cor={A.hex} /><Exame x={540} y={835} s={1.06} t={t} g={t < c.h_medico - 0.3 ? acha : 0} go={acha * (1 - 0.72 * prog(t, c.h_medico - 0.3, 0.3))} nod={prog(t, c.h_medico - 0.3, 0.3)} />
            {t > c.h_medico - 0.5 ? <g opacity={prog(t, c.h_medico - 0.5, 0.3)}><Lupa x={330 + 24 * Math.sin(t * 2)} y={770 + 60 * Math.sin(t * 2.7)} s={1.3} /></g> : null}</g> : null}
          {/* 2 · 24 radiologistas */}
          {est > 0.01 ? (
            <g opacity={est}>
              <Exame x={540} y={690} s={0.62} t={t} g={0} go={0.35} nod={prog(t, c.t_nodulos - 0.3, 0.3)} />
              {t > c.t_nodulos - 0.4 && t < tv - 0.1 ? <Lupa x={430 + 170 * prog(t, c.t_nodulos - 0.3, 1.0, ease.inOut)} y={700} s={0.9} /> : null}
              {Array.from({ length: 24 }, (_, i) => { const x = 180 + (i % 8) * 103, y = 985 + Math.floor(i / 8) * 104; const viu = [3, 10, 13, 20].includes(i); const e0 = prog(t, c.t_radiologista - 0.5 + i * 0.022, 0.15); const ap = viu ? 0 : prog(t, tv - 0.05 + (i % 8) * 0.05, 0.2); const vd = viu && ap === 0 && t > tv + 0.45; return <g key={i} opacity={e0 * (1 - 0.76 * ap)} stroke={vd ? A.hex : NOIR.branco} fill={vd ? A.hex : NOIR.branco}><circle cx={x} cy={y - 34} r={16} stroke="none" /><path d={`M${x - 28} ${y + 40} V${y + 10} Q${x - 28} ${y - 12} ${x} ${y - 12} Q${x + 28} ${y - 12} ${x + 28} ${y + 10} V${y + 40} Z`} stroke="none" /><path d={`M${x} ${y - 10} V${y + 40} M${x - 10} ${y - 12} L${x} ${y + 6} L${x + 10} ${y - 12}`} stroke="#0A0A0A" strokeWidth={4} fill="none" /></g>; })}
            </g>
          ) : null}
          {/* 3 · 48 vezes */}
          {tam > 0.01 ? (
            <g opacity={tam}>
              <Halo x={690} y={840} r={330} p={0.6 * prog(t, c.p_quarenta - 0.2, 0.4)} cor={A.hex} />
              <circle cx={240} cy={880} r={20} fill={NOIR.branco} /><path d="M240 925 V975" stroke={L} strokeWidth={4} /><path d="M330 880 H410" stroke={L} strokeWidth={5} strokeDasharray="4 12" strokeLinecap="round" />
              <Gorila x={690} y={840} s={1.62 * (0.7 + 0.3 * prog(t, c.p_quarenta - 0.3, 0.45, ease.out))} cor={A.hex} cheio={0.9} w={5} />
            </g>
          ) : null}
          {/* 4 · o facho estreito */}
          {vir > 0.01 ? (
            <g opacity={vir}>
              <Exame x={600} y={800} s={1.0} t={t} g={0} go={0.9 - 0.68 * fecha} nod={1} />
              {(() => { const a = 190 - 138 * fecha; return <g><path d={`M195 1010 L${410} ${780 - a} L${410 + 0.1} ${780 + a} Z`} fill={NOIR.branco} opacity={0.12} /><ellipse cx={410 + 60 * (1 - fecha)} cy={780} rx={a * (1 - 0.25 * fecha) + 60 * (1 - fecha)} ry={a} fill="rgba(244,244,242,0.10)" stroke={NOIR.branco} strokeWidth={6} /></g>; })()}
              <Figura t={t} x={170} y={CHAO} s={0.98} pose="apontando" tom="luz" />
            </g>
          ) : null}
          {/* 5 · a visita */}
          {vis > 0.01 ? (
            <g opacity={vis}>
              <path d={`M120 640 H960 V${CHAO} M120 640 V${CHAO}`} fill="none" stroke={NOIR.branco} strokeWidth={6} />
              {/* rachadura na parede, à esquerda */}
              <path d="M205 730 L238 778 L214 818 L252 868 L228 908" fill="none" stroke={NOIR.vermelho} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={`${prog(t, c.a_rachadura - 0.5, 0.5)} 1.01`} opacity={1 - 0.6 * v2} />
              <g opacity={prog(t, c.a_rachadura - 0.4, 0.3) * (1 - prog(t, c.a_segunda - 0.4, 0.3))}><Lupa x={232 + 6 * Math.sin(t * 2.4)} y={818 + 34 * Math.sin(t * 1.9)} s={1.35} /></g>
              {/* janela com sol */}
              <Halo x={545} y={790} r={230} p={0.7 * Math.max(solOn * 0.5, abre)} cor={abre > 0.4 ? A.hex : "#FFFFFF"} />
              <g stroke={cor(solOn)} strokeWidth={7} fill="none" strokeLinecap="round"><rect x={440} y={690} width={210} height={200} rx={6} /><path d="M545 690 V890" strokeWidth={5} /><circle cx={545} cy={790} r={40} fill={FUNDO} />{Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4 + t * 0.3; return <path key={i} d={`M${545 + 54 * Math.cos(a)} ${790 + 54 * Math.sin(a)} L${545 + 74 * Math.cos(a)} ${790 + 74 * Math.sin(a)}`} />; })}</g>
              {/* cama: o quarto em silêncio */}
              <Halo x={815} y={1080} r={220} p={0.6 * Math.max(camaOn * 0.5, abre)} cor={abre > 0.4 ? A.hex : "#FFFFFF"} />
              <g stroke={cor(camaOn)} strokeWidth={7} fill="none" strokeLinejoin="round" strokeLinecap="round"><path d={`M705 ${CHAO} V1010 M705 1130 H925 V${CHAO} M925 1130 Q925 1080 880 1080 H790 V1130 M718 1126 V1088 H782 V1126`} /></g>
              <g transform="translate(850 985) scale(1.9)"><IconeTraco nome="audio" cor={cor(camaOn)} w={3.4} /></g><path d="M812 948 L888 1022" stroke={cor(camaOn)} strokeWidth={8} strokeLinecap="round" />
              {/* o gorila da sala */}
              {fim > 0.01 ? <Gorila x={815} y={800} s={0.95 * (0.7 + 0.3 * fim)} cor={A.hex} o={fim} cheio={0.9} w={5} /> : null}
              <g transform={v2 < 0.03 ? `translate(${2 * xf} 0) scale(-1 1)` : undefined}><Figura t={t} x={xf} y={CHAO} s={1.08} pose={v2 > 0.05 && v2 < 0.95 ? "andando" : fim > 0.5 ? "bracosAbertos" : t > c.a_rachadura - 0.4 && v2 < 0.05 ? "apontando" : "pe"} tom={abre > 0.5 ? "verde" : "luz"} /></g>
            </g>
          ) : null}
        </svg>
        <Pilula t={t} at={c.t_radiologista - 0.2} ate={c.t_nodulos - 0.5} x={540} y={893} texto="24 RADIOLOGISTAS" tom="branco" size={38} />
        <Pilula t={t} at={c.t_nodulos - 0.15} ate={tv - 0.45} x={540} y={893} texto="PROCURANDO NÓDULOS" tom="branco" size={38} />
        <Pilula t={t} at={tv - 0.05} ate={c.p_quarenta - 0.75} x={540} y={893} texto="20 NÃO VIRAM" tom="vermelho" size={42} />
        <Pilula t={t} at={c.p_nodulo - 0.25} ate={c.v_falta - 0.65} x={240} y={1010} texto="NÓDULO" tom="branco" size={36} />
        <Pilula t={t} at={c.p_quarenta - 0.1} ate={c.v_falta - 0.65} x={690} y={1070} texto="GORILA" tom="verde" size={38} />
        <Pilula t={t} at={c.v_demais - 0.2} ate={c.a_visita - 0.6} x={600} y={1130} texto="UMA COISA SÓ" tom="vermelho" size={40} />
        <Pilula t={t} at={c.a_rachadura - 0.1} ate={c.a_duas - 0.4} x={262} y={690} texto="RACHADURA" tom="vermelho" size={32} />
        <Pilula t={t} at={c.a_sol - 0.15} ate={c.a_duas - 0.4} x={545} y={935} texto="SOL" tom="cinza" size={34} />
        <Pilula t={t} at={c.a_silencio - 0.15} ate={c.a_duas - 0.4} x={815} y={905} texto="SILÊNCIO" tom="cinza" size={34} />
        <Pilula t={t} at={c.a_primeira - 0.2} ate={c.a_segunda - 0.5} x={590} y={965} texto="ELE OLHA" tom="branco" size={42} />
        <Pilula t={t} at={c.a_ouve - 0.3} ate={c.d_acha - 0.6} x={540} y={590} texto="“O QUE VOCÊ OUVE AQUI?”" tom="verde" size={42} cheia />
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={c.h_medico - 0.45} linhas={[{ texto: "UM GORILA", cor: "verde", size: 100 }, { texto: "NO EXAME", size: 84 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.h_medico - 0.2} ate={c.t_estudo - 0.35} linhas={[{ texto: "QUASE NENHUM", size: 80 }, { texto: "MÉDICO VIU", cor: "vermelho", size: 92 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.t_estudo - 0.1} ate={c.p_quarenta - 0.75} linhas={[{ texto: "ESTUDO DE 2013", size: 80 }]} top={300} respiro={20} />
      <TituloNoir t={t} at={c.p_quarenta - 0.45} ate={c.v_falta - 0.65} linhas={[{ texto: "48 VEZES", cor: "verde", size: 104 }, { texto: "O TAMANHO DO NÓDULO", size: 60 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.v_falta - 0.3} ate={c.a_visita - 0.6} linhas={[{ texto: "ATENÇÃO DEMAIS", size: 76 }, { texto: "NUMA COISA SÓ", cor: "vermelho", size: 82 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_visita - 0.2} ate={c.a_duas - 0.5} linhas={[{ texto: "NA VISITA", size: 84 }, { texto: "É IGUAL", cor: "vermelho", size: 92 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_duas - 0.25} ate={c.a_primeira - 0.45} linhas={[{ texto: "DÊ DUAS", size: 84 }, { texto: "VOLTAS", cor: "verde", size: 104 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_primeira - 0.2} ate={c.a_segunda - 0.45} linhas={[{ texto: "1ª VOLTA", cor: "verde", size: 100 }, { texto: "DEIXE OLHAR", size: 76 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_segunda - 0.2} ate={c.d_procura - 0.45} linhas={[{ texto: "2ª VOLTA", cor: "verde", size: 100 }, { texto: "UMA PERGUNTA SÓ", size: 70 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.d_procura - 0.2} ate={c.cta_quer - 0.2} linhas={[{ texto: "QUEM PROCURA UMA,", size: 68 }, { texto: "ACHA UMA", cor: "verde", size: 100 }]} top={270} respiro={20} />
    </div>
  );
};
