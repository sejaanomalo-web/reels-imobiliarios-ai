# QA — ATIVO-D1225-12 · "O mapa da semana" (Esteira Editorial Diária · grade 25/12/2026 12h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-25/ATIVO-D1225-12_o_mapa_da_semana.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território IDEIA QUE MUDA O JOGO (agenda por bairro) · PUSH. Modelo: **Maquete 3D**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Organização de agenda (prática); semana e bairros ilustrativos; sem números de horas na fala.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1225-12/narration_source.wav`.
- Narração 41.2 s · 167 palavras/min · ASR 0.996 (115/115). Vídeo 43.6 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T03**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.05 LUFS, TP -2.98 dBTP, LRA 2.30; narração -18.25 · trilha -37.76 · efeitos -40.57 LUFS; 22 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 43.58 s (timeline 43.57 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.06 LUFS
OK   True peak ≤ -1 dBTP → -2.75 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 28.64, "duration": 43.58, "video_bitrate_kbps": 4997, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folha revisada sem ajustes.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_032.png: luminância média 51 (≤ 45) / rodapé 10 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 53.6% de quadros parados, maior trecho parado 1.6 s, movimento médio 1.45.

## Cenas
1. Gancho — MAIS TEMPO NO TRÂNSITO: maquete com 4 bairros e o carrinho de argila.
2. A SEMANA: SEG/TER/QUA, rota em vermelho cruzando a cidade, NO HORÁRIO QUE O CLIENTE PEDIU.
3. O CUSTO: A CIDADE CRUZADA DE NOVO / SEM TEMPO PARA CAPTAR.
4. A VIRADA: MONTE POR BAIRRO; a rota se desfaz, AGENDA POR BAIRRO.
5. O MÉTODO: UM BAIRRO POR TURNO, placas NORTE · SEG · MANHÃ etc., voltas curtas acesas.
6. O RESULTADO: MAIS UMA VISITA, casa nova acesa.
7. Fecho — CtaMaquete: campo SISTEMA e logo.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1225-12 --source episodes/ATIVO-D1225-12/narration_source.wav && python3 tools/build_audio.py ATIVO-D1225-12 && bash tools/render_episode.sh ATIVO-D1225-12
```
