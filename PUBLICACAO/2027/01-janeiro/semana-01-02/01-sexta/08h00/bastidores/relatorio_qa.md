# QA — ATIVO-D0101-08 · "O salário que muda a faixa" (Esteira Editorial Diária · grade 01/01/2027 08h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-01/ATIVO-D0101-08_o_salario_que_muda_a_faixa.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território agora · PUSH. Modelo: **Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Decreto nº 13.219, de 23/12/2026 (Presidência da República, lido em 25/12/2026): salário mínimo de R$ 1.743,00 a partir de 1º/01/2027; valor de 2026: R$ 1.621. Limites de renda familiar do Minha Casa, Minha Vida urbano: Faixa 1 até R$ 3.200; Faixa 2 de R$ 3.200,01 a R$ 5 mil (QuintoAndar, guia atualizado; CNN Brasil, 22/12/2026, cita mudança só de teto de imóvel e juros para 2027). Conta própria: 1.621 + 1.500 = 3.121; 1.743 + 1.500 = 3.243. Não foi achado ato que mude os limites de renda para 2027: a fala manda confirmar na Caixa. Família do exemplo é ilustrativa.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0101-08/narration_source.wav`.
- Narração 42.4 s · 208 palavras/min · ASR 0.947 (143/147). Vídeo 44.7 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): holerite, reais, rendas.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T01**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.03 LUFS, TP -2.98 dBTP, LRA 3.10; narração -18.36 · trilha -37.74 · efeitos -40.25 LUFS; 20 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 44.74 s (timeline 44.73 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.05 LUFS
OK   True peak ≤ -1 dBTP → -2.82 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 22.82, "duration": 44.74, "video_bitrate_kbps": 3819, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; Folhas 113 e 114: cota deixou de riscar o R$ 1.621, cursor afastado da borda da régua; cores, mínimos e áreas seguras conferidos.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 16.1% de quadros parados, maior trecho parado 1.6 s, movimento médio 2.16.

## Cenas
1. O salário mínimo sobe e puxa o financiamento
2. R$ 1.621 e R$ 1.743, cota de R$ 122
3. Rendas somadas e régua do limite de R$ 3.200
4. Mesmo emprego, juros e subsídio em aberto
5. Quatro passos da próxima conversa
6. Renda de dezembro × renda de hoje
7. CTA SISTEMA

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0101-08 --source episodes/ATIVO-D0101-08/narration_source.wav && python3 tools/build_audio.py ATIVO-D0101-08 && bash tools/render_episode.sh ATIVO-D0101-08
```
