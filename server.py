#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Local Full-Stack Development Server for Luyện Tập & Thi Thử Python UET.
Serves static files AND implements `/api/cloud` with 100% parity with Vercel's `api/cloud.js`,
persisting local test accounts & progress in `.local_cloud_db.json` (git-ignored).
"""

import base64
import hashlib
import hmac
import http.server
import json
import os
import re
import secrets
import socketserver
import threading
import time
from pathlib import Path
from urllib.parse import parse_qs, urlparse

ROOT_DIR = Path(__file__).resolve().parent
DB_PATH = ROOT_DIR / ".local_cloud_db.json"
DB_LOCK = threading.Lock()

DEFAULT_ADMIN_EMAIL = os.environ.get("ADMIN_EMAIL", "thanhtungwork11@gmail.com").strip().lower()
DEFAULT_ADMIN_NAME = os.environ.get("ADMIN_NAME", "Thanh Tùng (Admin)")
DEFAULT_ADMIN_SALT = "b34730cf7620e7cddd38ed6c8156d5d0"
DEFAULT_ADMIN_HASH = "3de061b58592dd335afd6d07eb98d64f79707156384ed160a42a301bef514b3c"
PBKDF2_ITERATIONS = 120000
MAX_HISTORY_ITEMS = 30
TOKEN_TTL_MS = 30 * 24 * 60 * 60 * 1000
SIGNING_SECRET = os.environ.get("AUTH_SECRET", "local-dev-uet-auth-secret-key-2026").encode("utf-8")


def now_ms() -> int:
    return int(time.time() * 1000)


def hash_password(password: str, salt_hex: str, iterations: int = PBKDF2_ITERATIONS) -> str:
    return hashlib.pbkdf2_hmac(
        "sha256",
        str(password).encode("utf-8"),
        bytes.fromhex(salt_hex),
        iterations,
        32,
    ).hex()


def verify_password(password: str, acc: dict) -> bool:
    if not acc or not acc.get("salt") or not acc.get("passwordHash"):
        return False
    computed = hash_password(password, acc["salt"], int(acc.get("iterations") or PBKDF2_ITERATIONS))
    return hmac.compare_digest(computed, acc["passwordHash"])


def b64url_encode(data: bytes) -> str:
    return base64.urlsafe_b64encode(data).decode("ascii").rstrip("=")


def b64url_decode(text: str) -> bytes:
    pad = "=" * ((4 - len(text) % 4) % 4)
    return base64.urlsafe_b64decode((text + pad).encode("ascii"))


def sign_token(acc: dict) -> str:
    ts = now_ms()
    payload = {
        "sub": acc["email"],
        "role": acc.get("role", "user"),
        "tv": acc.get("tokenVersion", 1),
        "iat": ts,
        "exp": ts + TOKEN_TTL_MS,
    }
    payload_b64 = b64url_encode(json.dumps(payload, separators=(",", ":")).encode("utf-8"))
    sig = b64url_encode(hmac.new(SIGNING_SECRET, payload_b64.encode("ascii"), hashlib.sha256).digest())
    return f"{payload_b64}.{sig}"


def verify_token_sig(token: str):
    if not token or "." not in token:
        return None
    parts = token.split(".")
    if len(parts) != 2:
        return None
    payload_b64, sig = parts
    expected = b64url_encode(
        hmac.new(SIGNING_SECRET, payload_b64.encode("ascii"), hashlib.sha256).digest()
    )
    if not hmac.compare_digest(sig, expected):
        return None
    try:
        payload = json.loads(b64url_decode(payload_b64).decode("utf-8"))
        if not payload.get("sub") or int(payload.get("exp", 0)) < now_ms():
            return None
        return payload
    except Exception:
        return None


def empty_progress() -> dict:
    return {
        "pyProgress": {},
        "ctProgress": {},
        "codingProgress": {},
        "coding2Progress": {},
        "coding3Progress": {},
        "coding4Progress": {},
        "coding5Progress": {},
        "coding6Progress": {},
        "coding7Progress": {},
        "coding8Progress": {},
        "coding9Progress": {},
        "coding10Progress": {},
        "algo1Progress": {},
        "algoBankProgress": {},
        "exam1Progress": {},
        "examBankProgress": {},
        "lc75Progress": {},
        "randomExamHistory": [],
        "ckExamHistory": [],
        "ck3ExamHistory": [],
        "tdtt100ExamHistory": [],
        "gkExamHistory": [],
        "mockExamHistory": [],
        "activityLog": {},
        "updatedAt": None,
    }


def sanitize_coding_map(raw_map, max_id: int = 50) -> dict:
    out = {}
    if not isinstance(raw_map, dict):
        return out
    for k, v in raw_map.items():
        try:
            idx = int(k)
        except Exception:
            continue
        if idx < 1 or idx > max_id or not isinstance(v, dict):
            continue
        completed = bool(v.get("completed"))
        subs = max(0, int(v.get("validSubmissions") or 0))
        saved_code = str(v.get("savedCode") or "")[:16000] if isinstance(v.get("savedCode"), str) else ""
        lang = "javascript" if v.get("lang") == "javascript" else "python"
        if not completed and subs == 0 and not saved_code.strip():
            continue
        out[str(idx)] = {
            "completed": completed,
            "validSubmissions": subs,
            "completedAt": int(v["completedAt"]) if v.get("completedAt") else None,
            "savedCode": saved_code,
            "lang": lang,
        }
    return out


def sanitize_bank_map(raw_map, max_id: int) -> dict:
    out = {}
    if not isinstance(raw_map, dict):
        return out
    for k, v in raw_map.items():
        try:
            idx = int(k)
        except Exception:
            continue
        if idx < 1 or idx > max_id or not isinstance(v, dict):
            continue
        completed = bool(v.get("completed"))
        subs = max(0, int(v.get("validSubmissions") or 0))
        if not completed and subs == 0:
            continue
        out[str(idx)] = {
            "completed": completed,
            "validSubmissions": subs,
            "completedAt": int(v["completedAt"]) if v.get("completedAt") else None,
        }
    return out


def sanitize_history(raw_arr) -> list:
    if not isinstance(raw_arr, list):
        return []
    return [x for x in raw_arr if isinstance(x, dict) and x.get("id")][:MAX_HISTORY_ITEMS]


def sanitize_activity_log(raw_map) -> dict:
    out = {}
    if not isinstance(raw_map, dict):
        return out
    valid_keys = sorted(
        (k for k in raw_map.keys() if isinstance(k, str) and len(k) == 10 and k[4] == "-" and k[7] == "-"),
        reverse=True,
    )[:1200]
    for k in valid_keys:
        try:
            cnt = min(500, max(0, int(raw_map.get(k) or 0)))
        except Exception:
            continue
        if cnt > 0:
            out[k] = cnt
    return out


def merge_activity_logs(a_map, b_map) -> dict:
    a = sanitize_activity_log(a_map)
    b = sanitize_activity_log(b_map)
    out = dict(a)
    for k, v in b.items():
        out[k] = max(out.get(k, 0), v)
    return sanitize_activity_log(out)


def sanitize_progress(raw) -> dict:
    src = raw if isinstance(raw, dict) else {}
    return {
        "pyProgress": sanitize_bank_map(src.get("pyProgress"), 120),
        "ctProgress": sanitize_bank_map(src.get("ctProgress"), 100),
        "codingProgress": sanitize_coding_map(src.get("codingProgress"), 50),
        "coding2Progress": sanitize_coding_map(src.get("coding2Progress"), 100),
        "coding3Progress": sanitize_coding_map(src.get("coding3Progress"), 100),
        "coding4Progress": sanitize_coding_map(src.get("coding4Progress"), 100),
        "coding5Progress": sanitize_coding_map(src.get("coding5Progress"), 100),
        "coding6Progress": sanitize_coding_map(src.get("coding6Progress"), 100),
        "coding7Progress": sanitize_coding_map(src.get("coding7Progress"), 100),
        "coding8Progress": sanitize_coding_map(src.get("coding8Progress"), 100),
        "coding9Progress": sanitize_coding_map(src.get("coding9Progress"), 100),
        "coding10Progress": sanitize_coding_map(src.get("coding10Progress"), 100),
        "algo1Progress": sanitize_coding_map(src.get("algo1Progress"), 100),
        "algoBankProgress": sanitize_coding_map(src.get("algoBankProgress"), 200),
        "exam1Progress": sanitize_coding_map(src.get("exam1Progress"), 100),
        "examBankProgress": sanitize_coding_map(src.get("examBankProgress"), 100),
        "lc75Progress": sanitize_coding_map(src.get("lc75Progress"), 100),
        "randomExamHistory": sanitize_history(src.get("randomExamHistory")),
        "ckExamHistory": sanitize_history(src.get("ckExamHistory")),
        "ck3ExamHistory": sanitize_history(src.get("ck3ExamHistory")),
        "tdtt100ExamHistory": sanitize_history(src.get("tdtt100ExamHistory")),
        "gkExamHistory": sanitize_history(src.get("gkExamHistory")),
        "mockExamHistory": sanitize_history(src.get("mockExamHistory")),
        "activityLog": sanitize_activity_log(src.get("activityLog")),
        "updatedAt": now_ms(),
    }


def merge_coding_maps(a_map, b_map, max_id: int = 50) -> dict:
    a = sanitize_coding_map(a_map, max_id)
    b = sanitize_coding_map(b_map, max_id)
    out = dict(a)
    for k, bv in b.items():
        av = out.get(k)
        if not av:
            out[k] = bv
        else:
            out[k] = {
                "completed": bool(av.get("completed") or bv.get("completed")),
                "validSubmissions": max(int(av.get("validSubmissions") or 0), int(bv.get("validSubmissions") or 0)),
                "completedAt": av.get("completedAt") or bv.get("completedAt"),
                "savedCode": av.get("savedCode") or bv.get("savedCode") or "",
                "lang": av.get("lang") or bv.get("lang") or "python",
            }
    return out


def merge_bank_maps(a_map, b_map, max_id: int) -> dict:
    a = sanitize_bank_map(a_map, max_id)
    b = sanitize_bank_map(b_map, max_id)
    out = dict(a)
    for k, bv in b.items():
        av = out.get(k)
        if not av:
            out[k] = bv
        else:
            out[k] = {
                "completed": bool(av.get("completed") or bv.get("completed")),
                "validSubmissions": max(int(av.get("validSubmissions") or 0), int(bv.get("validSubmissions") or 0)),
                "completedAt": av.get("completedAt") or bv.get("completedAt") or now_ms(),
            }
    return out


def merge_histories(a_arr, b_arr) -> list:
    seen = {}
    for item in sanitize_history(a_arr):
        seen[str(item["id"])] = item
    for item in sanitize_history(b_arr):
        k = str(item["id"])
        if k not in seen:
            seen[k] = item
    merged = list(seen.values())
    merged.sort(key=lambda r: int(r.get("timestamp") or 0), reverse=True)
    return merged[:MAX_HISTORY_ITEMS]


def merge_progress(cloud_raw, guest_raw) -> dict:
    c = sanitize_progress(cloud_raw)
    g = sanitize_progress(guest_raw)
    return {
        "pyProgress": merge_bank_maps(c["pyProgress"], g["pyProgress"], 120),
        "ctProgress": merge_bank_maps(c["ctProgress"], g["ctProgress"], 100),
        "codingProgress": merge_coding_maps(c["codingProgress"], g["codingProgress"], 50),
        "coding2Progress": merge_coding_maps(c["coding2Progress"], g["coding2Progress"], 100),
        "coding3Progress": merge_coding_maps(c["coding3Progress"], g["coding3Progress"], 100),
        "coding4Progress": merge_coding_maps(c["coding4Progress"], g["coding4Progress"], 100),
        "coding5Progress": merge_coding_maps(c["coding5Progress"], g["coding5Progress"], 100),
        "coding6Progress": merge_coding_maps(c["coding6Progress"], g["coding6Progress"], 100),
        "coding7Progress": merge_coding_maps(c["coding7Progress"], g["coding7Progress"], 100),
        "coding8Progress": merge_coding_maps(c["coding8Progress"], g["coding8Progress"], 100),
        "coding9Progress": merge_coding_maps(c["coding9Progress"], g["coding9Progress"], 100),
        "coding10Progress": merge_coding_maps(c["coding10Progress"], g["coding10Progress"], 100),
        "algo1Progress": merge_coding_maps(c["algo1Progress"], g["algo1Progress"], 100),
        "algoBankProgress": merge_coding_maps(c["algoBankProgress"], g["algoBankProgress"], 200),
        "exam1Progress": merge_coding_maps(c["exam1Progress"], g["exam1Progress"], 100),
        "examBankProgress": merge_coding_maps(c["examBankProgress"], g["examBankProgress"], 100),
        "lc75Progress": merge_coding_maps(c["lc75Progress"], g["lc75Progress"], 100),
        "randomExamHistory": merge_histories(c["randomExamHistory"], g["randomExamHistory"]),
        "ckExamHistory": merge_histories(c["ckExamHistory"], g["ckExamHistory"]),
        "ck3ExamHistory": merge_histories(c["ck3ExamHistory"], g["ck3ExamHistory"]),
        "tdtt100ExamHistory": merge_histories(c["tdtt100ExamHistory"], g["tdtt100ExamHistory"]),
        "gkExamHistory": merge_histories(c["gkExamHistory"], g["gkExamHistory"]),
        "mockExamHistory": merge_histories(c["mockExamHistory"], g["mockExamHistory"]),
        "activityLog": merge_activity_logs(c["activityLog"], g["activityLog"]),
        "updatedAt": now_ms(),
    }


def compute_stats(prog) -> dict:
    p = prog or empty_progress()
    py_done = sum(1 for v in p.get("pyProgress", {}).values() if v and v.get("completed"))
    ct_done = sum(1 for v in p.get("ctProgress", {}).values() if v and v.get("completed"))
    code_done = sum(1 for v in p.get("codingProgress", {}).values() if v and v.get("completed"))
    code2_done = sum(1 for v in p.get("coding2Progress", {}).values() if v and v.get("completed"))
    code3_done = sum(1 for v in p.get("coding3Progress", {}).values() if v and v.get("completed"))
    code4_done = sum(1 for v in p.get("coding4Progress", {}).values() if v and v.get("completed"))
    code5_done = sum(1 for v in p.get("coding5Progress", {}).values() if v and v.get("completed"))
    code6_done = sum(1 for v in p.get("coding6Progress", {}).values() if v and v.get("completed"))
    code7_done = sum(1 for v in p.get("coding7Progress", {}).values() if v and v.get("completed"))
    code8_done = sum(1 for v in p.get("coding8Progress", {}).values() if v and v.get("completed"))
    code9_done = sum(1 for v in p.get("coding9Progress", {}).values() if v and v.get("completed"))
    code10_done = sum(1 for v in p.get("coding10Progress", {}).values() if v and v.get("completed"))
    algo1_done = sum(1 for v in p.get("algo1Progress", {}).values() if v and v.get("completed"))
    algo_bank_done = sum(1 for v in p.get("algoBankProgress", {}).values() if v and v.get("completed"))
    exam1_done = sum(1 for v in p.get("exam1Progress", {}).values() if v and v.get("completed"))
    exam_bank_done = sum(1 for v in p.get("examBankProgress", {}).values() if v and v.get("completed"))
    lc75_done = sum(1 for v in p.get("lc75Progress", {}).values() if v and v.get("completed"))
    subs = (
        sum(int(v.get("validSubmissions") or 0) for v in p.get("pyProgress", {}).values() if v)
        + sum(int(v.get("validSubmissions") or 0) for v in p.get("ctProgress", {}).values() if v)
        + sum(int(v.get("validSubmissions") or 0) for v in p.get("codingProgress", {}).values() if v)
        + sum(int(v.get("validSubmissions") or 0) for v in p.get("coding2Progress", {}).values() if v)
        + sum(int(v.get("validSubmissions") or 0) for v in p.get("coding3Progress", {}).values() if v)
        + sum(int(v.get("validSubmissions") or 0) for v in p.get("coding4Progress", {}).values() if v)
        + sum(int(v.get("validSubmissions") or 0) for v in p.get("coding5Progress", {}).values() if v)
        + sum(int(v.get("validSubmissions") or 0) for v in p.get("coding6Progress", {}).values() if v)
        + sum(int(v.get("validSubmissions") or 0) for v in p.get("coding7Progress", {}).values() if v)
        + sum(int(v.get("validSubmissions") or 0) for v in p.get("coding8Progress", {}).values() if v)
        + sum(int(v.get("validSubmissions") or 0) for v in p.get("coding9Progress", {}).values() if v)
        + sum(int(v.get("validSubmissions") or 0) for v in p.get("coding10Progress", {}).values() if v)
        + sum(int(v.get("validSubmissions") or 0) for v in p.get("algo1Progress", {}).values() if v)
        + sum(int(v.get("validSubmissions") or 0) for v in p.get("algoBankProgress", {}).values() if v)
        + sum(int(v.get("validSubmissions") or 0) for v in p.get("exam1Progress", {}).values() if v)
        + sum(int(v.get("validSubmissions") or 0) for v in p.get("examBankProgress", {}).values() if v)
        + sum(int(v.get("validSubmissions") or 0) for v in p.get("lc75Progress", {}).values() if v)
    )

    def max_of(arr, field):
        vals = [float(r.get(field) or 0) for r in (arr or []) if isinstance(r, dict)]
        return round(max(vals), 1) if vals else 0

    r_cnt = len(p.get("randomExamHistory") or [])
    ck_cnt = len(p.get("ckExamHistory") or [])
    ck3_cnt = len(p.get("ck3ExamHistory") or [])
    tdtt100_cnt = len(p.get("tdtt100ExamHistory") or [])
    gk_cnt = len(p.get("gkExamHistory") or [])
    m_cnt = len(p.get("mockExamHistory") or [])
    return {
        "pyCompleted": py_done,
        "ctCompleted": ct_done,
        "codingCompleted": code_done,
        "coding2Completed": code2_done,
        "coding3Completed": code3_done,
        "coding4Completed": code4_done,
        "coding5Completed": code5_done,
        "coding6Completed": code6_done,
        "coding7Completed": code7_done,
        "coding8Completed": code8_done,
        "coding9Completed": code9_done,
        "coding10Completed": code10_done,
        "algo1Completed": algo1_done,
        "algoBankCompleted": algo_bank_done,
        "exam1Completed": exam1_done,
        "examBankCompleted": exam_bank_done,
        "lc75Completed": lc75_done,
        "validSubmissions": subs,
        "randomExams": r_cnt,
        "randomBest10": max_of(p.get("randomExamHistory"), "score10"),
        "ckExams": ck_cnt,
        "ckBest20": max_of(p.get("ckExamHistory"), "correct"),
        "ck3Exams": ck3_cnt,
        "ck3Best50": max_of(p.get("ck3ExamHistory"), "correct"),
        "tdtt100Exams": tdtt100_cnt,
        "tdtt100Best100": max_of(p.get("tdtt100ExamHistory"), "correct"),
        "gkExams": gk_cnt,
        "gkBest100": max_of(p.get("gkExamHistory"), "totalEarned"),
        "mockExams": m_cnt,
        "mockBest100": max_of(p.get("mockExamHistory"), "totalEarned"),
        "totalExams": r_cnt + ck_cnt + ck3_cnt + tdtt100_cnt + gk_cnt + m_cnt,
        "updatedAt": p.get("updatedAt"),
    }


def public_user(acc: dict) -> dict:
    return {
        "id": acc.get("id"),
        "email": acc.get("email"),
        "name": acc.get("name"),
        "role": acc.get("role", "user"),
        "blacklisted": bool(acc.get("blacklisted")),
        "blacklistReason": acc.get("blacklistReason") or "",
        "blacklistedAt": acc.get("blacklistedAt"),
        "createdAt": acc.get("createdAt"),
        "lastLoginAt": acc.get("lastLoginAt"),
        "lastActiveAt": acc.get("lastActiveAt"),
        "stats": acc.get("stats") or compute_stats(None),
    }


def load_db() -> dict:
    if DB_PATH.exists():
        try:
            data = json.loads(DB_PATH.read_text(encoding="utf-8"))
            if isinstance(data, dict) and "accounts" in data and "progress" in data:
                return data
        except Exception:
            pass
    return {"accounts": {}, "progress": {}}


def save_db(db: dict) -> None:
    tmp = DB_PATH.with_suffix(".json.tmp")
    tmp.write_text(json.dumps(db, ensure_ascii=False, indent=2), encoding="utf-8")
    tmp.replace(DB_PATH)


def ensure_admin_seeded(db: dict) -> None:
    acc = db["accounts"].get(DEFAULT_ADMIN_EMAIL)
    if acc:
        if acc.get("role") != "admin" or acc.get("blacklisted"):
            acc["role"] = "admin"
            acc["blacklisted"] = False
            acc["blacklistReason"] = ""
            save_db(db)
        return

    ts = now_ms()
    db["accounts"][DEFAULT_ADMIN_EMAIL] = {
        "id": "usr_admin_root",
        "email": DEFAULT_ADMIN_EMAIL,
        "name": DEFAULT_ADMIN_NAME,
        "role": "admin",
        "salt": DEFAULT_ADMIN_SALT,
        "passwordHash": DEFAULT_ADMIN_HASH,
        "iterations": PBKDF2_ITERATIONS,
        "tokenVersion": 1,
        "blacklisted": False,
        "blacklistReason": "",
        "blacklistedAt": None,
        "createdAt": ts,
        "lastLoginAt": None,
        "lastActiveAt": ts,
        "stats": compute_stats(None),
    }
    db["progress"].setdefault(DEFAULT_ADMIN_EMAIL, empty_progress())
    save_db(db)


def is_valid_email(email: str) -> bool:
    return 5 <= len(email) <= 120 and bool(re.match(r"^[^\s@]+@[^\s@]+\.[^\s@]+$", email))


class AppRequestHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT_DIR), **kwargs)

    def log_message(self, fmt, *args):
        pass

    def send_json(self, status: int, payload: dict):
        raw = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(raw)))
        self.end_headers()
        self.wfile.write(raw)

    def do_OPTIONS(self):
        if self.path.startswith("/api/cloud"):
            self.send_response(204)
            self.end_headers()
            return
        super().do_OPTIONS()

    def do_GET(self):
        parsed = urlparse(self.path)
        if parsed.path == "/api/cloud":
            qs = parse_qs(parsed.query)
            action = (qs.get("action") or ["health"])[0]
            self.handle_cloud_api(action, {})
            return
        super().do_GET()

    def do_POST(self):
        parsed = urlparse(self.path)
        if parsed.path == "/api/cloud":
            length = int(self.headers.get("Content-Length") or 0)
            body_bytes = self.rfile.read(length) if length > 0 else b"{}"
            try:
                body = json.loads(body_bytes.decode("utf-8") or "{}")
            except Exception:
                body = {}
            action = str(body.get("action") or "health")
            self.handle_cloud_api(action, body)
            return
        self.send_json(404, {"ok": False, "error": "Not found"})

    def authenticate_req(self, db: dict, body: dict):
        auth_header = self.headers.get("Authorization") or ""
        bearer = auth_header[7:].strip() if auth_header.startswith("Bearer ") else ""
        token = bearer or str(body.get("token") or "")
        payload = verify_token_sig(token)
        if not payload:
            return None, (
                401,
                {
                    "ok": False,
                    "code": "UNAUTHORIZED",
                    "error": "Phiên đăng nhập đã hết hạn hoặc không hợp lệ. Vui lòng đăng nhập lại.",
                },
            )
        acc = db["accounts"].get(payload["sub"])
        if not acc:
            return None, (
                401,
                {
                    "ok": False,
                    "code": "ACCOUNT_NOT_FOUND",
                    "error": "Tài khoản không còn tồn tại trên hệ thống.",
                },
            )
        if acc.get("blacklisted") and acc.get("role") != "admin":
            return None, (
                403,
                {
                    "ok": False,
                    "code": "USER_BLACKLISTED",
                    "error": "Tài khoản của bạn đã bị khóa (Blacklist) bởi Quản trị viên.",
                    "reason": acc.get("blacklistReason")
                    or "Vi phạm quy định hoặc bị hạn chế quyền truy cập.",
                },
            )
        if int(acc.get("tokenVersion") or 1) != int(payload.get("tv") or 1):
            return None, (
                401,
                {
                    "ok": False,
                    "code": "SESSION_INVALIDATED",
                    "error": "Mật khẩu hoặc trạng thái phiên đã thay đổi. Vui lòng đăng nhập lại.",
                },
            )
        return acc, None

    def handle_cloud_api(self, action: str, body: dict):
        with DB_LOCK:
            db = load_db()
            ensure_admin_seeded(db)

            if action == "health":
                return self.send_json(200, {"ok": True, "storageConfigured": True})

            if action == "signup":
                email = str(body.get("email") or "").strip().lower()
                name = str(body.get("name") or "").strip()
                password = str(body.get("password") or "")

                if len(name) < 2 or len(name) > 60:
                    return self.send_json(400, {"ok": False, "error": "Họ tên hiển thị cần từ 2 đến 60 ký tự."})
                if not is_valid_email(email):
                    return self.send_json(400, {"ok": False, "error": "Địa chỉ Email không hợp lệ."})
                if len(password) < 6 or len(password) > 128:
                    return self.send_json(400, {"ok": False, "error": "Mật khẩu cần có ít nhất 6 ký tự."})

                existing = db["accounts"].get(email)
                if existing:
                    if existing.get("blacklisted") and existing.get("role") != "admin":
                        return self.send_json(
                            403,
                            {
                                "ok": False,
                                "code": "USER_BLACKLISTED",
                                "error": "Email này đã bị đưa vào danh sách hạn chế (Blacklist), không thể đăng ký.",
                                "reason": existing.get("blacklistReason") or "",
                            },
                        )
                    return self.send_json(
                        409,
                        {
                            "ok": False,
                            "code": "EMAIL_EXISTS",
                            "error": "Email này đã được đăng ký. Vui lòng chuyển sang Đăng nhập.",
                        },
                    )

                ts = now_ms()
                salt = secrets.token_hex(16)
                init_prog = sanitize_progress(body.get("guestProgress")) if body.get("guestProgress") else empty_progress()
                new_acc = {
                    "id": "usr_" + secrets.token_hex(8),
                    "email": email,
                    "name": name,
                    "role": "admin" if email == DEFAULT_ADMIN_EMAIL else "user",
                    "salt": salt,
                    "passwordHash": hash_password(password, salt),
                    "iterations": PBKDF2_ITERATIONS,
                    "tokenVersion": 1,
                    "blacklisted": False,
                    "blacklistReason": "",
                    "blacklistedAt": None,
                    "createdAt": ts,
                    "lastLoginAt": ts,
                    "lastActiveAt": ts,
                    "stats": compute_stats(init_prog),
                }
                db["accounts"][email] = new_acc
                db["progress"][email] = init_prog
                save_db(db)
                return self.send_json(
                    200,
                    {
                        "ok": True,
                        "token": sign_token(new_acc),
                        "user": public_user(new_acc),
                        "progress": init_prog,
                    },
                )

            if action == "login":
                email = str(body.get("email") or "").strip().lower()
                password = str(body.get("password") or "")
                acc = db["accounts"].get(email)
                if not acc or not verify_password(password, acc):
                    return self.send_json(
                        401,
                        {"ok": False, "code": "INVALID_CREDENTIALS", "error": "Email hoặc mật khẩu không chính xác."},
                    )
                if acc.get("blacklisted") and acc.get("role") != "admin":
                    return self.send_json(
                        403,
                        {
                            "ok": False,
                            "code": "USER_BLACKLISTED",
                            "error": "Tài khoản của bạn đã bị Quản trị viên đưa vào Blacklist.",
                            "reason": acc.get("blacklistReason") or "Tài khoản bị hạn chế quyền truy cập bởi Admin.",
                        },
                    )
                prog = sanitize_progress(db["progress"].get(email) or empty_progress())
                if body.get("mergeGuest") and body.get("guestProgress"):
                    prog = merge_progress(prog, body.get("guestProgress"))
                ts = now_ms()
                acc["lastLoginAt"] = ts
                acc["lastActiveAt"] = ts
                acc["stats"] = compute_stats(prog)
                db["progress"][email] = prog
                save_db(db)
                return self.send_json(
                    200,
                    {
                        "ok": True,
                        "token": sign_token(acc),
                        "user": public_user(acc),
                        "progress": prog,
                    },
                )

            cur_acc, auth_err = self.authenticate_req(db, body)
            if auth_err:
                return self.send_json(auth_err[0], auth_err[1])

            if action == "bootstrap":
                prog = sanitize_progress(db["progress"].get(cur_acc["email"]) or empty_progress())
                cur_acc["lastActiveAt"] = now_ms()
                cur_acc["stats"] = compute_stats(prog)
                save_db(db)
                return self.send_json(200, {"ok": True, "user": public_user(cur_acc), "progress": prog})

            if action == "save_progress":
                prog = sanitize_progress(body.get("progress"))
                ts = now_ms()
                cur_acc["lastActiveAt"] = ts
                cur_acc["stats"] = compute_stats(prog)
                db["progress"][cur_acc["email"]] = prog
                save_db(db)
                return self.send_json(200, {"ok": True, "savedAt": ts, "stats": cur_acc["stats"]})

            if action == "change_password":
                cur_pw = str(body.get("currentPassword") or "")
                new_pw = str(body.get("newPassword") or "")
                if not verify_password(cur_pw, cur_acc):
                    return self.send_json(400, {"ok": False, "error": "Mật khẩu hiện tại không đúng."})
                if len(new_pw) < 6 or len(new_pw) > 128:
                    return self.send_json(400, {"ok": False, "error": "Mật khẩu mới cần ít nhất 6 ký tự."})
                salt = secrets.token_hex(16)
                cur_acc["salt"] = salt
                cur_acc["passwordHash"] = hash_password(new_pw, salt)
                cur_acc["tokenVersion"] = int(cur_acc.get("tokenVersion") or 1) + 1
                cur_acc["lastActiveAt"] = now_ms()
                save_db(db)
                return self.send_json(200, {"ok": True, "token": sign_token(cur_acc), "user": public_user(cur_acc)})

            if action == "update_profile":
                new_name = str(body.get("name") or "").strip()
                if len(new_name) < 2 or len(new_name) > 60:
                    return self.send_json(400, {"ok": False, "error": "Tên hiển thị cần từ 2 đến 60 ký tự."})
                cur_acc["name"] = new_name
                cur_acc["lastActiveAt"] = now_ms()
                save_db(db)
                return self.send_json(200, {"ok": True, "user": public_user(cur_acc)})

            if cur_acc.get("role") != "admin":
                return self.send_json(
                    403,
                    {"ok": False, "code": "FORBIDDEN", "error": "Chỉ Quản trị viên (Admin) mới có quyền thực hiện thao tác này."},
                )

            if action == "admin_list_users":
                users = [public_user(a) for a in db["accounts"].values()]
                users.sort(key=lambda u: (0 if u["role"] == "admin" else 1, -(u.get("createdAt") or 0)))
                return self.send_json(200, {"ok": True, "users": users})

            if action == "admin_toggle_blacklist":
                target_email = str(body.get("targetEmail") or "").strip().lower()
                blacklisted = bool(body.get("blacklisted"))
                reason = str(body.get("reason") or "").strip()[:200]
                target = db["accounts"].get(target_email)
                if not target:
                    return self.send_json(404, {"ok": False, "error": "Không tìm thấy người dùng này."})
                if target.get("role") == "admin" or target_email == DEFAULT_ADMIN_EMAIL:
                    return self.send_json(400, {"ok": False, "error": "Không thể đưa tài khoản Admin vào Blacklist."})
                target["blacklisted"] = blacklisted
                target["blacklistReason"] = (reason or "Bị khóa quyền truy cập bởi Quản trị viên") if blacklisted else ""
                target["blacklistedAt"] = now_ms() if blacklisted else None
                save_db(db)
                return self.send_json(200, {"ok": True, "user": public_user(target)})

            if action == "admin_get_user_progress":
                target_email = str(body.get("targetEmail") or "").strip().lower()
                target = db["accounts"].get(target_email)
                if not target:
                    return self.send_json(404, {"ok": False, "error": "Không tìm thấy người dùng này."})
                prog = sanitize_progress(db["progress"].get(target_email) or empty_progress())
                return self.send_json(200, {"ok": True, "user": public_user(target), "progress": prog})

            if action == "admin_create_user":
                email = str(body.get("email") or "").strip().lower()
                name = str(body.get("name") or "").strip()
                password = str(body.get("password") or "")
                if len(name) < 2 or len(name) > 60:
                    return self.send_json(400, {"ok": False, "error": "Tên hiển thị cần từ 2 đến 60 ký tự."})
                if not is_valid_email(email):
                    return self.send_json(400, {"ok": False, "error": "Email không hợp lệ."})
                if len(password) < 6:
                    return self.send_json(400, {"ok": False, "error": "Mật khẩu cần ít nhất 6 ký tự."})
                if email in db["accounts"]:
                    return self.send_json(409, {"ok": False, "error": "Email này đã tồn tại trong hệ thống."})
                ts = now_ms()
                salt = secrets.token_hex(16)
                ep = empty_progress()
                new_acc = {
                    "id": "usr_" + secrets.token_hex(8),
                    "email": email,
                    "name": name,
                    "role": "user",
                    "salt": salt,
                    "passwordHash": hash_password(password, salt),
                    "iterations": PBKDF2_ITERATIONS,
                    "tokenVersion": 1,
                    "blacklisted": False,
                    "blacklistReason": "",
                    "blacklistedAt": None,
                    "createdAt": ts,
                    "lastLoginAt": None,
                    "lastActiveAt": None,
                    "stats": compute_stats(ep),
                }
                db["accounts"][email] = new_acc
                db["progress"][email] = ep
                save_db(db)
                return self.send_json(200, {"ok": True, "user": public_user(new_acc)})

            if action == "admin_reset_password":
                target_email = str(body.get("targetEmail") or "").strip().lower()
                new_pw = str(body.get("newPassword") or "")
                if len(new_pw) < 6 or len(new_pw) > 128:
                    return self.send_json(400, {"ok": False, "error": "Mật khẩu mới cần ít nhất 6 ký tự."})
                target = db["accounts"].get(target_email)
                if not target:
                    return self.send_json(404, {"ok": False, "error": "Không tìm thấy người dùng này."})
                salt = secrets.token_hex(16)
                target["salt"] = salt
                target["passwordHash"] = hash_password(new_pw, salt)
                target["tokenVersion"] = int(target.get("tokenVersion") or 1) + 1
                save_db(db)
                return self.send_json(200, {"ok": True, "user": public_user(target)})

            if action == "admin_delete_user":
                target_email = str(body.get("targetEmail") or "").strip().lower()
                target = db["accounts"].get(target_email)
                if not target:
                    return self.send_json(404, {"ok": False, "error": "Không tìm thấy người dùng này."})
                if target.get("role") == "admin" or target_email == DEFAULT_ADMIN_EMAIL:
                    return self.send_json(400, {"ok": False, "error": "Không thể xóa tài khoản Quản trị viên (Admin)."})
                db["accounts"].pop(target_email, None)
                db["progress"].pop(target_email, None)
                save_db(db)
                return self.send_json(200, {"ok": True, "deletedEmail": target_email})

            return self.send_json(400, {"ok": False, "error": f"Hành động không hợp lệ: {action}"})


class ThreadingHTTPServer(socketserver.ThreadingMixIn, http.server.HTTPServer):
    daemon_threads = True


if __name__ == "__main__":
    port = int(os.environ.get("PORT", "8085"))
    host = os.environ.get("HOST", "127.0.0.1")
    with DB_LOCK:
        db = load_db()
        ensure_admin_seeded(db)
    print(f"Serving Practice & Cloud Auth API at http://{host}:{port}")
    with ThreadingHTTPServer((host, port), AppRequestHandler) as httpd:
        httpd.serve_forever()
