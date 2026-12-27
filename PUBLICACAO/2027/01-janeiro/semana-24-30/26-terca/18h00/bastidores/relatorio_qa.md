# QA — ATIVO-D0126-18 · "O palácio de dez dias" (Esteira Editorial Diária · grade 26/01/2027 18h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-26/ATIVO-D0126-18_o_palacio_de_dez_dias.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território HISTÓRIA QUE ENSINA (fontes na Parte A do roteiro). · PULL. Modelo: **Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Wikipedia (Catetinho), Correio Braziliense, NSC Total e Jornal Opção, consultados em 26/12/2026: casa de madeira projetada por Oscar Niemeyer, erguida em dez dias entre 22 e 31 de outubro de 1956 e inaugurada em 10 de novembro, usada por Juscelino Kubitschek enquanto o Palácio da Alvorada não ficava pronto; apelido Palácio de Tábuas; tombada em 1959. A lista de dez dias é sugestão da ATIVO.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0126-18/narration_source.wav`.
- Narração 50.6 s · 165 palavras/min · ASR 1.000 (139/139). Vídeo 52.9 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T04**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.08 LUFS, TP -3.00 dBTP, LRA 2.70; narração -17.02 · trilha -37.01 · efeitos -40.40 LUFS; 22 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 52.91 s (timeline 52.90 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.10 LUFS
OK   True peak ≤ -1 dBTP → -2.96 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 28.98, "duration": 52.91, "video_bitrate_kbps": 4119, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 19.1% de quadros parados, maior trecho parado 1.6 s, movimento médio 2.0.

## Cenas
1. Gancho — O presidente precisava de uma casa em Brasília. E Brasília ainda não existia.
2. Take 01 — o ano e a casa de madeira.
3. Take 02 — os dez dias e o nome.
4. Virada — a reforma que nunca começa.
5. Take 03 — a pergunta e a lista.
6. Desfecho — palácio × casa de madeira.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0126-18 --source episodes/ATIVO-D0126-18/narration_source.wav && python3 tools/build_audio.py ATIVO-D0126-18 && bash tools/render_episode.sh ATIVO-D0126-18
```
