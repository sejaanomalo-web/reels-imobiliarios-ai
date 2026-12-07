# QA — ATIVO-D1220-15 · "Quem você conhece" (Esteira Editorial Diária · grade 20/12/2026 15h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-20/ATIVO-D1220-15_quem_voce_conhece.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território CORRETOR NA VIDA REAL (pesquisa da Skill Mestre) · PULL. Modelo: **Primeiro modelo — Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Raciocínio prático sobre pistas de memória: lembrar com uma pista é mais fácil do que lembrar sem nenhuma (princípio geral da psicologia da memória; nenhum estudo citado na fala).
- Sem estatística nem promessa de indicação; personagens e a 'Ana do trabalho' são ilustrativos.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). Voz congelada em `PRODUCAO/episodes/ATIVO-D1220-15/narration_source.wav`.
- Narração 32,6 s · 173 palavras/min · ASR 0,995 (94/94). Vídeo 35,0 s.
- **Pontos para ouvir:**
  - 'recorte' e 'aluguel'.

## Som
- Trilha **T02** do catálogo (licença `autorizada`: autorização do autor informada pelo cliente em 24/11/2026, `TRILHAS/licencas/autorizacao_autor_2026-11-24.md`), adaptada à história por `adaptar_trilha.py` (SHORTEN, velocidade 0.0%): virada → seção frase3 em None s (alvo 15.0 s); insight → seção climax em 11.04 s (alvo 17.32 s); resolucao → seção resolucao em None s (alvo 27.24 s). Mixagem v2 com ducking em 2 bandas; trilha nas pausas a -4.0 LU da voz (24/11/2026: +6 dB, ordem do cliente); portão de inteligibilidade: narração 0.979 × mixagem 0.979 (queda 0.0 pontos, aprovado).
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.15 LUFS, TP -1.95 dBTP, LRA 3.10; narração -19.42 · trilha -30.04 · efeitos -40.37 LUFS; 23 eventos de efeito.
- Risco residual da trilha: reconhecimento automático de áudio das plataformas (acompanhar após a publicação).

## Validação
- `validate.py`: 11/11 checagens OK — Dimensões 1080x1920: 1080x1920 · Codec de vídeo H.264: h264 · Pixel format yuv420p: yuv420p · 30 fps: 30/1 · Áudio AAC presente: aac · Duração = timeline (±0,1 s): 34.99 s (timeline 34.97 s) · Decodificação sem erros: ok · Loudness entre -16 e -14 LUFS: -15.16 LUFS · True peak ≤ -1 dBTP: -1.63 dBTP · Sem trechos pretos ≥ 0,2 s: nenhum · Sem silêncio total ≥ 0,4 s: nenhum · 19.32 MB.
- `editorial_check` 0 erro (avisos revisados) (inclui `sistema_visual_check` do episódio). Folha de quadros (1 quadro/s) revisada antes do render final; correções feitas: ver `## Revisão visual`.
- Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Prévia revisada; multidão antecipada para a palavra 'grande', o carimbo UM ROSTO NA HORA na palavra 'rosto' e o balão final deslocado para x 590.
- sistema_visual_check: 1 aviso de luminância (quadro de transição clara); 0 erro.
- motion_check 10,9% parados, maior trecho 0,7 s.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): 0 erro.

## Cenas
1. Gancho — O PEDIDO DE SEMPRE: 'Me indica alguém!' → 'Claro!' → NUNCA INDICA.
2. O PROBLEMA — não é má vontade; a pergunta é grande demais: a multidão (QUALQUER PESSOA).
3. POR QUE FALHA — a memória procura em todo mundo e não acha ninguém (???).
4. A VIRADA — uma pergunta com recorte: o recorte tracejado acha UM ROSTO NA HORA.
5. NA PRÁTICA — TROQUE POR: quem você conhece que paga aluguel e já pensou em comprar? / alguém do seu trabalho procurando casa?
6. O RESULTADO — 'A Ana, do meu trabalho!' → TEM UM NOME.
7. Fecho — CtaCartoon: campo SISTEMA, módulos e logo.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fonte Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); efeitos sintetizados por `tools/build_audio.py`; trilha do catálogo `TRILHAS/` com autorização do autor (status `autorizada`, 24/11/2026). O áudio da trilha não entra no Git.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1220-15 --source episodes/ATIVO-D1220-15/narration_source.wav && python3 tools/build_audio.py ATIVO-D1220-15 && bash tools/render_episode.sh ATIVO-D1220-15
```
