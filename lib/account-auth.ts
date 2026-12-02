"use client";

import { UserManager, WebStorageStateStore, type User } from "oidc-client-ts";
import { validateAuthority } from "./auth-config";

let manager: UserManager | null = null;
let callback: Promise<User> | null = null;

export function authConfigured(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_AUTH_AUTHORITY);
}

export function accountAuth(): UserManager {
  if (manager) return manager;
  const authority = validateAuthority(process.env.NEXT_PUBLIC_AUTH_AUTHORITY);
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const root = window.location.origin + basePath;
  manager = new UserManager({
    authority,
    client_id: process.env.NEXT_PUBLIC_AUTH_CLIENT_ID || "pluco-web",
    redirect_uri: root + "/auth/callback/",
    post_logout_redirect_uri: root + "/connect/",
    response_type: "code",
    scope: "openid profile email",
    userStore: new WebStorageStateStore({ store: window.sessionStorage }),
    automaticSilentRenew: false,
  });
  return manager;
}

export function completeAccountSignIn(): Promise<User> {
  if (!callback) {
    const url = window.location.href;
    window.history.replaceState(null, "", window.location.pathname);
    callback = Promise.resolve().then(() => accountAuth().signinRedirectCallback(url));
  }
  return callback;
}
