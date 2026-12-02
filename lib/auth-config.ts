export function validateAuthority(value: string | undefined): string {
  if (!value) throw new Error("Account sign-in is not configured.");
  const issuer = new URL(value);
  if (issuer.protocol !== "https:" && !(issuer.protocol === "http:" && ["localhost", "127.0.0.1"].includes(issuer.hostname))) {
    throw new Error("Account sign-in requires an HTTPS authority.");
  }
  if (issuer.username || issuer.password || issuer.search || issuer.hash) {
    throw new Error("Account authority must not contain credentials, query parameters, or a fragment.");
  }
  return value;
}
