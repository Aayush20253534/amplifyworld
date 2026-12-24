# Amply — AmplifyWorld's AI growth companion
The bottom-right chat is mounted on public pages and excluded from admin. The default knowledge mode uses the repository's service guides, branding catalogue and curated public FAQ responses. No model key or database is required. The optional server-side Vercel AI Gateway integration uses chat completions and public agency context, with conversation history supplied only for the active chat. The app does not persist conversation transcripts.
Before enabling live AI in production:
1. Configure a project-level AI Gateway spending budget and a distributed Vercel Firewall rate limit for POST /api/chat. The route's in-process limiter is best-effort only, not a distributed quota.
2. Confirm the model is available to the project. Set AMPLIFY_CHAT_MODEL if needed; configure AI_GATEWAY_API_KEY server-side if OIDC is unavailable.
3. Review privacy disclosures for sending visitor messages to the model provider. Set AMPLIFY_CHAT_AI_ENABLED=true and deploy.
4. Run browser tests and verify model success, fallback, mobile interaction, and billing.
The assistant cannot book appointments, submit leads, browse live data, guarantee results, or answer every question correctly. It offers links to the existing consultation flow instead. Prices, certifications, and private metrics are deliberately not inferred.
