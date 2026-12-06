# QA — ATIVO-D1218-08 · "A assinatura que faltou" (Esteira Editorial Diária · grade 18/12/2026 08h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-18/ATIVO-D1218-08_a_assinatura_que_faltou.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território E SE…? (pesquisa da Skill Mestre) · PUSH. Modelo: **Segundo modelo — Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Código Civil, art. 1.647, I: nenhum dos cônjuges pode, sem autorização do outro, alienar ou gravar de ônus real os bens imóveis, exceto no regime da separação absoluta (Planalto).
- Art. 1.649: a falta de autorização torna o ato anulável (não nulo); a fala diz 'pode ser anulada'. Prazo e exceções dependem do caso; a legenda indica advogado.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). Voz congelada em `PRODUCAO/episodes/ATIVO-D1218-08/narration_source.wav`.
- Narração 32,5 s · 168 palavras/min · ASR 0,989 (90/91). Vídeo 34,8 s.
- **Pontos para ouvir:**
  - 'cônjuge' e 'separação absoluta'.

## Som
- Trilha **T05** do catálogo (licença `autorizada`: autorização do autor informada pelo cliente em 24/11/2026, `TRILHAS/licencas/autorizacao_autor_2026-11-24.md`), adaptada à história por `adaptar_trilha.py` (SHORTEN, velocidade 0.0%): virada → seção b em 15.07 s (alvo 16.36 s); insight → seção c em 20.066 s (alvo 19.0 s). Mixagem v2 com ducking em 2 bandas; trilha nas pausas a -4.0 LU da voz (24/11/2026: +6 dB, ordem do cliente); portão de inteligibilidade: narração 0.945 × mixagem 0.945 (queda 0.0 pontos, aprovado).
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.21 LUFS, TP -1.96 dBTP, LRA 3.10; narração -18.55 · trilha -27.23 · efeitos -38.06 LUFS; 18 eventos de efeito.
- Risco residual da trilha: reconhecimento automático de áudio das plataformas (acompanhar após a publicação).

## Validação
- `validate.py`: 11/11 checagens OK — Dimensões 1080x1920: 1080x1920 · Codec de vídeo H.264: h264 · Pixel format yuv420p: yuv420p · 30 fps: 30/1 · Áudio AAC presente: aac · Duração = timeline (±0,1 s): 34.82 s (timeline 34.80 s) · Decodificação sem erros: ok · Loudness entre -16 e -14 LUFS: -15.24 LUFS · True peak ≤ -1 dBTP: -1.70 dBTP · Sem trechos pretos ≥ 0,2 s: nenhum · Sem silêncio total ≥ 0,4 s: nenhum · 11.86 MB.
- `editorial_check` 0 erro (avisos revisados) (inclui `sistema_visual_check` do episódio). Folha de quadros (1 quadro/s) revisada antes do render final; correções feitas: ver `## Revisão visual`.
- Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Prévia 1: as pílulas CASADO = 2 ASSINATURAS e SALVO SEPARAÇÃO ABSOLUTA encostavam na base do contrato → descidas para y 1128.
- motion_check 57,1% parados (noir lento), maior trecho 0,9 s.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): 0 erro.

## Cenas
1. Gancho — E SE SÓ UM ASSINASSE?: o casal sob dois holofotes e o contrato no meio; o VENDEDOR assina (ASSINOU), a linha do cônjuge fica tracejada em vermelho: CÔNJUGE: NÃO.
2. A LEI PEDE O CÔNJUGE — ícone de família acende; CASADO = 2 ASSINATURAS; SALVO SEPARAÇÃO ABSOLUTA.
3. SEM A ASSINATURA, PODE CAIR — o contrato racha ao meio: VENDA ANULÁVEL.
4. ANTES DO PREÇO, ESTADO CIVIL — PREÇO apaga, ESTADO CIVIL acende.
5. NO 1º CONTATO PERGUNTE — o corretor (verde) e o vendedor: CASADO? / QUAL REGIME? / CERTIDÃO DE CASAMENTO, cada uma na palavra.
6. DUAS ASSINATURAS, ZERO PROCESSO — o contrato inteiro com as duas assinaturas em verde.
7. Fecho — CtaNoir: campo SISTEMA, módulos e logo por partículas.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fonte Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); efeitos sintetizados por `tools/build_audio.py`; trilha do catálogo `TRILHAS/` com autorização do autor (status `autorizada`, 24/11/2026). O áudio da trilha não entra no Git.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1218-08 --source episodes/ATIVO-D1218-08/narration_source.wav && python3 tools/build_audio.py ATIVO-D1218-08 && bash tools/render_episode.sh ATIVO-D1218-08
```
