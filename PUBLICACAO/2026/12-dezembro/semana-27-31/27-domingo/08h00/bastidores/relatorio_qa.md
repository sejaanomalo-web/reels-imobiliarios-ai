# QA — ATIVO-D1227-08 · "O registro que faltou" (Esteira Editorial Diária · grade 27/12/2026 08h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-27/ATIVO-D1227-08_o_registro_que_faltou.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território AGORA (alerta do Creci-SC de 21/12/2026: Justiça suspendeu venda em 8 empreendimentos de Porto Belo e Bombinhas sem registro de incorporação; NSC Total 22/12) · PUSH. Modelo: **Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- NSC Total, 22/12/2026, 'Justiça suspende venda de imóveis em oito empreendimentos de Porto Belo e Bombinhas' (alerta do Creci-SC divulgado em 21/12; 7 em Porto Belo e 1 em Bombinhas; Ações Civis Públicas; multa diária se continuarem anunciando; orientação do Creci-SC: não oferecer nem intermediar). Lei 4.591/1964, art. 32 (incorporador só negocia unidades após registrar a incorporação no Registro de Imóveis). Nomes dos empreendimentos não citados.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1227-08/narration_source.wav`.
- Narração 47.3 s · 166 palavras/min · ASR 0.977 (128/131). Vídeo 49.6 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): Creci.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T01**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.05 LUFS, TP -2.96 dBTP, LRA 2.60; narração -20.45 · trilha -37.29 · efeitos -40.38 LUFS; 26 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 49.60 s (timeline 49.60 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.06 LUFS
OK   True peak ≤ -1 dBTP → -2.64 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 30.71, "duration": 49.6, "video_bitrate_kbps": 4691, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folha revisada 1×; sem ajustes (carimbo, contadores e checklist acendem na palavra; textos ≥24 px).
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 11.9% de quadros parados, maior trecho parado 1.6 s, movimento médio 2.5.

## Cenas
1. Gancho — PROIBIDOS DE VENDER NA PLANTA: elevação do prédio, carimbo VENDA SUSPENSA.
2. A JUSTIÇA SUSPENDEU: 8 empreendimentos · Porto Belo 7 · Bombinhas 1; selo Creci-SC 21/12.
3. SEM REGISTRO, SEM VENDA: campo do registro vazio, carimbo do cartório tracejado; Lei 4.591/1964.
4. QUEM ANUNCIA LEVA O CLIENTE: NÃO OFERECER · NÃO INTERMEDIAR.
5. ANTES DE DIVULGAR: nº do registro, matrícula do terreno, cópia guardada.
6. SEM REGISTRO É RISCO + fecho SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1227-08 --source episodes/ATIVO-D1227-08/narration_source.wav && python3 tools/build_audio.py ATIVO-D1227-08 && bash tools/render_episode.sh ATIVO-D1227-08
```
