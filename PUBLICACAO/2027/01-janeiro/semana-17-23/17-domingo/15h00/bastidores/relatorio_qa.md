# QA — ATIVO-D0117-15 · "O cartão antes do dinheiro" (Esteira Editorial Diária · grade 17/01/2027 15h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-17/ATIVO-D0117-15_o_cartao_antes_do_dinheiro.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território FORA DA BOLHA (fontes: Quality and Innovation e UX Movement; caixa ilustrativo, nem todo caixa usa a mesma ordem). · PUSH. Modelo: **Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Quality and Innovation (practical poka-yoke) e UX Movement (preventing user errors in ATMs), consultadas por busca em 26/12/2026: erro de pós-conclusão, cartão esquecido quando o dinheiro saía primeiro. Nem todo caixa usa essa ordem.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0117-15/narration_source.wav`.
- Narração 42.1 s · 172 palavras/min · ASR 0.983 (119/121). Vídeo 44.4 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): está.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T01**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.01 LUFS, TP -2.98 dBTP, LRA 2.60; narração -18.24 · trilha -37.74 · efeitos -40.32 LUFS; 20 eventos de efeito.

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
OK   Loudness entre -16 e -14 LUFS → -15.02 LUFS
OK   True peak ≤ -1 dBTP → -2.54 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 21.6, "duration": 44.44, "video_bitrate_kbps": 3626, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; selo de conferido movido para o canto, sem cobrir o texto.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 15.1% de quadros parados, maior trecho parado 1.6 s, movimento médio 2.25.

## Cenas
1. Gancho — o caixa devolve o cartão antes do dinheiro.
2. Quando era o contrário, o cartão ficava.
3. Quem conseguiu o que queria para de prestar atenção: trocou a ordem.
4. No atendimento: confirme o horário e depois envie o endereço.
5. Na visita: a opinião antes do folheto.
6. Desfecho — não esconder; só pedir a sua parte antes.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0117-15 --source episodes/ATIVO-D0117-15/narration_source.wav && python3 tools/build_audio.py ATIVO-D0117-15 && bash tools/render_episode.sh ATIVO-D0117-15
```
