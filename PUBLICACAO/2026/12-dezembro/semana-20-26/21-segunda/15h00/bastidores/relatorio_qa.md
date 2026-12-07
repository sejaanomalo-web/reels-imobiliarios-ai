# QA — ATIVO-D1221-15 · "O custo do mês" (Esteira Editorial Diária · grade 21/12/2026 15h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-21/ATIVO-D1221-15_o_custo_do_mes.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território IDEIA QUE MUDA O JOGO (pesquisa da Skill Mestre) · PUSH. Modelo: **Quarto modelo — Maquete 3D**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Conta de rotina; sem valores reais (VALORES ILUSTRATIVOS no cabeçalho); condomínio e IPTU variam por imóvel e devem ser conferidos no boleto do condomínio e no carnê do IPTU. Sem estatística.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). Voz congelada em `PRODUCAO/episodes/ATIVO-D1221-15/narration_source.wav`.
- Narração 33,6 s · 173 palavras/min · ASR 0,969 (94/97). Vídeo 35,9 s.
- **Pontos para ouvir:**
  - 'IPTU' (i pê tê u) e 'condomínio'.

## Som
- Trilha **T01** do catálogo (licença `autorizada`: autorização do autor informada pelo cliente em 24/11/2026, `TRILHAS/licencas/autorizacao_autor_2026-11-24.md`), adaptada à história por `adaptar_trilha.py` (SHORTEN, velocidade 0.0%): virada → seção cama2 em 15.5 s (alvo 15.88 s). Mixagem v2 com ducking em 2 bandas; trilha nas pausas a -4.0 LU da voz (24/11/2026: +6 dB, ordem do cliente); portão de inteligibilidade: narração 0.969 × mixagem 0.959 (queda 1.0 pontos, aprovado).
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.10 LUFS, TP -1.96 dBTP, LRA 2.10; narração -18.65 · trilha -26.08 · efeitos -41.12 LUFS; 20 eventos de efeito.
- Risco residual da trilha: reconhecimento automático de áudio das plataformas (acompanhar após a publicação).

## Validação
- `validate.py`: 11/11 checagens OK — Dimensões 1080x1920: 1080x1920 · Codec de vídeo H.264: h264 · Pixel format yuv420p: yuv420p · 30 fps: 30/1 · Áudio AAC presente: aac · Duração = timeline (±0,1 s): 35.95 s (timeline 35.93 s) · Decodificação sem erros: ok · Loudness entre -16 e -14 LUFS: -15.09 LUFS · True peak ≤ -1 dBTP: -1.71 dBTP · Sem trechos pretos ≥ 0,2 s: nenhum · Sem silêncio total ≥ 0,4 s: nenhum · 24.86 MB.
- `editorial_check` 0 erro (avisos revisados) (inclui `sistema_visual_check` do episódio). Folha de quadros (1 quadro/s) revisada antes do render final; correções feitas: ver `## Revisão visual`.
- Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Prévia revisada; pilha levada para x 2,0 (era cortada na borda direita) com nova câmera; corretor reposicionado (ficava escondido).
- sistema_visual_check: 1 aviso de luminância no fecho verde (padrão do CTA da maquete); 0 erro.
- motion_check 44,7% parados, maior trecho 2,0 s (plano-sequência lento da maquete).
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): 0 erro.

## Cenas
1. Gancho — A PARCELA CABE. E O MÊS?: o prédio e a caixa PARCELA brotam na maquete; CABE NO BOLSO.
2. ESQUECEU O RESTO — SÓ A PARCELA; chegam CONDOMÍNIO e IPTU ÷ 12 empilhados.
3. TRÊS CONTAS, NÃO UMA — clima de tensão: no primeiro mês, 3 CONTAS NO 1º MÊS (envelopes no chão).
4. A VIRADA — ELE PAGA UM MÊS: PAGA UM MÊS sobre a pilha.
5. O CUSTO DO MÊS — em cada opção, o arco de pontos do corretor (gravata verde) à pilha: + CONDOMÍNIO, + IPTU ÷ 12, UM NÚMERO SÓ, já somado.
6. COMPRA SEM SUSTO — tudo acende: SEM SUSTO.
7. Fecho — módulos que acendem, campo SISTEMA e logo.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fonte Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); efeitos sintetizados por `tools/build_audio.py`; trilha do catálogo `TRILHAS/` com autorização do autor (status `autorizada`, 24/11/2026). O áudio da trilha não entra no Git.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1221-15 --source episodes/ATIVO-D1221-15/narration_source.wav && python3 tools/build_audio.py ATIVO-D1221-15 && bash tools/render_episode.sh ATIVO-D1221-15
```
