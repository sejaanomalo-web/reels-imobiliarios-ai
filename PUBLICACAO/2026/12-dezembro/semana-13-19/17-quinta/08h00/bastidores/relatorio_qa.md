# QA — ATIVO-D1217-08 · "A dívida que vem junto" (Esteira Editorial Diária · grade 17/12/2026 08h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-17/ATIVO-D1217-08_a_divida_que_vem_junto.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território E SE…? (pesquisa da Skill Mestre) · PUSH. Modelo: **Quarto modelo — Maquete 3D**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Código Civil, art. 1.345: 'O adquirente de unidade responde pelos débitos do alienante, em relação ao condomínio, inclusive multas e juros moratórios' (obrigação propter rem; Planalto).
- A forma da declaração de quitação varia por condomínio; a legenda indica consultar um advogado no caso concreto. Sem valores.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). Voz congelada em `PRODUCAO/episodes/ATIVO-D1217-08/narration_source.wav`.
- Narração 32,3 s · 158 palavras/min · ASR 1,000 (85/85). Vídeo 34,6 s.
- **Pontos para ouvir:**
  - 'quitação' e 'administradora'.

## Som
- Trilha **T04** do catálogo (licença `autorizada`: autorização do autor informada pelo cliente em 24/11/2026, `TRILHAS/licencas/autorizacao_autor_2026-11-24.md`), adaptada à história por `adaptar_trilha.py` (SHORTEN, velocidade 0.0%): virada → seção b em 13.091 s (alvo 13.88 s); insight → seção a2 em 17.454 s (alvo 17.24 s). Mixagem v2 com ducking em 2 bandas; trilha nas pausas a -4.0 LU da voz (24/11/2026: +6 dB, ordem do cliente); portão de inteligibilidade: narração 0.965 × mixagem 0.965 (queda 0.0 pontos, aprovado).
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.11 LUFS, TP -1.95 dBTP, LRA 3.90; narração -19.07 · trilha -28.93 · efeitos -40.49 LUFS; 16 eventos de efeito.
- Risco residual da trilha: reconhecimento automático de áudio das plataformas (acompanhar após a publicação).

## Validação
- `validate.py`: 11/11 checagens OK — Dimensões 1080x1920: 1080x1920 · Codec de vídeo H.264: h264 · Pixel format yuv420p: yuv420p · 30 fps: 30/1 · Áudio AAC presente: aac · Duração = timeline (±0,1 s): 34.60 s (timeline 34.60 s) · Decodificação sem erros: ok · Loudness entre -16 e -14 LUFS: -15.13 LUFS · True peak ≤ -1 dBTP: -1.73 dBTP · Sem trechos pretos ≥ 0,2 s: nenhum · Sem silêncio total ≥ 0,4 s: nenhum · 19.67 MB.
- `editorial_check` 0 erro (avisos revisados) (inclui `sistema_visual_check` do episódio). Folha de quadros (1 quadro/s) revisada antes do render final; correções feitas: ver `## Revisão visual`.
- Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Prévia 1: o prédio e o comprador saíam pelas bordas e a placa CONFERIR ANTES cobria o título → câmera recuada e placas abaixadas.
- Inteligibilidade: queda de 0,0 ponto com T04.
- motion_check 48,4% parados (plano-sequência lento), maior trecho 2,0 s; aviso de luminância em 1 quadro (luz sob o holofote).
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): 0 erro.

## Cenas
1. Gancho — A CHAVE E A DÍVIDA: o prédio de argila; o comprador recebe A CHAVE e, pendurado nela, um bloco vermelho: E A DÍVIDA?.
2. A LEI — a câmera recua: O COMPRADOR RESPONDE; a pilha de DÉBITOS DO VENDEDOR sobe e + MULTA E JUROS; um arco de pontos vai da pilha à chave.
3. O PORQUÊ — o vendedor vai embora: NÃO FICA COM A PESSOA; a pilha encosta no prédio: FICA COM O IMÓVEL.
4. A VIRADA — CONFERIR ANTES; o prédio acende de leve.
5. ANTES DA ESCRITURA — a câmera anda até a mesa: a escritura espera, a DECLARAÇÃO DE QUITAÇÃO acende; SÍNDICO OU ADMINISTRADORA.
6. SÓ A CHAVE — o cliente recebe a chave, tudo acende em verde.
7. Fecho — módulos do sistema acendem, campo SISTEMA e logo.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fonte Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); efeitos sintetizados por `tools/build_audio.py`; trilha do catálogo `TRILHAS/` com autorização do autor (status `autorizada`, 24/11/2026). O áudio da trilha não entra no Git.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1217-08 --source episodes/ATIVO-D1217-08/narration_source.wav && python3 tools/build_audio.py ATIVO-D1217-08 && bash tools/render_episode.sh ATIVO-D1217-08
```
