# QA — ATIVO-D1217-10 · "O cachorro na visita" (Esteira Editorial Diária · grade 17/12/2026 10h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-17/ATIVO-D1217-10_o_cachorro_na_visita.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território CORRETOR NA VIDA REAL (pesquisa da Skill Mestre) · PUSH. Modelo: **Primeiro modelo — Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Situação de rotina, sem estatística; personagens e cachorro ilustrativos.
- A legenda não trata o animal como problema do dono e lembra avisar o cliente sobre alergia.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). Voz congelada em `PRODUCAO/episodes/ATIVO-D1217-10/narration_source.wav`.
- Narração 28,8 s · 157 palavras/min · ASR 1,000 (75/75). Vídeo 31,1 s.
- **Pontos para ouvir:**
  - 'proprietário' e 'protagonista'.

## Som
- Trilha **T01** do catálogo (licença `autorizada`: autorização do autor informada pelo cliente em 24/11/2026, `TRILHAS/licencas/autorizacao_autor_2026-11-24.md`), adaptada à história por `adaptar_trilha.py` (SHORTEN, velocidade 0.0%): virada → seção cama2 em 13.0 s (alvo 13.16 s). Mixagem v2 com ducking em 2 bandas; trilha nas pausas a -4.0 LU da voz (24/11/2026: +6 dB, ordem do cliente); portão de inteligibilidade: narração 0.987 × mixagem 0.973 (queda 1.4 pontos, aprovado).
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.10 LUFS, TP -1.96 dBTP, LRA 4.00; narração -17.84 · trilha -24.96 · efeitos -40.47 LUFS; 19 eventos de efeito.
- Risco residual da trilha: reconhecimento automático de áudio das plataformas (acompanhar após a publicação).

## Validação
- `validate.py`: 11/11 checagens OK — Dimensões 1080x1920: 1080x1920 · Codec de vídeo H.264: h264 · Pixel format yuv420p: yuv420p · 30 fps: 30/1 · Áudio AAC presente: aac · Duração = timeline (±0,1 s): 31.10 s (timeline 31.10 s) · Decodificação sem erros: ok · Loudness entre -16 e -14 LUFS: -15.12 LUFS · True peak ≤ -1 dBTP: -1.68 dBTP · Sem trechos pretos ≥ 0,2 s: nenhum · Sem silêncio total ≥ 0,4 s: nenhum · 16.33 MB.
- `editorial_check` 0 erro (avisos revisados) (inclui `sistema_visual_check` do episódio). Folha de quadros (1 quadro/s) revisada antes do render final; correções feitas: ver `## Revisão visual`.
- Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Prévia 1: o plano da virada ficava vazio até 'imóvel' → a casa entra no início do plano. A maçaneta dourada foi trocada por cinza (paleta do Nível 1).
- Inteligibilidade: queda de 1,4 ponto com T01.
- motion_check 14,8% parados, maior trecho 0,8 s; aviso de luminância em 1 quadro do fecho (verde do CTA).
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): 0 erro.

## Cenas
1. Gancho — A PORTA ABRIU: a porta se abre e o cachorro pula na cliente antes do proprietário: SUSTO!.
2. A REAÇÃO — MEDO; o filho se esconde atrás da perna; NINGUÉM OLHOU A CASA.
3. O CUSTO — 5 MINUTOS DE VISITA; o holofote no cachorro: ASSUNTO: O CACHORRO.
4. A VIRADA — O PROTAGONISTA: a casa entra sob o holofote verde: É O IMÓVEL.
5. COMBINE — NA VÉSPERA; checklist COM O PROPRIETÁRIO: TEM ANIMAL EM CASA? / ONDE ELE VAI FICAR / DURANTE A VISITA, cada item marca na palavra.
6. LEMBROU DA SALA / SEM SUSTO — família feliz; confete.
7. Fecho — CtaCartoon curto, campo SISTEMA, módulos e logo.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fonte Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); efeitos sintetizados por `tools/build_audio.py`; trilha do catálogo `TRILHAS/` com autorização do autor (status `autorizada`, 24/11/2026). O áudio da trilha não entra no Git.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1217-10 --source episodes/ATIVO-D1217-10/narration_source.wav && python3 tools/build_audio.py ATIVO-D1217-10 && bash tools/render_episode.sh ATIVO-D1217-10
```
