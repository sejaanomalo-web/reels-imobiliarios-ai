# QA — ATIVO-D0227-21 · "A comissão caiu" (Esteira Editorial Diária · grade 27/02/2027 21h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-02-27/ATIVO-D0227-21_a_comissao_caiu.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território IDEIA QUE MUDA O JOGO. · PUSH. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Lei 7.713 de 1988, artigo 8º, sobre recolhimento mensal de quem recebe de pessoa física; Contabilizei e Meu Contador Online, sobre comissão de corretor autônomo; Creci São Paulo, material sobre tributação. A reserva de três meses é sugestão editorial.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0227-21/narration_source.wav`.
- Narração 47.4 s · 169 palavras/min · ASR 1.000 (134/134). Vídeo 49.8 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T02**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.20 LUFS, TP -2.98 dBTP, LRA 4.10; narração -19.36 · trilha -38.10 · efeitos -40.09 LUFS; 20 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 49.77 s (timeline 49.77 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.22 LUFS
OK   True peak ≤ -1 dBTP → -2.93 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 22.43, "duration": 49.77, "video_bitrate_kbps": 3342, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_046.png: luminância média 48 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 17.1% de quadros parados, maior trecho parado 0.8 s, movimento médio 3.6.

## Cenas
1. Gancho — A comissão caiu na conta. E, em três dias, metade já tinha dono.
2. Take 01 — televisão e jantar.
3. Take 02 — dois meses sem venda e um imposto.
4. Virada — é o dinheiro até a próxima.
5. Take 03 — três potes na ordem.
6. Desfecho — atende sem desespero.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0227-21 --source episodes/ATIVO-D0227-21/narration_source.wav && python3 tools/build_audio.py ATIVO-D0227-21 && bash tools/render_episode.sh ATIVO-D0227-21
```
