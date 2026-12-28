# QA — ATIVO-D0201-12 · "E se o imóvel vazio te ligasse?" (Esteira Editorial Diária · grade 01/02/2027 12h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-02-01/ATIVO-D0201-12_e_se_o_imovel_te_ligasse.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território E SE…? (hipótese e exercício autorais). · PUSH. Modelo: **Maquete 3D**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Hipótese autoral. Sem dado estatístico; os 40 dias são ilustrativos.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0201-12/narration_source.wav`.
- Narração 39.0 s · 185 palavras/min · ASR 0.967 (116/120). Vídeo 41.3 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): Recolha, está.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T03**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.29 LUFS, TP -2.99 dBTP, LRA 5.00; narração -17.82 · trilha -36.29 · efeitos -40.13 LUFS; 19 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 41.30 s (timeline 41.30 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.30 LUFS
OK   True peak ≤ -1 dBTP → -2.96 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 21.91, "duration": 41.3, "video_bitrate_kbps": 3981, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_035.png: luminância média 52 (≤ 45) / rodapé 2 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 35.2% de quadros parados, maior trecho parado 1.6 s, movimento médio 1.62.

## Cenas
1. Gancho — E se o imóvel vazio pudesse te ligar?
2. Take 01 — 40 dias e a torneira.
3. Take 02 — cartas e ralo seco.
4. Virada — quem conta é o cliente.
5. Take 03 — quinze minutos por mês.
6. Desfecho — ele mostra na visita.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0201-12 --source episodes/ATIVO-D0201-12/narration_source.wav && python3 tools/build_audio.py ATIVO-D0201-12 && bash tools/render_episode.sh ATIVO-D0201-12
```
