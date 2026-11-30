const express = require("express");
const path = require("path");

const app = express();
const port = Number(process.env.PORT) || 3000;
const publicDir = path.join(__dirname, "public");

// Staff admin password comes from ADMIN_PASSWORD in the environment.
// There is no default password; admin login fails until it is set.
app.get("/admin/js/auth-config.js", (_req, res) => {
  res.type("application/javascript");
  const adminPassword = process.env.ADMIN_PASSWORD || "";
  res.send(`window.__FTS_ADMIN_PASSWORD__=${JSON.stringify(adminPassword)};`);
});

app.use(express.static(publicDir));

app.get("/health", (_req, res) => {
  res.status(200).send("ok");
});

app.get("/", (_req, res) => {
  res.sendFile(path.join(publicDir, "index.html"));
});

app.listen(port, "0.0.0.0", () => {
  console.log(`Family Testing Services running on port ${port}`);
});
