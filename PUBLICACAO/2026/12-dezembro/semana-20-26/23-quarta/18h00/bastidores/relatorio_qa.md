# QA — ATIVO-D1223-18 · "Primeiro de maio" (Esteira Editorial Diária · grade 23/12/2026 18h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-23/ATIVO-D1223-18_primeiro_de_maio.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território HISTÓRIA QUE ENSINA (pesquisa da Skill Mestre) · PULL. Modelo: **Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- History.com (Tim Ott, 'Empire State Building construction'): os donos queriam o prédio aberto até 1º de maio de 1931; regras da cidade fixavam 1º de maio e 1º de outubro como início dos novos contratos comerciais; inaugurado em 1º de maio de 1931 (History.com, This Day in History; Fox 5 NY). A fala não cita o número de dias de obra.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1223-18/narration_source.wav`.
- Narração 40.0 s · 174 palavras/min · ASR 0.966 (112/116). Vídeo 42.3 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): York.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T02**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.00 LUFS, TP -1.98 dBTP, LRA 3.00; narração -18.61 · trilha -37.37 · efeitos -39.89 LUFS; 24 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 42.35 s (timeline 42.33 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.02 LUFS
OK   True peak ≤ -1 dBTP → -1.70 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 24.34, "duration": 42.35, "video_bitrate_kbps": 4337, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folha revisada: moldura da folha 2 recuada das bordas.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 16.4% de quadros parados, maior trecho parado 1.6 s, movimento médio 2.12.

## Cenas
1. Gancho — UMA DATA QUE NÃO PODIA PASSAR: o Empire State sobe andar por andar; a folhinha MAIO · 1931 acende o 01.
2. ALUGUEL: 1º DE MAIO — a régua dos meses, CONTRATOS DE ALUGUEL, MAI em verde.
3. PERDEU? OUTUBRO — a rota vermelha até OUT, PRÓXIMA RODADA DE INQUILINOS.
4. A OBRA PARTIU DA DATA — a seta volta da data para o prédio; ABRIU · 01/05/31.
5. Mergulho na folhinha → A DATA DO CLIENTE: 01/05; fim do aluguel, começo das aulas, chegada de um filho; PERGUNTE.
6. DE TRÁS PARA FRENTE — a escada MUDANÇA, CHAVES, REGISTRO, ASSINATURA, CRÉDITO a partir da linha da data.
7. CADA ETAPA GANHA UM PRAZO — D-5 … D-45 (ilustrativos).
8. Fecho — CtaPlanta: projeto SEU SISTEMA, campo SISTEMA e logo.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1223-18 --source episodes/ATIVO-D1223-18/narration_source.wav && python3 tools/build_audio.py ATIVO-D1223-18 && bash tools/render_episode.sh ATIVO-D1223-18
```
