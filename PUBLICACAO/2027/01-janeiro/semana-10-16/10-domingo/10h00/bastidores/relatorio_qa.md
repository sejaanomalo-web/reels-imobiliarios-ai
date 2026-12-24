# QA — ATIVO-D0110-10 · "Ele filmou a visita inteira" (Esteira Editorial Diária · grade 10/01/2027 10h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-10/ATIVO-D0110-10_ele_filmou_a_visita.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território CORRETOR NA VIDA REAL (cena ilustrativa, sem dado estatístico) · PULL. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Cena ilustrativa de rotina, sem dado estatístico.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0110-10/narration_source.wav`.
- Narração 40.5 s · 178 palavras/min · ASR 0.992 (119/120). Vídeo 42.9 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): para.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T05**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -14.87 LUFS, TP -2.95 dBTP, LRA 2.80; narração -19.78 · trilha -38.17 · efeitos -40.34 LUFS; 22 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 42.90 s (timeline 42.90 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -14.88 LUFS
OK   True peak ≤ -1 dBTP → -2.69 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 22.0, "duration": 42.9, "video_bitrate_kbps": 3840, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; CORREDOR e NÃO ENTENDEU ajustados ao cartão; celular do último plano descido (encostava no título).
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_039.png: luminância média 47 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 13.3% de quadros parados, maior trecho parado 0.9 s, movimento médio 3.99.

## Cenas
1. Gancho — o cliente filma tudo, torto.
2. Em casa, a esposa não entende.
3. O vídeo: chão, teto, metade da pia e a voz falando da vaga.
4. No sofá — a sala fica para que lado?
5. Virada — cômodos soltos: faltou o caminho.
6. Grave você: um minuto, sem cortar.
7. Rota porta, corredor, quarto e janela em silêncio.
8. Desfecho — a visita dela.
9. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0110-10 --source episodes/ATIVO-D0110-10/narration_source.wav && python3 tools/build_audio.py ATIVO-D0110-10 && bash tools/render_episode.sh ATIVO-D0110-10
```
