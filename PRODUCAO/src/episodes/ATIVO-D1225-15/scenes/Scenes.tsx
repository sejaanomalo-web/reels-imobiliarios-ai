import React from "react";
import type { Timeline } from "../../types";
import { F } from "../../../theme";
import {
  A, aa, CamNoir, Celular, Figura, Halo, Holofote, Icone, NOIR, Pilula, TituloNoir, ease, luz, prog, type IconeNome,
} from "../../../estilos/pictograma";

/**
 * ATIVO-D1225-15 — "A capa do filme" (grade 25/12/2026 · 15h · FORA DA BOLHA · Pictograma).
 * Sem corte seco: duas telas com o mesmo cartaz genérico (rolo de filme) → numa a capa vira um coração (romance), na
 * outra uma máscara de riso (comédia) → o mesmo filme, outra primeira imagem → travelling: a mesma casa vai para três
 * celulares; cada um abre numa foto diferente (QUARTOS · QUINTAL / ESCRITÓRIO · LUZ / LOCALIZAÇÃO) → a mesma foto para
 * todos passa direto. Fonte: Netflix TechBlog, "Artwork Personalization at Netflix" (7/12/2017). Sem cartaz real, logo ou rosto.
 */
const CHAO = 1240;
type P = { t: number; tl: Timeline };
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>;
const Chao: React.FC = () => <line x1={-400} y1={CHAO} x2={1480} y2={CHAO} stroke="rgba(244,244,242,0.3)" strokeWidth={2} strokeDasharray="3 9" />;
const L = "rgba(244,244,242,0.75)";

/** Coração e máscara de riso em linha (ícones do episódio). */
const Coracao: React.FC<{ x: number; y: number; r: number; cor: string; p: number }> = ({ x, y, r, cor, p }) => (
  <path transform={`translate(${x} ${y}) scale(${(r / 20) * p})`} d="M0 16 C-22 2 -20 -16 -9 -16 C-4 -16 -1 -12 0 -9 C1 -12 4 -16 9 -16 C20 -16 22 2 0 16 Z" fill="none" stroke={cor} strokeWidth={3} strokeLinejoin="round" opacity={p} />
);
const Riso: React.FC<{ x: number; y: number; r: number; cor: string; p: number }> = ({ x, y, r, cor, p }) => (
  <g transform={`translate(${x} ${y}) scale(${(r / 20) * p})`} fill="none" stroke={cor} strokeWidth={3} strokeLinecap="round" opacity={p}>
    <circle r={18} />
    <path d="M-9 -6 q3 -4 6 0 M3 -6 q3 -4 6 0" />
    <path d="M-10 4 Q0 16 10 4 Z" />
  </g>
);
/** Rolo de filme (o cartaz genérico). */
const Rolo: React.FC<{ x: number; y: number; r: number; cor: string; p: number }> = ({ x, y, r, cor, p }) => (
  <g transform={`translate(${x} ${y}) scale(${r / 20})`} fill="none" stroke={cor} strokeWidth={3} opacity={p}>
    <circle r={18} />
    {[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.sin((a * Math.PI) / 180) * 10} cy={-Math.cos((a * Math.PI) / 180) * 10} r={3.5} />)}
  </g>
);

/** Tela com o cartaz; `k` 0 = rolo genérico, 1 = a capa personalizada. */
const Tela: React.FC<{ x: number; y: number; k: number; tipo: "romance" | "comedia"; p: number; destaque: number }> = ({ x, y, k, tipo, p, destaque }) => (
  <g opacity={p}>
    <rect x={x - 180} y={y - 150} width={360} height={260} rx={16} fill="rgba(8,8,8,0.95)" stroke={destaque > 0.5 ? A.hex : L} strokeWidth={destaque > 0.5 ? 5 : 4} style={{ filter: destaque > 0.5 ? `drop-shadow(0 0 14px ${aa(0.5)})` : "drop-shadow(0 0 8px rgba(255,255,255,0.2))" }} />
    <rect x={x - 70} y={y - 120} width={140} height={196} rx={8} fill="none" stroke="rgba(244,244,242,0.5)" strokeWidth={3} />
    <Rolo x={x} y={y - 22} r={46} cor={NOIR.branco} p={1 - k} />
    {tipo === "romance" ? <Coracao x={x} y={y - 22} r={48} cor={A.hex} p={k} /> : <Riso x={x} y={y - 22} r={46} cor={A.hex} p={k} />}
    <line x1={x - 20} y1={y + 110} x2={x - 50} y2={y + 160} stroke={L} strokeWidth={4} />
    <line x1={x + 20} y1={y + 110} x2={x + 50} y2={y + 160} stroke={L} strokeWidth={4} />
  </g>
);

/* ------------------------------------------------------------ 1 · as duas capas ------------------------------------------------------------ */
export const Capas: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = 1 - prog(t, c.v_imovel - 0.8, 0.5);
  if (on <= 0.001) return null;
  const cena = luz(t, 0.05, 99, 0.6);
  const telas = prog(t, c.h_mesmo - 0.3, 0.5, ease.out);
  const kRom = prog(t, c.h_diferentes - 0.2, 0.5) * (1 - prog(t, c.p_mesmo - 0.2, 0.4)) + prog(t, c.p_primeira - 0.2, 0.4);
  const kCom = prog(t, c.h_diferentes - 0.05, 0.5) * (1 - prog(t, c.p_mesmo - 0.2, 0.4)) + prog(t, c.p_primeira - 0.05, 0.4);
  const rom = prog(t, c.t_romance - 0.2, 0.4) * (1 - prog(t, c.t_comedia - 0.3, 0.4));
  const com = prog(t, c.t_comedia - 0.2, 0.4) * (1 - prog(t, c.p_mesmo - 0.3, 0.4));
  const clica = prog(t, c.p_clica - 0.15, 0.4);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.004} keys={[{ t: 0, s: 1.08, y: 40 }, { t: c.h_capas, s: 1.0, e: ease.out }, { t: c.t_romance, s: 1.04, x: 60, e: ease.inOut }, { t: c.t_comedia, s: 1.04, x: -60, e: ease.inOut }, { t: c.p_mesmo, s: 1.0, e: ease.inOut }]}>
        <Svg>
          <Chao />
          <Holofote x={300} chao={CHAO} w={560} p={0.6 * cena} cor={rom > 0.5 ? A.hex : "#FFFFFF"} />
          <Holofote x={780} chao={CHAO} w={560} p={0.6 * cena} cor={com > 0.5 ? A.hex : "#FFFFFF"} />
          <Tela x={300} y={820} k={Math.min(1, kRom)} tipo="romance" p={telas} destaque={rom + clica} />
          <Tela x={780} y={820} k={Math.min(1, kCom)} tipo="comedia" p={telas} destaque={com + clica} />
          <Figura t={t} x={300} y={CHAO} s={0.55} pose={clica > 0.5 ? "apontando" : "sentado"} tom="luz" p={cena} />
          <Figura t={t} x={780} y={CHAO} s={0.55} pose={clica > 0.5 ? "apontando" : "sentado"} tom="luz" flip p={cena} />
          {clica > 0.01 ? <Icone nome="check" x={540} y={1130} r={40} tom="verde" p={clica} brilho t={t} /> : null}
        </Svg>
        <Pilula t={t} at={c.t_romance - 0.9} ate={c.t_romance - 0.2} x={540} y={1150} texto="NETFLIX TECHBLOG · 2017" tom="branco" size={26} />
        <Pilula t={t} at={c.t_casal - 0.1} ate={c.p_mesmo - 0.3} x={300} y={1080} texto="ROMANCE: O CASAL" tom={rom > 0.5 ? "verde" : "branco"} size={26} />
        <Pilula t={t} at={c.t_robin - 0.1} ate={c.p_mesmo - 0.3} x={780} y={1080} texto="COMÉDIA: ROBIN WILLIAMS" tom={com > 0.5 ? "verde" : "branco"} size={26} />
      </CamNoir>
      <TituloNoir t={t} at={0.05} ate={c.t_romance - 1.0} linhas={[{ texto: "O MESMO FILME", size: 64 }, { texto: "CAPAS DIFERENTES", cor: "verde", size: 84 }]} top={290} />
      <TituloNoir t={t} at={c.t_romance - 0.85} ate={c.p_mesmo - 0.3} linhas={[{ texto: "GÊNIO INDOMÁVEL", size: 60 }, { texto: "UMA CAPA PARA CADA UM", cor: "verde", size: 66 }]} top={290} />
      <TituloNoir t={t} at={c.p_mesmo - 0.15} ate={c.v_imovel - 0.8} linhas={[{ texto: "A PRIMEIRA IMAGEM", size: 62 }, { texto: "DECIDE O CLIQUE", cor: "verde", size: 84 }]} top={290} />
    </div>
  );
};

/* ------------------------------------------------------------ 2 · a mesma casa, três primeiras fotos ------------------------------------------------------------ */
const CLIENTES: { x: number; icone: IconeNome; rotulo: string; foto: string; at: "a_familia" | "a_escritorio" | "a_investidor" }[] = [
  { x: 200, icone: "familia", rotulo: "FAMÍLIA", foto: "QUARTOS · QUINTAL", at: "a_familia" },
  { x: 540, icone: "lampada", rotulo: "HOME OFFICE", foto: "ESCRITÓRIO · LUZ", at: "a_escritorio" },
  { x: 880, icone: "pin", rotulo: "INVESTIDOR", foto: "LOCALIZAÇÃO", at: "a_investidor" },
];
export const Imovel: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_imovel - 0.8;
  const on = luz(t, ini, c.cta_quer - 0.2, 0.6, 0.45);
  if (on <= 0.001) return null;
  const casa = prog(t, ini + 0.2, 0.5, ease.out);
  const envia = prog(t, c.v_mesmo - 0.2, 0.7, ease.inOut);
  const fim = prog(t, c.d_conversa - 0.3, 0.6);
  const mesma = prog(t, c.d_mesma - 0.2, 0.4) * (1 - prog(t, c.d_direto + 0.1, 0.6));
  const passa = prog(t, c.d_direto - 0.2, 0.9, ease.in);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} t0={ini} push={0.005} keys={[{ t: ini, s: 1.1, y: -60 }, { t: c.v_imovel + 0.3, s: 1.0, e: ease.inOut }, { t: c.a_familia, s: 1.03, y: -20, e: ease.inOut }, { t: c.d_foto, s: 1.0, e: ease.inOut }]}>
        <Svg>
          <Chao />
          <Holofote x={540} chao={CHAO} w={900} p={0.7} cor={fim > 0.5 ? A.hex : "#FFFFFF"} />
          {fim > 0.01 ? <Halo x={540} y={860} r={380} p={0.22 * fim} cor={A.hex} /> : null}
          <Icone nome="casa" x={540} y={620} r={70} tom={fim > 0.5 ? "verde" : "branco"} p={casa * (1 - 0.6 * envia)} />
          {CLIENTES.map((cl, i) => {
            const k = prog(t, c[cl.at] - 0.2, 0.4);
            const chega = prog(t, c.v_mesmo - 0.2 + i * 0.12, 0.6, ease.out);
            return (
              <g key={cl.rotulo}>
                <line x1={540} y1={680} x2={540 + (cl.x - 540) * chega} y2={680 + 120 * chega} stroke={aa(0.5)} strokeWidth={3} strokeDasharray="4 8" opacity={envia * (1 - k)} />
                <g opacity={chega}>
                  <Celular x={cl.x} y={950} w={280} h={360} brilho={k}>
                    <rect x={20} y={46} width={240} height={190} rx={14} fill={k > 0.5 ? aa(0.14) : "rgba(244,244,242,0.06)"} stroke={k > 0.5 ? A.hex : "rgba(244,244,242,0.35)"} strokeWidth={3} />
                    <Icone nome={k > 0.5 ? cl.icone : "casa"} x={140} y={141} r={50} tom={k > 0.5 ? "verde" : "cinza"} p={1} />
                    <text x={140} y={290} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={24} fill={k > 0.5 ? A.hex : NOIR.cinza}>{k > 0.5 ? cl.foto : "FOTO 1"}</text>
                  </Celular>
                </g>
                <text x={cl.x} y={1180} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={28} fill={k > 0.5 ? NOIR.branco : NOIR.cinza} opacity={chega}>{cl.rotulo}</text>
              </g>
            );
          })}
          {/* a mesma foto para todos passa direto */}
          {mesma > 0.01 ? (
            <g transform={`translate(${-700 * passa} 0)`} opacity={mesma}>
              <rect x={760} y={1060} width={220} height={60} rx={12} fill="rgba(8,8,8,0.95)" stroke={NOIR.vermelho} strokeWidth={3} />
              <text x={870} y={1100} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={26} fill={NOIR.vermelho}>MESMA FOTO</text>
            </g>
          ) : null}
        </Svg>
      </CamNoir>
      <TituloNoir t={t} at={ini + 0.2} ate={c.a_familia - 0.4} linhas={[{ texto: "O MESMO IMÓVEL", size: 62 }, { texto: "OUTRA PRIMEIRA FOTO", cor: "verde", size: 72 }]} top={290} />
      <TituloNoir t={t} at={c.a_familia - 0.25} ate={c.d_foto - 0.4} linhas={[{ texto: "A PRIMEIRA FOTO", size: 60 }, { texto: "PELO CRITÉRIO DELE", cor: "verde", size: 74 }]} top={290} />
      <TituloNoir t={t} at={c.d_foto - 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "A FOTO CERTA", size: 64 }, { texto: "ABRE A CONVERSA", cor: "verde", size: 80 }]} top={290} />
    </div>
  );
};
