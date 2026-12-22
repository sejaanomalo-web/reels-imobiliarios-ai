// ig-diagnostico: compara modos de envio de Reel para a Meta. NUNCA publica (não chama media_publish).
// Containers não publicados expiram sozinhos em 24 h. Exige o mesmo x-cron-secret do ig-publicador.
import { createClient } from "npm:@supabase/supabase-js@2";

const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
  auth: { persistSession: false },
});

Deno.serve(async (req) => {
  const { data: valido, error: es } = await sb.rpc("ig_validar_segredo", { p_segredo: req.headers.get("x-cron-secret") ?? "" });
  if (es || valido !== true) return new Response(JSON.stringify({ erro: "não autorizado" }), { status: 401 });

  const { post_id, metodo, esperar } = await req.json().catch(() => ({}));
  const t0 = Date.now();
  const out: Record<string, unknown> = { metodo, post_id };
  const fim = (ok: boolean) => {
    out.ok = ok;
    out.seg = Math.round((Date.now() - t0) / 100) / 10;
    return new Response(JSON.stringify(out), { headers: { "Content-Type": "application/json" } });
  };
  try {
    const { data: post } = await sb.from("ig_posts").select("perfil, video_url, capa_url, legenda, caminho_video").eq("id", post_id).single();
    if (!post) throw new Error("post não encontrado");
    out.video = String(post.caminho_video).split("/").pop();
    const { data: p } = await sb.from("ig_perfis").select("ig_user_id, access_token, api_host, api_versao").eq("perfil", post.perfil).single();
    if (!p?.access_token) throw new Error("perfil sem token");
    const base = `https://${p.api_host}/${p.api_versao}`;

    const params: Record<string, string> = {
      media_type: "REELS", caption: post.legenda, cover_url: post.capa_url, share_to_feed: "true", access_token: p.access_token,
    };
    if (metodo === "url") params.video_url = post.video_url;
    else params.upload_type = "resumable";
    const rc = await fetch(`${base}/${p.ig_user_id}/media`, { method: "POST", body: new URLSearchParams(params) });
    const c = await rc.json().catch(() => ({}));
    if (!c.id) { out.etapa = "container"; out.erro = c.error?.message ?? `HTTP ${rc.status}`; return fim(false); }

    if (metodo !== "url") {
      const o = await fetch(post.video_url, { headers: { "accept-encoding": "identity" } });
      if (!o.ok || !o.body) throw new Error(`download HTTP ${o.status}`);
      const tam = o.headers.get("content-length") ?? "";
      let corpo: BodyInit;
      let n = tam;
      if (metodo === "stream") corpo = o.body;
      else { const b = new Uint8Array(await o.arrayBuffer()); corpo = b; n = String(b.byteLength); }
      out.bytes = n;
      const init: Record<string, unknown> = {
        method: "POST",
        headers: { Authorization: `OAuth ${p.access_token}`, offset: "0", file_size: n },
        body: corpo,
      };
      if (metodo === "stream") init.duplex = "half";
      const r = await fetch(`https://rupload.facebook.com/ig-api-upload/${p.api_versao}/${c.id}`, init as RequestInit);
      const texto = await r.text();
      out.http = r.status;
      out.resposta = texto.slice(0, 250);
      out.trace = r.headers.get("x-fb-trace-id") ?? r.headers.get("x-fb-debug")?.slice(0, 40);
      if (!r.ok || !texto.includes("\"success\":true")) { out.etapa = "upload"; return fim(false); }
    }
    if (metodo === "url" || esperar) {
      for (let i = 0; i < 20; i++) {
        const s = await (await fetch(`${base}/${c.id}?fields=status_code,status&access_token=${encodeURIComponent(p.access_token)}`)).json();
        out.status = `${s.status_code ?? "?"} ${s.status ?? ""}`.trim().slice(0, 250);
        if (s.status_code && s.status_code !== "IN_PROGRESS") { out.etapa = "processamento"; return fim(s.status_code === "FINISHED"); }
        await new Promise((r) => setTimeout(r, 5000));
      }
    }
    return fim(true);
  } catch (e) {
    out.erro = String((e as Error).message).slice(0, 250);
    return fim(false);
  }
});
