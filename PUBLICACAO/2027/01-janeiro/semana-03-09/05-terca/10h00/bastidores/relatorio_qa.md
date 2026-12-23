# QA — ATIVO-D0105-10 · "Cadê o lustre?" (Esteira Editorial Diária · grade 05/01/2027 10h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-05/ATIVO-D0105-10_cade_o_lustre.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território CORRETOR NA VIDA REAL (situação ilustrativa; Código Civil, arts. 93 e 94, por Jurisway e TJDFT) · PULL. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Situação de rotina, ilustrativa. Base legal da legenda: Código Civil, arts. 93 e 94 (pertenças), conferidos no Jurisway e no Informativo 412 do TJDFT em 23/12/2026.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0105-10/narration_source.wav`.
- Narração 38.3 s · 163 palavras/min · ASR 1.000 (104/104). Vídeo 40.6 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T05**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.30 LUFS, TP -2.96 dBTP, LRA 3.00; narração -19.41 · trilha -38.34 · efeitos -40.35 LUFS; 23 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 40.62 s (timeline 40.60 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.32 LUFS
OK   True peak ≤ -1 dBTP → -2.10 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 21.86, "duration": 40.62, "video_bitrate_kbps": 4045, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; rótulo sobre o carimbo no gancho; comprador escondido atrás do caminhão; etiqueta cortada na borda.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_036.png: luminância média 47 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 17.5% de quadros parados, maior trecho parado 1.1 s, movimento médio 3.94.

## Cenas
1. Gancho — chave na mão e um fio no teto: CADÊ O LUSTRE?
2. Na cozinha, SEM ARMÁRIO.
3. No quarto, NEM O AR.
4. A ligação: LEVARAM! × ISSO ERA MEU.
5. Virada — NINGUÉM PERGUNTOU.
6. FICA OU VAI?, item por item.
7. Foto, duas listas, NO CONTRATO.
8. Desfecho — o que NÃO ESTÁ ESCRITO vai no caminhão.
9. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0105-10 --source episodes/ATIVO-D0105-10/narration_source.wav && python3 tools/build_audio.py ATIVO-D0105-10 && bash tools/render_episode.sh ATIVO-D0105-10
```
