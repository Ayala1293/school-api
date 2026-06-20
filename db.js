const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "school_db",
  password: "12301110197",
  port: 5433,
});

module.exports = pool;