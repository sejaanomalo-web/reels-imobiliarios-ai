import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0308-15 — "Por que o piloto não fala B?" (grade 08/03/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Avião e a letra que vira palavra → B, D e T com a mesma onda → palavras testadas → Alfa e Juliett → Luiz com Z ou com S → ouvido e escrito errado → proposta, contrato e escritura → cartório devolve → documento copiado letra por letra → confirmação por escrito → certidão → não se escreve de ouvido.
 * Desenhos simplificados, nomes inventados. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Avião de lado (~640 × 230). */
export const Avi: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = NOIR.branco }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={cor} strokeWidth={15 / Math.sqrt(s)}><path d="M-300 -10 L-330 -120 H-272 L-206 -40 H190 Q286 -36 312 8 Q286 44 190 46 H-220 Q-282 40 -300 -10 Z" fill={FUNDO} /><path d="M20 24 L-86 120 H-24 L120 24 Z" fill={FUNDO} /><path d="M226 -26 L250 4 H304" strokeWidth={11 / Math.sqrt(s)} />{[-150, -90, -30, 30, 90, 150].map((k) => <circle key={k} cx={k} cy={-4} r={9} />)}</g>;
/** Balão de rádio com um texto. */
export const Bal: React.FC<{ x: number; y: number; l: number; txt: string; s: number; cor?: string; c2?: string }> = ({ x, y, l, txt, s, cor = NOIR.branco, c2 = NOIR.branco }) => <g transform={`translate(${x} ${y})`}><path d={`M${-l / 2} -100 H${l / 2} Q${l / 2 + 34} -100 ${l / 2 + 34} -66 V66 Q${l / 2 + 34} 100 ${l / 2} 100 H40 L0 150 L-24 100 H${-l / 2} Q${-l / 2 - 34} 100 ${-l / 2 - 34} 66 V-66 Q${-l / 2 - 34} -100 ${-l / 2} -100 Z`} {...L} stroke={cor} strokeWidth={14} fill={FUNDO} /><Tx x={0} y={s * 0.35} s={s} cor={c2}>{txt}</Tx></g>;
/** Quadro com uma letra ou palavra e a onda de som embaixo. */
const Qdr: React.FC<{ x: number; y: number; l?: number; h?: number; txt: string; s: number; q: number; onda?: boolean }> = ({ x, y, l = 250, h = 230, txt, s, q, onda = false }) => <g transform={`translate(${x} ${y})`} opacity={0.4 + 0.6 * q}><rect x={-l / 2} y={-h / 2} width={l} height={h} rx={22} {...L} stroke={q > 0.5 ? A.hex : NOIR.cinza} strokeWidth={13} fill={FUNDO} /><Tx x={0} y={s * 0.35} s={s}>{txt}</Tx>{onda ? <path d="M-110 190 q18 -60 36 0 t36 0 t36 0 t36 0 t36 0 t36 0" {...L} stroke={VIVA} strokeWidth={12} /> : null}</g>;
/** Papel em linha com um nome no meio: `cor` da borda, `cn` do nome. */
const Pnm: React.FC<{ x: number; y: number; l?: number; h?: number; nome: string; rot?: string; cor?: string; cn?: string; s?: number }> = ({ x, y, l = 270, h = 360, nome, rot, cor = NOIR.branco, cn = NOIR.branco, s = 72 }) => <g transform={`translate(${x} ${y})`}><rect x={-l / 2} y={-h / 2} width={l} height={h} rx={16} {...L} stroke={cor} strokeWidth={14} fill={FUNDO} /><path d={`M${-l / 2 + 44} ${-h / 2 + 62} H${l / 2 - 44} M${-l / 2 + 44} ${h / 2 - 96} H${l / 2 - 44} M${-l / 2 + 44} ${h / 2 - 52} H${l / 2 - 96}`} {...L} stroke={NOIR.cinza} strokeWidth={10} /><Tx x={0} y={0} s={s} cor={cn}>{nome}</Tx>{rot ? <Tx x={0} y={h / 2 + 74} s={48}>{rot}</Tx> : null}</g>;
/** Documento de identidade deitado (480 × 300). */
const Dcm: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = A.hex }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-250} y={-160} width={500} height={320} rx={24} {...L} stroke={cor} strokeWidth={14} fill={FUNDO} /><rect x={-212} y={-92} width={140} height={184} rx={10} {...L} stroke={NOIR.cinza} strokeWidth={10} /><circle cx={-142} cy={-28} r={30} {...L} stroke={NOIR.branco} strokeWidth={10} /><path d="M-192 80 Q-188 24 -142 24 Q-96 24 -92 80" {...L} stroke={NOIR.branco} strokeWidth={10} /><Tx x={86} y={-34} s={78}>LUIZ</Tx><Tx x={86} y={42} s={52}>SOUZA</Tx><path d="M-20 96 H190" {...L} stroke={NOIR.cinza} strokeWidth={10} /></g>;
/** Orelha em linha (~200 × 270). */
const Orl: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = NOIR.branco }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={cor} strokeWidth={15}><path d="M-78 -20 Q-88 -130 10 -134 Q104 -130 98 -28 Q92 40 40 66 Q26 128 -26 130 Q-70 124 -66 76" fill={FUNDO} /><path d="M-32 -20 Q-34 -84 14 -86 Q60 -80 54 -28 Q48 10 8 26 Q-12 44 -4 70" strokeWidth={12} /></g>;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const som = seg("som") - 0.05, pal = c.t_palavra - 0.95, esc = seg("escrita") - 0.05, vir = seg("virada") - 0.05, ouv = seg("acao") - 0.05, tre = c.a_proposta - 0.65, car = c.a_cartorio - 0.45, doc = c.a_foto - 0.75, env = c.a_escrito - 1.3, cas = c.a_casou - 1.0, fim = seg("desfecho") - 0.05;
  const s1 = w(-0.5, som - 0.2), s2 = w(som, pal - 0.2), s3 = w(pal, esc - 0.2), s4 = w(esc, vir - 0.2), s5 = w(vir, ouv - 0.2), s6 = w(ouv, tre - 0.2), s7 = w(tre, car - 0.15), s8 = w(car, doc - 0.2), s9 = w(doc, env - 0.2), s10 = w(env, cas - 0.2), s11 = w(cas, fim - 0.2), s12 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const voa = 18 * Math.sin(t * 1.6), troca = t < c.v_luiz ? "Luiz" : Math.floor((t - c.v_luiz) / 0.55) % 2 ? "Luiz" : "Luis";
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_bravo, s: 1.0, e: ease.inOut }, { t: c.t_radio, s: 1.02, e: ease.inOut }, { t: c.t_palavra, s: 1.0, e: ease.inOut }, { t: c.t_nacionalidad, s: 1.02, e: ease.inOut }, { t: c.p_alfa, s: 1.0, e: ease.inOut }, { t: c.p_juliett, s: 1.02, e: ease.inOut }, { t: c.v_luiz, s: 1.0, e: ease.inOut }, { t: c.a_telefone, s: 1.02, e: ease.inOut }, { t: c.a_proposta, s: 1.0, e: ease.inOut }, { t: c.a_contrato, s: 1.02, e: ease.inOut }, { t: c.a_escritura, s: 1.0, e: ease.inOut }, { t: c.a_cartorio, s: 1.02, e: ease.inOut }, { t: c.a_devolver, s: 1.0, e: ease.inOut }, { t: c.a_foto, s: 1.02, e: ease.inOut }, { t: c.a_letra, s: 1.0, e: ease.inOut }, { t: c.a_escrito, s: 1.02, e: ease.inOut }, { t: c.a_casou, s: 1.0, e: ease.inOut }, { t: c.a_certidao, s: 1.02, e: ease.inOut }, { t: c.d_ouvido, s: 1.0, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · a letra vira palavra */}
          {s1 > 0.01 ? <g opacity={s1}><Halo x={540} y={860} r={480} p={0.6} cor={A.hex} /><Avi x={530} y={1060 + voa} s={1.2} />{li(c.h_bravo) < 0.5 ? <Bal x={700} y={700} l={150} txt="B" s={150} /> : <Bal x={640} y={700} l={440} txt="Bravo" s={150} cor={A.hex} c2={A.hex} />}</g> : null}
          {/* 2 · mesmo som */}
          {s2 > 0.01 ? <g opacity={s2}><Halo x={540} y={800} r={480} p={0.55} cor={VIVA} />{["B", "D", "T"].map((k, i) => <Qdr key={k} x={230 + i * 310} y={760} txt={k} s={170} q={li(c.t_radio + i * 0.5)} onda={li(c.t_radio + i * 0.5) > 0.5} />)}<Tx x={540} y={1110} s={64} cor={VIVA} o={li(c.t_radio + 1.6)}>quase o mesmo som</Tx></g> : null}
          {/* 3 · uma palavra para cada */}
          {s3 > 0.01 ? <g opacity={s3}><Halo x={540} y={800} r={480} p={0.55} cor={A.hex} />{["Bravo", "Delta", "Tango"].map((k, i) => <Qdr key={k} x={222 + i * 318} y={690} l={292} h={190} txt={k} s={78} q={li(c.t_palavra + i * 0.25)} />)}<path d="M80 1180 H1000" {...L} stroke={NOIR.cinza} strokeWidth={10} />{[0, 1, 2, 3, 4, 5].map((i) => <Figura key={i} t={t} x={165 + i * 150} y={1176} s={0.8} pose={i % 2 ? "pe" : "celular"} tom={li(c.t_nacionalidad - 0.6 + i * 0.12) > 0.5 ? "verde" : "cinza"} />)}<Tx x={540} y={868} s={56} cor={A.hex} o={li(c.t_nacionalidad)}>31 nacionalidades</Tx></g> : null}
          {/* 4 · Alfa e Juliett */}
          {s4 > 0.01 ? <g opacity={s4}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} />{([[700, c.p_alfa, "Al", "f", "a", "com F"], [970, c.p_juliett, "Julie", "tt", "", "dois tês"]] as [number, number, string, string, string, string][]).map(([y, k, a, b, d, r]) => <g key={y} opacity={0.35 + 0.65 * li(k)}><rect x={90} y={y - 115} width={900} height={230} rx={24} {...L} stroke={li(k) > 0.5 ? A.hex : NOIR.cinza} strokeWidth={13} fill={FUNDO} /><text x={370} y={y + 46} textAnchor="middle" fontFamily="Manrope" fontWeight={800} fontSize={134} fill={NOIR.branco}>{a}<tspan fill={A.hex}>{b}</tspan>{d}</text><Tx x={805} y={y + 20} s={62} cor={A.hex}>{r}</Tx></g>)}</g> : null}
          {/* 5 · Luiz com Z ou com S */}
          {s5 > 0.01 ? <g opacity={s5}><Halo x={540} y={860} r={480} p={0.55} cor={VIVA} /><Bal x={600} y={740} l={520} txt={troca} s={180} cor={li(c.v_luiz) > 0.5 ? VIVA : NOIR.branco} /><path d="M80 1180 H1000" {...L} stroke={NOIR.cinza} strokeWidth={10} /><Figura t={t} x={540} y={1176} s={1.1} pose="celular" tom="verde" /></g> : null}
          {/* 6 · ouviu e escreveu */}
          {s6 > 0.01 ? <g opacity={s6}><Halo x={540} y={860} r={480} p={0.55} cor={VIVA} /><Orl x={260} y={830} s={1.25} cor={li(c.a_telefone) > 0.5 ? VIVA : NOIR.branco} /><path d="M440 830 H560 M530 796 L564 830 L530 864" {...L} stroke={NOIR.cinza} strokeWidth={15} opacity={li(c.a_telefone + 0.7)} /><g opacity={0.35 + 0.65 * li(c.a_telefone + 0.9)}><Pnm x={775} y={830} l={360} h={460} nome="Luis?" s={104} cn={VIVA} /></g><Tx x={260} y={1110} s={58}>ouviu</Tx><Tx x={775} y={1150} s={58} o={li(c.a_telefone + 0.9)}>escreveu</Tx></g> : null}
          {/* 7 · o erro anda */}
          {s7 > 0.01 ? <g opacity={s7}><Halo x={540} y={860} r={480} p={0.55} cor={VIVA} />{([["proposta", c.a_proposta], ["contrato", c.a_contrato], ["escritura", c.a_escritura]] as [string, number][]).map(([r, k], i) => <g key={r} opacity={0.35 + 0.65 * li(k)}><Pnm x={215 + i * 325} y={820} l={262} h={400} nome="Luis" cn={li(k) > 0.5 ? VIVA : NOIR.cinza} rot={r} s={88} /></g>)}</g> : null}
          {/* 8 · o cartório devolve */}
          {s8 > 0.01 ? <g opacity={s8}><Halo x={540} y={860} r={480} p={0.55} cor={VIVA} /><Pnm x={270} y={800} l={320} h={420} nome="Luis" cn={VIVA} s={104} /><Dcm x={745} y={800} s={0.92} cor={NOIR.branco} /><Tx x={270} y={1100} s={54}>escritura</Tx><Tx x={745} y={1040} s={54}>documento</Tx><g opacity={li(c.a_devolver)} transform="translate(270 925) rotate(-7)"><rect x={-185} y={-52} width={370} height={104} rx={18} {...L} stroke={VIVA} strokeWidth={15} fill={FUNDO} /><Tx x={0} y={24} s={66} cor={VIVA}>DEVOLVE</Tx></g></g> : null}
          {/* 9 · copie do documento */}
          {s9 > 0.01 ? <g opacity={s9}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><Dcm x={540} y={760} s={1.05} /><path d="M206 610 V550 H266 M814 550 H874 V610 M874 910 V970 H814 M266 970 H206 V910" {...L} stroke={A.hex} strokeWidth={14} opacity={li(c.a_foto) * (1 - 0.7 * li(c.a_letra))} />{["L", "U", "I", "Z"].map((k, i) => { const q = li(c.a_letra - 0.1 + i * 0.3); return <g key={k} transform={`translate(${255 + i * 190} 1090)`} opacity={0.35 + 0.65 * q}><rect x={-76} y={-80} width={152} height={160} rx={18} {...L} stroke={q > 0.5 ? A.hex : NOIR.cinza} strokeWidth={13} fill={FUNDO} />{q > 0.5 ? <Tx x={0} y={36} s={104} cor={A.hex}>{k}</Tx> : null}</g>; })}</g> : null}
          {/* 10 · está igual? */}
          {s10 > 0.01 ? <g opacity={s10}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><rect x={110} y={600} width={640} height={280} rx={36} {...L} stroke={li(c.a_escrito) > 0.5 ? A.hex : NOIR.branco} strokeWidth={14} fill={FUNDO} /><Tx x={430} y={715} s={82}>Luiz Souza</Tx><Tx x={430} y={816} s={62} cor={A.hex}>está igual?</Tx><g opacity={li(c.a_escrito + 1.0)}><rect x={620} y={950} width={350} height={170} rx={36} {...L} stroke={NOIR.branco} strokeWidth={14} fill={FUNDO} /><Tx x={745} y={1058} s={72}>está</Tx><path d="M856 1034 L880 1058 L926 1006" {...L} stroke={A.hex} strokeWidth={17} /></g></g> : null}
          {/* 11 · mudou de nome */}
          {s11 > 0.01 ? <g opacity={s11}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><g {...L} stroke={li(c.a_casou) > 0.5 ? A.hex : NOIR.branco} strokeWidth={17}><circle cx={250} cy={720} r={86} /><circle cx={360} cy={720} r={86} /></g><Tx x={305} y={930} s={62}>Ana Lima</Tx><path d="M305 964 V1024 M278 998 L305 1028 L332 998" {...L} stroke={NOIR.cinza} strokeWidth={13} /><Tx x={305} y={1100} s={62} cor={A.hex}>Ana Souza</Tx><g opacity={0.3 + 0.7 * li(c.a_certidao)}><Pnm x={770} y={820} l={370} h={470} nome="certidão" cor={li(c.a_certidao) > 0.5 ? A.hex : NOIR.branco} s={74} /></g></g> : null}
          {/* 12 · não de ouvido */}
          {s12 > 0.01 ? <g opacity={s12}><Halo x={540} y={860} r={480} p={0.65} cor={A.hex} /><g opacity={1 - 0.45 * li(c.d_ouvido)}><Orl x={230} y={840} s={1.15} cor={NOIR.branco} /></g><path d="M110 1010 L350 670" {...L} stroke={VIVA} strokeWidth={24} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - prog(t, c.d_ouvido - 0.5, 0.35))} opacity={li(c.d_ouvido - 0.2)} /><Dcm x={715} y={840} s={0.98} /></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={som - 0.2} linhas={[{ texto: "POR QUE ELE", size: 88 }, { texto: "NÃO FALA B?", cor: "verde", size: 96 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={som + 0.25} ate={pal - 0.2} linhas={[{ texto: "NO RÁDIO", size: 96 }, { texto: "TUDO PARECE IGUAL", cor: "verde", size: 70 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={pal + 0.25} ate={esc - 0.2} linhas={[{ texto: "CADA LETRA", size: 90 }, { texto: "UMA PALAVRA", cor: "verde", size: 92 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={esc + 0.25} ate={vir - 0.2} linhas={[{ texto: "ATÉ A ESCRITA", size: 84 }, { texto: "MUDOU", cor: "verde", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vir + 0.25} ate={ouv - 0.2} linhas={[{ texto: "E O NOME DO", size: 84 }, { texto: "SEU CLIENTE?", cor: "verde", size: 92 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={ouv + 0.25} ate={tre - 0.2} linhas={[{ texto: "ESCREVEU", size: 96 }, { texto: "DE OUVIDO", cor: "verde", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={tre + 0.25} ate={car - 0.15} linhas={[{ texto: "O ERRO", size: 100 }, { texto: "FOI JUNTO", cor: "verde", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={car + 0.3} ate={doc - 0.2} linhas={[{ texto: "O CARTÓRIO", size: 90 }, { texto: "COMPARA", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={doc + 0.25} ate={env - 0.2} linhas={[{ texto: "COPIE DO", size: 96 }, { texto: "DOCUMENTO", cor: "verde", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={env + 0.25} ate={cas - 0.2} linhas={[{ texto: "PEÇA PARA", size: 94 }, { texto: "CONFERIR", cor: "verde", size: 102 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={cas + 0.25} ate={fim - 0.2} linhas={[{ texto: "CASOU E", size: 98 }, { texto: "MUDOU O NOME?", cor: "verde", size: 80 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "NOME NÃO SE", size: 88 }, { texto: "ESCREVE DE OUVIDO", cor: "verde", size: 68 }]} top={250} respiro={20} />
    </div>
  );
};
