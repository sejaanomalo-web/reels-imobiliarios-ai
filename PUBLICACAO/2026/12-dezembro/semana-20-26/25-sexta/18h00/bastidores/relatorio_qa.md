# QA — ATIVO-D1225-18 · "O guia que era de graça" (Esteira Editorial Diária · grade 25/12/2026 18h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-25/ATIVO-D1225-18_o_guia_que_era_de_graca.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território HISTÓRIA QUE ENSINA (primeiro guia Michelin, 1900) · PULL. Modelo: **Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Michelin (história do Guia; michelin.co.uk/.au), fine-dining-guide.com e Osher Map Library (exemplar 'offert gracieusement aux chauffeurs', 1900): 35.000 exemplares grátis em 1900, com instruções sobre pneus, mecânicos, postos e hotéis; gratuito até 1920. Sem logotipo nem mascote da marca na tela.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1225-18/narration_source.wav`.
- Narração 41.6 s · 167 palavras/min · ASR 0.952 (109/116). Vídeo 44.0 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): cinco, novecentos, trinta, vinte.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T02**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -14.95 LUFS, TP -2.92 dBTP, LRA 2.80; narração -17.91 · trilha -36.80 · efeitos -40.42 LUFS; 25 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 44.01 s (timeline 44.00 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -14.96 LUFS
OK   True peak ≤ -1 dBTP → -2.74 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 26.46, "duration": 44.01, "video_bitrate_kbps": 4549, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folha revisada sem ajustes.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 19.1% de quadros parados, maior trecho parado 1.6 s, movimento médio 1.86.

## Cenas
1. Gancho — 35 MIL LIVRINHOS DE PRESENTE: estrada de 1900 na prancha, livrinho 1900 · GRÁTIS, cota 35.000 EXEMPLARES.
2. O GUIA ENSINAVA A VIAJAR: pneu, mecânico, posto e hotel na estrada; NÃO VENDIA NADA.
3. MAIS VIAGEM, MAIS PNEU: rotas se multiplicam, contador PNEUS GASTOS sobe; GRÁTIS · 1900–1920.
4. Mergulho no livrinho → INFORMAÇÃO ÚTIL FAZ VOLTAR: planta do bairro.
5. O GUIA DO SEU BAIRRO: escola, mercado, ponto de ônibus, A PÉ · CALÇADAS; ENVIE ANTES DA VISITA.
6. O CORRETOR DO BAIRRO: contorno aceso.
7. Fecho — CtaPlanta: campo SISTEMA e logo.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1225-18 --source episodes/ATIVO-D1225-18/narration_source.wav && python3 tools/build_audio.py ATIVO-D1225-18 && bash tools/render_episode.sh ATIVO-D1225-18
```
