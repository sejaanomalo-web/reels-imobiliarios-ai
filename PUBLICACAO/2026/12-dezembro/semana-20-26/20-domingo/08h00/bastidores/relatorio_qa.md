# QA — ATIVO-D1220-08 · "A parede da sala" (Esteira Editorial Diária · grade 20/12/2026 08h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-20/ATIVO-D1220-08_a_parede_da_sala.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território E SE…? (pesquisa da Skill Mestre) · PUSH. Modelo: **Terceiro modelo — Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- ABNT NBR 16280 (reforma em edificações): antes da obra, plano de reforma com responsável técnico (ART/RRT de engenheiro ou arquiteto) entregue ao responsável legal do condomínio (síndico).
- Parede possivelmente estrutural citada como risco, sem afirmar que toda parede de sala é estrutural. Não é orientação técnica; a ação é avisar o cliente e perguntar ao síndico o que o prédio exige.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). Voz congelada em `PRODUCAO/episodes/ATIVO-D1220-08/narration_source.wav`.
- Narração 39,0 s · 163 palavras/min · ASR 0,981 (104/106). Vídeo 41,3 s.
- **Pontos para ouvir:**
  - 'síndico' (2×) e 'marreta'.

## Som
- Trilha **T01** do catálogo (licença `autorizada`: autorização do autor informada pelo cliente em 24/11/2026, `TRILHAS/licencas/autorizacao_autor_2026-11-24.md`), adaptada à história por `adaptar_trilha.py` (SHORTEN, velocidade 0.0%): virada → seção cama2 em 17.0 s (alvo 17.64 s). Mixagem v2 com ducking em 2 bandas; trilha nas pausas a -4.0 LU da voz (24/11/2026: +6 dB, ordem do cliente); portão de inteligibilidade: narração 0.991 × mixagem 0.991 (queda 0.0 pontos, aprovado).
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.05 LUFS, TP -1.92 dBTP, LRA 2.90; narração -18.99 · trilha -26.37 · efeitos -40.96 LUFS; 21 eventos de efeito.
- Risco residual da trilha: reconhecimento automático de áudio das plataformas (acompanhar após a publicação).

## Validação
- `validate.py`: 11/11 checagens OK — Dimensões 1080x1920: 1080x1920 · Codec de vídeo H.264: h264 · Pixel format yuv420p: yuv420p · 30 fps: 30/1 · Áudio AAC presente: aac · Duração = timeline (±0,1 s): 41.30 s (timeline 41.30 s) · Decodificação sem erros: ok · Loudness entre -16 e -14 LUFS: -15.06 LUFS · True peak ≤ -1 dBTP: -1.47 dBTP · Sem trechos pretos ≥ 0,2 s: nenhum · Sem silêncio total ≥ 0,4 s: nenhum · 22.95 MB.
- `editorial_check` 0 erro (avisos revisados) (inclui `sistema_visual_check` do episódio). Folha de quadros (1 quadro/s) revisada antes do render final; correções feitas: ver `## Revisão visual`.
- Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Prévia revisada; removida uma cota decorativa sem função na folha 1 antes da prévia.
- motion_check 15,5% parados, maior trecho 2,1 s.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): 0 erro.

## Cenas
1. Gancho — DERRUBAR A PAREDE?: a planta do apartamento (sala, cozinha, quarto); a parede entre a sala e a cozinha fica vermelha com o X.
2. EM CONDOMÍNIO, NÃO É A MARRETA — MARRETA riscada; nasce o PLANO DE REFORMA (mergulho).
3. UM PLANO ASSINADO — ASSINADO POR → ENGENHEIRO ou ARQUITETO → ENTREGUE AO SÍNDICO; cota PLANO → OBRA.
4. ESSA PAREDE PODE SEGURAR O PRÉDIO — corte de 8 andares; a parede do apartamento pulsa em vermelho e as linhas de carga descem: PAREDE ESTRUTURAL?
5. AVISE ANTES DA PROPOSTA — checklist: cliente fala em reforma → avise → PROFISSIONAL · AVAL DO PRÉDIO → SÍNDICO: O QUE O PRÉDIO EXIGE?
6. COMBINADO ANTES, SEM SURPRESA — cota COMPRA → MUDANÇA.
7. Fecho — CtaPlanta: projeto SEU SISTEMA, campo SISTEMA e logo.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fonte Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); efeitos sintetizados por `tools/build_audio.py`; trilha do catálogo `TRILHAS/` com autorização do autor (status `autorizada`, 24/11/2026). O áudio da trilha não entra no Git.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1220-08 --source episodes/ATIVO-D1220-08/narration_source.wav && python3 tools/build_audio.py ATIVO-D1220-08 && bash tools/render_episode.sh ATIVO-D1220-08
```
