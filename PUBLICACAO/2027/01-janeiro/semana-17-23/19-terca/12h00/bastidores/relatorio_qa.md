# QA — ATIVO-D0119-12 · "E se o imóvel viesse com manual?" (Esteira Editorial Diária · grade 19/01/2027 12h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-19/ATIVO-D0119-12_e_se_o_imovel_viesse_com_manual.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território E SE…? (hipótese autoral, planta ilustrativa; trata de imóvel usado). · PUSH. Modelo: **Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Hipótese autoral. Imóvel novo costuma vir com manual da construtora; a ideia trata do usado. Sem dado estatístico.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0119-12/narration_source.wav`.
- Narração 34.7 s · 187 palavras/min · ASR 0.995 (108/108). Vídeo 37.0 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T03**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.07 LUFS, TP -2.98 dBTP, LRA 2.40; narração -17.90 · trilha -36.66 · efeitos -39.88 LUFS; 18 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 37.03 s (timeline 37.03 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.09 LUFS
OK   True peak ≤ -1 dBTP → -2.96 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 18.87, "duration": 37.03, "video_bitrate_kbps": 3814, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 15.4% de quadros parados, maior trecho parado 1.6 s, movimento médio 2.26.

## Cenas
1. Gancho — torradeira vem com manual; e o imóvel?
2. A primeira noite: a água vaza e ninguém sabe onde fecha.
3. Disjuntor e parede do cano, também sem resposta.
4. Virada — o antigo dono sabe tudo e está saindo.
5. As cinco perguntas: água, luz, parede, lixo e conserto.
6. Desfecho — uma página, junto com a chave.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0119-12 --source episodes/ATIVO-D0119-12/narration_source.wav && python3 tools/build_audio.py ATIVO-D0119-12 && bash tools/render_episode.sh ATIVO-D0119-12
```
