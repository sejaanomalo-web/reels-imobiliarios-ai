# QA — ATIVO-D1231-15 · "O vinho elegante" (Esteira Editorial Diária · grade 31/12/2026 15h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-31/ATIVO-D1231-15_o_vinho_elegante.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território FORA DA BOLHA (Noble et al., 1984; Wikipedia, 'Ann C. Noble'; roda simplificada) · PUSH. Modelo: **Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Wikipedia ('Ann C. Noble'), consultada em 23/12/2026, com referência a Noble et al., 'Progress Towards a Standardized System of Wine Aroma Terminology', American Journal of Enology and Viticulture, 1984, 35(2), 107–109; winearomawheel.com e Scientific American (roda com termos específicos, como limão, morango e pimenta-do-reino). A fala não usa o nome da pesquisadora nem o número de termos.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1231-15/narration_source.wav`.
- Narração 49.4 s · 143 palavras/min · ASR 1.000 (118/118). Vídeo 51.7 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T01**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.04 LUFS, TP -2.94 dBTP, LRA 2.90; narração -18.05 · trilha -37.41 · efeitos -40.45 LUFS; 26 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 51.73 s (timeline 51.73 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.05 LUFS
OK   True peak ≤ -1 dBTP → -2.76 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 28.52, "duration": 51.73, "video_bitrate_kbps": 4148, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folha revisada 2×; limão redesenhado em rodela (parecia um olho); tabela reduzida para não encostar no selo.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 14.1% de quadros parados, maior trecho parado 1.6 s, movimento médio 1.85.

## Cenas
1. Gancho — ELEGANTE com a cota sem medida.
2. A roda de aromas em três anéis.
3. O elogio sai; limão, morango e pimenta entram.
4. Elegante × limão.
5. Virada — e o seu anúncio?
6. Método — cada elogio vira medida de exemplo.
7. Desfecho — detalhe, ele imagina.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1231-15 --source episodes/ATIVO-D1231-15/narration_source.wav && python3 tools/build_audio.py ATIVO-D1231-15 && bash tools/render_episode.sh ATIVO-D1231-15
```
