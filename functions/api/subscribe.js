export async function onRequestPost(context) {
  const { request, env } = context;

  let body;
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ error: "Invalid request" }), { status: 400 });
  }

  const email = (body.email || "").trim().toLowerCase();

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

  if (!supabaseRes.ok) {
    const errText = await supabaseRes.text();
    if (!errText.includes("duplicate")) {
      return new Response(JSON.stringify({ error: "Could not save email" }), { status: 500 });
    }
  }

  await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "The Addict <no-reply@send.theaddict.store>",
      to: email,
      subject: "You're on the list",
      html: "<p>Thanks for signing up. We'll let you know the moment The Addict drops.</p>",
    }),
  });

  return new Response(JSON.stringify({ success: true }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}
