const http = require("http");
const fs = require("fs");
const path = require("path");
const { URL } = require("url");

const HOST = "0.0.0.0";
const PORT = Number(process.env.PORT || 3001);
const ROOT_DIR = __dirname;
const DATA_FILE = process.env.DATA_FILE_PATH || path.join(ROOT_DIR, "data.json");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
};

function ensureDataFile() {
  const dir = path.dirname(DATA_FILE);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(
      DATA_FILE,
      JSON.stringify(
        {
          games: [],
          players: [],
          teams: [],
          fields: [],
          coaches: [],
          seasons: [],
          seasonTeamCoaches: [],
          playerAssignments: [],
          actionLog: [],
        },
        null,
        2
      )
    );
  }
}

function readData() {
  ensureDataFile();
  try {
    const parsed = JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
    return {
      games: Array.isArray(parsed?.games) ? parsed.games : [],
      players: Array.isArray(parsed?.players) ? parsed.players : [],
      teams: Array.isArray(parsed?.teams) ? parsed.teams : [],
      fields: Array.isArray(parsed?.fields) ? parsed.fields : [],
      coaches: Array.isArray(parsed?.coaches) ? parsed.coaches : [],
      seasons: Array.isArray(parsed?.seasons) ? parsed.seasons : [],
      seasonTeamCoaches: Array.isArray(parsed?.seasonTeamCoaches) ? parsed.seasonTeamCoaches : [],
      playerAssignments: Array.isArray(parsed?.playerAssignments) ? parsed.playerAssignments : [],
      actionLog: Array.isArray(parsed?.actionLog) ? parsed.actionLog : [],
    };
  } catch {
    return {
      games: [],
      players: [],
      teams: [],
      fields: [],
      coaches: [],
      seasons: [],
      seasonTeamCoaches: [],
      playerAssignments: [],
      actionLog: [],
    };
  }
}

function writeData(payload) {
  const next = {
    games: Array.isArray(payload?.games) ? payload.games : [],
    players: Array.isArray(payload?.players) ? payload.players : [],
    teams: Array.isArray(payload?.teams) ? payload.teams : [],
    fields: Array.isArray(payload?.fields) ? payload.fields : [],
    coaches: Array.isArray(payload?.coaches) ? payload.coaches : [],
    seasons: Array.isArray(payload?.seasons) ? payload.seasons : [],
    seasonTeamCoaches: Array.isArray(payload?.seasonTeamCoaches) ? payload.seasonTeamCoaches : [],
    playerAssignments: Array.isArray(payload?.playerAssignments) ? payload.playerAssignments : [],
    actionLog: Array.isArray(payload?.actionLog) ? payload.actionLog : [],
  };
  fs.writeFileSync(DATA_FILE, JSON.stringify(next, null, 2));
}

function sendJson(res, statusCode, body) {
  res.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(body));
}

function safePath(urlPath) {
  const decoded = decodeURIComponent(urlPath);
  const normalized = path.normalize(decoded).replace(/^(\.\.[/\\])+/, "");
  const resolved = path.resolve(ROOT_DIR, normalized === "/" ? "index.html" : `.${normalized}`);
  if (!resolved.startsWith(ROOT_DIR)) {
    return null;
  }
  return resolved;
}

const server = http.createServer((req, res) => {
  const method = req.method || "GET";
  const reqUrl = new URL(req.url || "/", `http://${HOST}:${PORT}`);

  if (reqUrl.pathname === "/api/data") {
    if (method === "GET") {
      return sendJson(res, 200, readData());
    }
    if (method === "PUT") {
      let body = "";
      req.on("data", (chunk) => {
        body += chunk;
      });
      req.on("end", () => {
        try {
          writeData(body ? JSON.parse(body) : {});
          sendJson(res, 200, { ok: true });
        } catch {
          sendJson(res, 400, { ok: false, error: "Invalid JSON" });
        }
      });
      return;
    }
    return sendJson(res, 405, { ok: false, error: "Method not allowed" });
  }

  if (method !== "GET") {
    res.writeHead(405);
    res.end("Method not allowed");
    return;
  }

  const file = safePath(reqUrl.pathname);
  if (!file || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Not found");
    return;
  }

  const ext = path.extname(file).toLowerCase();
  const type = MIME_TYPES[ext] || "application/octet-stream";
  res.writeHead(200, { "Content-Type": type });
  fs.createReadStream(file).pipe(res);
});

ensureDataFile();
server.listen(PORT, HOST, () => {
  console.log(`League tracker running at http://${HOST}:${PORT}`);
});
