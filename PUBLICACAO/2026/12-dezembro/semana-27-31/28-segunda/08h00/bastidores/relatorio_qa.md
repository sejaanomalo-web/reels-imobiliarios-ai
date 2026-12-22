# QA — ATIVO-D1228-08 · "A segunda anuidade" (Esteira Editorial Diária · grade 28/12/2026 08h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-28/ATIVO-D1228-08_a_segunda_anuidade.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território AGORA (Resolução-Cofeci nº 1.582/2026, DOU 10/12/2026; explicada pelo Creci-PB em 21/12/2026) · PUSH. Modelo: **Maquete 3D**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Cofeci, 'Resolução atualiza regras para atuação profissional em diferentes estados e benefício às mães corretoras' (11/12/2026; Resolução-Cofeci nº 1.582/2026, DOU 10/12); Creci-PB, 'Inscrição secundária sem anuidade: Creci-PB explica o que muda para corretores' (21/12/2026): sem anuidade da secundária, só emolumento; vale para inscrições existentes, sem cobrir débitos anteriores; licença para exercício eventual de 4 meses, pessoa física, nova só após 1 ano; PJ precisa de filial.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1228-08/narration_source.wav`.
- Narração 43.5 s · 178 palavras/min · ASR 0.949 (122/129). Vídeo 45.8 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): Creci, dez, quatro.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T04**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.01 LUFS, TP -2.92 dBTP, LRA 2.30; narração -19.78 · trilha -37.00 · efeitos -40.79 LUFS; 27 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 45.84 s (timeline 45.83 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.03 LUFS
OK   True peak ≤ -1 dBTP → -2.64 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 29.88, "duration": 45.84, "video_bitrate_kbps": 4953, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folha revisada 1×; sem ajustes (pilha afunda no 'não', ficha acende em 'obrigatória', filial e certidão na palavra).
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_039.png: luminância média 48 (≤ 45) / rodapé 2 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 29.3% de quadros parados, maior trecho parado 1.6 s, movimento médio 2.56.

## Cenas
1. Gancho — dois estados, a divisa acesa e duas pilhas de moedas (2 ANUIDADES).
2. Cofeci 10/12: a segunda pilha afunda (SECUNDÁRIA SEM ANUIDADE).
3. Só o emolumento: a inscrição continua obrigatória; vale para quem já tinha.
4. Exceções: licença eventual de 4 meses e filial para imobiliária.
5. Método: a certidão viaja de um Creci ao outro, antes do 1º anúncio.
6. Fecho: o registro continua valendo; CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1228-08 --source episodes/ATIVO-D1228-08/narration_source.wav && python3 tools/build_audio.py ATIVO-D1228-08 && bash tools/render_episode.sh ATIVO-D1228-08
```
