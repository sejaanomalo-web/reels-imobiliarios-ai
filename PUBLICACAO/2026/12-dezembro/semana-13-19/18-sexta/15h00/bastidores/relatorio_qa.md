# QA — ATIVO-D1218-15 · "Do que você vai sentir falta?" (Esteira Editorial Diária · grade 18/12/2026 15h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-18/ATIVO-D1218-15_do_que_voce_vai_sentir_falta.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território IDEIA QUE MUDA O JOGO (pesquisa da Skill Mestre) · PUSH. Modelo: **Terceiro modelo — Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Técnica de captação/descrição (pergunta ao proprietário sobre o que ele vai sentir falta); sem dado, lei ou estatística na fala.
- Casa, cômodos, 120 m² e anúncio são ilustrativos (selo PLANTA ILUSTRATIVA).

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). Voz congelada em `PRODUCAO/episodes/ATIVO-D1218-15/narration_source.wav`.
- Narração 30,6 s · 176 palavras/min · ASR 0,989 (89/90). Vídeo 33,0 s.
- **Pontos para ouvir:**
  - 'proprietário' e a pausa antes de 'sentir falta'.

## Som
- Trilha **T02** do catálogo (licença `autorizada`: autorização do autor informada pelo cliente em 24/11/2026, `TRILHAS/licencas/autorizacao_autor_2026-11-24.md`), adaptada à história por `adaptar_trilha.py` (SHORTEN, velocidade 0.0%): virada → seção frase3 em None s (alvo 14.76 s); insight → seção climax em 22.12 s (alvo 17.16 s); resolucao → seção resolucao em None s (alvo 25.0 s). Mixagem v2 com ducking em 2 bandas; trilha nas pausas a -4.0 LU da voz (24/11/2026: +6 dB, ordem do cliente); portão de inteligibilidade: narração 0.989 × mixagem 0.989 (queda 0.0 pontos, aprovado).
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.10 LUFS, TP -1.95 dBTP, LRA 3.50; narração -19.82 · trilha -29.57 · efeitos -40.49 LUFS; 18 eventos de efeito.
- Risco residual da trilha: reconhecimento automático de áudio das plataformas (acompanhar após a publicação).

## Validação
- `validate.py`: 11/11 checagens OK — Dimensões 1080x1920: 1080x1920 · Codec de vídeo H.264: h264 · Pixel format yuv420p: yuv420p · 30 fps: 30/1 · Áudio AAC presente: aac · Duração = timeline (±0,1 s): 32.98 s (timeline 32.97 s) · Decodificação sem erros: ok · Loudness entre -16 e -14 LUFS: -15.12 LUFS · True peak ≤ -1 dBTP: -1.54 dBTP · Sem trechos pretos ≥ 0,2 s: nenhum · Sem silêncio total ≥ 0,4 s: nenhum · 18.46 MB.
- `editorial_check` 0 erro (avisos revisados) (inclui `sistema_visual_check` do episódio). Folha de quadros (1 quadro/s) revisada antes do render final; correções feitas: ver `## Revisão visual`.
- Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Prévia 1: cômodos só apareciam aos 4 s (gancho vazio) → desenhados a partir de 'proprietário'; chamadas SOL DE MANHÃ / SÓ QUEM MOROU cobriam o cabeçalho da prancha → cabeçalho some quando o sol entra; 1ª LINHA sobre o título ANÚNCIO e ESSE LUGAR sobre a cota → reposicionados.
- Trilha T02 aceita pelo adaptador (32,97 s).
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): 0 erro.

## Cenas
1. Gancho — DO QUE VAI SENTIR FALTA?: a prancha desenha a casa (cozinha, sala, quarto, varanda, rua) já na fala 'pergunte ao proprietário'.
2. NÃO É A METRAGEM — a cota 120 M² é riscada; o sol de manhã entra na cozinha (SOL DE MANHÃ) e a rua acende (RUA SILENCIOSA À NOITE).
3. NÃO SAI NA FOTO — o retângulo tracejado vermelho da foto (NA FOTO: NÃO APARECE) → SÓ QUEM MOROU.
4. O QUE A PLANTA NÃO MOSTRA — mergulho na cozinha.
5. USE A RESPOSTA — o anúncio: a 1ª linha acende (1ª LINHA: A RESPOSTA) e a rota da visita leva da entrada até a cozinha (ESSE LUGAR / NA VISITA).
6. O CLIENTE COMEÇA A QUERER — o anúncio acende.
7. CTA — módulos do sistema na prancha, campo SISTEMA e logo.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fonte Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); efeitos sintetizados por `tools/build_audio.py`; trilha do catálogo `TRILHAS/` com autorização do autor (status `autorizada`, 24/11/2026). O áudio da trilha não entra no Git.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1218-15 --source episodes/ATIVO-D1218-15/narration_source.wav && python3 tools/build_audio.py ATIVO-D1218-15 && bash tools/render_episode.sh ATIVO-D1218-15
```
