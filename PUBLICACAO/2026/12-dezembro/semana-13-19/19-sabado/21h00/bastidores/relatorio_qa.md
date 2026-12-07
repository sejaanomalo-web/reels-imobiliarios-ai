# QA — ATIVO-D1219-21 · "Como é mesmo o seu nome?" (Esteira Editorial Diária · grade 19/12/2026 21h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-19/ATIVO-D1219-21_como_e_mesmo_o_seu_nome.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território CORRETOR NA VIDA REAL (pesquisa da Skill Mestre) · PUSH. Modelo: **Primeiro modelo — Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Moray (1959), Quarterly Journal of Experimental Psychology: escuta dicotômica, cerca de 1/3 dos participantes percebeu o próprio nome no canal que deviam ignorar.
- Replicações: Wood e Cowan (1995) 34,6%; Röer e Cowan (2021) 29%. A fala diz 'num estudo clássico' e 'cerca de um terço' (selo ≈ 1 EM 3).
- Personagens e diálogo ilustrativos; sem promessa de resultado.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). Voz congelada em `PRODUCAO/episodes/ATIVO-D1219-21/narration_source.wav`.
- Narração 39,4 s · 167 palavras/min · ASR 0,986 (109/110). Vídeo 41,7 s.
- **Pontos para ouvir:**
  - 'cerca de um terço' e 'ignorar'.

## Som
- Trilha **T01** do catálogo (licença `autorizada`: autorização do autor informada pelo cliente em 24/11/2026, `TRILHAS/licencas/autorizacao_autor_2026-11-24.md`), adaptada à história por `adaptar_trilha.py` (SHORTEN, velocidade 0.0%): virada → seção cama2 em 21.0 s (alvo 20.76 s). Mixagem v2 com ducking em 2 bandas; trilha nas pausas a -4.0 LU da voz (24/11/2026: +6 dB, ordem do cliente); portão de inteligibilidade: narração 0.918 × mixagem 0.945 (queda -2.7 pontos, aprovado).
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.03 LUFS, TP -1.89 dBTP, LRA 3.00; narração -19.87 · trilha -27.23 · efeitos -40.68 LUFS; 22 eventos de efeito.
- Risco residual da trilha: reconhecimento automático de áudio das plataformas (acompanhar após a publicação).

## Validação
- `validate.py`: 11/11 checagens OK — Dimensões 1080x1920: 1080x1920 · Codec de vídeo H.264: h264 · Pixel format yuv420p: yuv420p · 30 fps: 30/1 · Áudio AAC presente: aac · Duração = timeline (±0,1 s): 41.75 s (timeline 41.73 s) · Decodificação sem erros: ok · Loudness entre -16 e -14 LUFS: -15.05 LUFS · True peak ≤ -1 dBTP: -1.70 dBTP · Sem trechos pretos ≥ 0,2 s: nenhum · Sem silêncio total ≥ 0,4 s: nenhum · 21.3 MB.
- `editorial_check` 0 erro (avisos revisados) (inclui `sistema_visual_check` do episódio). Folha de quadros (1 quadro/s) revisada antes do render final; correções feitas: ver `## Revisão visual`.
- Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Prévia 1: os fones não apareciam (escuros e ancorados em 0,0) → fones claros, Pop na posição da cabeça; checklist reduzido para escala 1.
- sistema_visual_check: 1 aviso de luminância 46 (> 45) no quadro f037 (holofote verde da prática), aceito — fundo continua escuro, texto legível.
- motion_check 14,2% parados, maior trecho 0,8 s.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): 0 erro.

## Cenas
1. Gancho — O CORRETOR TRAVOU: balão 'OI, TUDO BEM, …' vira '…'; carimbo ESQUECEU O NOME.
2. O PROBLEMA — 2ª CONVERSA: o cliente lembrava O FILHO, A MUDANÇA, O TRABALHO; carimbo NEM O NOME.
3. O NOME PESA — ESTUDO CLÁSSICO: fones, BLÁ BLÁ → …SEU NOME…; carimbo ≈ 1 EM 3 / OUVIU O PRÓPRIO NOME; CANAL IGNORADO.
4. A VIRADA — crachá OLÁ, MEU NOME É; carimbo PERCEBE A FALTA.
5. NA PRÁTICA — FICHA DO CLIENTE (NOME ✓, 1 DETALHE ✓) + O FILHO, O CACHORRO, O TRABALHO NOVO.
6. O RESULTADO — 'OI, JOÃO!': COMECE PELO NOME, ELE VAI NOTAR.
7. Fecho — campo COMENTE SISTEMA, IMÓVEIS/LEADS/ATENDIMENTOS, SEGUIR, logo.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fonte Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); efeitos sintetizados por `tools/build_audio.py`; trilha do catálogo `TRILHAS/` com autorização do autor (status `autorizada`, 24/11/2026). O áudio da trilha não entra no Git.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1219-21 --source episodes/ATIVO-D1219-21/narration_source.wav && python3 tools/build_audio.py ATIVO-D1219-21 && bash tools/render_episode.sh ATIVO-D1219-21
```
