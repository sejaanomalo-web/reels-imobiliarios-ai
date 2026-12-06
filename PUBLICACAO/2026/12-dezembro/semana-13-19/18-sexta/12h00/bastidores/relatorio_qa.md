# QA — ATIVO-D1218-12 · "Explica com as suas palavras" (Esteira Editorial Diária · grade 18/12/2026 12h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-18/ATIVO-D1218-12_explica_com_as_suas_palavras.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território FORA DA BOLHA (pesquisa da Skill Mestre) · PULL. Modelo: **Primeiro modelo — Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- AHRQ (agência de pesquisa em saúde dos EUA), Health Literacy Universal Precautions Toolkit / Teach-Back: pedir ao paciente que diga com as próprias palavras o que vai fazer; 'você entendeu?' não serve porque a resposta tende a ser sim. Sem números de estudo na fala.
- Corretor, cliente, médico, paciente e proposta são ilustrativos (cartoon).

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). Voz congelada em `PRODUCAO/episodes/ATIVO-D1218-12/narration_source.wav`.
- Narração 31,7 s · 174 palavras/min · ASR 0,995 (91/92). Vídeo 34,0 s.
- **Pontos para ouvir:**
  - 'com as próprias palavras' (ritmo) e a ênfase em 'conversa' × 'assinatura'.

## Som
- Trilha **T01** do catálogo (licença `autorizada`: autorização do autor informada pelo cliente em 24/11/2026, `TRILHAS/licencas/autorizacao_autor_2026-11-24.md`), adaptada à história por `adaptar_trilha.py` (SHORTEN, velocidade 0.0%): virada → seção cama2 em 15.5 s (alvo 15.72 s). Mixagem v2 com ducking em 2 bandas; trilha nas pausas a -4.0 LU da voz (24/11/2026: +6 dB, ordem do cliente); portão de inteligibilidade: narração 0.989 × mixagem 0.989 (queda 0.0 pontos, aprovado).
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.09 LUFS, TP -1.94 dBTP, LRA 3.30; narração -18.62 · trilha -26.02 · efeitos -40.69 LUFS; 21 eventos de efeito.
- Risco residual da trilha: reconhecimento automático de áudio das plataformas (acompanhar após a publicação).

## Validação
- `validate.py`: 11/11 checagens OK — Dimensões 1080x1920: 1080x1920 · Codec de vídeo H.264: h264 · Pixel format yuv420p: yuv420p · 30 fps: 30/1 · Áudio AAC presente: aac · Duração = timeline (±0,1 s): 34.05 s (timeline 34.03 s) · Decodificação sem erros: ok · Loudness entre -16 e -14 LUFS: -15.11 LUFS · True peak ≤ -1 dBTP: -1.53 dBTP · Sem trechos pretos ≥ 0,2 s: nenhum · Sem silêncio total ≥ 0,4 s: nenhum · 18.31 MB.
- `editorial_check` 0 erro (avisos revisados) (inclui `sistema_visual_check` do episódio). Folha de quadros (1 quadro/s) revisada antes do render final; correções feitas: ver `## Revisão visual`.
- Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Render 1: os balões ENTENDEU? e ME EXPLICA? cortavam o texto (largura menor que a palavra) → balões alargados (420 e 460 px) na cena e na capa; re-render conferido na folha.
- Aviso de luminância no quadro 30 (46 × limite 45): fecho verde com holofote, dentro do padrão do modelo.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): 0 erro.

## Cenas
1. Gancho — A PERGUNTA: corretor pergunta ENTENDEU? e o cliente responde; carimbo QUASE TODO MUNDO DIZ SIM.
2. FORA DA BOLHA — NA SAÚDE: médico e paciente; EXISTE UM MÉTODO; o paciente diz SIM! com um ? (MESMO SEM ENTENDER).
3. O MÉTODO — o médico pede ME EXPLICA? e o paciente explica (COM AS PRÓPRIAS PALAVRAS).
4. A VIRADA — QUEM EXPLICA MOSTRA O QUE ENTENDEU.
5. NA PRÁTICA — antes da proposta, a ficha ME CONTA COMO ENTENDEU marca valor, entrada e parcelas.
6. O RESULTADO — O ERRO APARECE NA CONVERSA, e não na assinatura.
7. CTA — campo SISTEMA, módulos e logo.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fonte Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); efeitos sintetizados por `tools/build_audio.py`; trilha do catálogo `TRILHAS/` com autorização do autor (status `autorizada`, 24/11/2026). O áudio da trilha não entra no Git.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1218-12 --source episodes/ATIVO-D1218-12/narration_source.wav && python3 tools/build_audio.py ATIVO-D1218-12 && bash tools/render_episode.sh ATIVO-D1218-12
```
