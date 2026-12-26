# QA — ATIVO-D0118-18 · "A ponte que balançava" (Esteira Editorial Diária · grade 18/01/2027 18h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-18/ATIVO-D0118-18_a_ponte_que_balancava.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território HISTÓRIA QUE ENSINA (fontes: WSDOT, HistoryLink e APS; ninguém aparece sobre a ponte na queda). · PULL. Modelo: **Maquete 3D**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- WSDOT (Departamento de Transportes do Estado de Washington), HistoryLink e APS, consultados por busca em 26/12/2026: aberta em 1º/07/1940, caiu em 07/11/1940, público fazia fila para andar na ponte.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0118-18/narration_source.wav`.
- Narração 36.7 s · 180 palavras/min · ASR 1.000 (110/110). Vídeo 39.1 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T04**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.18 LUFS, TP -2.98 dBTP, LRA 3.60; narração -20.27 · trilha -36.75 · efeitos -40.19 LUFS; 17 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 39.08 s (timeline 39.07 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.19 LUFS
OK   True peak ≤ -1 dBTP → -2.73 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 20.1, "duration": 39.08, "video_bitrate_kbps": 3853, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_033.png: luminância média 37 (≤ 45) / rodapé 19 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 27.2% de quadros parados, maior trecho parado 1.6 s, movimento médio 2.96.

## Cenas
1. Gancho — em 1940 faziam fila para atravessar uma ponte que balançava.
2. A ponte de Tacoma ondulava com o vento e o povo achava divertido.
3. Quatro meses depois, ela caiu.
4. Virada — o aviso estava à vista e tinha virado graça.
5. Hoje: documento adiado, resposta que muda; apareceu duas vezes, pare e pergunte.
6. Desfecho — balanço que se repete é aviso.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0118-18 --source episodes/ATIVO-D0118-18/narration_source.wav && python3 tools/build_audio.py ATIVO-D0118-18 && bash tools/render_episode.sh ATIVO-D0118-18
```
