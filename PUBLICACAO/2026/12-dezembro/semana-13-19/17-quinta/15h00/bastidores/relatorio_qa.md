# QA — ATIVO-D1217-15 · "O sofá cabe?" (Esteira Editorial Diária · grade 17/12/2026 15h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-17/ATIVO-D1217-15_o_sofa_cabe.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território IDEIA QUE MUDA O JOGO (pesquisa da Skill Mestre) · PUSH. Modelo: **Terceiro modelo — Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Medidas da sala e dos móveis (sofá 2,60 m, parede 3,20 m, mesa 1,60 m, cama 1,58 m) são ilustrativas e marcadas como MEDIDAS ILUSTRATIVAS na tela.
- Sem dado estatístico: a tese é prática (dúvida não respondida na visita pesa contra a compra).

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). Voz congelada em `PRODUCAO/episodes/ATIVO-D1217-15/narration_source.wav`.
- Narração 26,8 s · 173 palavras/min · ASR 1,000 (77/77). Vídeo 29,1 s.
- **Pontos para ouvir:**
  - 'dois metros e sessenta' e 'trena'.

## Som
- Trilha **T02** do catálogo (licença `autorizada`: autorização do autor informada pelo cliente em 24/11/2026, `TRILHAS/licencas/autorizacao_autor_2026-11-24.md`), adaptada à história por `adaptar_trilha.py` (SHORTEN, velocidade 0.0%): virada → seção frase3 em None s (alvo 11.96 s); insight → seção climax em 11.04 s (alvo 15.64 s); resolucao → seção resolucao em None s (alvo 21.24 s). Mixagem v2 com ducking em 2 bandas; trilha nas pausas a -4.0 LU da voz (24/11/2026: +6 dB, ordem do cliente); portão de inteligibilidade: narração 0.974 × mixagem 0.961 (queda 1.3 pontos, aprovado).
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.01 LUFS, TP -1.95 dBTP, LRA 3.00; narração -18.03 · trilha -29.02 · efeitos -39.99 LUFS; 16 eventos de efeito.
- Risco residual da trilha: reconhecimento automático de áudio das plataformas (acompanhar após a publicação).

## Validação
- `validate.py`: 11/11 checagens OK — Dimensões 1080x1920: 1080x1920 · Codec de vídeo H.264: h264 · Pixel format yuv420p: yuv420p · 30 fps: 30/1 · Áudio AAC presente: aac · Duração = timeline (±0,1 s): 29.12 s (timeline 29.10 s) · Decodificação sem erros: ok · Loudness entre -16 e -14 LUFS: -15.05 LUFS · True peak ≤ -1 dBTP: -1.59 dBTP · Sem trechos pretos ≥ 0,2 s: nenhum · Sem silêncio total ≥ 0,4 s: nenhum · 15.97 MB.
- `editorial_check` 0 erro (avisos revisados) (inclui `sistema_visual_check` do episódio). Folha de quadros (1 quadro/s) revisada antes do render final; correções feitas: ver `## Revisão visual`.
- Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Prévia 1: as cotas do sofá e da parede se sobrepunham → sofá subiu (y 430) e a cota foi para y 580.
- Prévia 2: a chamada CABE cobria as cotas → descida para y 552.
- Inteligibilidade: queda de 1,3 ponto com T02.
- motion_check 19,0% parados, maior trecho 2,1 s.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): 0 erro.

## Cenas
1. Gancho — O SOFÁ CABE?: a sala vazia se desenha, o sofá do cliente entra com a pergunta CABE?
2. A DÚVIDA FOI EMBORA — NINGUÉM SABIA (vermelho), o cliente não compra a sala vazia: SALA VAZIA.
3. A SALA COM AS COISAS DELE — ESTANTE, MESA e SOFÁ entram; cotas SOFÁ 2,60 M e PAREDE 3,20 M.
4. A MEDIDA RESPONDE — mergulho no sofá; medida responde mais que elogio.
5. PEÇA AS MEDIDAS — ficha SOFÁ/MESA/CAMA com cotas, TRENA NA VISITA e chamada CABE.
6. JÁ SE VÊ MORANDO ALI — o sofá acende em verde.
7. Fecho — campo SISTEMA na prancha, módulos IMÓVEIS/LEADS/ATENDIMENTOS e logo.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fonte Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); efeitos sintetizados por `tools/build_audio.py`; trilha do catálogo `TRILHAS/` com autorização do autor (status `autorizada`, 24/11/2026). O áudio da trilha não entra no Git.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1217-15 --source episodes/ATIVO-D1217-15/narration_source.wav && python3 tools/build_audio.py ATIVO-D1217-15 && bash tools/render_episode.sh ATIVO-D1217-15
```
