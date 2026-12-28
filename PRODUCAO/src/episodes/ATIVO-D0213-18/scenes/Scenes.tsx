import React from "react";
import { C, DS, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0213-18 — "O templo cortado em mil pedaços" (grade 13/02/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: fachada, linhas de corte, a água, os blocos numerados 65 metros mais alto e o sol que entra até o fundo.
 * Folha 2 (mergulho): a compra em peças, o que sai e o sol do cliente. Desenho simplificado e ilustrativo.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Estátua sentada em linha (~70 × 200, base em 0). */
const Est: React.FC<{ x: number; cor: string }> = ({ x, cor }) => <g transform={`translate(${x} 0)`} {...LJ} stroke={cor} strokeWidth={7}><path d="M-34 0 V-84 H-28 V-128 Q-28 -142 -14 -144 L-20 -178 Q-22 -204 0 -206 Q22 -204 20 -178 L14 -144 Q28 -142 28 -128 V-84 H34 V0 Z" fill={ESC} /><path d="M-34 -84 H34 M0 -84 V0 M-12 -206 V-226 H12 V-206" /></g>;
/** Fachada do templo (600 × 330, base em 0): `corte` 0–1 linhas de corte; `num` números nos blocos. */
export const Templo: React.FC<{ corte?: number; num?: boolean; cor?: string; o?: number }> = ({ corte = 0, num = false, cor = C.text, o = 1 }) => <g opacity={o}><path d="M-300 0 L-262 -330 H262 L300 0 Z" {...LJ} stroke={cor} strokeWidth={11} fill={ESC} /><path d="M-262 -330 H262 L268 -276 H-268 Z" {...LJ} stroke={cor} strokeWidth={8} /><rect x={-34} y={-120} width={68} height={120} {...LJ} stroke={cor} strokeWidth={9} fill={DS.cor.fundo.preto} />{[-206, -106, 106, 206].map((x) => <Est key={x} x={x} cor={cor} />)}{corte > 0.01 ? <g {...LJ} stroke={A.hex} strokeWidth={8}>{[-240, -160, -80].map((y, i) => <path key={y} d={`M-290 ${y} H${-290 + 580 * Math.max(0, Math.min(1, corte * 3 - i * 0.5))}`} />)}{[-180, -60, 60, 180].map((x, i) => <path key={x} d={`M${x} -330 V${-330 + 330 * Math.max(0, Math.min(1, corte * 3 - 0.6 - i * 0.3))}`} />)}</g> : null}{num ? Array.from({ length: 20 }, (_, i) => <g key={i} transform={`translate(${-240 + (i % 5) * 120} ${[-286, -200, -120, -40][Math.floor(i / 5)]})`}><rect x={-30} y={-25} width={60} height={50} rx={8} fill={ESC} stroke={A.hex} strokeWidth={5} /><Tt x={0} y={14} s={40} cor={A.hex}>{String(i + 1)}</Tt></g>) : null}</g>;
/** Sol com raios. */
const Sol: React.FC<{ x: number; y: number; r?: number; on?: number }> = ({ x, y, r = 40, on = 1 }) => <g transform={`translate(${x} ${y})`} {...LJ} stroke={on > 0.5 ? A.hex : C.muted} strokeWidth={9}><circle r={r} fill={on > 0.5 ? DS.cor.acento.deep : ESC} />{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M0 ${-r - 14} V${-r - 32}`} transform={`rotate(${i * 45})`} />)}</g>;
/** Casa simples (~200 de largura, base em 0). */
const Cs: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = C.text }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={11 / s}><path d="M-110 -110 L0 -200 L110 -110 M-86 -128 V0 H86 V-128" fill={ESC} /><path d="M-22 0 V-62 H22 V0 M44 -92 H64" /></g>;

/* ------------------------------------------------ 1 · o templo ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const mg = prog(t, c.a_compra - 0.9, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, c.a_compra - 1.2, 0.22);
  const re = c.t_represa - 0.75, vi = c.v_principal - 0.9, s1 = 1 - prog(t, re - 0.12, 0.25), s2 = prog(t, re - 0.12, 0.25) * (1 - prog(t, vi - 0.1, 0.22)), s3 = prog(t, vi, 0.25);
  const ag = prog(t, c.t_represa, c.t_agua - c.t_represa + 0.6, ease.inOut), so = prog(t, c.p_remontou - 0.5, c.p_alto - c.p_remontou, ease.inOut), raio = prog(t, c.v_sol - 0.4, c.v_fundo - c.v_sol + 0.3, ease.inOut), nv = 640 - 150 * ag;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.04 }, { t: c.h_templo, s: 1.0, e: ease.inOut }, { t: c.h_cortado, s: 1.02, e: ease.inOut }, { t: c.h_proposito, s: 1.0, e: ease.inOut }, { t: c.t_represa, s: 1.02, e: ease.inOut }, { t: c.t_agua, s: 1.0, e: ease.inOut }, { t: c.p_cortou, s: 1.02, e: ease.inOut }, { t: c.p_numerou, s: 1.0, e: ease.inOut }, { t: c.p_remontou, s: 1.02, e: ease.inOut }, { t: c.p_alto, s: 1.0, e: ease.inOut }, { t: c.v_principal, s: 1.02, e: ease.inOut }, { t: c.v_sol, s: 1.0, e: ease.inOut }, { t: c.v_fundo, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {s1 > 0.01 ? <g opacity={s1}><path d="M90 690 H990" {...LJ} stroke={C.muted} strokeWidth={8} /><g transform="translate(540 688) scale(1.35)"><Templo corte={prog(t, c.h_cortado - 0.4, 1.2, ease.linear)} /></g></g> : null}
            {s2 > 0.01 ? <g opacity={s2}><path d="M90 700 H620 L700 560 L740 330 H990" {...LJ} stroke={C.muted} strokeWidth={9} />
              <g transform="translate(330 698) scale(0.82)"><Templo o={1 - 0.75 * so} corte={so > 0.02 ? 0 : prog(t, c.p_cortou - 0.5, 0.5)} num={t > c.p_numerou - 0.25 && so < 0.3} /></g>
              {so > 0.02 ? <g>{Array.from({ length: 8 }, (_, i) => { const q = (so * 1.6 - i * 0.08) % 1; return so < 0.96 && q > 0 ? <rect key={i} x={330 + 520 * q - 26} y={560 - 330 * q - 90 * Math.sin(Math.PI * q) - 22} width={52} height={44} rx={5} {...LJ} stroke={A.hex} strokeWidth={7} fill={ESC} /> : null; })}<g transform="translate(856 328) scale(0.44)" opacity={prog(t, c.p_alto - 1.6, 0.5)}><Templo cor={A.hex} /></g></g> : null}
              {ag > 0.01 ? <g><path d={`M90 ${nv} ${Array.from({ length: 9 }, (_, i) => `q30 ${i % 2 ? 14 : -14} 60 0`).join(" ")}`} {...LJ} stroke={C.text} strokeWidth={9} /><rect x={90} y={nv} width={540} height={700 - nv} fill={C.text} opacity={0.14} /></g> : null}
              {t > c.p_alto - 1.1 ? <g opacity={prog(t, c.p_alto - 1.1, 0.25)}><path d="M650 690 V330 M630 690 H670 M630 330 H670" {...LJ} stroke={A.hex} strokeWidth={8} /><Tt x={410} y={380} s={68} cor={A.hex}>65 metros</Tt></g> : null}</g> : null}
            {s3 > 0.01 ? <g opacity={s3}><path d="M300 720 L340 190 Q700 130 990 230 V720 Z" {...LJ} stroke={C.text} strokeWidth={11} fill={ESC} /><path d="M318 400 H880 V560 H306" {...LJ} stroke={C.text} strokeWidth={9} fill={DS.cor.fundo.preto} /><path d="M306 560 H880" {...LJ} stroke={C.text} strokeWidth={9} />{raio > 0.01 ? <g><path d={`M170 480 H${170 + 610 * raio}`} stroke={aa(0.28)} strokeWidth={70} /><path d={`M170 480 H${170 + 610 * raio}`} {...LJ} stroke={A.hex} strokeWidth={12} /></g> : null}<g transform="translate(820 556) scale(0.66)"><Est x={0} cor={raio > 0.95 ? A.hex : C.muted} /></g><Sol x={120} y={480} r={48} on={1} /><Tt x={600} y={664} s={52} cor={A.hex} o={prog(t, c.v_fundo - 0.5, 0.25)}>2 vezes por ano</Tt></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={A.hex} strokeWidth={9} /><Tt x={540} y={688} s={56} cor={C.text}>a compra</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, re - 0.12, 0.2))} size={58}>CORTADO <G>DE PROPÓSITO</G></TituloFolha>
      <TituloFolha p={prog(t, re + 0.13, 0.3) * (1 - prog(t, c.p_cortou - 1.0, 0.2))} size={58}>A ÁGUA <G>IA SUBIR</G></TituloFolha>
      <TituloFolha p={prog(t, c.p_cortou - 0.75, 0.3) * (1 - prog(t, vi - 0.1, 0.2))} size={58}>MAIS DE <G>MIL BLOCOS</G></TituloFolha>
      <TituloFolha p={prog(t, vi + 0.15, 0.3) * (1 - prog(t, c.a_compra - 1.15, 0.2))} size={58}>O SOL <G>AINDA ENTRA</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · a compra em peças ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_compra - 0.55, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const k = (a: number) => prog(t, a - 0.25, 0.25, ease.out), pc = c.a_pecas - 0.55, des = c.d_bairro - 0.7, p1 = 1 - prog(t, pc, 0.25), p2 = prog(t, pc + 0.05, 0.25) * (1 - prog(t, des, 0.25)), p3 = prog(t, des + 0.05, 0.25);
  const vai = prog(t, c.a_embora - 0.5, 0.5, ease.inOut), sol = k(c.a_sol - 0.6), mv = prog(t, c.d_bairro - 0.35, 0.6, ease.inOut), tam = prog(t, c.d_tamanho - 0.3, 0.4, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_compra, s: 1.0, e: ease.inOut }, { t: c.a_banco, s: 1.02, e: ease.inOut }, { t: c.a_bairro, s: 1.0, e: ease.inOut }, { t: c.a_pecas, s: 1.02, e: ease.inOut }, { t: c.a_vaga, s: 1.0, e: ease.inOut }, { t: c.a_varanda, s: 1.02, e: ease.inOut }, { t: c.a_escola, s: 1.0, e: ease.inOut }, { t: c.a_segundo, s: 1.02, e: ease.inOut }, { t: c.a_embora, s: 1.0, e: ease.inOut }, { t: c.a_sol, s: 1.02, e: ease.inOut }, { t: c.d_bairro, s: 1.0, e: ease.inOut }, { t: c.d_tamanho, s: 1.02, e: ease.inOut }, { t: c.d_sol, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {p1 > 0.01 ? <g opacity={p1}><Cs x={540} y={440} s={1.35} cor={t > c.a_banco - 0.3 ? C.warn : C.text} /><g opacity={k(c.a_banco)}><rect x={130} y={510} width={820} height={96} rx={18} {...LJ} stroke={C.warn} strokeWidth={8} fill={ESC} /><Tt x={540} y={576} s={52} cor={C.warn}>banco aprovou menos</Tt></g><g opacity={k(c.a_bairro)}><rect x={130} y={630} width={820} height={96} rx={18} {...LJ} stroke={C.warn} strokeWidth={8} fill={ESC} /><Tt x={540} y={696} s={52} cor={C.warn}>bairro ficou caro</Tt></g></g> : null}
          {p2 > 0.01 ? <g opacity={p2}>{([["vaga", c.a_vaga, 0], ["varanda", c.a_varanda, 1], ["escola perto", c.a_escola, 2], ["2º quarto", c.a_segundo, 3]] as [string, number, number][]).map(([n, q, i]) => { const x = 310 + 460 * (i % 2), y = 270 + 230 * Math.floor(i / 2), sai = i !== 2, v = sai ? vai : 0, g = i === 2 && sol > 0.5; return <g key={n} transform={`translate(${x + (i % 2 ? 60 : -60) * v} ${y}) rotate(${(i % 2 ? 5 : -5) * v})`} opacity={(0.25 + 0.75 * k(q)) * (1 - 0.7 * v)}><rect x={-205} y={-80} width={410} height={160} rx={18} {...LJ} stroke={g ? A.hex : k(q) > 0.5 ? C.text : C.muted} strokeWidth={g ? 14 : 9} fill={g ? DS.cor.acento.deep : ESC} /><Tt x={0} y={20} s={58} cor={g ? A.hex : C.text}>{n}</Tt></g>; })}{sol > 0.01 ? <g opacity={sol}><path d="M310 590 V640" {...LJ} stroke={A.hex} strokeWidth={9} /><Sol x={310} y={706} r={30} on={1} /><Tt x={650} y={724} s={60} cor={A.hex}>o sol do cliente</Tt></g> : null}</g> : null}
          {p3 > 0.01 ? <g opacity={p3}><path d="M90 600 H990" {...LJ} stroke={C.muted} strokeWidth={8} /><path d="M560 560 V640" {...LJ} stroke={C.muted} strokeWidth={6} strokeDasharray="14 14" /><g opacity={0.35}><Cs x={270} y={598} s={1.25} cor={C.muted} /></g><Cs x={270 + 510 * mv} y={598} s={1.25 - 0.35 * tam} cor={C.text} /><Sol x={270 + 510 * mv} y={250 + 50 * tam} r={44} on={1} /><Tt x={540} y={700} s={62} cor={A.hex} o={k(c.d_sol - 0.5)}>o sol fica</Tt></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, pc - 0.05, 0.2))} size={58}>A COMPRA <G>PRECISA MUDAR</G></TituloFolha>
      <TituloFolha p={prog(t, pc + 0.2, 0.3) * (1 - prog(t, c.a_embora - 0.7, 0.2))} size={58}>SEPARE <G>AS PEÇAS</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_embora - 0.45, 0.3) * (1 - prog(t, des - 0.05, 0.2))} size={58}>QUAL <G>NÃO PODE SAIR?</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.2, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>NÃO MEXA <G>NO SOL</G></TituloFolha>
    </div>
  );
};
