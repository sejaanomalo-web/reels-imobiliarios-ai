import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0329-15 — "A chave que não cabe no bolso" (grade 29/03/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Chave presa a uma bola → recepção pede → hóspede sai com ela no bolso → peso enorme → devolve para se livrar → lembrete apagado e chave mudada → onde está a chave? → chaveiro grande → código, nunca endereço → quadro na saída → ficha e gancho vazio → aviso na maçaneta → a chave que avisa.
 * Desenho ilustrativo; o hotel é exemplo contado por um autor. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Chave deitada (argola em 0, ~260 de comprimento para a direita). */
export const Chv: React.FC<{ x: number; y: number; s?: number; k: string; r?: number; w?: number }> = ({ x, y, s = 1, k, r = 0, w = 15 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} {...L} stroke={k} strokeWidth={w}><circle r={54} fill={FUNDO} /><circle r={16} strokeWidth={w * 0.7} /><path d="M54 0 H232 M172 0 V46 M216 0 V58" /></g>;
/** Peso redondo com argola em cima (argola em 0, bola ~2r). */
export const Pso: React.FC<{ x: number; y: number; r?: number; k: string }> = ({ x, y, r = 130, k }) => <g transform={`translate(${x} ${y})`} {...L} stroke={k} strokeWidth={17}><path d={`M0 -34 V${40}`} strokeDasharray="20 18" strokeWidth={14} /><circle cy={40 + r} r={r} fill={FUNDO} /><path d={`M${-r * 0.55} ${40 + r * 0.62} Q${-r * 0.62} ${40 + r * 1.2} ${-r * 0.2} ${40 + r * 1.62}`} strokeWidth={11} opacity={0.6} /></g>;
/** Cabeça de perfil (centro em 0, ~360 × 440). */
const Cab: React.FC<{ x: number; y: number; s?: number; k: string; children?: React.ReactNode }> = ({ x, y, s = 1, k, children }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k} strokeWidth={15}><path d="M-90 220 V120 Q-180 60 -176 -50 Q-168 -200 -10 -206 Q140 -204 150 -60 L192 24 Q196 40 176 44 L152 48 V104 Q150 140 110 140 H64 V220" fill={FUNDO} />{children}</g>;
/** Balcão de recepção (topo em y, largura w). */
const Bcl: React.FC<{ x: number; y: number; w: number; k: string }> = ({ x, y, w, k }) => <g transform={`translate(${x} ${y})`} {...L} stroke={k} strokeWidth={15}><path d={`M${-w / 2} 0 H${w / 2} M${-w / 2 + 24} 0 V200 H${w / 2 - 24} V0`} fill={FUNDO} /></g>;
/** Chaveiro grande quadrado com argola (argola em 0). */
const Cht: React.FC<{ x: number; y: number; s?: number; k: string; children?: React.ReactNode }> = ({ x, y, s = 1, k, children }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k} strokeWidth={15}><circle r={26} /><path d="M0 26 V64" /><rect x={-150} y={64} width={300} height={210} rx={30} fill={FUNDO} />{children}</g>;
/** Quadro de chaves com `n` ganchos: `v` gancho vazio, `f` ficha no gancho. */
const Qch: React.FC<{ k: string; v?: boolean; f?: number; t: number }> = ({ k, v, f = 0, t }) => <g><rect x={130} y={570} width={820} height={520} rx={28} {...L} stroke={NOIR.branco} strokeWidth={15} fill={FUNDO} />{[0, 1, 2, 3].map((i) => { const X = 235 + i * 203, off = v && i === 2, card = f > 0 && i === 1; return <g key={i}><circle cx={X} cy={650} r={13} fill={off ? VIVA : NOIR.branco} stroke="none" />{card ? <g opacity={f}><rect x={X - 84} y={680} width={168} height={250} rx={18} {...L} stroke={A.hex} strokeWidth={13} fill={FUNDO} /><Tx x={X} y={790} s={50} cor={A.hex}>nome</Tx><Tx x={X} y={870} s={50} cor={A.hex}>hora</Tx></g> : off ? <circle cx={X} cy={800} r={74} {...L} stroke={VIVA} strokeWidth={13} strokeDasharray="22 20" opacity={0.6 + 0.4 * Math.sin(t * 5)} /> : <g><Chv x={X} y={716} s={0.8} r={90} k={k} /></g>}</g>; })}</g>;
/** Certo ou xis pequeno (centro em 0). */
const Sin: React.FC<{ x: number; y: number; ok: boolean; o?: number }> = ({ x, y, ok, o = 1 }) => <g transform={`translate(${x} ${y})`} {...L} stroke={ok ? A.hex : VIVA} strokeWidth={15} opacity={o}><circle r={42} fill={FUNDO} /><path d={ok ? "M-18 2 l13 14 l24 -30" : "M-15 -15 L15 15 M15 -15 L-15 15"} /></g>;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const ped = seg("pedido") - 0.05, bol = c.t_bolso - 1.5, pes = seg("peso") - 0.05, liv = c.p_livrar - 1.5, vir = seg("virada") - 0.05, pro = seg("acao") - 0.05, cht = c.a_chaveiro - 0.75, cod = c.a_codigo - 0.75, qua = c.a_quadro - 1.05, fic = c.a_ficha - 1.35, jan = c.a_janela - 1.5, fim = seg("desfecho") - 0.05;
  const s1 = w(-0.5, ped - 0.2), s2 = w(ped, bol - 0.2), s3 = w(bol, pes - 0.2), s4 = w(pes, liv - 0.2), s5 = w(liv, vir - 0.2), s6 = w(vir, pro - 0.2), s7 = w(pro, cht - 0.2), s8 = w(cht, cod - 0.2), s9 = w(cod, qua - 0.2), s10 = w(qua, fic - 0.1), s11 = w(fic, jan - 0.2), s12 = w(jan, fim - 0.2), s13 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const ac = (k: number) => (li(k) > 0.5 ? A.hex : NOIR.branco);
  const vv = (k: number) => (li(k) > 0.5 ? VIVA : NOIR.branco);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_chave, s: 1.0, e: ease.inOut }, { t: c.h_pesava, s: 1.02, e: ease.inOut }, { t: c.t_pedia, s: 1.0, e: ease.inOut }, { t: c.t_bolso, s: 1.02, e: ease.inOut }, { t: c.p_peso, s: 1.0, e: ease.inOut }, { t: c.p_livrar, s: 1.02, e: ease.inOut }, { t: c.v_memoria, s: 1.0, e: ease.inOut }, { t: c.a_procurou, s: 1.02, e: ease.inOut }, { t: c.a_colega, s: 1.0, e: ease.inOut }, { t: c.a_chaveiro, s: 1.02, e: ease.inOut }, { t: c.a_codigo, s: 1.0, e: ease.inOut }, { t: c.a_quadro, s: 1.02, e: ease.inOut }, { t: c.a_ficha, s: 1.0, e: ease.inOut }, { t: c.a_vazio, s: 1.02, e: ease.inOut }, { t: c.a_janela, s: 1.0, e: ease.inOut }, { t: c.d_lembrar, s: 1.02, e: ease.inOut }, { t: c.d_objeto, s: 1.0, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · chave e bola */}
          {s1 > 0.01 ? <g opacity={s1}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><Chv x={420} y={640} s={1.25} k={ac(c.h_chave)} /><Pso x={420} y={742} r={150} k={ac(c.h_pesava)} /></g> : null}
          {/* 2 · a recepção pede */}
          {s2 > 0.01 ? <g opacity={s2}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><Figura t={t} x={270} y={1160} s={1.5} pose="pe" tom="luz" /><Bcl x={290} y={960} w={340} k={NOIR.branco} /><Figura t={t} x={840} y={1160} s={1.5} pose="pe" tom="cinza" /><g opacity={0.35 + 0.65 * li(c.t_pedia)}><rect x={360} y={560} width={400} height={160} rx={34} {...L} stroke={ac(c.t_pedia)} strokeWidth={14} fill={FUNDO} /><path d="M400 720 L350 770 L460 720" {...L} stroke={ac(c.t_pedia)} strokeWidth={14} fill={FUNDO} /><Chv x={468} y={640} s={0.86} k={ac(c.t_pedia)} /></g></g> : null}
          {/* 3 · no bolso */}
          {s3 > 0.01 ? <g opacity={s3}><Halo x={540} y={860} r={480} p={0.55} cor={VIVA} /><Figura t={t} x={300 + 210 * prog(t, bol, 2.4, ease.linear)} y={1160} s={1.85} pose="andando" fase={t * 1.5} tom="luz" /><g opacity={li(c.t_bolso - 0.4)}><circle cx={800} cy={760} r={140} {...L} stroke={vv(c.t_bolso)} strokeWidth={14} fill={FUNDO} /><path d="M706 730 H894 V800 Q894 858 836 858 H764 Q706 858 706 800 Z" {...L} strokeWidth={13} fill={FUNDO} /><Chv x={800} y={690} s={0.5} r={90} k={vv(c.t_bolso)} w={22} /></g></g> : null}
          {/* 4 · um peso enorme */}
          {s4 > 0.01 ? <g opacity={s4}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><Chv x={400} y={620} s={1.0} k={NOIR.branco} /><Pso x={400} y={712} r={60 + 130 * prog(t, c.p_peso - 0.5, 0.6, ease.out)} k={ac(c.p_peso)} /><Tx x={790} y={940} s={92} cor={ac(c.p_peso)}>pesa!</Tx></g> : null}
          {/* 5 · livrar-se */}
          {s5 > 0.01 ? <g opacity={s5}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><Bcl x={720} y={960} w={440} k={NOIR.branco} /><Figura t={t} x={270} y={1160} s={1.5} pose={li(c.p_livrar) > 0.5 ? "comemorando" : "cabisbaixo"} tom={li(c.p_livrar) > 0.5 ? "verde" : "luz"} /><g transform={`translate(${-260 * (1 - prog(t, c.p_livrar - 0.9, 0.7, ease.inOut))} 0)`}><Pso x={700} y={690} r={104} k={ac(c.p_livrar)} /><Chv x={700} y={640} s={0.72} k={ac(c.p_livrar)} /></g></g> : null}
          {/* 6 · memória × chave */}
          {s6 > 0.01 ? <g opacity={s6}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><g opacity={0.45 + 0.4 * li(c.v_memoria)}><Cab x={290} y={800} s={0.94} k={vv(c.v_memoria)}><path d="M-70 -90 H60 M-70 -40 H20" strokeDasharray="22 18" strokeWidth={13} /></Cab><Sin x={286} y={1100} ok={false} o={li(c.v_memoria)} /></g><g opacity={0.45 + 0.55 * li(c.v_mudou)}><Chv x={690} y={660} s={0.94} k={ac(c.v_mudou)} /><Pso x={690} y={740} r={100} k={ac(c.v_mudou)} /><Sin x={690} y={1100} ok o={li(c.v_mudou)} /></g></g> : null}
          {/* 7 · onde está a chave? */}
          {s7 > 0.01 ? <g opacity={s7}><Halo x={540} y={860} r={480} p={0.55} cor={VIVA} /><Chv x={400} y={630} s={1.1} k={vv(c.a_procurou)} /><Tx x={830} y={670} s={140} cor={vv(c.a_procurou)}>?</Tx>{["carro", "bolsa", "colega"].map((a, i) => { const z = i === 2 ? c.a_colega : c.a_procurou + 0.75 + i * 0.6; return <g key={a} opacity={0.42 + 0.58 * li(z)}><circle cx={240 + i * 300} cy={900} r={112} {...L} stroke={vv(z)} strokeWidth={14} fill={FUNDO} /><g transform={`translate(${240 + i * 300} 900)`} {...L} strokeWidth={12} stroke={NOIR.branco}>{i === 0 ? <><path d="M-70 20 V-8 L-46 -14 L-24 -46 H26 L48 -14 L70 -6 V20 Z" /><circle cx={-36} cy={24} r={14} fill={FUNDO} /><circle cx={38} cy={24} r={14} fill={FUNDO} /></> : i === 1 ? <path d="M-54 -16 H54 L46 52 H-46 Z M-28 -16 Q-28 -58 0 -58 Q28 -58 28 -16" /> : <><circle cy={-34} r={24} /><path d="M-46 54 Q-46 4 0 4 Q46 4 46 54" /></>}</g><Tx x={240 + i * 300} y={1086} s={58} cor={vv(z)}>{a}</Tx></g>; })}</g> : null}
          {/* 8 · chaveiro que incomoda */}
          {s8 > 0.01 ? <g opacity={s8}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><path d="M250 840 H650 V1010 Q650 1150 520 1150 H380 Q250 1150 250 1010 Z" {...L} strokeWidth={16} fill={FUNDO} /><path d="M250 890 H650" {...L} strokeWidth={10} strokeDasharray="24 18" /><g transform={`translate(0 ${10 * Math.sin(t * 7) * (1 - prog(t, c.a_chaveiro + 1.2, 0.4))})`}><Cht x={450} y={560} s={0.98} k={ac(c.a_chaveiro)}><path d="M-60 170 L-14 216 L66 124" strokeWidth={20} /></Cht></g><Sin x={820} y={760} ok={false} o={li(c.a_chaveiro + 0.7)} /><Tx x={820} y={890} s={58} cor={vv(c.a_chaveiro + 0.7)}>não cabe</Tx></g> : null}
          {/* 9 · código, nunca endereço */}
          {s9 > 0.01 ? <g opacity={s9}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><Cht x={300} y={600} s={1.1} k={ac(c.a_codigo)}><Tx x={0} y={196} s={92} cor={ac(c.a_codigo)}>A 07</Tx></Cht><Sin x={300} y={1000} ok o={li(c.a_codigo)} /><g opacity={0.35 + 0.65 * li(c.a_codigo + 0.9)}><Cht x={775} y={600} s={1.1} k={vv(c.a_codigo + 0.9)}><Tx x={0} y={196} s={78} cor={vv(c.a_codigo + 0.9)}>Rua 12</Tx></Cht><Sin x={775} y={1000} ok={false} o={li(c.a_codigo + 0.9)} /></g></g> : null}
          {/* 10 · um quadro só */}
          {s10 > 0.01 ? <g opacity={s10}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><Qch k={ac(c.a_quadro)} t={t} /></g> : null}
          {/* 11 · ficha e gancho vazio */}
          {s11 > 0.01 ? <g opacity={s11}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><Qch k={NOIR.branco} f={li(c.a_ficha)} v={li(c.a_vazio) > 0.5} t={t} /></g> : null}
          {/* 12 · aviso na maçaneta */}
          {s12 > 0.01 ? <g opacity={s12}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><path d="M190 1170 V560 H620 V1170" {...L} strokeWidth={16} /><circle cx={548} cy={830} r={26} {...L} strokeWidth={14} fill={FUNDO} /><path d="M548 830 H470" {...L} strokeWidth={18} /><g transform={`rotate(${5 * Math.sin(t * 3)} 500 836)`} {...L} stroke={ac(c.a_janela)} strokeWidth={15}><path d="M500 836 L400 930 M500 836 L620 930" /><rect x={330} y={930} width={350} height={150} rx={24} fill={FUNDO} /></g><Tx x={505} y={1026} s={74} cor={ac(c.a_janela)}>janela?</Tx><g {...L} stroke={ac(c.a_janela)} strokeWidth={14}><rect x={740} y={620} width={210} height={250} rx={8} fill={FUNDO} /><path d="M845 620 V870 M740 745 H950" /></g></g> : null}
          {/* 13 · o objeto lembra */}
          {s13 > 0.01 ? <g opacity={s13}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><g opacity={0.9 - 0.55 * li(c.d_objeto)}><Cab x={270} y={840} s={0.88} k={NOIR.branco}><Tx x={-12} y={10} s={150} cor={vv(c.d_lembrar)}>!</Tx></Cab></g><g opacity={0.4 + 0.6 * li(c.d_objeto)}><Chv x={690} y={680} s={1.0} k={ac(c.d_objeto)} /><Cht x={690} y={760} s={0.84} k={ac(c.d_objeto)}><path d="M-60 170 L-14 216 L66 124" strokeWidth={20} /></Cht>{[0, 1].map((i) => <path key={i} d={`M${560 - i * 44} ${600 - i * 24} Q${600 - i * 44} ${560 - i * 44} ${650 - i * 20} ${560 - i * 50}`} {...L} stroke={A.hex} strokeWidth={14} opacity={li(c.d_objeto) * (0.5 + 0.5 * Math.sin(t * 6 - i))} />)}</g></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={ped - 0.2} linhas={[{ texto: "POR QUE", size: 104 }, { texto: "TÃO PESADA?", cor: "verde", size: 92 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={ped + 0.25} ate={bol - 0.2} linhas={[{ texto: "O HOTEL", size: 104 }, { texto: "PEDIA", cor: "verde", size: 112 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={bol + 0.25} ate={pes - 0.2} linhas={[{ texto: "E ELA SAÍA", size: 98 }, { texto: "NO BOLSO", cor: "verde", size: 100 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={pes + 0.25} ate={liv - 0.2} linhas={[{ texto: "PRENDERAM", size: 96 }, { texto: "UM PESO", cor: "verde", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={liv + 0.25} ate={vir - 0.2} linhas={[{ texto: "TODO MUNDO", size: 90 }, { texto: "DEVOLVE", cor: "verde", size: 106 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vir + 0.25} ate={pro - 0.2} linhas={[{ texto: "NÃO A MEMÓRIA:", size: 78 }, { texto: "A CHAVE", cor: "verde", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={pro + 0.25} ate={cht - 0.2} linhas={[{ texto: "ONDE ESTÁ", size: 100 }, { texto: "A CHAVE?", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={cht + 0.25} ate={cod - 0.2} linhas={[{ texto: "UM CHAVEIRO", size: 86 }, { texto: "QUE INCOMODA", cor: "verde", size: 80 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={cod + 0.25} ate={qua - 0.2} linhas={[{ texto: "SÓ CÓDIGO,", size: 96 }, { texto: "SEM ENDEREÇO", cor: "verde", size: 80 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={qua + 0.25} ate={fic - 0.15} linhas={[{ texto: "TODAS NUM", size: 96 }, { texto: "QUADRO SÓ", cor: "verde", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fic + 0.3} ate={jan - 0.2} linhas={[{ texto: "LEVOU?", size: 108 }, { texto: "DEIXE A FICHA", cor: "verde", size: 78 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={jan + 0.25} ate={fim - 0.2} linhas={[{ texto: "AVISO NO", size: 100 }, { texto: "CAMINHO", cor: "verde", size: 106 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "FAÇA O OBJETO", size: 82 }, { texto: "LEMBRAR", cor: "verde", size: 108 }]} top={250} respiro={20} />
    </div>
  );
};
