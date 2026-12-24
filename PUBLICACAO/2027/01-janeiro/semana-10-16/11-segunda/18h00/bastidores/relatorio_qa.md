# QA — ATIVO-D0111-18 · "A cidade atrás da parede" (Esteira Editorial Diária · grade 11/01/2027 18h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-11/ATIVO-D0111-18_a_cidade_atras_da_parede.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território HISTÓRIA QUE ENSINA (Wikipedia, Derinkuyu, lido em 23/12/2026; maquete com menos andares do que a cidade real) · PULL. Modelo: **Maquete 3D**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Wikipedia ('Derinkuyu underground city', que cita a BBC), lida em 23/12/2026: redescoberta em 1963, quando um morador, reformando a casa, atravessou uma parede do porão e achou uma sala; escavações revelaram a rede de túneis; vários andares, cerca de 85 m de profundidade, capacidade para até 20 mil pessoas; cozinhas, estábulos, capelas e poços de ventilação. A fala diz 'cabiam até vinte mil pessoas' (estimativa de capacidade, não de moradores).

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0111-18/narration_source.wav`.
- Narração 46.9 s · 162 palavras/min · ASR 0.992 (126/127). Vídeo 49.2 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): mostra.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T04**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.20 LUFS, TP -2.93 dBTP, LRA 3.40; narração -19.64 · trilha -36.91 · efeitos -40.67 LUFS; 21 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 49.24 s (timeline 49.23 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.21 LUFS
OK   True peak ≤ -1 dBTP → -2.59 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 24.46, "duration": 49.24, "video_bitrate_kbps": 3713, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; salas mais altas e acesas, bonecos menores, placas afastadas da casa; saída do dono depois da palavra lembrança.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_038.png: luminância média 45 (≤ 45) / rodapé 3 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 62.9% de quadros parados, maior trecho parado 1.8 s, movimento médio 1.31.

## Cenas
1. Gancho — a parede do porão cai.
2. Turquia, 1963: a sala e o túnel.
3. Cozinha, estábulo, capela, poço; até 20 mil pessoas.
4. Virada — a casa não conta.
5. Parede de hoje com canos e fios.
6. Fotos da obra e a prancheta.
7. Desfecho — o próximo dono fura.
8. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0111-18 --source episodes/ATIVO-D0111-18/narration_source.wav && python3 tools/build_audio.py ATIVO-D0111-18 && bash tools/render_episode.sh ATIVO-D0111-18
```
