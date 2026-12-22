# QA — ATIVO-D1227-10 · "O laudo veio menor" (Esteira Editorial Diária · grade 27/12/2026 10h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-27/ATIVO-D1227-10_o_laudo_veio_menor.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território CORRETOR NA VIDA REAL (laudo abaixo do preço; banco costuma financiar pelo menor valor) · PULL. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Regra de mercado descrita por correspondentes bancários (LARYA, guia Caixa imóvel usado: cota sobre o menor valor entre a avaliação do engenheiro e o preço de compra); a fala usa 'costuma' e não cita percentuais. Situação e personagens ilustrativos.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1227-10/narration_source.wav`.
- Narração 41.9 s · 171 palavras/min · ASR 0.979 (117/119). Vídeo 44.2 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): quarenta.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T04**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.04 LUFS, TP -2.98 dBTP, LRA 2.50; narração -17.97 · trilha -38.50 · efeitos -40.64 LUFS; 25 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 44.20 s (timeline 44.20 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.06 LUFS
OK   True peak ≤ -1 dBTP → -2.73 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 23.56, "duration": 44.2, "video_bitrate_kbps": 4002, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folha revisada 1×; sem ajustes.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_040.png: luminância média 47 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 7.7% de quadros parados, maior trecho parado 0.8 s, movimento médio 3.35.

## Cenas
1. Gancho — FINANCIAMENTO APROVADO e LAUDO: R$ 40 MIL ABAIXO.
2. A REGRA: balança contrato × avaliação, o banco costuma usar o menor.
3. O EFEITO: a diferença sai do bolso a poucos dias de assinar.
4. A VIRADA: NINGUÉM FALOU ANTES.
5. O MÉTODO: checklist SE O LAUDO VIER MENOR.
6. CONVERSA, NÃO DESISTÊNCIA + fecho SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1227-10 --source episodes/ATIVO-D1227-10/narration_source.wav && python3 tools/build_audio.py ATIVO-D1227-10 && bash tools/render_episode.sh ATIVO-D1227-10
```
