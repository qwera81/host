# Web Proxy Browser (self-hosted)

1. `npm install`
2. `npm start` then open http://localhost:8080

To put it online, deploy this folder to any Node host (Render, Railway, Fly.io, a VPS). Start command: `npm start`.
The site's "VPN exit" is wherever you host it, so pick a region you want to appear in.

Limits: heavy JavaScript sites (Google login, YouTube, banking) often break through URL-rewriting proxies.
Keep it private (add a password) so it isn't abused. Check your host's terms allow proxy services.
