// PM2 — Markaz EDU CRM landing (Next.js).
//   npm ci && npm run build && pm2 start ecosystem.config.cjs && pm2 save
// Faqat 127.0.0.1:3001 da tinglaydi — tashqaridan Nginx (HTTPS) orqali kiriladi.
module.exports = {
  apps: [
    {
      name: "markaz-edu-landing",
      script: "node_modules/next/dist/bin/next",
      args: "start -p 3001 -H 127.0.0.1",
      cwd: __dirname,
      instances: 1,
      exec_mode: "fork",
      max_memory_restart: "400M",
      env: { NODE_ENV: "production" },
    },
  ],
};
