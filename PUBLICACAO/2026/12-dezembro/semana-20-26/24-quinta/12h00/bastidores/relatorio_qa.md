# QA — ATIVO-D1224-12 · "Os compradores que sobraram" (Esteira Editorial Diária · grade 24/12/2026 12h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-24/ATIVO-D1224-12_os_compradores_que_sobraram.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território IDEIA QUE MUDA O JOGO (pesquisa da Skill Mestre) · PUSH. Modelo: **Maquete 3D**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Situação ilustrativa da prática de captação; sem números de mercado. A fala não promete venda.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1224-12/narration_source.wav`.
- Narração 37.1 s · 168 palavras/min · ASR 0.990 (103/104). Vídeo 39.5 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T03**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -14.94 LUFS, TP -1.98 dBTP, LRA 2.40; narração -17.43 · trilha -37.02 · efeitos -40.48 LUFS; 25 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 39.47 s (timeline 39.47 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -14.96 LUFS
OK   True peak ≤ -1 dBTP → -1.55 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 25.81, "duration": 39.47, "video_bitrate_kbps": 4969, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folha revisada: famílias das pontas saíam do quadro (aproximadas do centro); plaquinhas do prédio cobriam o título (descidas para a frente do prédio) e texto encurtado (TENHO COMPRADORES AQUI); título da virada encurtado.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_033.png: luminância média 46 (≤ 45) / rodapé 2 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 23.4% de quadros parados, maior trecho parado 1.6 s, movimento médio 2.74.

## Cenas
1. Gancho — o prédio brota; janela VENDIDO acende.
2. 3 FAMÍLIAS VISITARAM / PERDERAM PARA QUEM FECHOU: os grupos apagam.
3. CONTINUAM QUERENDO MORAR ALI; outra janela acende âmbar: PENSANDO EM VENDER.
4. ARGUMENTO DE CAPTAÇÃO: linhas ligam as famílias à janela.
5. Anote o que cada um procurava (plaquinhas), o SÍNDICO na portaria, os vizinhos acendem; TENHO COMPRADORES AQUI.
6. PRÓXIMA CAPTAÇÃO: o prédio acende em verde.
7. Fecho — módulos do sistema e campo SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1224-12 --source episodes/ATIVO-D1224-12/narration_source.wav && python3 tools/build_audio.py ATIVO-D1224-12 && bash tools/render_episode.sh ATIVO-D1224-12
```
