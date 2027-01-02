# QA — ATIVO-D0304-12 · "E se um estranho passasse no seu quintal?" (Esteira Editorial Diária · grade 04/03/2027 12h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-03-04/ATIVO-D0304-12_e_se_um_estranho_passasse_no_seu_quintal.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território E SE…? (hipótese e exercício autorais). · PUSH. Modelo: **Maquete 3D**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Aurum, guia sobre servidão de passagem e o registro no cartório; Irib, material sobre servidão e passagem forçada; Código Civil, artigo 1.378.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0304-12/narration_source.wav`.
- Narração 52.0 s · 171 palavras/min · ASR 0.997 (147/148). Vídeo 54.4 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T03**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.03 LUFS, TP -3.00 dBTP, LRA 4.00; narração -16.83 · trilha -37.45 · efeitos -40.39 LUFS; 22 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 54.40 s (timeline 54.40 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.05 LUFS
OK   True peak ≤ -1 dBTP → -2.97 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 17.08, "duration": 54.4, "video_bitrate_kbps": 2249, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 55.1% de quadros parados, maior trecho parado 2.0 s, movimento médio 1.37.

## Cenas
1. Gancho — E se, toda manhã, um estranho atravessasse o seu quintal?
2. Take 01 — o caminho pelo quintal.
3. Take 02 — o direito escrito há trinta anos.
4. Virada — o dono muda e ela fica.
5. Take 03 — a palavra na folha e os sinais no chão.
6. Desfecho — casa e caminho juntos.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0304-12 --source episodes/ATIVO-D0304-12/narration_source.wav && python3 tools/build_audio.py ATIVO-D0304-12 && bash tools/render_episode.sh ATIVO-D0304-12
```
