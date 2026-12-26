# QA — ATIVO-D0117-12 · "E se o imóvel fizesse entrevista de emprego?" (Esteira Editorial Diária · grade 17/01/2027 12h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-17/ATIVO-D0117-12_e_se_o_imovel_fizesse_entrevista.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território E SE…? (hipótese autoral; o que o síndico diz depende de consulta real). · PUSH. Modelo: **Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Hipótese autoral. Sem dado estatístico.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0117-12/narration_source.wav`.
- Narração 39.4 s · 172 palavras/min · ASR 1.000 (113/113). Vídeo 41.7 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T03**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -14.99 LUFS, TP -2.94 dBTP, LRA 4.20; narração -18.06 · trilha -37.05 · efeitos -38.75 LUFS; 19 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 41.71 s (timeline 41.70 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.01 LUFS
OK   True peak ≤ -1 dBTP → -2.80 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 13.82, "duration": 41.71, "video_bitrate_kbps": 2389, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; cadeira redesenhada em outra cor para a casa parecer sentada; balão dentro da caixa.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 46.4% de quadros parados, maior trecho parado 0.9 s, movimento médio 1.26.

## Cenas
1. Gancho — a casa na cadeira do candidato.
2. O currículo só com a foto.
3. Quatro perguntas: experiência, referências, pretensão e disponibilidade.
4. Virada — bonito, mas sem resposta.
5. Entreviste antes, com o dono, e leve as respostas.
6. Desfecho — a foto chama, a resposta contrata.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0117-12 --source episodes/ATIVO-D0117-12/narration_source.wav && python3 tools/build_audio.py ATIVO-D0117-12 && bash tools/render_episode.sh ATIVO-D0117-12
```
