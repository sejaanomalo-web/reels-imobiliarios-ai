"""Síntese de voz pela API do Gemini (modelos *-tts). A chave vem só de variável de ambiente: GEMINI_API_KEY, ou a variável
nomeada em GEMINI_KEY_VAR; quando a cota diária de uma chave acaba, usa a próxima (GEMINI_API_KEY_2, _3…) automaticamente.
Nunca gravar a chave em arquivo ou log."""
import os, json, base64, time, urllib.request, urllib.error
import numpy as np

API = "https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"


def _chaves():
    """Ordem das chaves (só NOMES de variáveis; os valores nunca são impressos): a de GEMINI_KEY_VAR (ou GEMINI_API_KEY)
    primeiro, depois GEMINI_API_KEY, GEMINI_API_KEY_2, GEMINI_API_KEY_3… que existirem no ambiente."""
    base = os.environ.get("GEMINI_KEY_VAR", "GEMINI_API_KEY")
    nomes = [base, "GEMINI_API_KEY"] + [f"GEMINI_API_KEY_{i}" for i in range(2, 10)]
    vistos = []
    for n in nomes:
        if n not in vistos and os.environ.get(n):
            vistos.append(n)
    return vistos


_ESGOTADAS = set()  # chaves cuja cota DIÁRIA acabou nesta execução


def synth_gemini(text, voice, model="gemini-3.8-flash-tts", style=None, retries=3):
    """Retorna (amostras float32, sample_rate). `style` é uma direção de interpretação, não é lida.
    Regra do cliente (24/11/2026): quando a cota DIÁRIA de uma chave acaba (429 PerDay), passa automaticamente para a
    próxima chave (GEMINI_API_KEY → GEMINI_API_KEY_2 → …), com o MESMO modelo e a MESMA voz. Nunca troca de modelo."""
    nomes = [n for n in _chaves() if n not in _ESGOTADAS]
    if not nomes:
        raise RuntimeError("Nenhuma chave do Gemini disponível (defina GEMINI_API_KEY; extras em GEMINI_API_KEY_2, _3…) ou todas com a cota diária esgotada.")
    ultimo = None
    for var in nomes:
        try:
            return _synth_uma_chave(text, voice, model, style, retries, os.environ[var])
        except RuntimeError as e:
            ultimo = e
            if "PerDay" in str(e):
                _ESGOTADAS.add(var)
                print(f"AVISO: cota diária da chave {var} esgotada para {model}; tentando a próxima chave.", flush=True)
                continue
            raise
    raise ultimo


def _tag_inline(style):
    try:
        p = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "VOZ", "voice_preset.json")))
        if p.get("tagInline"):
            return p["tagInline"]
    except Exception:
        pass
    return "warm, friendly and confident, smiling"


def pcm_do_audio(b, sr=24000):
    """Bytes do Gemini → (int16, taxa). Se vier um WAV (RIFF), lê SÓ o bloco `data`: o serviço anexa um bloco de metadados C2PA
    no fim do arquivo que, lido como som, vira ~0,2 s de chiado mais alto que a voz (defeito de 20/11 a 26/12/2026)."""
    if b[:4] == b"RIFF" and b[8:12] == b"WAVE":
        i = 12
        while i + 8 <= len(b):
            cid, n = b[i:i + 4], int.from_bytes(b[i + 4:i + 8], "little")
            if cid == b"fmt ":
                sr = int.from_bytes(b[i + 12:i + 16], "little")
            elif cid == b"data":
                d = b[i + 8:i + 8 + n]
                return corta_metadados(np.frombuffer(d[:len(d) // 2 * 2], dtype="<i2")), sr
            i += 8 + n + (n & 1)
    return corta_metadados(np.frombuffer(b[:len(b) // 2 * 2], dtype="<i2")), sr


def corta_metadados(x):
    """Remove do fim de um áudio int16 o bloco C2PA gravado como som. Aceita ±1 por amostra (arredondamento das narrações já congeladas)."""
    x = np.asarray(x, dtype=np.int16)
    n = min(len(x), 24000)
    cauda = x[len(x) - n:].astype(np.int32)
    a, b2 = int.from_bytes(b"C2", "little"), int.from_bytes(b"PA", "little")  # blocos RIFF começam sempre em byte par
    for k in np.where((np.abs(cauda[:-1] - a) <= 1) & (np.abs(cauda[1:] - b2) <= 1))[0]:
        if _tem_jumb(cauda, int(k) + 4):
            return x[:len(x) - n + int(k)]
    return x


def _tem_jumb(c, k):
    a, b2 = int.from_bytes(b"ju", "little"), int.from_bytes(b"mb", "little")
    v = c[k:k + 8]
    return any(abs(int(v[i]) - a) <= 1 and abs(int(v[i + 1]) - b2) <= 1 for i in range(max(0, len(v) - 1)))


def _synth_uma_chave(text, voice, model, style, retries, key):
    # 21/12/2026: o gemini-3.8-flash-tts passou a LER EM VOZ ALTA qualquer direção em prosa (rótulos "# DIREÇÃO",
    # "DIRECTOR'S NOTES/TRANSCRIPT" e frase de comando — todos testados e lidos). A direção agora vai como TAG inline
    # entre colchetes (mecanismo documentado de "audio tags"), que o modelo não lê. Mesmo modelo, mesma voz, 1,0×.
    # A tag fica em VOZ/voice_preset.json → "tagInline" (resumo da `direction` aprovada).
    prompt = f"[{_tag_inline(style)}] {text}" if style else text
    body = json.dumps({
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {
            "responseModalities": ["AUDIO"],
            "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": voice}}},
        },
    }).encode()
    last = None
    for attempt in range(retries):
        req = urllib.request.Request(API.format(model=model), data=body,
                                     headers={"Content-Type": "application/json", "x-goog-api-key": key})
        try:
            with urllib.request.urlopen(req, timeout=180) as r:
                d = json.load(r)
            part = d["candidates"][0]["content"]["parts"][0]["inlineData"]
            mime = part.get("mimeType", "")
            sr = int(mime.split("rate=")[1].split(";")[0]) if "rate=" in mime else 24000
            pcm, sr = pcm_do_audio(base64.b64decode(part["data"]), sr)
            return pcm.astype(np.float32) / 32768, sr
        except urllib.error.HTTPError as e:
            corpo = e.read().decode()
            last = f"HTTP {e.code}: {corpo[:300]}" + (" [PerDay]" if "PerDay" in corpo else "")
            if "PerDay" in corpo:
                break  # cota diária: não adianta repetir com esta chave
            if e.code not in (429, 500, 503):
                break
        except Exception as e:  # resposta sem áudio, timeout etc.
            last = repr(e)[:300]
        time.sleep(4 * (attempt + 1))
    raise RuntimeError(f"Gemini TTS falhou ({model}, {voice}): {last}")
