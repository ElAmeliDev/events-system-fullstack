const mysql = require("mysql2/promise");

// Prefer Railway internal URL when deployed (most reliable).
// Fallback to public URL (for cases where it works).
const url =
  process.env.MYSQL_URL ||
  process.env.DATABASE_URL ||
  process.env.MYSQL_PUBLIC_URL_NOSSL ||
  process.env.MYSQL_PUBLIC_URL;

if (!url) {
  throw new Error(
    "Missing DB URL. Provide MYSQL_URL (Railway internal) or MYSQL_PUBLIC_URL(_NOSSL)."
  );
}

const pool = mysql.createPool({
  uri: url,
  connectTimeout: 20000,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

module.exports = pool;