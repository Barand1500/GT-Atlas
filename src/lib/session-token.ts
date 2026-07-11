import type { SessionUser } from "./types";

const SESSION_SECRET = process.env.SESSION_SECRET ?? "gt-atlas-dev-secret";
const encoder = new TextEncoder();

async function getKey() {
  return crypto.subtle.importKey(
    "raw",
    encoder.encode(SESSION_SECRET),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"],
  );
}

function bufferToHex(buffer: ArrayBuffer): string {
  return Array.from(new Uint8Array(buffer))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

async function sign(payload: string): Promise<string> {
  const key = await getKey();
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(payload));
  return bufferToHex(signature);
}

export async function encodeSessionToken(user: SessionUser): Promise<string> {
  const payload = Buffer.from(JSON.stringify(user)).toString("base64url");
  const signature = await sign(payload);
  return `${payload}.${signature}`;
}

export async function parseSessionToken(
  token: string,
): Promise<SessionUser | null> {
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return null;

  const expected = await sign(payload);
  if (signature.length !== expected.length) return null;

  let valid = true;
  for (let i = 0; i < signature.length; i++) {
    if (signature[i] !== expected[i]) valid = false;
  }
  if (!valid) return null;

  try {
    return JSON.parse(
      Buffer.from(payload, "base64url").toString("utf-8"),
    ) as SessionUser;
  } catch {
    return null;
  }
}
