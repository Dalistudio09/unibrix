import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { nitro } from "nitro/vite";
import {
  IMMUTABLE_CACHE,
  LEGACY_REDIRECTS,
  SECURITY_HEADERS,
  STATIC_CACHE,
} from "./src/lib/http-config.ts";

const redirectRules = Object.fromEntries(
  Object.entries(LEGACY_REDIRECTS).map(([from, to]) => [
    from,
    { redirect: { to, status: 301 as const } },
  ]),
);

// `0.0.0.0:8080` is the local preview contract — don't change host/port.
export default defineConfig(({ command, isPreview }) => ({
  server: {
    host: "0.0.0.0",
    port: 8080,
    strictPort: true,
  },
  preview: {
    host: "127.0.0.1",
    port: 8081,
    strictPort: true,
  },
  resolve: { tsconfigPaths: true },
  plugins: [
    tailwindcss(),
    tanstackStart({
      srcDirectory: "src",
      router: {
        entry: "./router.tsx",
      },
    }),
    ...(command === "build" || isPreview
      ? [
          nitro({
            preset: "vercel",
            routeRules: {
              "/**": { headers: { ...SECURITY_HEADERS } },
              "/assets/**": {
                headers: { "cache-control": IMMUTABLE_CACHE },
              },
              "/fonts/**": {
                headers: { "cache-control": IMMUTABLE_CACHE },
              },
              "/brand/**": { headers: { "cache-control": STATIC_CACHE } },
              "/portfolio/**": { headers: { "cache-control": STATIC_CACHE } },
              "/demos/**": { headers: { "cache-control": STATIC_CACHE } },
              "/backgrounds/**": { headers: { "cache-control": STATIC_CACHE } },
              "/og.jpg": { headers: { "cache-control": STATIC_CACHE } },
              "/hero-demo.webp": { headers: { "cache-control": STATIC_CACHE } },
              "/hero-demo-sm.webp": { headers: { "cache-control": STATIC_CACHE } },
              "/favicon.ico": { headers: { "cache-control": STATIC_CACHE } },
              "/favicon.svg": { headers: { "cache-control": STATIC_CACHE } },
              "/apple-touch-icon.png": { headers: { "cache-control": STATIC_CACHE } },
              "/icon-192.png": { headers: { "cache-control": STATIC_CACHE } },
              "/icon-512.png": { headers: { "cache-control": STATIC_CACHE } },
              "/icon-512-maskable.png": { headers: { "cache-control": STATIC_CACHE } },
              "/qr-miniapp.svg": { headers: { "cache-control": STATIC_CACHE } },
              "/site.webmanifest": { headers: { "cache-control": STATIC_CACHE } },
              ...redirectRules,
            },
          }),
        ]
      : []),
    viteReact(),
  ],
}));
