# QA — ATIVO-D1222-21 · "Choveu no dia da visita" (Esteira Editorial Diária · grade 22/12/2026 21h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-22/ATIVO-D1222-21_choveu_no_dia_da_visita.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território CORRETOR NA VIDA REAL (pesquisa da Skill Mestre) · PUSH. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Prática de vistoria; sem estatística; personagens ilustrativos. Vale para chuva comum, sem risco à segurança.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1222-21/narration_source.wav`.
- Narração 38.9 s · 168 palavras/min · ASR 0.986 (108/109). Vídeo 41.3 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): alaga.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T01**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -14.95 LUFS, TP -1.98 dBTP, LRA 3.40; narração -17.35 · trilha -38.27 · efeitos -40.43 LUFS; 24 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 41.28 s (timeline 41.27 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -14.96 LUFS
OK   True peak ≤ -1 dBTP → -1.65 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 24.75, "duration": 41.28, "video_bitrate_kbps": 4536, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; ilustrações movidas para baixo da legenda karaokê (y 1000) para não disputar leitura; checklist reduzida a 80%.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_037.png: luminância média 47 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 6.1% de quadros parados, maior trecho parado 1.1 s, movimento médio 4.72.

## Cenas
1. Gancho — CHOVEU NO DIA DA VISITA: chuva na janela; O PRIMEIRO IMPULSO: o celular com REMARCAR?
2. NÃO REMARQUE — o celular é proibido; A CHUVA É O MELHOR TESTE.
3. A CHUVA MOSTRA — quatro cortes secos com a lupa: GOTEIRA NO TETO, INFILTRAÇÃO, RALO QUE NÃO DÁ CONTA, RUA QUE ALAGA.
4. A VIRADA — NO SOL: BONITO × NA CHUVA: O IMÓVEL DE VERDADE.
5. AVISE O CLIENTE — de guarda-chuva: VAMOS APROVEITAR A CHUVA.
6. COM O CLIENTE — checklist NA VISITA, OLHE: o teto, os cantos das paredes, os ralos, a calçada.
7. O RESULTADO — os dois sob o guarda-chuva: SEM SUSTO NO PRIMEIRO TEMPORAL.
8. Fecho — CtaCartoon: COMENTE SISTEMA, módulos e logo.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1222-21 --source episodes/ATIVO-D1222-21/narration_source.wav && python3 tools/build_audio.py ATIVO-D1222-21 && bash tools/render_episode.sh ATIVO-D1222-21
```
