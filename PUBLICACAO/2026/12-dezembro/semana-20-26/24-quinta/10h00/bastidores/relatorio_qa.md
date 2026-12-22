# QA — ATIVO-D1224-10 · "O fiador que não servia" (Esteira Editorial Diária · grade 24/12/2026 10h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-24/ATIVO-D1224-10_o_fiador_que_nao_servia.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território CORRETOR NA VIDA REAL (pesquisa da Skill Mestre; Lei 8.245/91, art. 37) · PUSH. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Lei 8.245/1991 (Lei do Inquilinato), art. 37: modalidades caução, fiança, seguro de fiança locatícia e cessão fiduciária de quotas de fundo de investimento; parágrafo único: vedada mais de uma modalidade no mesmo contrato. Exigência de imóvel quitado na mesma cidade é prática de mercado (não lei); a fala a atribui à imobiliária da história. Personagens ilustrativos.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1224-10/narration_source.wav`.
- Narração 47.1 s · 158 palavras/min · ASR 0.972 (120/124). Vídeo 49.5 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): Aluguel, caução.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T01**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -14.92 LUFS, TP -1.96 dBTP, LRA 2.60; narração -18.41 · trilha -38.70 · efeitos -40.81 LUFS; 29 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 49.47 s (timeline 49.47 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -14.93 LUFS
OK   True peak ≤ -1 dBTP → -1.62 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 25.46, "duration": 49.47, "video_bitrate_kbps": 3855, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folha revisada sem ajustes; cores do personagem e da chave trocadas antes da folha (validador recusou verde e dourado fora da paleta).
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_045.png: luminância média 47 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 14.6% de quadros parados, maior trecho parado 1.0 s, movimento médio 3.16.

## Cenas
1. Gancho — PROPOSTA ACEITA / TRAVOU NO FIADOR diante da porta.
2. O FIADOR: O TIO — EXIGÊNCIA: IMÓVEL QUITADO NA MESMA CIDADE — carimbo FINANCIADO.
3. PROCURANDO OUTRO FIADOR… — ALUGADO para o segundo interessado (a chave passa de mão).
4. FIADOR? CAUÇÃO? SEGURO? — A PRIMEIRA PERGUNTA, NÃO A ÚLTIMA.
5. LEI DO INQUILINATO · ART. 37 — checklist NO PRIMEIRO CONTATO; ANTES DA VISITA.
6. ALUGUEL BOM NÃO SE PERDE NA VISITA / SE PERDE NO PAPEL — a chave na mão certa.
7. Fecho — CtaCartoon SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1224-10 --source episodes/ATIVO-D1224-10/narration_source.wav && python3 tools/build_audio.py ATIVO-D1224-10 && bash tools/render_episode.sh ATIVO-D1224-10
```
