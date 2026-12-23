# QA — ATIVO-D0105-12 · "A nota que o imóvel daria" (Esteira Editorial Diária · grade 05/01/2027 12h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-05/ATIVO-D0105-12_a_nota_do_imovel.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território E SE…? (premissa hipotética; casa e bonecos ilustrativos) · PUSH. Modelo: **Maquete 3D**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Premissa hipotética (território E SE…?); sem dados. Avaliações e números ilustrativos.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0105-12/narration_source.wav`.
- Narração 41.3 s · 161 palavras/min · ASR 1.000 (111/111). Vídeo 43.7 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T03**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.05 LUFS, TP -2.98 dBTP, LRA 3.90; narração -17.87 · trilha -36.36 · efeitos -40.47 LUFS; 20 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 43.67 s (timeline 43.67 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.07 LUFS
OK   True peak ≤ -1 dBTP → -2.62 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 22.78, "duration": 43.67, "video_bitrate_kbps": 3911, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; sala cortada nas bordas; estrelas encostando na lateral; sala clara demais com a luz acesa.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_037.png: luminância média 51 (≤ 45) / rodapé 2 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 60.6% de quadros parados, maior trecho parado 1.7 s, movimento médio 1.38.

## Cenas
1. Gancho — quantas estrelas a casa daria?
2. Uma estrela: VEIO UMA VEZ, 12 FOTOS, CORTINA FECHADA.
3. NUNCA MAIS VOLTOU.
4. Na visita: ONDE ACENDE?
5. Virada — ele não lê, mas PERCEBE TUDO.
6. Sem cliente, 20 minutos: janelas, luzes, torneiras.
7. SENTE E ESCUTE; ache uma coisa nova.
8. Desfecho — cinco estrelas.
9. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0105-12 --source episodes/ATIVO-D0105-12/narration_source.wav && python3 tools/build_audio.py ATIVO-D0105-12 && bash tools/render_episode.sh ATIVO-D0105-12
```
