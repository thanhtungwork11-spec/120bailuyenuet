"use strict";

const crypto = require("crypto");

const ACCOUNTS_KEY = "uet:v1:accounts";
const PROGRESS_PREFIX = "uet:v1:progress:";

const DEFAULT_ADMIN_EMAIL = (
  process.env.ADMIN_EMAIL || "thanhtungwork11@gmail.com"
)
  .trim()
  .toLowerCase();
const DEFAULT_ADMIN_NAME = process.env.ADMIN_NAME || "Thanh Tùng (Admin)";
const DEFAULT_ADMIN_SALT = "b34730cf7620e7cddd38ed6c8156d5d0";
const DEFAULT_ADMIN_HASH =
  "3de061b58592dd335afd6d07eb98d64f79707156384ed160a42a301bef514b3c";
const PBKDF2_ITERATIONS = 120000;
const MAX_HISTORY_ITEMS = 30;
const TOKEN_TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 ngày

function getRedisConfig() {
  const rawUrl =
    process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || "";
  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || "";
  const url = rawUrl.trim().replace(/\/+$/, "");
  return {
    configured: Boolean(url && token),
    url,
    token: token.trim(),
  };
}

function getSigningSecret() {
  if (process.env.AUTH_SECRET && process.env.AUTH_SECRET.trim().length >= 16) {
    return process.env.AUTH_SECRET.trim();
  }
  const { token } = getRedisConfig();
  return crypto
    .createHash("sha256")
    .update("uet-practice-auth-v1:" + (token || "fallback-secret"))
    .digest("hex");
}

async function redisPipeline(commands) {
  const cfg = getRedisConfig();
  if (!cfg.configured) {
    const err = new Error("STORAGE_NOT_CONFIGURED");
    err.code = "STORAGE_NOT_CONFIGURED";
    throw err;
  }

  const resp = await fetch(`${cfg.url}/pipeline`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(commands),
  });

  if (!resp.ok) {
    const txt = await resp.text().catch(() => "");
    throw new Error(`Upstash Redis HTTP ${resp.status}: ${txt.slice(0, 200)}`);
  }

  const data = await resp.json();
  if (!Array.isArray(data)) {
    throw new Error("Invalid Redis pipeline response");
  }

  return data.map((entry) => {
    if (entry && entry.error) {
      throw new Error(`Redis error: ${entry.error}`);
    }
    return entry ? entry.result : null;
  });
}

async function redisCmd(...args) {
  const [result] = await redisPipeline([args]);
  return result;
}

function hashPassword(password, saltHex, iterations = PBKDF2_ITERATIONS) {
  return crypto
    .pbkdf2Sync(
      String(password),
      Buffer.from(saltHex, "hex"),
      iterations,
      32,
      "sha256"
    )
    .toString("hex");
}

function verifyPassword(password, account) {
  if (!account || !account.salt || !account.passwordHash) return false;
  const computed = hashPassword(
    password,
    account.salt,
    account.iterations || PBKDF2_ITERATIONS
  );
  const a = Buffer.from(computed, "hex");
  const b = Buffer.from(account.passwordHash, "hex");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function base64UrlEncode(strOrBuf) {
  const buf = Buffer.isBuffer(strOrBuf)
    ? strOrBuf
    : Buffer.from(String(strOrBuf), "utf8");
  return buf
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

function base64UrlDecode(str) {
  let b64 = String(str).replace(/-/g, "+").replace(/_/g, "/");
  while (b64.length % 4 !== 0) b64 += "=";
  return Buffer.from(b64, "base64").toString("utf8");
}

function signToken(account) {
  const now = Date.now();
  const payload = {
    sub: account.email,
    role: account.role || "user",
    tv: account.tokenVersion || 1,
    iat: now,
    exp: now + TOKEN_TTL_MS,
  };
  const payloadB64 = base64UrlEncode(JSON.stringify(payload));
  const sig = base64UrlEncode(
    crypto
      .createHmac("sha256", getSigningSecret())
      .update(payloadB64)
      .digest()
  );
  return `${payloadB64}.${sig}`;
}

function verifyTokenSignature(token) {
  if (!token || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payloadB64, sig] = parts;
  const expectedSig = base64UrlEncode(
    crypto
      .createHmac("sha256", getSigningSecret())
      .update(payloadB64)
      .digest()
  );
  const a = Buffer.from(sig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;

  try {
    const payload = JSON.parse(base64UrlDecode(payloadB64));
    if (!payload || !payload.sub || !payload.exp || payload.exp < Date.now()) {
      return null;
    }
    return payload;
  } catch (_) {
    return null;
  }
}

function emptyProgress() {
  return {
    pyProgress: {},
    ctProgress: {},
    codingProgress: {},
    coding2Progress: {},
    coding3Progress: {},
    coding4Progress: {},
    coding5Progress: {},
    coding6Progress: {},
    coding7Progress: {},
    coding8Progress: {},
    coding9Progress: {},
    coding10Progress: {},
    algo1Progress: {},
    algoBankProgress: {},
    exam1Progress: {},
    examBankProgress: {},
    lc75Progress: {},
    randomExamHistory: [],
    ckExamHistory: [],
    ck3ExamHistory: [],
    tdtt100ExamHistory: [],
    gkExamHistory: [],
    mockExamHistory: [],
    activityLog: {},
    updatedAt: null,
  };
}

function sanitizeCodingMap(rawMap, maxId = 50) {
  const out = {};
  if (!rawMap || typeof rawMap !== "object") return out;
  for (const [k, v] of Object.entries(rawMap)) {
    const id = Number(k);
    if (!Number.isInteger(id) || id < 1 || id > maxId) continue;
    if (!v || typeof v !== "object") continue;
    const completed = Boolean(v.completed);
    const validSubmissions = Math.max(
      0,
      Math.floor(Number(v.validSubmissions) || 0)
    );
    const savedCode =
      typeof v.savedCode === "string" ? v.savedCode.slice(0, 16000) : "";
    const lang = v.lang === "javascript" ? "javascript" : "python";
    if (!completed && validSubmissions === 0 && !savedCode.trim()) continue;
    out[String(id)] = {
      completed,
      validSubmissions,
      completedAt: v.completedAt ? Number(v.completedAt) : null,
      savedCode,
      lang,
    };
  }
  return out;
}

function sanitizeBankMap(rawMap, maxId) {
  const out = {};
  if (!rawMap || typeof rawMap !== "object") return out;
  for (const [k, v] of Object.entries(rawMap)) {
    const id = Number(k);
    if (!Number.isInteger(id) || id < 1 || id > maxId) continue;
    if (!v || typeof v !== "object") continue;
    const completed = Boolean(v.completed);
    const validSubmissions = Math.max(0, Math.floor(Number(v.validSubmissions) || 0));
    if (!completed && validSubmissions === 0) continue;
    out[String(id)] = {
      completed,
      validSubmissions,
      completedAt: v.completedAt ? Number(v.completedAt) : null,
    };
  }
  return out;
}

function sanitizeHistoryArray(rawArr) {
  if (!Array.isArray(rawArr)) return [];
  return rawArr
    .filter((item) => item && typeof item === "object" && item.id)
    .slice(0, MAX_HISTORY_ITEMS);
}

function sanitizeActivityLog(rawMap) {
  const out = {};
  if (!rawMap || typeof rawMap !== "object") return out;
  const dateRe = /^\d{4}-\d{2}-\d{2}$/;
  const entries = Object.entries(rawMap)
    .filter(([k]) => dateRe.test(k))
    .sort((a, b) => (a[0] < b[0] ? 1 : -1))
    .slice(0, 1200);
  for (const [k, v] of entries) {
    const cnt = Math.min(500, Math.max(0, Math.floor(Number(v) || 0)));
    if (cnt > 0) out[k] = cnt;
  }
  return out;
}

function mergeActivityLogs(aMap, bMap) {
  const a = sanitizeActivityLog(aMap);
  const b = sanitizeActivityLog(bMap);
  const out = { ...a };
  for (const [k, v] of Object.entries(b)) {
    out[k] = Math.max(out[k] || 0, v);
  }
  return sanitizeActivityLog(out);
}

function sanitizeProgress(raw) {
  const src = raw && typeof raw === "object" ? raw : {};
  return {
    pyProgress: sanitizeBankMap(src.pyProgress, 120),
    ctProgress: sanitizeBankMap(src.ctProgress, 100),
    codingProgress: sanitizeCodingMap(src.codingProgress, 50),
    coding2Progress: sanitizeCodingMap(src.coding2Progress, 100),
    coding3Progress: sanitizeCodingMap(src.coding3Progress, 100),
    coding4Progress: sanitizeCodingMap(src.coding4Progress, 100),
    coding5Progress: sanitizeCodingMap(src.coding5Progress, 100),
    coding6Progress: sanitizeCodingMap(src.coding6Progress, 100),
    coding7Progress: sanitizeCodingMap(src.coding7Progress, 100),
    coding8Progress: sanitizeCodingMap(src.coding8Progress, 100),
    coding9Progress: sanitizeCodingMap(src.coding9Progress, 100),
    coding10Progress: sanitizeCodingMap(src.coding10Progress, 100),
    algo1Progress: sanitizeCodingMap(src.algo1Progress, 100),
    algoBankProgress: sanitizeCodingMap(src.algoBankProgress, 200),
    exam1Progress: sanitizeCodingMap(src.exam1Progress, 100),
    examBankProgress: sanitizeCodingMap(src.examBankProgress, 100),
    lc75Progress: sanitizeCodingMap(src.lc75Progress, 100),
    randomExamHistory: sanitizeHistoryArray(src.randomExamHistory),
    ckExamHistory: sanitizeHistoryArray(src.ckExamHistory),
    ck3ExamHistory: sanitizeHistoryArray(src.ck3ExamHistory),
    tdtt100ExamHistory: sanitizeHistoryArray(src.tdtt100ExamHistory),
    gkExamHistory: sanitizeHistoryArray(src.gkExamHistory),
    mockExamHistory: sanitizeHistoryArray(src.mockExamHistory),
    activityLog: sanitizeActivityLog(src.activityLog),
    updatedAt: Date.now(),
  };
}

function mergeCodingMaps(aMap, bMap, maxId = 50) {
  const a = sanitizeCodingMap(aMap, maxId);
  const b = sanitizeCodingMap(bMap, maxId);
  const out = { ...a };
  for (const [k, bv] of Object.entries(b)) {
    const av = out[k];
    if (!av) {
      out[k] = bv;
    } else {
      out[k] = {
        completed: Boolean(av.completed || bv.completed),
        validSubmissions: Math.max(
          av.validSubmissions || 0,
          bv.validSubmissions || 0
        ),
        completedAt: av.completedAt || bv.completedAt || null,
        savedCode: av.savedCode || bv.savedCode || "",
        lang: av.lang || bv.lang || "python",
      };
    }
  }
  return out;
}

function mergeBankMaps(aMap, bMap, maxId) {
  const a = sanitizeBankMap(aMap, maxId);
  const b = sanitizeBankMap(bMap, maxId);
  const out = { ...a };
  for (const [k, bv] of Object.entries(b)) {
    const av = out[k];
    if (!av) {
      out[k] = bv;
    } else {
      out[k] = {
        completed: Boolean(av.completed || bv.completed),
        validSubmissions: Math.max(av.validSubmissions || 0, bv.validSubmissions || 0),
        completedAt: av.completedAt || bv.completedAt || Date.now(),
      };
    }
  }
  return out;
}

function mergeHistoryArrays(aArr, bArr) {
  const map = new Map();
  for (const item of sanitizeHistoryArray(aArr)) {
    map.set(String(item.id), item);
  }
  for (const item of sanitizeHistoryArray(bArr)) {
    const key = String(item.id);
    if (!map.has(key)) {
      map.set(key, item);
    }
  }
  return Array.from(map.values())
    .sort((x, y) => (Number(y.timestamp) || 0) - (Number(x.timestamp) || 0))
    .slice(0, MAX_HISTORY_ITEMS);
}

function mergeProgress(cloudRaw, guestRaw) {
  const c = sanitizeProgress(cloudRaw);
  const g = sanitizeProgress(guestRaw);
  return {
    pyProgress: mergeBankMaps(c.pyProgress, g.pyProgress, 120),
    ctProgress: mergeBankMaps(c.ctProgress, g.ctProgress, 100),
    codingProgress: mergeCodingMaps(c.codingProgress, g.codingProgress, 50),
    coding2Progress: mergeCodingMaps(c.coding2Progress, g.coding2Progress, 100),
    coding3Progress: mergeCodingMaps(c.coding3Progress, g.coding3Progress, 100),
    coding4Progress: mergeCodingMaps(c.coding4Progress, g.coding4Progress, 100),
    coding5Progress: mergeCodingMaps(c.coding5Progress, g.coding5Progress, 100),
    coding6Progress: mergeCodingMaps(c.coding6Progress, g.coding6Progress, 100),
    coding7Progress: mergeCodingMaps(c.coding7Progress, g.coding7Progress, 100),
    coding8Progress: mergeCodingMaps(c.coding8Progress, g.coding8Progress, 100),
    coding9Progress: mergeCodingMaps(c.coding9Progress, g.coding9Progress, 100),
    coding10Progress: mergeCodingMaps(c.coding10Progress, g.coding10Progress, 100),
    algo1Progress: mergeCodingMaps(c.algo1Progress, g.algo1Progress, 100),
    algoBankProgress: mergeCodingMaps(c.algoBankProgress, g.algoBankProgress, 200),
    exam1Progress: mergeCodingMaps(c.exam1Progress, g.exam1Progress, 100),
    examBankProgress: mergeCodingMaps(c.examBankProgress, g.examBankProgress, 100),
    lc75Progress: mergeCodingMaps(c.lc75Progress, g.lc75Progress, 100),
    randomExamHistory: mergeHistoryArrays(c.randomExamHistory, g.randomExamHistory),
    ckExamHistory: mergeHistoryArrays(c.ckExamHistory, g.ckExamHistory),
    ck3ExamHistory: mergeHistoryArrays(c.ck3ExamHistory, g.ck3ExamHistory),
    tdtt100ExamHistory: mergeHistoryArrays(c.tdtt100ExamHistory, g.tdtt100ExamHistory),
    gkExamHistory: mergeHistoryArrays(c.gkExamHistory, g.gkExamHistory),
    mockExamHistory: mergeHistoryArrays(c.mockExamHistory, g.mockExamHistory),
    activityLog: mergeActivityLogs(c.activityLog, g.activityLog),
    updatedAt: Date.now(),
  };
}

function computeStats(prog) {
  const p = prog || emptyProgress();
  let pyCompleted = 0;
  let validSubmissions = 0;
  for (const v of Object.values(p.pyProgress || {})) {
    if (v && v.completed) pyCompleted++;
    validSubmissions += Number(v && v.validSubmissions) || 0;
  }
  let ctCompleted = 0;
  for (const v of Object.values(p.ctProgress || {})) {
    if (v && v.completed) ctCompleted++;
    validSubmissions += Number(v && v.validSubmissions) || 0;
  }
  let codingCompleted = 0;
  for (const v of Object.values(p.codingProgress || {})) {
    if (v && v.completed) codingCompleted++;
    validSubmissions += Number(v && v.validSubmissions) || 0;
  }
  let coding2Completed = 0;
  for (const v of Object.values(p.coding2Progress || {})) {
    if (v && v.completed) coding2Completed++;
    validSubmissions += Number(v && v.validSubmissions) || 0;
  }
  let coding3Completed = 0;
  for (const v of Object.values(p.coding3Progress || {})) {
    if (v && v.completed) coding3Completed++;
    validSubmissions += Number(v && v.validSubmissions) || 0;
  }
  let coding4Completed = 0;
  for (const v of Object.values(p.coding4Progress || {})) {
    if (v && v.completed) coding4Completed++;
    validSubmissions += Number(v && v.validSubmissions) || 0;
  }
  let coding5Completed = 0;
  for (const v of Object.values(p.coding5Progress || {})) {
    if (v && v.completed) coding5Completed++;
    validSubmissions += Number(v && v.validSubmissions) || 0;
  }
  let coding6Completed = 0;
  for (const v of Object.values(p.coding6Progress || {})) {
    if (v && v.completed) coding6Completed++;
    validSubmissions += Number(v && v.validSubmissions) || 0;
  }
  let coding7Completed = 0;
  for (const v of Object.values(p.coding7Progress || {})) {
    if (v && v.completed) coding7Completed++;
    validSubmissions += Number(v && v.validSubmissions) || 0;
  }
  let coding8Completed = 0;
  for (const v of Object.values(p.coding8Progress || {})) {
    if (v && v.completed) coding8Completed++;
    validSubmissions += Number(v && v.validSubmissions) || 0;
  }
  let coding9Completed = 0;
  for (const v of Object.values(p.coding9Progress || {})) {
    if (v && v.completed) coding9Completed++;
    validSubmissions += Number(v && v.validSubmissions) || 0;
  }
  let coding10Completed = 0;
  for (const v of Object.values(p.coding10Progress || {})) {
    if (v && v.completed) coding10Completed++;
    validSubmissions += Number(v && v.validSubmissions) || 0;
  }
  let algo1Completed = 0;
  for (const v of Object.values(p.algo1Progress || {})) {
    if (v && v.completed) algo1Completed++;
    validSubmissions += Number(v && v.validSubmissions) || 0;
  }
  let algoBankCompleted = 0;
  for (const v of Object.values(p.algoBankProgress || {})) {
    if (v && v.completed) algoBankCompleted++;
    validSubmissions += Number(v && v.validSubmissions) || 0;
  }
  let exam1Completed = 0;
  for (const v of Object.values(p.exam1Progress || {})) {
    if (v && v.completed) exam1Completed++;
    validSubmissions += Number(v && v.validSubmissions) || 0;
  }
  let examBankCompleted = 0;
  for (const v of Object.values(p.examBankProgress || {})) {
    if (v && v.completed) examBankCompleted++;
    validSubmissions += Number(v && v.validSubmissions) || 0;
  }
  let lc75Completed = 0;
  for (const v of Object.values(p.lc75Progress || {})) {
    if (v && v.completed) lc75Completed++;
    validSubmissions += Number(v && v.validSubmissions) || 0;
  }

  const maxOf = (arr, field) => {
    let best = 0;
    for (const r of arr || []) {
      const val = Number(r && r[field]) || 0;
      if (val > best) best = val;
    }
    return Math.round(best * 10) / 10;
  };

  const randomExams = (p.randomExamHistory || []).length;
  const ckExams = (p.ckExamHistory || []).length;
  const ck3Exams = (p.ck3ExamHistory || []).length;
  const tdtt100Exams = (p.tdtt100ExamHistory || []).length;
  const gkExams = (p.gkExamHistory || []).length;
  const mockExams = (p.mockExamHistory || []).length;

  return {
    pyCompleted,
    ctCompleted,
    codingCompleted,
    coding2Completed,
    coding3Completed,
    coding4Completed,
    coding5Completed,
    coding6Completed,
    coding7Completed,
    coding8Completed,
    coding9Completed,
    coding10Completed,
    algo1Completed,
    algoBankCompleted,
    exam1Completed,
    examBankCompleted,
    lc75Completed,
    validSubmissions,
    randomExams,
    randomBest10: maxOf(p.randomExamHistory, "score10"),
    ckExams,
    ckBest20: maxOf(p.ckExamHistory, "correct"),
    ck3Exams,
    ck3Best50: maxOf(p.ck3ExamHistory, "correct"),
    tdtt100Exams,
    tdtt100Best100: maxOf(p.tdtt100ExamHistory, "correct"),
    gkExams,
    gkBest100: maxOf(p.gkExamHistory, "totalEarned"),
    mockExams,
    mockBest100: maxOf(p.mockExamHistory, "totalEarned"),
    totalExams: randomExams + ckExams + ck3Exams + tdtt100Exams + gkExams + mockExams,
    updatedAt: p.updatedAt || null,
  };
}

function publicUser(acc) {
  return {
    id: acc.id,
    email: acc.email,
    name: acc.name,
    role: acc.role || "user",
    blacklisted: Boolean(acc.blacklisted),
    blacklistReason: acc.blacklistReason || "",
    blacklistedAt: acc.blacklistedAt || null,
    createdAt: acc.createdAt || null,
    lastLoginAt: acc.lastLoginAt || null,
    lastActiveAt: acc.lastActiveAt || null,
    stats: acc.stats || computeStats(null),
  };
}

async function ensureAdminSeeded() {
  const existingRaw = await redisCmd("HGET", ACCOUNTS_KEY, DEFAULT_ADMIN_EMAIL);
  if (existingRaw) {
    try {
      const existing = JSON.parse(existingRaw);
      if (existing.role !== "admin" || existing.blacklisted) {
        existing.role = "admin";
        existing.blacklisted = false;
        existing.blacklistReason = "";
        await redisCmd(
          "HSET",
          ACCOUNTS_KEY,
          DEFAULT_ADMIN_EMAIL,
          JSON.stringify(existing)
        );
      }
      return existing;
    } catch (_) {}
  }

  let salt = DEFAULT_ADMIN_SALT;
  let passwordHash = DEFAULT_ADMIN_HASH;
  if (process.env.ADMIN_PASSWORD && process.env.ADMIN_PASSWORD.trim()) {
    salt = crypto.randomBytes(16).toString("hex");
    passwordHash = hashPassword(process.env.ADMIN_PASSWORD.trim(), salt);
  }

  const now = Date.now();
  const adminAcc = {
    id: "usr_admin_root",
    email: DEFAULT_ADMIN_EMAIL,
    name: DEFAULT_ADMIN_NAME,
    role: "admin",
    salt,
    passwordHash,
    iterations: PBKDF2_ITERATIONS,
    tokenVersion: 1,
    blacklisted: false,
    blacklistReason: "",
    blacklistedAt: null,
    createdAt: now,
    lastLoginAt: null,
    lastActiveAt: now,
    stats: computeStats(null),
  };

  await redisCmd(
    "HSETNX",
    ACCOUNTS_KEY,
    DEFAULT_ADMIN_EMAIL,
    JSON.stringify(adminAcc)
  );
  return adminAcc;
}

async function getAccount(email) {
  const raw = await redisCmd("HGET", ACCOUNTS_KEY, email);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch (_) {
    return null;
  }
}

async function getProgress(email) {
  const raw = await redisCmd("GET", PROGRESS_PREFIX + email);
  if (!raw) return emptyProgress();
  try {
    return sanitizeProgress(JSON.parse(raw));
  } catch (_) {
    return emptyProgress();
  }
}

function normalizeEmail(raw) {
  return String(raw || "")
    .trim()
    .toLowerCase();
}

function isValidEmail(email) {
  return (
    email.length >= 5 &&
    email.length <= 120 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  );
}

async function readJsonBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string" && req.body.trim()) {
    return JSON.parse(req.body);
  }
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  if (chunks.length === 0) return {};
  const raw = Buffer.concat(chunks).toString("utf8").trim();
  return raw ? JSON.parse(raw) : {};
}

function sendJson(res, status, payload) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(payload));
}

async function authenticate(req, body) {
  const authHeader = String(req.headers.authorization || "");
  const bearer = authHeader.startsWith("Bearer ")
    ? authHeader.slice(7).trim()
    : "";
  const token = bearer || (body && body.token) || "";
  const payload = verifyTokenSignature(token);
  if (!payload) {
    return {
      error: {
        status: 401,
        code: "UNAUTHORIZED",
        error: "Phiên đăng nhập đã hết hạn hoặc không hợp lệ. Vui lòng đăng nhập lại.",
      },
    };
  }

  const acc = await getAccount(payload.sub);
  if (!acc) {
    return {
      error: {
        status: 401,
        code: "ACCOUNT_NOT_FOUND",
        error: "Tài khoản không còn tồn tại trên hệ thống.",
      },
    };
  }

  if (acc.blacklisted && acc.role !== "admin") {
    return {
      error: {
        status: 403,
        code: "USER_BLACKLISTED",
        error: "Tài khoản của bạn đã bị khóa (Blacklist) bởi Quản trị viên.",
        reason: acc.blacklistReason || "Vi phạm quy định hoặc bị hạn chế quyền truy cập.",
      },
    };
  }

  if ((acc.tokenVersion || 1) !== payload.tv) {
    return {
      error: {
        status: 401,
        code: "SESSION_INVALIDATED",
        error: "Mật khẩu hoặc trạng thái phiên đã thay đổi. Vui lòng đăng nhập lại.",
      },
    };
  }

  return { account: acc };
}

module.exports = async function handler(req, res) {
  if (req.method === "OPTIONS") {
    res.statusCode = 204;
    res.end();
    return;
  }

  try {
    const urlObj = new URL(req.url || "/api/cloud", "http://localhost");
    const body = req.method === "POST" ? await readJsonBody(req) : {};
    const action = String(
      body.action || urlObj.searchParams.get("action") || "health"
    );

    const cfg = getRedisConfig();
    if (action === "health") {
      if (cfg.configured) {
        await ensureAdminSeeded();
      }
      return sendJson(res, 200, {
        ok: true,
        storageConfigured: cfg.configured,
      });
    }

    if (!cfg.configured) {
      return sendJson(res, 503, {
        ok: false,
        code: "STORAGE_NOT_CONFIGURED",
        error:
          "Chưa kết nối Cloud Database (Upstash Redis) trong mục Storage trên Vercel.",
      });
    }

    await ensureAdminSeeded();

    // ==================== 1. ĐĂNG KÝ ====================
    if (action === "signup") {
      const email = normalizeEmail(body.email);
      const name = String(body.name || "").trim();
      const password = String(body.password || "");

      if (!name || name.length < 2 || name.length > 60) {
        return sendJson(res, 400, {
          ok: false,
          error: "Họ tên hiển thị cần từ 2 đến 60 ký tự.",
        });
      }
      if (!isValidEmail(email)) {
        return sendJson(res, 400, {
          ok: false,
          error: "Địa chỉ Email không hợp lệ.",
        });
      }
      if (password.length < 6 || password.length > 128) {
        return sendJson(res, 400, {
          ok: false,
          error: "Mật khẩu cần có ít nhất 6 ký tự.",
        });
      }

      const existing = await getAccount(email);
      if (existing) {
        if (existing.blacklisted && existing.role !== "admin") {
          return sendJson(res, 403, {
            ok: false,
            code: "USER_BLACKLISTED",
            error:
              "Email này đã bị đưa vào danh sách hạn chế (Blacklist), không thể đăng ký.",
            reason: existing.blacklistReason || "",
          });
        }
        return sendJson(res, 409, {
          ok: false,
          code: "EMAIL_EXISTS",
          error: "Email này đã được đăng ký. Vui lòng chuyển sang Đăng nhập.",
        });
      }

      const now = Date.now();
      const salt = crypto.randomBytes(16).toString("hex");
      const passwordHash = hashPassword(password, salt);
      const initialProgress = body.guestProgress
        ? sanitizeProgress(body.guestProgress)
        : emptyProgress();
      const stats = computeStats(initialProgress);

      const newAcc = {
        id: "usr_" + crypto.randomBytes(8).toString("hex"),
        email,
        name,
        role: email === DEFAULT_ADMIN_EMAIL ? "admin" : "user",
        salt,
        passwordHash,
        iterations: PBKDF2_ITERATIONS,
        tokenVersion: 1,
        blacklisted: false,
        blacklistReason: "",
        blacklistedAt: null,
        createdAt: now,
        lastLoginAt: now,
        lastActiveAt: now,
        stats,
      };

      const created = await redisCmd(
        "HSETNX",
        ACCOUNTS_KEY,
        email,
        JSON.stringify(newAcc)
      );
      if (!created) {
        return sendJson(res, 409, {
          ok: false,
          code: "EMAIL_EXISTS",
          error: "Email này vừa được đăng ký. Vui lòng đăng nhập.",
        });
      }

      await redisCmd(
        "SET",
        PROGRESS_PREFIX + email,
        JSON.stringify(initialProgress)
      );

      const token = signToken(newAcc);
      return sendJson(res, 200, {
        ok: true,
        token,
        user: publicUser(newAcc),
        progress: initialProgress,
      });
    }

    // ==================== 2. ĐĂNG NHẬP ====================
    if (action === "login") {
      const email = normalizeEmail(body.email);
      const password = String(body.password || "");

      if (!email || !password) {
        return sendJson(res, 400, {
          ok: false,
          error: "Vui lòng nhập đầy đủ Email và Mật khẩu.",
        });
      }

      const acc = await getAccount(email);
      if (!acc || !verifyPassword(password, acc)) {
        return sendJson(res, 401, {
          ok: false,
          code: "INVALID_CREDENTIALS",
          error: "Email hoặc mật khẩu không chính xác.",
        });
      }

      if (acc.blacklisted && acc.role !== "admin") {
        return sendJson(res, 403, {
          ok: false,
          code: "USER_BLACKLISTED",
          error: "Tài khoản của bạn đã bị Quản trị viên đưa vào Blacklist.",
          reason:
            acc.blacklistReason ||
            "Tài khoản bị hạn chế quyền truy cập bởi Admin.",
        });
      }

      let progress = await getProgress(email);
      if (body.mergeGuest && body.guestProgress) {
        progress = mergeProgress(progress, body.guestProgress);
      }

      const now = Date.now();
      acc.lastLoginAt = now;
      acc.lastActiveAt = now;
      acc.stats = computeStats(progress);

      await redisPipeline([
        ["HSET", ACCOUNTS_KEY, email, JSON.stringify(acc)],
        ["SET", PROGRESS_PREFIX + email, JSON.stringify(progress)],
      ]);

      const token = signToken(acc);
      return sendJson(res, 200, {
        ok: true,
        token,
        user: publicUser(acc),
        progress,
      });
    }

    // Các hành động bên dưới đều yêu cầu xác thực phiên đăng nhập
    const auth = await authenticate(req, body);
    if (auth.error) {
      return sendJson(res, auth.error.status, {
        ok: false,
        ...auth.error,
      });
    }
    const currentAcc = auth.account;

    // ==================== 3. LẤY THÔNG TIN & TIẾN ĐỘ HIỆN TẠI ====================
    if (action === "bootstrap") {
      const progress = await getProgress(currentAcc.email);
      currentAcc.lastActiveAt = Date.now();
      currentAcc.stats = computeStats(progress);
      await redisCmd(
        "HSET",
        ACCOUNTS_KEY,
        currentAcc.email,
        JSON.stringify(currentAcc)
      );
      return sendJson(res, 200, {
        ok: true,
        user: publicUser(currentAcc),
        progress,
      });
    }

    // ==================== 4. LƯU TIẾN ĐỘ LÊN CLOUD ====================
    if (action === "save_progress") {
      const progress = sanitizeProgress(body.progress);
      const now = Date.now();
      currentAcc.lastActiveAt = now;
      currentAcc.stats = computeStats(progress);

      await redisPipeline([
        ["SET", PROGRESS_PREFIX + currentAcc.email, JSON.stringify(progress)],
        ["HSET", ACCOUNTS_KEY, currentAcc.email, JSON.stringify(currentAcc)],
      ]);

      return sendJson(res, 200, {
        ok: true,
        savedAt: now,
        stats: currentAcc.stats,
      });
    }

    // ==================== 5. ĐỔI MẬT KHẨU & CẬP NHẬT HỒ SƠ ====================
    if (action === "change_password") {
      const currentPassword = String(body.currentPassword || "");
      const newPassword = String(body.newPassword || "");
      if (!verifyPassword(currentPassword, currentAcc)) {
        return sendJson(res, 400, {
          ok: false,
          error: "Mật khẩu hiện tại không đúng.",
        });
      }
      if (newPassword.length < 6 || newPassword.length > 128) {
        return sendJson(res, 400, {
          ok: false,
          error: "Mật khẩu mới cần ít nhất 6 ký tự.",
        });
      }
      const newSalt = crypto.randomBytes(16).toString("hex");
      currentAcc.salt = newSalt;
      currentAcc.passwordHash = hashPassword(newPassword, newSalt);
      currentAcc.iterations = PBKDF2_ITERATIONS;
      currentAcc.tokenVersion = (currentAcc.tokenVersion || 1) + 1;
      currentAcc.lastActiveAt = Date.now();

      await redisCmd(
        "HSET",
        ACCOUNTS_KEY,
        currentAcc.email,
        JSON.stringify(currentAcc)
      );
      return sendJson(res, 200, {
        ok: true,
        token: signToken(currentAcc),
        user: publicUser(currentAcc),
      });
    }

    if (action === "update_profile") {
      const newName = String(body.name || "").trim();
      if (!newName || newName.length < 2 || newName.length > 60) {
        return sendJson(res, 400, {
          ok: false,
          error: "Tên hiển thị cần từ 2 đến 60 ký tự.",
        });
      }
      currentAcc.name = newName;
      currentAcc.lastActiveAt = Date.now();
      await redisCmd(
        "HSET",
        ACCOUNTS_KEY,
        currentAcc.email,
        JSON.stringify(currentAcc)
      );
      return sendJson(res, 200, {
        ok: true,
        user: publicUser(currentAcc),
      });
    }

    // ==================== 6. QUẢN TRỊ ADMIN ====================
    if (currentAcc.role !== "admin") {
      return sendJson(res, 403, {
        ok: false,
        code: "FORBIDDEN",
        error: "Chỉ Quản trị viên (Admin) mới có quyền thực hiện thao tác này.",
      });
    }

    if (action === "admin_list_users") {
      const rawVals = (await redisCmd("HVALS", ACCOUNTS_KEY)) || [];
      const users = [];
      for (const raw of rawVals) {
        try {
          const parsed = JSON.parse(raw);
          if (parsed && parsed.email) {
            users.push(publicUser(parsed));
          }
        } catch (_) {}
      }
      users.sort((a, b) => {
        if (a.role === "admin" && b.role !== "admin") return -1;
        if (b.role === "admin" && a.role !== "admin") return 1;
        return (b.createdAt || 0) - (a.createdAt || 0);
      });
      return sendJson(res, 200, {
        ok: true,
        users,
      });
    }

    if (action === "admin_toggle_blacklist") {
      const targetEmail = normalizeEmail(body.targetEmail);
      const blacklisted = Boolean(body.blacklisted);
      const reason = String(body.reason || "").trim().slice(0, 200);

      const targetAcc = await getAccount(targetEmail);
      if (!targetAcc) {
        return sendJson(res, 404, {
          ok: false,
          error: "Không tìm thấy người dùng này.",
        });
      }
      if (targetAcc.role === "admin" || targetEmail === DEFAULT_ADMIN_EMAIL) {
        return sendJson(res, 400, {
          ok: false,
          error: "Không thể đưa tài khoản Admin vào Blacklist.",
        });
      }

      targetAcc.blacklisted = blacklisted;
      targetAcc.blacklistReason = blacklisted
        ? reason || "Bị khóa quyền truy cập bởi Quản trị viên"
        : "";
      targetAcc.blacklistedAt = blacklisted ? Date.now() : null;

      await redisCmd(
        "HSET",
        ACCOUNTS_KEY,
        targetEmail,
        JSON.stringify(targetAcc)
      );

      return sendJson(res, 200, {
        ok: true,
        user: publicUser(targetAcc),
      });
    }

    if (action === "admin_get_user_progress") {
      const targetEmail = normalizeEmail(body.targetEmail);
      const targetAcc = await getAccount(targetEmail);
      if (!targetAcc) {
        return sendJson(res, 404, {
          ok: false,
          error: "Không tìm thấy người dùng này.",
        });
      }
      const progress = await getProgress(targetEmail);
      return sendJson(res, 200, {
        ok: true,
        user: publicUser(targetAcc),
        progress,
      });
    }

    if (action === "admin_create_user") {
      const email = normalizeEmail(body.email);
      const name = String(body.name || "").trim();
      const password = String(body.password || "");

      if (!name || name.length < 2 || name.length > 60) {
        return sendJson(res, 400, {
          ok: false,
          error: "Tên hiển thị cần từ 2 đến 60 ký tự.",
        });
      }
      if (!isValidEmail(email)) {
        return sendJson(res, 400, {
          ok: false,
          error: "Email không hợp lệ.",
        });
      }
      if (password.length < 6) {
        return sendJson(res, 400, {
          ok: false,
          error: "Mật khẩu cần ít nhất 6 ký tự.",
        });
      }
      const existing = await getAccount(email);
      if (existing) {
        return sendJson(res, 409, {
          ok: false,
          error: "Email này đã tồn tại trong hệ thống.",
        });
      }

      const now = Date.now();
      const salt = crypto.randomBytes(16).toString("hex");
      const emptyProg = emptyProgress();
      const newAcc = {
        id: "usr_" + crypto.randomBytes(8).toString("hex"),
        email,
        name,
        role: "user",
        salt,
        passwordHash: hashPassword(password, salt),
        iterations: PBKDF2_ITERATIONS,
        tokenVersion: 1,
        blacklisted: false,
        blacklistReason: "",
        blacklistedAt: null,
        createdAt: now,
        lastLoginAt: null,
        lastActiveAt: null,
        stats: computeStats(emptyProg),
      };

      await redisPipeline([
        ["HSET", ACCOUNTS_KEY, email, JSON.stringify(newAcc)],
        ["SET", PROGRESS_PREFIX + email, JSON.stringify(emptyProg)],
      ]);

      return sendJson(res, 200, {
        ok: true,
        user: publicUser(newAcc),
      });
    }

    if (action === "admin_reset_password") {
      const targetEmail = normalizeEmail(body.targetEmail);
      const newPassword = String(body.newPassword || "");
      if (newPassword.length < 6 || newPassword.length > 128) {
        return sendJson(res, 400, {
          ok: false,
          error: "Mật khẩu mới cần ít nhất 6 ký tự.",
        });
      }
      const targetAcc = await getAccount(targetEmail);
      if (!targetAcc) {
        return sendJson(res, 404, {
          ok: false,
          error: "Không tìm thấy người dùng này.",
        });
      }
      const salt = crypto.randomBytes(16).toString("hex");
      targetAcc.salt = salt;
      targetAcc.passwordHash = hashPassword(newPassword, salt);
      targetAcc.iterations = PBKDF2_ITERATIONS;
      targetAcc.tokenVersion = (targetAcc.tokenVersion || 1) + 1;

      await redisCmd(
        "HSET",
        ACCOUNTS_KEY,
        targetEmail,
        JSON.stringify(targetAcc)
      );
      return sendJson(res, 200, {
        ok: true,
        user: publicUser(targetAcc),
      });
    }

    if (action === "admin_delete_user") {
      const targetEmail = normalizeEmail(body.targetEmail);
      const targetAcc = await getAccount(targetEmail);
      if (!targetAcc) {
        return sendJson(res, 404, {
          ok: false,
          error: "Không tìm thấy người dùng này.",
        });
      }
      if (targetAcc.role === "admin" || targetEmail === DEFAULT_ADMIN_EMAIL) {
        return sendJson(res, 400, {
          ok: false,
          error: "Không thể xóa tài khoản Quản trị viên (Admin).",
        });
      }

      await redisPipeline([
        ["HDEL", ACCOUNTS_KEY, targetEmail],
        ["DEL", PROGRESS_PREFIX + targetEmail],
      ]);

      return sendJson(res, 200, {
        ok: true,
        deletedEmail: targetEmail,
      });
    }

    return sendJson(res, 400, {
      ok: false,
      error: `Hành động không hợp lệ: ${action}`,
    });
  } catch (err) {
    console.error("[api/cloud] Error:", err);
    return sendJson(res, 500, {
      ok: false,
      code: err && err.code ? err.code : "SERVER_ERROR",
      error: "Lỗi máy chủ khi xử lý yêu cầu. Vui lòng thử lại.",
    });
  }
};
