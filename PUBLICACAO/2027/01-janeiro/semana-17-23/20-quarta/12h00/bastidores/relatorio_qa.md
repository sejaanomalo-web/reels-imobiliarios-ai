# QA — ATIVO-D0120-12 · "E se as fotos seguissem o caminho?" (Esteira Editorial Diária · grade 20/01/2027 12h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-20/ATIVO-D0120-12_e_se_as_fotos_seguissem_o_caminho.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território E SE…? (hipótese autoral, planta ilustrativa). · PUSH. Modelo: **Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Hipótese autoral. Prática recomendada por guias de fotografia imobiliária (PFRE, Inman), consultados por busca em 26/12/2026; não há estudo citado.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0120-12/narration_source.wav`.
- Narração 41.5 s · 160 palavras/min · ASR 0.987 (110/111). Vídeo 43.9 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): seguissem.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T03**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.12 LUFS, TP -2.91 dBTP, LRA 3.30; narração -19.09 · trilha -37.33 · efeitos -40.36 LUFS; 20 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 43.88 s (timeline 43.87 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.14 LUFS
OK   True peak ≤ -1 dBTP → -2.83 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 23.61, "duration": 43.88, "video_bitrate_kbps": 4043, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 14.4% de quadros parados, maior trecho parado 1.7 s, movimento médio 2.45.

## Cenas
1. Gancho — e se as fotos seguissem o caminho da visita?
2. As fotos numeradas fora de ordem na planta.
3. A casa montada na cabeça e o quarto solto.
4. Virada — as fotos são boas, falta o caminho.
5. Capa com a melhor foto e a rota de quem entra, com portas abertas.
6. Desfecho — ele já sabe andar pela casa.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0120-12 --source episodes/ATIVO-D0120-12/narration_source.wav && python3 tools/build_audio.py ATIVO-D0120-12 && bash tools/render_episode.sh ATIVO-D0120-12
```
