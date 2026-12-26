# QA — ATIVO-D0116-10 · "Cinco Joões na agenda" (Esteira Editorial Diária · grade 16/01/2027 10h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-16/ATIVO-D0116-10_cinco_joaos_na_agenda.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território CORRETOR NA VIDA REAL (cena ilustrativa, nomes fictícios, sem dado estatístico). · PULL. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Situação de rotina, ilustrativa. Nomes fictícios.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0116-10/narration_source.wav`.
- Narração 44.3 s · 161 palavras/min · ASR 0.987 (118/119). Vídeo 46.6 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): para.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T05**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -14.95 LUFS, TP -2.98 dBTP, LRA 4.10; narração -17.18 · trilha -38.39 · efeitos -40.65 LUFS; 23 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 46.61 s (timeline 46.60 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -14.98 LUFS
OK   True peak ≤ -1 dBTP → -2.74 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 22.28, "duration": 46.61, "video_bitrate_kbps": 3563, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; cartões dos três Joões afastados das bordas; ficha separada do título.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_042.png: luminância média 47 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 14.6% de quadros parados, maior trecho parado 0.8 s, movimento médio 4.9.

## Cenas
1. Gancho — o telefone toca: aqui é o João.
2. Você disfarça e torce para ele falar o imóvel.
3. Apê, permuta ou encanador: na agenda, todos iguais.
4. Virada — ele lembra de você; você não sabe quem ele é.
5. Salve quatro coisas: nome, procura, bairro e mês.
6. Desfecho — quando ele ligar, você já sabe.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0116-10 --source episodes/ATIVO-D0116-10/narration_source.wav && python3 tools/build_audio.py ATIVO-D0116-10 && bash tools/render_episode.sh ATIVO-D0116-10
```
