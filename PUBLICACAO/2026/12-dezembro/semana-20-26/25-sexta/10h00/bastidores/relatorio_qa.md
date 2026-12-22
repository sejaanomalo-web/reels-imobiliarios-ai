# QA — ATIVO-D1225-10 · "A chave antes da escritura" (Esteira Editorial Diária · grade 25/12/2026 10h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-25/ATIVO-D1225-10_a_chave_antes_da_escritura.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território CORRETOR NA VIDA REAL (posse antecipada) · PUSH. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Prática de mercado; sem citação de lei na fala; situação e personagens ilustrativos.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1225-10/narration_source.wav`.
- Narração 42.1 s · 167 palavras/min · ASR 0.987 (116/117). Vídeo 44.4 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): entregar.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T01**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -14.89 LUFS, TP -2.98 dBTP, LRA 3.60; narração -18.82 · trilha -38.35 · efeitos -40.55 LUFS; 27 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 44.44 s (timeline 44.43 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -14.91 LUFS
OK   True peak ≤ -1 dBTP → -2.73 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 23.52, "duration": 44.44, "video_bitrate_kbps": 3972, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folha revisada; ajuste: checklist do termo descida (y 1345, escala 0,7) para não encostar na legenda.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_040.png: luminância média 47 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 8.8% de quadros parados, maior trecho parado 0.9 s, movimento médio 3.92.

## Cenas
1. Gancho — A CHAVE ANTES DA ESCRITURA?: comprador com rolo de tinta, vendedor com a chave.
2. O ATRASO: ELE ACHOU JUSTO E ENTREGOU / DUAS SEMANAS DEPOIS / MAIS UM DOCUMENTO.
3. O PROBLEMA: parede pela metade; QUEM PAGA O CONDOMÍNIO?
4. A VIRADA: CHAVE ENTREGUE ANTES DA HORA / PROBLEMA SEM DONO.
5. O MÉTODO: checklist SE FOR ENTREGAR ANTES (data da posse, condomínio e contas, que obra pode, se a venda não sair).
6. O RESULTADO: A CHAVE ABRE A PORTA / O PAPEL DECIDE.
7. Fecho — CtaCartoon: COMENTE SISTEMA e logo.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1225-10 --source episodes/ATIVO-D1225-10/narration_source.wav && python3 tools/build_audio.py ATIVO-D1225-10 && bash tools/render_episode.sh ATIVO-D1225-10
```
