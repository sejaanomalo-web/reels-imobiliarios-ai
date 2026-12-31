# QA — ATIVO-D0221-12 · "E se todos os seus imóveis ficassem na mesma rua?" (Esteira Editorial Diária · grade 21/02/2027 12h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-02-21/ATIVO-D0221-12_e_se_todos_os_seus_imoveis_ficassem_na_mesma_rua.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território E SE…? (hipótese e exercício autorais). · PUSH. Modelo: **Maquete 3D**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Hipótese autoral; as quantidades são exemplo.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0221-12/narration_source.wav`.
- Narração 45.4 s · 172 palavras/min · ASR 1.000 (130/130). Vídeo 47.8 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T03**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.22 LUFS, TP -2.99 dBTP, LRA 3.90; narração -17.50 · trilha -36.45 · efeitos -40.28 LUFS; 20 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 47.79 s (timeline 47.77 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.24 LUFS
OK   True peak ≤ -1 dBTP → -2.89 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 20.83, "duration": 47.79, "video_bitrate_kbps": 3226, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 50.5% de quadros parados, maior trecho parado 1.6 s, movimento médio 1.42.

## Cenas
1. Gancho — E se todos os seus imóveis ficassem na mesma rua?
2. Take 01 — todos na mesma calçada.
3. Take 02 — sete iguais e nenhuma térrea.
4. Virada — três pedidos sem casa.
5. Take 03 — duas colunas e o que sobrou.
6. Desfecho — a casa que pedem.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0221-12 --source episodes/ATIVO-D0221-12/narration_source.wav && python3 tools/build_audio.py ATIVO-D0221-12 && bash tools/render_episode.sh ATIVO-D0221-12
```
