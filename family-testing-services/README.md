# Family Testing Services — GoDaddy Upload Package

## Upload to GoDaddy Node.js Hosting

1. Zip **this entire folder** (`family-testing-services`)
2. GoDaddy → **Node.js Hosting** → upload the folder
3. Platform runs `npm install` then `npm start` automatically
4. Publish and connect **family-testing.com**

## Test locally first

```bash
npm install
npm start
```

Open http://localhost:3000

## URLs after deploy

| | |
|---|---|
| Website | https://family-testing.com |
| Staff admin | https://family-testing.com/admin/ |
| Password | set `ADMIN_PASSWORD` in the host environment (do not commit a password) |

## Printable documents (admin only)

- Proof of Testing — chain of custody form
- Test Results — negative/clean report
