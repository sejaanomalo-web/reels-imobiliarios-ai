# QA — ATIVO-D1219-15 · "Trinta dias depois" (Esteira Editorial Diária · grade 19/12/2026 15h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-19/ATIVO-D1219-15_trinta_dias_depois.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território IDEIA QUE MUDA O JOGO (pesquisa da Skill Mestre) · PUSH. Modelo: **Terceiro modelo — Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Prática de relacionamento pós-venda; sem estatística nem promessa de indicação; personagens e casa ilustrativos (selo CASA ILUSTRATIVA).

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). Voz congelada em `PRODUCAO/episodes/ATIVO-D1219-15/narration_source.wav`.
- Narração 32,6 s · 175 palavras/min · ASR 0,979 (93/95). Vídeo 34,9 s.
- **Pontos para ouvir:**
  - 'eletricista' e 'chaveiro'.

## Som
- Trilha **T05** do catálogo (licença `autorizada`: autorização do autor informada pelo cliente em 24/11/2026, `TRILHAS/licencas/autorizacao_autor_2026-11-24.md`), adaptada à história por `adaptar_trilha.py` (SHORTEN, velocidade 0.0%): virada → seção b em 12.571 s (alvo 13.96 s); insight → seção c em 17.568 s (alvo 16.54 s). Mixagem v2 com ducking em 2 bandas; trilha nas pausas a -4.0 LU da voz (24/11/2026: +6 dB, ordem do cliente); portão de inteligibilidade: narração 0.895 × mixagem 0.905 (queda -1.0 pontos, aprovado).
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.23 LUFS, TP -1.96 dBTP, LRA 3.50; narração -18.57 · trilha -26.73 · efeitos -39.71 LUFS; 19 eventos de efeito.
- Risco residual da trilha: reconhecimento automático de áudio das plataformas (acompanhar após a publicação).

## Validação
- `validate.py`: 11/11 checagens OK — Dimensões 1080x1920: 1080x1920 · Codec de vídeo H.264: h264 · Pixel format yuv420p: yuv420p · 30 fps: 30/1 · Áudio AAC presente: aac · Duração = timeline (±0,1 s): 34.90 s (timeline 34.90 s) · Decodificação sem erros: ok · Loudness entre -16 e -14 LUFS: -15.25 LUFS · True peak ≤ -1 dBTP: -1.76 dBTP · Sem trechos pretos ≥ 0,2 s: nenhum · Sem silêncio total ≥ 0,4 s: nenhum · 19.33 MB.
- `editorial_check` 0 erro (avisos revisados) (inclui `sistema_visual_check` do episódio). Folha de quadros (1 quadro/s) revisada antes do render final; correções feitas: ver `## Revisão visual`.
- Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Prévia 1: VENDA: FIM encostava no título SALA → y 398; chamadas e cotas cruzavam o contorno da prancha → chamadas subiram (by 565/660) e cotas para y 735.
- motion_check 16,1% parados, maior trecho 2,1 s; sistema_visual_check sem avisos.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): 0 erro.

## Cenas
1. Gancho — A VENDA TERMINA: a planta da casa do cliente (SALA, BANHEIRO, COZINHA, ENTRADA·PORTÃO) com VENDA: FIM; a rota da MUDANÇA acende.
2. NO 1º MÊS, APARECE TUDO — chamadas em vermelho: CHUVEIRO FRIO, TOMADA SEM LUZ, CHAVE DO PORTÃO?
3. E O CORRETOR SUMIU — o cômodo CORRETOR apaga (SUMIU); cotas ASSINATURA → DEPOIS; mergulho no cômodo.
4. 30 DIAS DEPOIS, PERGUNTE — folha 2: cota MUDANÇA → 30 DIAS, MENSAGEM 'O QUE FICOU FALTANDO?'.
5. TENHA A QUEM INDICAR — ELETRICISTA e CHAVEIRO de confiança; PRÓXIMA VENDA acende: COMEÇA NO FIM DA ÚLTIMA.
6. Fecho — prancha PROJETO: SEU SISTEMA (IMÓVEIS, LEADS, ATENDIMENTOS), campo SISTEMA, logo.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fonte Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); efeitos sintetizados por `tools/build_audio.py`; trilha do catálogo `TRILHAS/` com autorização do autor (status `autorizada`, 24/11/2026). O áudio da trilha não entra no Git.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1219-15 --source episodes/ATIVO-D1219-15/narration_source.wav && python3 tools/build_audio.py ATIVO-D1219-15 && bash tools/render_episode.sh ATIVO-D1219-15
```
