// Server-side protections and webhook delivery for the three forms.
import { NextResponse } from "next/server";
import { deliveryErrorMessage, honeypotField } from "@/lib/form-fields";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const minimumFillMs = 3000;
const webhookTimeoutMs = 10_000;
const rateWindowMs = 60_000;
const rateMaximum = 5;

// Kept in memory: each server instance counts on its own and forgets on restart.
// It slows down simple bots; it is not a hard limit across the whole deployment.
const recentRequests = new Map<string, number[]>();

function isRateLimited(key: string) {
  const now = Date.now();
  const isRecent = (time: number) => now - time < rateWindowMs;
  const recent = (recentRequests.get(key) ?? []).filter(isRecent);
  const limited = recent.length >= rateMaximum;

  if (!limited) {
    recent.push(now);
  }

  recentRequests.set(key, recent);

  if (recentRequests.size > 1000) {
    for (const [storedKey, times] of recentRequests) {
      if (!times.some(isRecent)) {
        recentRequests.delete(storedKey);
      }
    }
  }

  return limited;
}

export function isValidEmail(email: string) {
  return emailPattern.test(email);
}

export function rejectRequest(error: string, status = 400) {
  return NextResponse.json({ error }, { status });
}

type Submission<Field extends string> =
  | { values: Record<Field, string>; rejection?: never }
  | { values?: never; rejection: NextResponse };

export async function readSubmission<Field extends string>(
  request: Request,
  form: string,
  limits: Record<Field, number>,
): Promise<Submission<Field>> {
  // Vercel overwrites this header with the visitor's real address.
  const address = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";

  if (isRateLimited(`${form}:${address}`)) {
    return { rejection: rejectRequest("Too many requests. Please wait a minute and try again.", 429) };
  }

  const body: unknown = await request.json().catch(() => null);

  if (!body || typeof body !== "object") {
    return { rejection: rejectRequest("The request could not be read. Please try again.") };
  }

  const record = body as Record<string, unknown>;

  // A real person could trip this through autofill, so never pretend it was sent.
  if (record[honeypotField]) {
    console.warn("Form submission blocked by the hidden field", { form });
    return { rejection: rejectRequest(deliveryErrorMessage) };
  }

  if (typeof record.elapsedMs !== "number" || record.elapsedMs < minimumFillMs) {
    return { rejection: rejectRequest("That was very fast. Please wait a few seconds and send it again.") };
  }

  const values = {} as Record<Field, string>;

  for (const field of Object.keys(limits) as Field[]) {
    const raw = record[field] ?? "";

    if (typeof raw !== "string") {
      return { rejection: rejectRequest("The request could not be read. Please try again.") };
    }

    const value = raw.replace(/\r\n/g, "\n").trim();

    if (value.length > limits[field]) {
      return {
        rejection: rejectRequest(`One of the fields is too long (maximum ${limits[field]} characters). Please shorten it and try again.`),
      };
    }

    values[field] = value;
  }

  return { values };
}

export type WebhookName = "CONTACT" | "CHECKLIST";

// Optional key for webhooks protected with n8n "Header Auth". Both values live only in
// environment variables: N8N_<NAME>_WEBHOOK_HEADER_NAME and N8N_<NAME>_WEBHOOK_HEADER_VALUE.
function webhookAuth(name: WebhookName): { headers: Record<string, string> } | { problem: string } {
  const headerName = process.env[`N8N_${name}_WEBHOOK_HEADER_NAME`]?.trim();
  const headerValue = process.env[`N8N_${name}_WEBHOOK_HEADER_VALUE`]?.trim();

  if (!headerName && !headerValue) {
    return { headers: {} };
  }

  if (!headerName || !headerValue) {
    return { problem: "webhook header variables are incomplete" };
  }

  return { headers: { [headerName]: headerValue } };
}

// Returns null when n8n accepted the data. Otherwise returns a short reason that
// is safe to log: it never contains the webhook address or its key.
export async function deliverToWebhook(name: WebhookName, payload: object): Promise<string | null> {
  const url = process.env[`N8N_${name}_WEBHOOK_URL`];

  if (!url) {
    return "webhook variable is not set";
  }

  const auth = webhookAuth(name);

  if ("problem" in auth) {
    return auth.problem;
  }

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...auth.headers },
      body: JSON.stringify(payload),
      // A redirect (moved address, login screen) would look like success without delivering anything.
      redirect: "error",
      signal: AbortSignal.timeout(webhookTimeoutMs),
    });

    return response.ok ? null : `webhook answered ${response.status}`;
  } catch (error) {
    if (!(error instanceof Error)) {
      return "unknown error";
    }

    const cause = error.cause as { code?: string } | undefined;
    return cause?.code ?? error.name;
  }
}
