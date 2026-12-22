# QA — ATIVO-D1224-18 · "A árvore de 1882" (Esteira Editorial Diária · grade 24/12/2026 18h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-24/ATIVO-D1224-18_a_arvore_de_1882.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território HISTÓRIA QUE ENSINA (Guinness; History.com; IEEE: árvore de E. H. Johnson, 22/12/1882) · PULL. Modelo: **Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Guinness World Records ('First electric Christmas tree lights'), History.com (Christopher Klein, 'Electric Christmas tree lights') e IEEE Spectrum: Edward H. Johnson, vice-presidente da Edison Electric Light Company, exibiu em 22/12/1882, em sua casa em Nova York, uma árvore com 80 lâmpadas vermelhas, brancas e azuis feitas à mão; o repórter William Croffut (Detroit Post and Tribune) escreveu sobre ela. Há relatos de contagem diferente em anos posteriores; a fala usa 80 (1882).

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1224-18/narration_source.wav`.
- Narração 46.4 s · 138 palavras/min · ASR 0.981 (105/107). Vídeo 48.8 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): cinco, oitenta.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T02**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -14.92 LUFS, TP -1.98 dBTP, LRA 3.40; narração -19.43 · trilha -37.08 · efeitos -39.09 LUFS; 26 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 48.77 s (timeline 48.77 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -14.94 LUFS
OK   True peak ≤ -1 dBTP → -1.68 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 16.68, "duration": 48.77, "video_bitrate_kbps": 2474, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folha revisada: as pílulas do topo ficavam sob o título por causa do zoom da câmera (saíram da câmera, em sequência no mesmo lugar); a de baixo batia na legenda; rótulos EXPLICAR/MOSTRAR descidos.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 62.0% de quadros parados, maior trecho parado 2.1 s, movimento médio 0.84.

## Cenas
1. Gancho — 1882 / QUASE NINGUÉM TINHA LUZ: rua de casas apagadas.
2. ENTÃO ACENDERAM UMA ÁRVORE: o contorno se desenha (empresa de Thomas Edison).
3. 80 LÂMPADAS EM 22/12/1882: o fio enrola e os 80 pontos acendem um a um; feitas à mão; um jornalista escreveu.
4. NÃO EXPLICOU / MOSTROU FUNCIONANDO: o papel apaga, a árvore acende em verde.
5. O DIFERENCIAL SÓ CONVENCE LIGADO: água quente (aquecedor solar), brisa (janela aberta), luz da tarde.
6. NA VISITA, DEIXE ACONTECER; GRAVE EM 5 SEGUNDOS.
7. EXPLICADO: PROMESSA / FUNCIONANDO: PROVA.
8. Fecho — CtaNoir SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1224-18 --source episodes/ATIVO-D1224-18/narration_source.wav && python3 tools/build_audio.py ATIVO-D1224-18 && bash tools/render_episode.sh ATIVO-D1224-18
```
