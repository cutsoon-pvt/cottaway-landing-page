function sanitize(value) {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request) {
  try {
    const body = await request.json();

    const payload = {
      submittedAt: new Date().toISOString(),
      name: sanitize(body.name),
      company: sanitize(body.company),
      email: sanitize(body.email),
      service: sanitize(body.service),
      message: sanitize(body.message),
      source: "website-contact-form",
    };

    if (!payload.name || !payload.email || !payload.message) {
      return Response.json(
        { error: "Name, email, and message are required." },
        { status: 400 },
      );
    }

    const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;

    if (!webhookUrl) {
      return Response.json(
        {
          error:
            "Google Sheets webhook is not configured. Add GOOGLE_SHEETS_WEBHOOK_URL to enable form delivery.",
        },
        { status: 500 },
      );
    }

    const upstreamResponse = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      cache: "no-store",
    });

    if (!upstreamResponse.ok) {
      const details = await upstreamResponse.text();

      return Response.json(
        {
          error: "Google Sheets rejected the submission.",
          details,
        },
        { status: 502 },
      );
    }

    return Response.json({
      ok: true,
      message: "Your inquiry was sent successfully.",
    });
  } catch {
    return Response.json(
      { error: "Something went wrong while sending your inquiry." },
      { status: 500 },
    );
  }
}
