# PLUCO account identity

The static website cannot run an authentication server. This directory
contains a self-hosted Keycloak and PostgreSQL starting point, but the website
does not currently have an account sign-in client or callback. The configured
callback URI is reserved for a future integration and does not work yet. An
account would be separate from a connected wallet: signing in would not prove
wallet ownership, link a wallet, or authorize marketplace transactions.

The existing Reown integration remains responsible for WalletConnect QR and
hosted email/social wallets. Those are wallet sessions; they do not sign users
into the independent PLUCO account. The OpenSea link on the connect page opens
the connected wallet's public profile and does not authenticate with OpenSea.
No OpenSea OAuth/login integration is included because a supported third-party
login flow could not be verified.

## Operate the identity service

Run this stack on a host you control with persistent storage, public HTTPS,
backups, updates, monitoring, and an incident-response plan. Keycloak and
PostgreSQL are always-on services; this is not unlimited or zero-maintenance
hosting. The database is only bound to the internal Compose network, and the
Keycloak port binds to host loopback for a trusted reverse proxy.

Set these variables on the host. Pin both image variables to reviewed image
digests; do not use mutable tags in production.

| Variable | Purpose |
| --- | --- |
| `AUTH_KEYCLOAK_IMAGE` | Keycloak image pinned by digest |
| `AUTH_POSTGRES_IMAGE` | PostgreSQL image pinned by digest |
| `AUTH_DATABASE_PASSWORD` | Unique database password |
| `AUTH_HOSTNAME` | Public HTTPS URL of the identity service, without a trailing slash |
| `AUTH_TRUSTED_PROXY_ADDRESSES` | Exact proxy source addresses/CIDRs |
| `AUTH_ADMIN_USERNAME`, `AUTH_ADMIN_PASSWORD` | Initial administrator credentials |

Start the services with `docker compose -f auth/compose.yaml up -d`. The
included realm creates a public OIDC client for the current GitHub Pages URL.
Use a separate non-production realm with localhost redirect URIs for local
development; do not add them to the production client. Update the exact
redirect URIs and web origins in the realm before using another site origin.
Configure the reverse proxy to overwrite forwarded headers, and never expose
the database or Keycloak's loopback port publicly.

Configure verified SMTP in Keycloak before enabling registration, email
verification, and recovery. Configure each desired social provider in the
Keycloak admin console and register its callback URL with that provider. Test
registration, verification, recovery, social sign-in, logout, and invalid
credentials before public use. Enable MFA for administrators and restore-test
database backups.

## Website integration

The site does not currently use this server. A future integration needs a
maintained OpenID Connect client, an authorization-code flow with PKCE, a
working callback and public issuer/client configuration at build time. Do
not put provider credentials or administrator passwords in `NEXT_PUBLIC_*`.
The GitHub Pages deployment does not currently pass identity-service settings.

The OpenSea profile link is only a convenience for the connected wallet. It
does not link or authenticate an OpenSea account. Any future wallet linking
needs a backend-verified, one-time signature challenge; a connected address
alone is not proof of ownership.
