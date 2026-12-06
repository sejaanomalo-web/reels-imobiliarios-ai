# QA — ATIVO-D1217-12 · "O lead que todos viram" (Esteira Editorial Diária · grade 17/12/2026 12h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-17/ATIVO-D1217-12_o_lead_que_todos_viram.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território FORA DA BOLHA (pesquisa da Skill Mestre) · PULL. Modelo: **Segundo modelo — Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Darley & Latané (1968), Journal of Personality and Social Psychology: numa suposta crise de saúde ouvida por interfone, 85% dos que se achavam sozinhos buscaram ajuda antes do fim do pedido (cerca de um minuto); com quatro outros supostos ouvintes, 31%.
- Os 'outros' eram gravações: a fala diz 'achavam que havia'; as quatro figuras aparecem como fantasmas.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). Voz congelada em `PRODUCAO/episodes/ATIVO-D1217-12/narration_source.wav`.
- Narração 34,3 s · 157 palavras/min · ASR 0,895 (77/90). Vídeo 36,6 s.
- **Pontos para ouvir:**
  - 'mil novecentos e sessenta e oito' e 'trinta e um por cento'.

## Som
- Trilha **T04** do catálogo (licença `autorizada`: autorização do autor informada pelo cliente em 24/11/2026, `TRILHAS/licencas/autorizacao_autor_2026-11-24.md`), adaptada à história por `adaptar_trilha.py` (SHORTEN, velocidade 0.0%): virada → seção b em 17.455 s (alvo 18.12 s); insight → seção a2 em 24.0 s (alvo 24.36 s). Mixagem v2 com ducking em 2 bandas; trilha nas pausas a -4.0 LU da voz (24/11/2026: +6 dB, ordem do cliente); portão de inteligibilidade: narração 0.833 × mixagem 0.822 (queda 1.1 pontos, aprovado).
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.15 LUFS, TP -1.99 dBTP, LRA 3.60; narração -19.41 · trilha -28.77 · efeitos -38.83 LUFS; 18 eventos de efeito.
- Risco residual da trilha: reconhecimento automático de áudio das plataformas (acompanhar após a publicação).

## Validação
- `validate.py`: 11/11 checagens OK — Dimensões 1080x1920: 1080x1920 · Codec de vídeo H.264: h264 · Pixel format yuv420p: yuv420p · 30 fps: 30/1 · Áudio AAC presente: aac · Duração = timeline (±0,1 s): 36.65 s (timeline 36.63 s) · Decodificação sem erros: ok · Loudness entre -16 e -14 LUFS: -15.17 LUFS · True peak ≤ -1 dBTP: -1.92 dBTP · Sem trechos pretos ≥ 0,2 s: nenhum · Sem silêncio total ≥ 0,4 s: nenhum · 12.89 MB.
- `editorial_check` 0 erro (avisos revisados) (inclui `sistema_visual_check` do episódio). Folha de quadros (1 quadro/s) revisada antes do render final; correções feitas: ver `## Revisão visual`.
- Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Prévia 1: as pílulas de 85% e de NOME encostavam nas figuras → subiram para a faixa de 590 px e para 925 px.
- Inteligibilidade: queda de 1,1 ponto com T04 (o Whisper escreve os números em algarismos; a fala está correta).
- motion_check 56,7% parados (noir lento), maior trecho 1,3 s.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): 0 erro.

## Cenas
1. Gancho — UM EXPERIMENTO DE 1968: a figura sentada na cabine ouve o interfone; SOZINHO; ela se levanta em verde: AJUDOU.
2. 85% × 31% — SOZINHO: 85%; a câmera abre para a segunda cabine com quatro figuras-fantasma: + 4 OUVINDO; a figura fica parada: COM 4: 31%.
3. QUANDO TODOS VEEM, NINGUÉM AGE — cinco figuras: CADA UM ESPERA O OUTRO.
4. NO GRUPO É IGUAL — travelling para o balão do grupo com um lead: LEAD NOVO NO GRUPO / TODO MUNDO VÊ (todos no celular) / NINGUÉM RESPONDE (o balão fica vermelho).
5. UM LEAD, UM NOME — o holofote verde escolhe uma figura, que aponta: SAI COM UM NOME.
6. RESPONSABILIDADE TEM DONO — DIVIDIDA POR TODOS = DE NINGUÉM.
7. Fecho — CtaNoir: campo SISTEMA, módulos e logo por partículas.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fonte Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); efeitos sintetizados por `tools/build_audio.py`; trilha do catálogo `TRILHAS/` com autorização do autor (status `autorizada`, 24/11/2026). O áudio da trilha não entra no Git.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1217-12 --source episodes/ATIVO-D1217-12/narration_source.wav && python3 tools/build_audio.py ATIVO-D1217-12 && bash tools/render_episode.sh ATIVO-D1217-12
```
