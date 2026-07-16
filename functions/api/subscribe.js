export async function onRequestPost(context) {
  const { request, env } = context;

  let body;
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ error: "Invalid request" }), { status: 400 });
  }

  const email = (body.email || "").trim().toLowerCase();
  const turnstileToken = body.turnstileToken;

  if (!turnstileToken) {
    return new Response(JSON.stringify({ error: "Verification required" }), { status: 400 });
  }

  // Verify Turnstile token with Cloudflare before doing anything else
  const turnstileVerify = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      secret: env.TURNSTILE_SECRET_KEY,
      response: turnstileToken,
      remoteip: request.headers.get("CF-Connecting-IP"),
    }),
  });

  const turnstileResult = await turnstileVerify.json();

  if (!turnstileResult.success) {
    return new Response(JSON.stringify({ error: "Verification failed" }), { status: 403 });
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    return new Response(JSON.stringify({ error: "Enter a valid email" }), { status: 400 });
  }

  const supabaseRes = await fetch(`${env.SUPABASE_URL}/rest/v1/subscribers`, {
    method: "POST",
    headers: {
      "apikey": env.SUPABASE_SERVICE_KEY,
      "Authorization": `Bearer ${env.SUPABASE_SERVICE_KEY}`,
      "Content-Type": "application/json",
      "Prefer": "return=minimal",
    },
    body: JSON.stringify({ email }),
  });

  let isDuplicate = false;
  if (!supabaseRes.ok) {
    const errText = await supabaseRes.text();
    // PostgREST returns code 23505 or "duplicate key" for unique constraint violations
    if (errText.includes("duplicate") || errText.includes("23505")) {
      isDuplicate = true;
    } else {
      return new Response(JSON.stringify({ error: "Could not save email" }), { status: 500 });
    }
  }

  // Only send the welcome email if they are a completely new subscriber
  if (!isDuplicate) {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "The Addict Store <no-reply@theaddict.store>",
        to: email,
        subject: "You're on the list",
        html: "<p>We don't do newsletters. We do drops.</p><p>The Addict Store launches soon, and you'll know before anyone else does.</p><p>— The Addict Store</p>",
      }),
    });
  }

  return new Response(JSON.stringify({ success: true }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}
