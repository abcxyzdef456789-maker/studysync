import hashlib
import hmac
import json
import os
import secrets
import sqlite3
import time
from datetime import datetime, timedelta, timezone
from contextlib import contextmanager
from pathlib import Path

from mock_data import STUDENT_PROFILES


class AccountStore:
    def __init__(self):
        database_path = Path(
            os.getenv(
                "STUDYSYNC_AUTH_DB_PATH",
                str(Path(__file__).with_name("studysync_accounts.sqlite3")),
            )
        )
        database_path.parent.mkdir(parents=True, exist_ok=True)
        self.database_path = database_path
        self._initialize()

    @contextmanager
    def _connect(self):
        connection = sqlite3.connect(self.database_path, timeout=10)
        connection.row_factory = sqlite3.Row
        try:
            yield connection
            connection.commit()
        except Exception:
            connection.rollback()
            raise
        finally:
            connection.close()

    def _initialize(self):
        with self._connect() as connection:
            connection.execute(
                """
                CREATE TABLE IF NOT EXISTS accounts (
                    email TEXT PRIMARY KEY,
                    student_id TEXT NOT NULL UNIQUE,
                    password_salt TEXT NOT NULL,
                    password_hash TEXT NOT NULL,
                    profile_json TEXT NOT NULL
                )
                """
            )
            connection.execute(
                """
                CREATE TABLE IF NOT EXISTS sessions (
                    token_hash TEXT PRIMARY KEY,
                    email TEXT NOT NULL REFERENCES accounts(email) ON DELETE CASCADE,
                    expires_at INTEGER NOT NULL
                )
                """
            )
            connection.execute(
                """
                CREATE TABLE IF NOT EXISTS custom_syllabi (
                    id TEXT PRIMARY KEY,
                    student_id TEXT NOT NULL,
                    syllabus_json TEXT NOT NULL
                )
                """
            )

        self.ensure_demo_account()

    def ensure_demo_account(self):
        demo_email = "rahul.kumar@studysync.ai"
        demo_profile = STUDENT_PROFILES.get("std_rahul_001")
        if not demo_profile:
            return

        with self._connect() as connection:
            existing = connection.execute(
                "SELECT 1 FROM accounts WHERE email = ?",
                (demo_email,),
            ).fetchone()
            if existing:
                return

            salt = secrets.token_bytes(16)
            password = "StudySync123!"
            password_hash = self._password_hash(password, salt)
            token = secrets.token_urlsafe(32)
            connection.execute(
                """
                INSERT INTO accounts (email, student_id, password_salt, password_hash, profile_json)
                VALUES (?, ?, ?, ?, ?)
                """,
                (
                    demo_email,
                    demo_profile["id"],
                    salt.hex(),
                    password_hash.hex(),
                    json.dumps(demo_profile),
                ),
            )
            connection.execute(
                "INSERT INTO sessions (token_hash, email, expires_at) VALUES (?, ?, ?)",
                (self._token_hash(token), demo_email, int(time.time()) + 30 * 24 * 60 * 60),
            )

    @staticmethod
    def _password_hash(password, salt):
        return hashlib.pbkdf2_hmac(
            "sha256", password.encode("utf-8"), salt, 310_000
        )

    @staticmethod
    def _token_hash(token):
        return hashlib.sha256(token.encode("utf-8")).hexdigest()

    def create_account(self, email, password, profile):
        salt = secrets.token_bytes(16)
        password_hash = self._password_hash(password, salt)
        token = secrets.token_urlsafe(32)
        with self._connect() as connection:
            connection.execute(
                """
                INSERT INTO accounts (email, student_id, password_salt, password_hash, profile_json)
                VALUES (?, ?, ?, ?, ?)
                """,
                (
                    email,
                    profile["id"],
                    salt.hex(),
                    password_hash.hex(),
                    json.dumps(profile),
                ),
            )
            connection.execute(
                "INSERT INTO sessions (token_hash, email, expires_at) VALUES (?, ?, ?)",
                (self._token_hash(token), email, int(time.time()) + 30 * 24 * 60 * 60),
            )
        return token

    def authenticate(self, email, password):
        with self._connect() as connection:
            account = connection.execute(
                "SELECT password_salt, password_hash FROM accounts WHERE email = ?",
                (email,),
            ).fetchone()
        if not account:
            return None
        salt = bytes.fromhex(account["password_salt"])
        expected_hash = bytes.fromhex(account["password_hash"])
        actual_hash = self._password_hash(password, salt)
        if not hmac.compare_digest(actual_hash, expected_hash):
            return None
        return self.create_session(email)

    def create_session(self, email):
        token = secrets.token_urlsafe(32)
        with self._connect() as connection:
            connection.execute(
                "INSERT INTO sessions (token_hash, email, expires_at) VALUES (?, ?, ?)",
                (self._token_hash(token), email, int(time.time()) + 30 * 24 * 60 * 60),
            )
        return token

    def get_session(self, token):
        if not token:
            return None
        with self._connect() as connection:
            row = connection.execute(
                """
                SELECT accounts.student_id, accounts.profile_json, accounts.email
                FROM sessions
                JOIN accounts ON accounts.email = sessions.email
                WHERE sessions.token_hash = ? AND sessions.expires_at > ?
                """,
                (self._token_hash(token), int(time.time())),
            ).fetchone()
        if not row:
            return None
        return {
            "student_id": row["student_id"],
            "email": row["email"],
            "profile": json.loads(row["profile_json"]),
        }

    def update_profile(self, student_id, profile):
        profile_json = json.dumps(profile)
        new_email = profile["email"].strip().lower()
        with self._connect() as connection:
            row = connection.execute(
                "SELECT email FROM accounts WHERE student_id = ?", (student_id,)
            ).fetchone()
            if not row:
                return
            old_email = row["email"]
            if old_email != new_email:
                connection.execute(
                    "UPDATE sessions SET email = ? WHERE email = ?",
                    (new_email, old_email),
                )
            connection.execute(
                "UPDATE accounts SET email = ?, profile_json = ? WHERE student_id = ?",
                (new_email, profile_json, student_id),
            )

    def save_syllabus(self, student_id, syllabus):
        with self._connect() as connection:
            account = connection.execute(
                "SELECT 1 FROM accounts WHERE student_id = ?", (student_id,)
            ).fetchone()
            if not account:
                raise LookupError("Cannot save a syllabus for an unknown account")
            connection.execute(
                """
                INSERT OR REPLACE INTO custom_syllabi (id, student_id, syllabus_json)
                VALUES (?, ?, ?)
                """,
                (syllabus["id"], student_id, json.dumps(syllabus)),
            )

    def get_syllabi(self, student_id):
        with self._connect() as connection:
            rows = connection.execute(
                "SELECT syllabus_json FROM custom_syllabi WHERE student_id = ?",
                (student_id,),
            ).fetchall()
        return [json.loads(row["syllabus_json"]) for row in rows]

    def get_weekly_learning_leaderboard(self, current_student_id, current_profile=None, limit=20):
        now = datetime.now(timezone.utc)
        cutoff = now - timedelta(days=7)
        with self._connect() as connection:
            rows = connection.execute(
                "SELECT student_id, profile_json FROM accounts"
            ).fetchall()

        entries = []
        for row in rows:
            profile = (
                current_profile
                if row["student_id"] == current_student_id and current_profile is not None
                else json.loads(row["profile_json"])
            )
            if profile.get("leaderboardOptIn") is not True:
                continue

            completed = set()
            for event in profile.get("learningCompletions", []):
                if not isinstance(event, dict) or not event.get("lessonId"):
                    continue
                try:
                    completed_at = datetime.fromisoformat(event.get("dateIso", ""))
                except (TypeError, ValueError):
                    continue
                if completed_at.tzinfo is None:
                    completed_at = completed_at.replace(tzinfo=timezone.utc)
                if cutoff <= completed_at <= now:
                    completed.add((event.get("syllabusId"), event["lessonId"]))

            display_name = profile.get("leaderboardName", "Learner")
            entries.append({
                "displayName": display_name,
                "completedLessons": len(completed),
                "isCurrentUser": row["student_id"] == current_student_id,
            })

        entries.sort(key=lambda entry: (-entry["completedLessons"], entry["displayName"].casefold()))
        ranked = [
            {"rank": rank, **entry}
            for rank, entry in enumerate(entries, start=1)
        ]
        visible = ranked[:limit]
        current_entry = next(
            (entry for entry in ranked if entry["isCurrentUser"]),
            None,
        )
        if current_entry and current_entry not in visible:
            visible.append(current_entry)
        return visible

    def delete_syllabus(self, student_id, syllabus_id):
        with self._connect() as connection:
            connection.execute(
                "DELETE FROM custom_syllabi WHERE id = ? AND student_id = ?",
                (syllabus_id, student_id),
            )

    def revoke_session(self, token):
        if not token:
            return
        with self._connect() as connection:
            connection.execute(
                "DELETE FROM sessions WHERE token_hash = ?", (self._token_hash(token),)
            )


accounts = AccountStore()
