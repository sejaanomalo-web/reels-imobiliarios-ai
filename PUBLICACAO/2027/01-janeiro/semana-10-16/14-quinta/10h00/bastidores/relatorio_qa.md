# QA — ATIVO-D0114-10 · "E o Thor?" (Esteira Editorial Diária · grade 14/01/2027 10h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-14/ATIVO-D0114-10_e_o_thor.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território CORRETOR NA VIDA REAL (cena ilustrativa, sem dado estatístico). STJ, REsp 1.783.076, citado só na legenda. · PULL. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Situação de rotina, ilustrativa. Legenda: STJ, Terceira Turma, REsp 1.783.076, 14/05/2019 (convenção não pode proibir animais de forma genérica quando não há risco), conferido em 23/12/2026 no resumo do Informativo 649.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0114-10/narration_source.wav`.
- Narração 42.3 s · 153 palavras/min · ASR 1.000 (108/108). Vídeo 44.6 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T05**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.02 LUFS, TP -2.94 dBTP, LRA 2.80; narração -19.43 · trilha -38.24 · efeitos -40.21 LUFS; 21 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 44.65 s (timeline 44.63 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.03 LUFS
OK   True peak ≤ -1 dBTP → -2.73 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 22.23, "duration": 44.65, "video_bitrate_kbps": 3721, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; texto do balão reduzido para caber.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_040.png: luminância média 47 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 10.6% de quadros parados, maior trecho parado 0.8 s, movimento médio 5.02.

## Cenas
1. Gancho — visita perfeita e a pergunta: e o Thor?
2. O cachorro de 40 quilos.
3. O corretor descobre na sala.
4. Vaga e preço serviam; ninguém olhou a regra sobre animais.
5. A família vai embora pensar.
6. Virada — três no cadastro, quatro na família.
7. A pergunta com os bichos.
8. Convenção e regimento, e o que olhar neles.
9. Desfecho — a família inteira.
10. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0114-10 --source episodes/ATIVO-D0114-10/narration_source.wav && python3 tools/build_audio.py ATIVO-D0114-10 && bash tools/render_episode.sh ATIVO-D0114-10
```
