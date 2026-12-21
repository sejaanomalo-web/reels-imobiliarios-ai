# QA — ATIVO-D1222-18 · "O anúncio de Pompeia" (Esteira Editorial Diária · grade 22/12/2026 18h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-22/ATIVO-D1222-18_o_anuncio_de_pompeia.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território HISTÓRIA QUE ENSINA (pesquisa da Skill Mestre) · PULL. Modelo: **Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- CIL IV 138 (Insula Arriana Polliana, de Cn. Alleius Nigidius Maius, Pompeia, quarteirão VI.6): aluga-se a partir de 1º de julho lojas com sobreloja (tabernae cum pergulis), apartamentos de alto padrão (cenacula equestria) e casa; tratar com Primus, escravo do proprietário (Pompeii in Pictures; IATH/Univ. Virginia; droitromain Grenoble). O texto original desbotou e sobrevive em transcrições antigas. Pompeia foi soterrada em 79 d.C. — 'quase dois mil anos'. A fala não diz que anúncios atuais quase nunca têm a data (sem estatística).

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1222-18/narration_source.wav`.
- Narração 39.9 s · 164 palavras/min · ASR 0.963 (105/109). Vídeo 42.3 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): dois, primeiro, sobreloja.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T02**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -14.92 LUFS, TP -1.98 dBTP, LRA 2.20; narração -19.44 · trilha -37.25 · efeitos -40.38 LUFS; 22 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 42.28 s (timeline 42.27 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -14.94 LUFS
OK   True peak ≤ -1 dBTP → -1.81 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 24.06, "duration": 42.28, "video_bitrate_kbps": 4291, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; o muro com o anúncio descia sobre o título no zoom: muro reposicionado e chaves de câmera corrigidas; o selo SERVE saía sobre a borda da folha 2 e foi movido para dentro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 14.5% de quadros parados, maior trecho parado 1.6 s, movimento médio 2.86.

## Cenas
1. Gancho — POMPEIA, QUASE 2 MIL ANOS: o muro se desenha e o ALUGA-SE é pintado; embaixo, a elevação do quarteirão.
2. O QUE ESTAVA LIVRE — linha O QUÊ: lojas com sobreloja, apartamentos e a casa acendem quando são ditos.
3. COM QUEM FALAR — PRIMUS aparece na porta da loja.
4. E QUANDO — A PARTIR DE 1º DE JULHO acende no muro.
5. ESQUECE O QUANDO — mergulho no muro → o anúncio de hoje: O QUÊ e COM QUEM preenchidos, QUANDO vazio em vermelho.
6. COLOQUE A DATA — LIVRE A PARTIR DE 15/01 se digita; CLIENTE: MUDA EM JANEIRO; SERVE.
7. O QUÊ, COM QUEM E QUANDO — os três campos acendem em sequência.
8. Fecho — CtaPlanta: projeto SEU SISTEMA, campo SISTEMA e logo.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1222-18 --source episodes/ATIVO-D1222-18/narration_source.wav && python3 tools/build_audio.py ATIVO-D1222-18 && bash tools/render_episode.sh ATIVO-D1222-18
```
