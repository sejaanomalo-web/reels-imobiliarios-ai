# QA — ATIVO-D1228-12 · "E se ele lesse o regimento?" (Esteira Editorial Diária · grade 28/12/2026 12h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-28/ATIVO-D1228-12_e_se_ele_lesse_o_regimento.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território E SE…? (regimento interno e convenção antes da proposta) · PUSH. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Premissa hipotética; regras citadas como exemplos comuns de regimentos ('em muitos prédios'); a fala não afirma regra de nenhum prédio específico.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1228-12/narration_source.wav`.
- Narração 42.8 s · 170 palavras/min · ASR 0.988 (120/121). Vídeo 45.1 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): lesse.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T03**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.06 LUFS, TP -2.96 dBTP, LRA 3.60; narração -18.61 · trilha -38.58 · efeitos -40.78 LUFS; 27 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 45.12 s (timeline 45.10 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.07 LUFS
OK   True peak ≤ -1 dBTP → -2.70 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 23.15, "duration": 45.12, "video_bitrate_kbps": 3843, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folha revisada 1×; sem ajustes (etiquetas acima da legenda, carimbos na palavra).
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_041.png: luminância média 47 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 14.0% de quadros parados, maior trecho parado 0.9 s, movimento médio 3.24.

## Cenas
1. Gancho — E SE…? o comprador e o livro REGIMENTO.
2. EM MUITOS PRÉDIOS: mudança, obra, vaga, áreas comuns.
3. O RISCO: reforma, temporada, DEPOIS DA ASSINATURA.
4. A VIRADA: O MANUAL DO PRÉDIO.
5. O MÉTODO: checklist ANTES DA PROPOSTA.
6. Fecho: COMPRA SEM SURPRESA; CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1228-12 --source episodes/ATIVO-D1228-12/narration_source.wav && python3 tools/build_audio.py ATIVO-D1228-12 && bash tools/render_episode.sh ATIVO-D1228-12
```
