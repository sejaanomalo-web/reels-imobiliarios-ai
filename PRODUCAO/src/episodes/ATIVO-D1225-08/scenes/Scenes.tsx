import React from "react";
import type { Timeline } from "../../types";
import { F } from "../../../theme";
import {
  A, aa, CamNoir, Figura, Halo, Holofote, Icone, NOIR, Pilula, TituloNoir, ease, luz, prog,
} from "../../../estilos/pictograma";

/**
 * ATIVO-D1225-08 — "O IPTU que vira o ano" (grade 25/12/2026 · 08h · AGORA · Pictograma).
 * Sem corte seco: a folhinha vira de 31/12 para 1/1 e o carnê IPTU 2027 cai na caixa de correio entre o vendedor e o
 * comprador → a linha do tempo 1/JAN · FEV ESCRITURA; o carnê sai no nome do vendedor; a pilha da dívida desliza para o
 * lado do comprador → travelling para o contrato: três linhas acesas (QUEM PAGA, DIVISÃO POR MÊS, COTA ÚNICA).
 * Fontes: anúncios de reajuste do IPTU 2027 (17–21/12/2026); valores e datas variam por cidade.
 */
const CHAO = 1240;
type P = { t: number; tl: Timeline };
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>;
const Chao: React.FC = () => <line x1={-400} y1={CHAO} x2={1480} y2={CHAO} stroke="rgba(244,244,242,0.3)" strokeWidth={2} strokeDasharray="3 9" />;
const L = "rgba(244,244,242,0.75)";

/** Carnê: bloco de folhas com o cabeçalho IPTU 2027 e o nome. */
const Carne: React.FC<{ x: number; y: number; s?: number; nome?: string; cor?: string; p?: number; rot?: number }> = ({ x, y, s = 1, nome, cor = NOIR.branco, p = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={p}>
    {[2, 1, 0].map((i) => <rect key={i} x={-90 + i * 6} y={-60 - i * 6} width={180} height={120} rx={8} fill="rgba(8,8,8,0.95)" stroke={i ? "rgba(244,244,242,0.35)" : cor} strokeWidth={i ? 2 : 4} />)}
    <text x={0} y={-16} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={30} fill={cor}>IPTU 2027</text>
    <line x1={-64} y1={8} x2={64} y2={8} stroke="rgba(244,244,242,0.4)" strokeWidth={3} />
    {nome ? <text x={0} y={44} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={24} fill={cor}>{nome}</text> : <line x1={-64} y1={36} x2={30} y2={36} stroke="rgba(244,244,242,0.4)" strokeWidth={3} />}
  </g>
);

/* ------------------------------------------------------------ 1 · o carnê e a virada do ano ------------------------------------------------------------ */
export const Virada: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = 1 - prog(t, c.v_quem - 0.8, 0.5);
  if (on <= 0.001) return null;
  const cena = luz(t, 0.05, 99, 0.6);
  const cai = prog(t, c.h_iptu - 0.1, 0.7, ease.out);
  const vira = prog(t, c.h_janeiro - 0.25, 0.5, ease.inOut);
  const colo = prog(t, c.h_colo - 0.1, 0.5);
  const linha = prog(t, c.p_fevereiro - 0.3, 0.6, ease.out);
  const nome = prog(t, c.p_vendedor - 0.15, 0.4);
  const divida = prog(t, c.p_divida - 0.2, 0.5, ease.out);
  const desliza = prog(t, c.p_comprador - 0.4, 0.9, ease.inOut);
  // o carnê balança entre os dois no "colo errado"; depois fica no vendedor
  const balanco = colo * (1 - linha) * Math.sin(t * 5) * 90;
  const cx = 540 + balanco - 240 * nome;
  const cy = 560 + 400 * cai;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.004} keys={[{ t: 0, s: 1.08, y: 40 }, { t: c.h_iptu, s: 1.0, e: ease.out }, { t: c.t_semana, s: 1.03, y: -10, e: ease.inOut }, { t: c.p_fevereiro, s: 1.0, e: ease.inOut }]}>
        <Svg>
          <Chao />
          <Holofote x={540} chao={CHAO} w={900} p={0.7 * cena} />
          {/* a folhinha: 31 DEZ vira 1 JAN */}
          <g transform="translate(540 700)" opacity={cena * (1 - linha)}>
            <rect x={-110} y={-120} width={220} height={220} rx={14} fill="rgba(8,8,8,0.95)" stroke={vira > 0.5 ? A.hex : L} strokeWidth={vira > 0.5 ? 5 : 4} style={{ filter: vira > 0.5 ? `drop-shadow(0 0 14px ${aa(0.55)})` : undefined }} />
            <rect x={-110} y={-120} width={220} height={56} rx={14} fill={vira > 0.5 ? aa(0.22) : "rgba(244,244,242,0.12)"} />
            <g transform={`scale(1 ${Math.abs(1 - 2 * vira)})`}>
              <text x={0} y={-80} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={30} fill={vira > 0.5 ? A.hex : NOIR.branco}>{vira > 0.5 ? "JAN · 2027" : "DEZ · 2026"}</text>
              <text x={0} y={58} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={110} fill={vira > 0.5 ? A.hex : NOIR.branco}>{vira > 0.5 ? "1" : "31"}</text>
            </g>
          </g>
          {/* a caixa de correio */}
          <g opacity={cena * (1 - linha)}>
            <rect x={470} y={1000} width={140} height={90} rx={16} fill="rgba(8,8,8,0.95)" stroke={L} strokeWidth={4} />
            <line x1={540} y1={1090} x2={540} y2={CHAO} stroke={L} strokeWidth={6} />
            <line x1={490} y1={1030} x2={590} y2={1030} stroke="rgba(244,244,242,0.5)" strokeWidth={4} />
          </g>
          {/* a linha do tempo: 1/JAN → FEV, ESCRITURA */}
          <g opacity={linha}>
            <line x1={160} y1={720} x2={160 + 760 * linha} y2={720} stroke={NOIR.branco} strokeWidth={5} />
            <circle cx={200} cy={720} r={16} fill={A.hex} />
            <text x={200} y={680} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={30} fill={A.hex}>1/JAN</text>
            <text x={200} y={782} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={26} fill={NOIR.branco}>DONO NO CADASTRO</text>
            <circle cx={820} cy={720} r={16} fill={NOIR.branco} opacity={prog(t, c.p_fevereiro - 0.1, 0.3)} />
            <text x={820} y={680} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={30} fill={NOIR.branco} opacity={prog(t, c.p_fevereiro - 0.1, 0.3)}>FEV</text>
            <text x={820} y={782} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={26} fill={NOIR.branco} opacity={prog(t, c.p_fevereiro, 0.3)}>ESCRITURA</text>
          </g>
          {/* o carnê */}
          <Carne x={cx} y={cy} s={0.9} rot={balanco * 0.08} nome={nome > 0.5 ? "VENDEDOR" : undefined} cor={colo > 0.5 && linha < 0.5 ? NOIR.vermelho : NOIR.branco} p={cai} />
          {/* a pilha da dívida desliza para o comprador */}
          <g transform={`translate(${420 * desliza} 0)`} opacity={divida}>
            {[0, 1, 2, 3].map((i) => <rect key={i} x={280} y={1170 - i * 22} width={130} height={18} rx={4} fill="rgba(8,8,8,0.95)" stroke={desliza > 0.5 ? NOIR.vermelho : NOIR.branco} strokeWidth={3} />)}
            <text x={345} y={1090} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={26} fill={desliza > 0.5 ? NOIR.vermelho : NOIR.branco}>DÍVIDA</text>
          </g>
          <Figura t={t} x={170} y={CHAO} s={0.6} pose={nome > 0.5 ? "cabisbaixo" : "pe"} tom="luz" p={cena} />
          <Figura t={t} x={910} y={CHAO} s={0.6} pose={desliza > 0.5 ? "cabisbaixo" : colo > 0.5 ? "bracosAbertos" : "pe"} tom="luz" item={colo > 0.5 ? undefined : "pasta"} flip p={cena} />
          <text x={170} y={CHAO + 50} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={26} fill={NOIR.cinza} opacity={cena}>VENDEDOR</text>
          <text x={910} y={CHAO + 50} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={26} fill={NOIR.cinza} opacity={cena}>COMPRADOR</text>
        </Svg>
        <Pilula t={t} at={c.t_reajuste - 0.1} ate={c.t_dono - 0.3} x={540} y={1150} texto="REAJUSTE ANUNCIADO · VARIA POR CIDADE" tom="branco" size={26} />
        <Pilula t={t} at={c.t_dono - 0.1} ate={c.p_fevereiro - 0.4} x={540} y={1150} texto="QUEM É O DONO EM 1º DE JANEIRO?" tom="verde" size={28} cheia />
      </CamNoir>
      <TituloNoir t={t} at={0.05} ate={c.t_semana - 0.3} linhas={[{ texto: "O IPTU DE 2027", size: 64 }, { texto: "NO COLO ERRADO", cor: "vermelho", size: 84 }]} top={290} />
      <TituloNoir t={t} at={c.t_semana - 0.15} ate={c.p_fevereiro - 0.4} linhas={[{ texto: "NA MAIORIA DAS CIDADES", size: 54 }, { texto: "VALE 1º DE JANEIRO", cor: "verde", size: 76 }]} top={290} />
      <TituloNoir t={t} at={c.p_fevereiro - 0.25} ate={c.v_quem - 0.8} linhas={[{ texto: "ESCRITURA EM FEVEREIRO", size: 56 }, { texto: "A DÍVIDA SEGUE O IMÓVEL", cor: "vermelho", size: 64 }]} top={290} />
    </div>
  );
};

/* ------------------------------------------------------------ 2 · o contrato ------------------------------------------------------------ */
const LINHAS = [
  { k: "QUEM PAGA O IPTU 2027", at: "a_paga" },
  { k: "DIVISÃO PELOS MESES", at: "a_divide" },
  { k: "COTA ÚNICA COM DESCONTO?", at: "a_desconto" },
] as const;
export const Contrato: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_quem - 0.8;
  const on = luz(t, ini, c.cta_quer - 0.2, 0.6, 0.45);
  if (on <= 0.001) return null;
  const doc = prog(t, c.a_escreva - 0.3, 0.6, ease.out);
  const pergunta = prog(t, c.v_quem - 0.1, 0.4, ease.out) * (1 - doc);
  const fim = prog(t, c.d_combinacao - 0.3, 0.6);
  const linhas = LINHAS.map((ln) => prog(t, c[ln.at] - 0.15, 0.4));
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} t0={ini} push={0.005} keys={[{ t: ini, s: 1.1, x: 120 }, { t: c.v_quem + 0.3, s: 1.0, e: ease.inOut }, { t: c.a_escreva, s: 1.04, y: -30, e: ease.inOut }, { t: c.d_carne, s: 1.0, e: ease.inOut }]}>
        <Svg>
          <Chao />
          <Holofote x={540} chao={CHAO} w={860} p={0.75} cor={fim > 0.5 ? A.hex : "#FFFFFF"} />
          {fim > 0.01 ? <Halo x={540} y={820} r={360} p={0.26 * fim} cor={A.hex} /> : null}
          {/* a virada: o carnê no meio, a pergunta */}
          <g opacity={pergunta}>
            <Carne x={540} y={820} s={1.1} />
            <text x={540} y={1010} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={90} fill={A.hex} style={{ filter: `drop-shadow(0 0 14px ${aa(0.5)})` }}>?</text>
          </g>
          {/* o contrato */}
          <g opacity={doc}>
            <rect x={130} y={540} width={820} height={480} rx={14} fill="rgba(8,8,8,0.92)" stroke={L} strokeWidth={4} style={{ filter: "drop-shadow(0 0 8px rgba(255,255,255,0.25))" }} />
            <text x={540} y={596} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={28} fill="rgba(244,244,242,0.7)">CONTRATO · CLÁUSULA DO IPTU</text>
            {LINHAS.map((ln, i) => {
              const y = 690 + i * 110;
              const k = linhas[i];
              return (
                <g key={ln.k}>
                  <rect x={160} y={y - 32} width={44} height={44} rx={8} fill={k > 0.5 ? A.hex : "none"} stroke={k > 0.5 ? A.hex : NOIR.cinza} strokeWidth={4} />
                  {k > 0.5 ? <path d={`M${170} ${y - 10} L${180} ${y + 2} L${196} ${y - 20}`} fill="none" stroke={A.ink} strokeWidth={6} strokeLinecap="round" /> : null}
                  <text x={228} y={y + 2} fontFamily={F.sans} fontWeight={800} fontSize={34} fill={k > 0.5 ? A.hex : NOIR.cinza}>{ln.k}</text>
                </g>
              );
            })}
            <line x1={600} y1={970} x2={900} y2={970} stroke="rgba(244,244,242,0.5)" strokeWidth={3} />
            <Icone nome="check" x={750} y={940} r={22} tom="verde" p={fim} />
          </g>
          <Figura t={t} x={200} y={CHAO} s={0.6} pose={doc > 0.5 ? "apontando" : "pe"} tom={fim > 0.5 ? "verde" : "luz"} p={prog(t, ini + 0.2, 0.5)} />
          <Figura t={t} x={880} y={CHAO} s={0.6} pose={fim > 0.5 ? "comemorando" : "pe"} tom="luz" flip p={prog(t, ini + 0.3, 0.5)} />
          <Icone nome="calendario" x={540} y={1150} r={40} tom={fim > 0.5 ? "verde" : "cinza"} p={prog(t, c.d_carne - 0.2, 0.4)} />
        </Svg>
        <Pilula t={t} at={c.d_janeiro - 0.05} ate={c.cta_quer - 0.3} x={540} y={1090} texto="COMBINADO ANTES" tom="verde" size={28} cheia />
      </CamNoir>
      <TituloNoir t={t} at={ini + 0.2} ate={c.a_escreva - 0.4} linhas={[{ texto: "QUEM PAGA?", cor: "verde", size: 84 }, { texto: "ANTES DA ESCRITURA", size: 64 }]} top={290} />
      <TituloNoir t={t} at={c.a_escreva - 0.25} ate={c.d_carne - 0.4} linhas={[{ texto: "ESCREVA", size: 60 }, { texto: "NO CONTRATO", cor: "verde", size: 80 }]} top={290} />
      <TituloNoir t={t} at={c.d_carne - 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "O CARNÊ CHEGA EM JANEIRO", size: 54 }, { texto: "A COMBINAÇÃO, ANTES", cor: "verde", size: 70 }]} top={290} />
    </div>
  );
};
