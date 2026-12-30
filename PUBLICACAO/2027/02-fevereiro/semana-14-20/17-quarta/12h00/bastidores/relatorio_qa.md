# QA — ATIVO-D0217-12 · "E se tudo no anúncio tivesse que existir?" (Esteira Editorial Diária · grade 17/02/2027 12h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-02-17/ATIVO-D0217-12_e_se_tudo_no_anuncio_tivesse_que_existir.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território E SE…? (hipótese e exercício autorais). · PUSH. Modelo: **Maquete 3D**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Lei 8.078/1990 no trecho da oferta que integra o contrato; texto de Jus sobre publicidade imobiliária e entendimento do tribunal superior de abril de 2021. Itens do prédio inventados para a cena.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0217-12/narration_source.wav`.
- Narração 53.1 s · 149 palavras/min · ASR 0.996 (131/132). Vídeo 55.5 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T03**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -14.99 LUFS, TP -3.00 dBTP, LRA 4.00; narração -17.04 · trilha -35.85 · efeitos -40.02 LUFS; 18 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 55.47 s (timeline 55.47 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.01 LUFS
OK   True peak ≤ -1 dBTP → -2.96 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 24.58, "duration": 55.47, "video_bitrate_kbps": 3282, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_048.png: luminância média 46 (≤ 45) / rodapé 2 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 55.6% de quadros parados, maior trecho parado 1.6 s, movimento médio 1.47.

## Cenas
1. Gancho — E se tudo o que está no seu anúncio tivesse que existir?
2. Take 01 — o que não achar some.
3. Take 02 — sacada, vaga e piscina.
4. Virada — a oferta já vincula.
5. Take 03 — marca, corta ou escreve a metade.
6. Desfecho — cabe dentro do imóvel.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0217-12 --source episodes/ATIVO-D0217-12/narration_source.wav && python3 tools/build_audio.py ATIVO-D0217-12 && bash tools/render_episode.sh ATIVO-D0217-12
```
