# QA — ATIVO-D0114-21 · "A véspera da assinatura" (Esteira Editorial Diária · grade 14/01/2027 21h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-14/ATIVO-D0114-21_a_vespera_da_assinatura.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território IDEIA QUE MUDA O JOGO (cena ilustrativa, sem dado estatístico) · PUSH. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Situação de rotina, ilustrativa; sem dados.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0114-21/narration_source.wav`.
- Narração 37.8 s · 178 palavras/min · ASR 0.982 (110/112). Vídeo 40.1 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): quando.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T02**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -14.98 LUFS, TP -2.94 dBTP, LRA 3.70; narração -20.33 · trilha -38.36 · efeitos -40.09 LUFS; 21 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 40.11 s (timeline 40.10 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.00 LUFS
OK   True peak ≤ -1 dBTP → -2.74 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 18.44, "duration": 40.11, "video_bitrate_kbps": 3415, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; letras do sono afastadas da legenda.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_036.png: luminância média 48 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 13.5% de quadros parados, maior trecho parado 0.9 s, movimento médio 4.13.

## Cenas
1. Gancho — três da manhã e o cliente acordado.
2. As três perguntas da madrugada.
3. Para o corretor, rotina; para ele, a primeira vez.
4. Virada — o que assusta é o escuro.
5. O roteiro do dia em quatro itens.
6. Pode parar e perguntar.
7. Desfecho — cinco linhas, uma noite de sono.
8. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0114-21 --source episodes/ATIVO-D0114-21/narration_source.wav && python3 tools/build_audio.py ATIVO-D0114-21 && bash tools/render_episode.sh ATIVO-D0114-21
```
