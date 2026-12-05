# React + Vite

## Hero form CAPTCHA

The hotel-management hero form uses the Google reCAPTCHA v2 checkbox. Local
development uses Google's public test site key by default. Set a real
`VITE_RECAPTCHA_SITE_KEY` for production and `VITE_COUNSELLING_WEBHOOK_URL` in
`.env` (see `.env.example`), then restart Vite. The form stays disabled without
a lead endpoint; production also requires a real site key. Google's test key
always passes challenges and does not provide bot protection.

The endpoint receives `captchaToken` with the lead. It must verify that token
server-side with Google's `siteverify` API and the private secret, reject failed
or expired tokens, and only then accept the lead. Never expose the private
secret in a `VITE_` variable or client-side code.

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
