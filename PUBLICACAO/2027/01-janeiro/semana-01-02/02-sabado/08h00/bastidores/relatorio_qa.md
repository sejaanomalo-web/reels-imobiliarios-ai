# QA — ATIVO-D0102-08 · "O imposto que não começou" (Esteira Editorial Diária · grade 02/01/2027 08h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-02/ATIVO-D0102-08_o_imposto_que_nao_comecou.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território agora · PUSH. Modelo: **Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Exame e Lefosse (21/12/2026): em 21/12, o ministro Dias Toffoli homologou acordo que adia de 1º de janeiro para 1º de março de 2027 a cobrança da CBS, das novas alíquotas do IBS e do Imposto Seletivo; Conjur (22/12/2026): pedido de destaque leva o referendo ao plenário físico, que volta em fevereiro, e a decisão segue valendo. LC 214/2025 (regra da pessoa física no aluguel: mais de R$ 240 mil no ano anterior e mais de três imóveis distintos; valor corrigido pelo IPCA), lida em Terra/DINO (30/11/2026) e já usada em D1201-12. dataFato = 1º/01/2027, data em que a cobrança começaria e não começou. As obrigações de nota fiscal não foram dispensadas: a legenda avisa.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0102-08/narration_source.wav`.
- Narração 45.5 s · 182 palavras/min · ASR 0.982 (136/138). Vídeo 47.9 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): primeiro.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T01**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.04 LUFS, TP -2.89 dBTP, LRA 2.30; narração -18.85 · trilha -38.04 · efeitos -38.89 LUFS; 20 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 47.87 s (timeline 47.87 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.05 LUFS
OK   True peak ≤ -1 dBTP → -2.67 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 15.07, "duration": 47.87, "video_bitrate_kbps": 2255, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; Folhas 113 e 114: carimbo saiu de cima do dia 1, figuras ampliadas; cores, mínimos e áreas seguras conferidos.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 34.5% de quadros parados, maior trecho parado 0.8 s, movimento médio 1.52.

## Cenas
1. 1º de janeiro perde o carimbo
2. CBS anda de JAN para MAR
3. Nem todo dono
4. Mais de 3 imóveis e mais de R$ 240 mil/ano
5. Notícia velha puxa o aluguel
6. Dois grupos, dois avisos
7. O inquilino fica
8. CTA SISTEMA

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0102-08 --source episodes/ATIVO-D0102-08/narration_source.wav && python3 tools/build_audio.py ATIVO-D0102-08 && bash tools/render_episode.sh ATIVO-D0102-08
```
