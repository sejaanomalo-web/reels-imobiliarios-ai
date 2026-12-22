# QA — ATIVO-D1225-21 · "A conversa com o vizinho" (Esteira Editorial Diária · grade 25/12/2026 21h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-25/ATIVO-D1225-21_a_conversa_com_o_vizinho.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território E SE…? (conversa com um vizinho antes da proposta) · PUSH. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Premissa editorial (E SE…?); sem estatística; personagens ilustrativos; condicionado à disposição de um morador.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1225-21/narration_source.wav`.
- Narração 38.5 s · 165 palavras/min · ASR 1.000 (106/106). Vídeo 40.8 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T03**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.11 LUFS, TP -2.98 dBTP, LRA 3.20; narração -18.50 · trilha -38.41 · efeitos -40.31 LUFS; 24 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 40.85 s (timeline 40.83 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.11 LUFS
OK   True peak ≤ -1 dBTP → -2.79 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 21.65, "duration": 40.85, "video_bitrate_kbps": 3978, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folha revisada sem ajustes.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_037.png: luminância média 46 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 11.5% de quadros parados, maior trecho parado 0.9 s, movimento médio 3.65.

## Cenas
1. Gancho — E SE…? 5 MINUTOS COM UM VIZINHO / ANTES DA PROPOSTA: hall com elevador, comprador, corretor e vizinha com sacola.
2. O QUE ELE SABE: O QUE NENHUM ANÚNCIO DIZ — O BARULHO, A ÁGUA FALTA?, COMO O SÍNDICO RESOLVE.
3. POR QUE FUNCIONA: O COMPRADOR ACREDITA NELE / NÃO ESTÁ VENDENDO NADA.
4. A VIRADA: COM VOCÊ DO LADO × NÃO DEPOIS, SEM VOCÊ.
5. O MÉTODO: checklist NA SEGUNDA VISITA (porteiro ou síndico, um morador que topa, o cliente pergunta).
6. O RESULTADO: QUEM APRESENTA O VIZINHO / NÃO TEM NADA A ESCONDER.
7. Fecho — CtaCartoon: COMENTE SISTEMA e logo.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1225-21 --source episodes/ATIVO-D1225-21/narration_source.wav && python3 tools/build_audio.py ATIVO-D1225-21 && bash tools/render_episode.sh ATIVO-D1225-21
```
