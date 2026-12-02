"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { completeAccountSignIn } from "@/lib/account-auth";

export default function AccountCallbackPage() {
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    void completeAccountSignIn().then(() => {
      if (active) window.location.assign((process.env.NEXT_PUBLIC_BASE_PATH || "") + "/connect/");
    }).catch((failure: unknown) => {
      if (active) setError(failure instanceof Error ? failure.message : "Account sign-in failed.");
    });
    return () => { active = false; };
  }, []);

  return <main className="wrap py-20">
    {error ? <><p role="alert">{error}</p><Link className="link-underline" href="/connect">Return to account</Link></> : <p>Finishing account sign-in…</p>}
  </main>;
}
