# QA — ATIVO-D0108-10 · "Esse eu já vi" (Esteira Editorial Diária · grade 08/01/2027 10h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-08/ATIVO-D0108-10_esse_eu_ja_vi.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território CORRETOR NA VIDA REAL (cena ilustrativa, sem dado estatístico) · PULL. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Cena ilustrativa de rotina, sem dado estatístico.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0108-10/narration_source.wav`.
- Narração 40.0 s · 185 palavras/min · ASR 0.980 (121/123). Vídeo 42.3 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): Foi.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T05**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.08 LUFS, TP -2.98 dBTP, LRA 2.60; narração -20.52 · trilha -38.41 · efeitos -40.30 LUFS; 23 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 42.35 s (timeline 42.33 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.10 LUFS
OK   True peak ≤ -1 dBTP → -2.87 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 20.96, "duration": 42.35, "video_bitrate_kbps": 3698, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; número do prédio encostado na porta; dois anúncios colados no título.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_038.png: luminância média 47 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 10.0% de quadros parados, maior trecho parado 0.9 s, movimento médio 4.35.

## Cenas
1. Gancho — portão abre: ESSE EU JÁ VI.
2. Com outro corretor, na semana passada.
3. Os dois na calçada: E AGORA?
4. Dois anúncios do mesmo imóvel, sem endereço.
5. Virada — NINGUÉM PERGUNTOU.
6. Antes de marcar: nome do prédio, fachada e a pergunta.
7. Só volte se mudou: PREÇO, OBRA, ANDAR.
8. Nada mudou? TROQUE ANTES DE SAIR.
9. Desfecho — SÁBADO SALVO.
10. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0108-10 --source episodes/ATIVO-D0108-10/narration_source.wav && python3 tools/build_audio.py ATIVO-D0108-10 && bash tools/render_episode.sh ATIVO-D0108-10
```
