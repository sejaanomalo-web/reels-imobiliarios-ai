# QA — ATIVO-D1223-12 · "O imóvel que acabou de entrar" (Esteira Editorial Diária · grade 23/12/2026 12h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-23/ATIVO-D1223-12_o_imovel_que_acabou_de_entrar.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território IDEIA QUE MUDA O JOGO (pesquisa da Skill Mestre) · PUSH. Modelo: **Maquete 3D**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Situação ilustrativa de rotina, sem dado externo. A família do exemplo é ilustrativa.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1223-12/narration_source.wav`.
- Narração 37.8 s · 163 palavras/min · ASR 0.990 (102/103). Vídeo 40.2 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): três.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T03**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.03 LUFS, TP -1.98 dBTP, LRA 3.70; narração -19.21 · trilha -37.17 · efeitos -40.82 LUFS; 21 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 40.17 s (timeline 40.17 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.05 LUFS
OK   True peak ≤ -1 dBTP → -1.72 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 24.52, "duration": 40.17, "video_bitrate_kbps": 4621, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folha revisada: placas ESPERANDO ALGUÉM… e LIGUE PRIMEIRO desceram para não cobrir o título; placa que repetia o título foi removida.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_031.png: luminância média 50 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 45.9% de quadros parados, maior trecho parado 1.9 s, movimento médio 2.09.

## Cenas
1. Gancho — QUEM VOCÊ AVISA PRIMEIRO?: o prédio brota, 3 QUARTOS, ACABOU DE ENTRAR.
2. O DE SEMPRE: ANÚNCIO NO AR, ESPERANDO ALGUÉM…
3. NO MÊS PASSADO: a família acende; PEDIU ISSO NO MÊS PASSADO; VOCÊ NEM LEMBRAVA.
4. A VIRADA: o comprador já está na lista.
5. O MÉTODO: critérios de cada cliente em placas; cruza e acende 3 QUARTOS · BAIRRO · FAIXA; LIGUE PRIMEIRO com o fluxo do prédio à família.
6. ANTES DO ANÚNCIO: a família anda até o prédio, que acende.
7. Fecho — ModulosSistema: campo SISTEMA, módulos e logo.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1223-12 --source episodes/ATIVO-D1223-12/narration_source.wav && python3 tools/build_audio.py ATIVO-D1223-12 && bash tools/render_episode.sh ATIVO-D1223-12
```
