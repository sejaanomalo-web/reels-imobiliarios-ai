# QA — ATIVO-D0107-10 · "Eu também quero" (Esteira Editorial Diária · grade 07/01/2027 10h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-07/ATIVO-D0107-10_eu_tambem_quero.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território CORRETOR NA VIDA REAL (Lei 8.245/1991, arts. 27, 28 e 32; valores ilustrativos) · PULL. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Lei 8.245/1991 (Lei do Inquilinato), arts. 27, 28 e 32, lidos em resumos de Migalhas, Jus.com.br e Modelo Inicial em 23/12/2026. Cena ilustrativa.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0107-10/narration_source.wav`.
- Narração 46.8 s · 167 palavras/min · ASR 1.000 (130/130). Vídeo 49.2 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T05**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.13 LUFS, TP -2.98 dBTP, LRA 3.20; narração -19.17 · trilha -36.55 · efeitos -40.72 LUFS; 27 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 49.17 s (timeline 49.17 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.14 LUFS
OK   True peak ≤ -1 dBTP → -2.75 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 23.85, "duration": 49.17, "video_bitrate_kbps": 3618, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; porta cobrindo a legenda; número colado no nome; carta vazia antes dos itens.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_045.png: luminância média 47 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 14.7% de quadros parados, maior trecho parado 1.0 s, movimento médio 3.79.

## Cenas
1. Gancho — PROPOSTA ASSINADA.
2. A porta abre: EU TAMBÉM QUERO.
3. LEI DO INQUILINATO: preferência nas mesmas condições.
4. Ninguém avisou: TRAVOU.
5. Virada — ele JÁ ESTAVA LÁ desde o começo.
6. A primeira proposta: por escrito, preço e forma de pagamento.
7. 30 dias para responder.
8. O preço caiu? AVISE DE NOVO.
9. Desfecho — o comprador mais perto já tem a chave.
10. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0107-10 --source episodes/ATIVO-D0107-10/narration_source.wav && python3 tools/build_audio.py ATIVO-D0107-10 && bash tools/render_episode.sh ATIVO-D0107-10
```
