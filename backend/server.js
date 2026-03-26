const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "kidwatch",
  password: "12345",
  port: 5432,
});

/* =========================
   REGISTER PARENT
========================= */
app.post("/api/auth/register", async (req, res) => {
  const { email, password } = req.body;
  try {
    const existing = await pool.query("SELECT id FROM parents WHERE email=$1", [email]);
    if (existing.rows.length > 0) return res.status(400).json({ error: "Email already registered" });

    const user = await pool.query(
      "INSERT INTO parents (email, password) VALUES ($1, $2) RETURNING id, email, created_at",
      [email, password]
    );
    res.json({ parent: user.rows[0], token: "demo-token" });
  } catch (err) {
    console.error("REGISTER ERROR:", err.message);
    res.status(500).json({ error: err.message });
  }
});

/* =========================
   LOGIN PARENT
   Returns parent + child in one query
========================= */
app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    const result = await pool.query(
      `SELECT
        p.id           AS parent_id,
        p.email        AS parent_email,
        p.created_at   AS parent_created_at,
        c.id           AS child_id,
        c.child_name,
        c.child_age,
        c.watch_id,
        c.photo_url,
        c.gender,
        c.school_name,
        c.blood_group
       FROM parents p
       LEFT JOIN children c ON c.parent_id = p.id
       WHERE p.email=$1 AND p.password=$2
       LIMIT 1`,
      [email, password]
    );

    if (result.rows.length === 0) return res.status(401).json({ error: "Invalid email or password" });

    const row = result.rows[0];
    const parent = { id: row.parent_id, email: row.parent_email, created_at: row.parent_created_at };

    // null if no child added yet
    const child = row.child_name ? {
      id: row.child_id,
      child_name: row.child_name,
      child_age: row.child_age,
      watch_id: row.watch_id,
      photo_url: row.photo_url,
      gender: row.gender,
      school_name: row.school_name,
      blood_group: row.blood_group,
    } : null;

    res.json({ parent, child, token: "demo-token" });
  } catch (err) {
    console.error("LOGIN ERROR:", err.message);
    res.status(500).json({ error: err.message });
  }
});

/* =========================
   ADD CHILD (full profile)
========================= */
app.post("/api/child/add", async (req, res) => {
  const { parentEmail, name, age, watchId, gender, schoolName, bloodGroup, photoUrl } = req.body;
  try {
    const parentResult = await pool.query("SELECT id FROM parents WHERE email=$1", [parentEmail]);
    if (parentResult.rows.length === 0) return res.status(404).json({ error: "Parent not found" });

    const parentId = parentResult.rows[0].id;

    const existing = await pool.query("SELECT id FROM children WHERE parent_id=$1", [parentId]);
    if (existing.rows.length > 0) return res.status(400).json({ error: "Child already linked to this account" });

    const watchExists = await pool.query("SELECT id FROM children WHERE watch_id=$1", [watchId]);
    if (watchExists.rows.length > 0) return res.status(400).json({ error: "This Watch ID is already registered" });

    const child = await pool.query(
      `INSERT INTO children (parent_id, child_name, child_age, watch_id, gender, school_name, blood_group, photo_url)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
      [parentId, name, age, watchId, gender || null, schoolName || null, bloodGroup || null, photoUrl || null]
    );

    res.json(child.rows[0]);
  } catch (err) {
    console.error("ADD CHILD ERROR:", err.message);
    res.status(500).json({ error: err.message });
  }
});

/* =========================
   GET CHILD FOR PARENT
========================= */
app.get("/api/child/:email", async (req, res) => {
  const { email } = req.params;
  try {
    const result = await pool.query(
      `SELECT c.*
       FROM children c
       INNER JOIN parents p ON c.parent_id = p.id
       WHERE p.email = $1
       LIMIT 1`,
      [email]
    );
    res.json(result.rows.length === 0 ? null : result.rows[0]);
  } catch (err) {
    console.error("FETCH CHILD ERROR:", err.message);
    res.status(500).json({ error: "Failed to fetch child" });
  }
});

/* =========================
   UPDATE CHILD PROFILE
========================= */
app.put("/api/child/update", async (req, res) => {
  const { parentEmail, name, age, watchId, gender, schoolName, bloodGroup, photoUrl } = req.body;
  try {
    const parentResult = await pool.query("SELECT id FROM parents WHERE email=$1", [parentEmail]);
    if (parentResult.rows.length === 0) return res.status(404).json({ error: "Parent not found" });

    const parentId = parentResult.rows[0].id;

    const result = await pool.query(
      `UPDATE children SET
         child_name  = COALESCE($1, child_name),
         child_age   = COALESCE($2, child_age),
         watch_id    = COALESCE($3, watch_id),
         gender      = COALESCE($4, gender),
         school_name = COALESCE($5, school_name),
         blood_group = COALESCE($6, blood_group),
         photo_url   = COALESCE($7, photo_url)
       WHERE parent_id = $8
       RETURNING *`,
      [name, age, watchId, gender, schoolName, bloodGroup, photoUrl, parentId]
    );

    if (result.rows.length === 0) return res.status(404).json({ error: "No child found for this parent" });
    res.json(result.rows[0]);
  } catch (err) {
    console.error("UPDATE CHILD ERROR:", err.message);
    res.status(500).json({ error: err.message });
  }
});

/* =========================
   UNLINK CHILD
========================= */
app.delete("/api/child/unlink", async (req, res) => {
  const { parentEmail } = req.body;
  try {
    const parentResult = await pool.query("SELECT id FROM parents WHERE email=$1", [parentEmail]);
    if (parentResult.rows.length === 0) return res.status(404).json({ error: "Parent not found" });

    await pool.query("DELETE FROM children WHERE parent_id=$1", [parentResult.rows[0].id]);
    res.json({ success: true, message: "Child unlinked successfully" });
  } catch (err) {
    console.error("UNLINK CHILD ERROR:", err.message);
    res.status(500).json({ error: err.message });
  }
});

app.listen(3001, () => console.log("🚀 KidWatch backend running on http://localhost:3001"));