# QA — ATIVO-D1230-10 · "A planta do outro final" (Esteira Editorial Diária · grade 30/12/2026 10h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-30/ATIVO-D1230-10_a_planta_do_outro_final.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território CORRETOR NA VIDA REAL (situação ilustrativa; planta espelhada entre finais) · PULL. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Situação de rotina de corretores, ilustrativa; sem dados. Plantas espelhadas entre finais são comuns em prédios residenciais, mas variam por empreendimento (a fala diz 'pode').

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1230-10/narration_source.wav`.
- Narração 36.6 s · 203 palavras/min · ASR 0.992 (123/124). Vídeo 38.9 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): para.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T05**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.07 LUFS, TP -2.94 dBTP, LRA 2.20; narração -19.48 · trilha -38.58 · efeitos -40.37 LUFS; 24 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 38.91 s (timeline 38.90 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.09 LUFS
OK   True peak ≤ -1 dBTP → -2.65 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 19.49, "duration": 38.91, "video_bitrate_kbps": 3746, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folha revisada com o tempo real da voz; planta vira no espelho na palavra; sol troca de lado.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_035.png: luminância média 48 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 9.8% de quadros parados, maior trecho parado 1.0 s, movimento médio 4.41.

## Cenas
1. Gancho — a cliente na visita: a sala está do lado errado.
2. Na véspera — a planta enviada era a do final 1.
3. Espelhada — a planta vira, a janela e o sol trocam de lado, o sofá não cabe.
4. Virada — o cliente visita a casa que imaginou.
5. Método — número da unidade, planta daquele final, para onde dá a janela.
6. Desfecho — planta certa, visita sem susto.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1230-10 --source episodes/ATIVO-D1230-10/narration_source.wav && python3 tools/build_audio.py ATIVO-D1230-10 && bash tools/render_episode.sh ATIVO-D1230-10
```
