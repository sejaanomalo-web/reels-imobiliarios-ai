# QA — ATIVO-D0112-18 · "A casa de Thomas Edison" (Esteira Editorial Diária · grade 12/01/2027 18h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-12/ATIVO-D0112-18_a_casa_de_thomas_edison.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território HISTÓRIA QUE ENSINA (Invention & Technology Magazine; a causa é atribuída a alguns historiadores e biógrafos) · PULL. Modelo: **Maquete 3D**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Invention & Technology Magazine (inventionandtech.com/node/85838), lido em 23/12/2026: preço decidido de 1.200 dólares, cerca de um terço do usual; molde com 2.300 a 2.500 peças; onze casas erguidas em Union, Nova Jersey, em 1917, por Frank Lambie e Charles Ingersoll, com a bênção de Edison; nenhuma vendida no primeiro mês; alguns historiadores e biógrafos culpam a publicidade ('a salvação de quem mora em cortiço'); dez das onze continuavam de pé.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0112-18/narration_source.wav`.
- Narração 48.3 s · 169 palavras/min · ASR 0.971 (132/136). Vídeo 50.7 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): Edison, cortiço.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T04**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.07 LUFS, TP -2.92 dBTP, LRA 3.80; narração -20.09 · trilha -37.35 · efeitos -40.62 LUFS; 21 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 50.67 s (timeline 50.67 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.09 LUFS
OK   True peak ≤ -1 dBTP → -2.80 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 24.11, "duration": 50.67, "video_bitrate_kbps": 3544, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; fonte do cabeçalho corrigida; placas do segundo cenário afastadas do título.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_005.png: luminância média 45 (≤ 45) / rodapé 3 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 51.4% de quadros parados, maior trecho parado 2.1 s, movimento médio 1.57.

## Cenas
1. Gancho — a casa barata que ninguém comprou.
2. O molde e o concreto.
3. Onze casas em Nova Jersey, 1917.
4. A fama de casa para pobre.
5. Virada — quem quer morar ali?
6. O anúncio troca o bolso pelo que ela ganha.
7. Desfecho — a família se aproxima.
8. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0112-18 --source episodes/ATIVO-D0112-18/narration_source.wav && python3 tools/build_audio.py ATIVO-D0112-18 && bash tools/render_episode.sh ATIVO-D0112-18
```
