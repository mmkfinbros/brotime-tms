require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const { Pool } = require('pg');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files from the React app in production
app.use(express.static(path.join(__dirname, 'client/dist')));

// Initialize PostgreSQL Connection Pool
const pool = new Pool({
  host: process.env.PGHOST || '13.202.210.250',
  user: process.env.PGUSER || 'root',
  password: process.env.PGPASSWORD || 'root8911',
  database: process.env.PGDATABASE || 'brotime',
  port: parseInt(process.env.PGPORT || '5432'),
  ssl: false
});

pool.connect((err, client, release) => {
  if (err) {
    console.error('PostgreSQL Connection Error:', err.message);
  } else {
    console.log(`Connected to PostgreSQL stage_DB (13.202.210.250:5432 - ${process.env.PGDATABASE || 'brotime'}).`);
    release();
    initPgDb();
  }
});

async function initPgDb() {
  try {
    // Create Tables if not exist
    await pool.query(`
      CREATE TABLE IF NOT EXISTS departments (
        id VARCHAR(100) PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        lead_manager VARCHAR(255)
      );
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS employees (
        id VARCHAR(100) PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        department_id VARCHAR(100) NOT NULL,
        role VARCHAR(50) NOT NULL,
        password VARCHAR(255),
        requires_password_change INT DEFAULT 0
      );
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS projects (
        id VARCHAR(100) PRIMARY KEY,
        name VARCHAR(255) NOT NULL
      );
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS timesheets (
        id SERIAL PRIMARY KEY,
        employee_id VARCHAR(100) NOT NULL,
        date VARCHAR(20) NOT NULL,
        status VARCHAR(50) NOT NULL,
        feedback TEXT,
        reviewed_by VARCHAR(255),
        reviewed_at VARCHAR(100),
        UNIQUE(employee_id, date)
      );
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS timesheet_tasks (
        id SERIAL PRIMARY KEY,
        timesheet_id INT REFERENCES timesheets(id) ON DELETE CASCADE,
        project_id VARCHAR(100) NOT NULL,
        description TEXT NOT NULL,
        hours NUMERIC(5,2) NOT NULL
      );
    `);

    // Seed Clean Initial Data if empty
    const empCheck = await pool.query("SELECT COUNT(*) FROM employees");
    if (parseInt(empCheck.rows[0].count) === 0) {
      await pool.query(`
        INSERT INTO departments (id, name, lead_manager) VALUES 
        ('engineering', 'Engineering', 'System Admin'),
        ('design', 'Design', 'System Admin'),
        ('marketing', 'Marketing', 'System Admin'),
        ('sales', 'Sales', 'System Admin'),
        ('accounts', 'Accounts', 'System Admin'),
        ('tech', 'Tech Infrastructure', 'System Admin')
        ON CONFLICT (id) DO NOTHING;
      `);

      await pool.query(`
        INSERT INTO employees (id, name, email, department_id, role, password, requires_password_change) VALUES 
        ('admin', 'System Admin', 'admin@company.com', 'engineering', 'manager', 'Admin@2024', 0)
        ON CONFLICT (id) DO NOTHING;
      `);

      await pool.query(`
        INSERT INTO projects (id, name) VALUES 
        ('phoenix', 'Project Phoenix (UI Architecture)'),
        ('portal', 'Acme Corp Portal (API Integration)'),
        ('internal', 'Internal Admin Sync')
        ON CONFLICT (id) DO NOTHING;
      `);

      console.log('PostgreSQL database clean seed complete.');
    }
  } catch (err) {
    console.error('PostgreSQL Initialization Error:', err.message);
  }
}

// Departments API
app.get('/api/departments', async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM departments ORDER BY name ASC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/departments', async (req, res) => {
  const { name, lead_manager } = req.body;
  if (!name) return res.status(400).json({ error: "Department name is required." });
  
  const id = name.toLowerCase().replace(/[^a-z0-9]/g, '_');
  try {
    await pool.query(
      "INSERT INTO departments (id, name, lead_manager) VALUES ($1, $2, $3) ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, lead_manager = EXCLUDED.lead_manager",
      [id, name, lead_manager || 'System Admin']
    );
    res.json({ id, name, lead_manager });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Employees API
app.get('/api/employees', async (req, res) => {
  try {
    const query = `
      SELECT e.*, d.name as department_name 
      FROM employees e 
      LEFT JOIN departments d ON e.department_id = d.id
      ORDER BY e.name ASC
    `;
    const result = await pool.query(query);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/employees', async (req, res) => {
  const { name, email, department_id, role } = req.body;
  if (!name || !email || !department_id || !role) {
    return res.status(400).json({ error: "Name, email, department, and role are required." });
  }

  const autoPassword = `Pass#${Math.floor(1000 + Math.random() * 9000)}`;
  const id = name.toLowerCase().replace(/[^a-z0-9]/g, '_') + '_' + Math.floor(Math.random() * 1000);
  
  try {
    await pool.query(
      "INSERT INTO employees (id, name, email, department_id, role, password, requires_password_change) VALUES ($1, $2, $3, $4, $5, $6, 1)",
      [id, name, email, department_id, role, autoPassword]
    );
    res.json({ id, name, email, department_id, role, auto_password: autoPassword, requires_password_change: 1 });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Auth Reset Password Endpoint
app.post('/api/auth/reset-password', async (req, res) => {
  const { email, new_password } = req.body;
  if (!email || !new_password) {
    return res.status(400).json({ error: "Email and new password are required." });
  }

  try {
    await pool.query(
      "UPDATE employees SET password = $1, requires_password_change = 0 WHERE email = $2",
      [new_password, email]
    );
    res.json({ message: "Password updated successfully.", requires_password_change: 0 });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Projects API
app.get('/api/projects', async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM projects ORDER BY name ASC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Timesheets API
app.get('/api/timesheets', async (req, res) => {
  const { employee_id, date, week_start } = req.query;
  let query = `
    SELECT t.id, t.employee_id, e.name as employee_name, e.department_id, d.name as department_name, t.date, t.status, t.feedback, t.reviewed_by, t.reviewed_at,
           tk.id as task_id, tk.project_id, p.name as project_name, tk.description, tk.hours
    FROM timesheets t
    JOIN employees e ON t.employee_id = e.id
    LEFT JOIN departments d ON e.department_id = d.id
    LEFT JOIN timesheet_tasks tk ON t.id = tk.timesheet_id
    LEFT JOIN projects p ON tk.project_id = p.id
  `;
  const params = [];
  const filters = [];

  if (employee_id) {
    params.push(employee_id);
    filters.push(`t.employee_id = $${params.length}`);
  }
  if (date) {
    params.push(date);
    filters.push(`t.date = $${params.length}`);
  }
  if (week_start) {
    const dates = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(week_start + 'T00:00:00');
      d.setDate(d.getDate() + i);
      dates.push(d.toISOString().split('T')[0]);
    }
    const placeholders = dates.map(d => {
      params.push(d);
      return `$${params.length}`;
    }).join(',');
    filters.push(`t.date IN (${placeholders})`);
  }

  if (filters.length > 0) {
    query += " WHERE " + filters.join(" AND ");
  }

  try {
    const result = await pool.query(query, params);
    const timesheetsMap = {};
    result.rows.forEach(row => {
      if (!timesheetsMap[row.id]) {
        timesheetsMap[row.id] = {
          id: row.id,
          employee_id: row.employee_id,
          employee_name: row.employee_name,
          department_id: row.department_id,
          department_name: row.department_name,
          date: row.date,
          status: row.status,
          feedback: row.feedback,
          reviewed_by: row.reviewed_by,
          reviewed_at: row.reviewed_at,
          total_hours: 0,
          tasks: []
        };
      }
      if (row.task_id) {
        timesheetsMap[row.id].tasks.push({
          id: row.task_id,
          project_id: row.project_id,
          project_name: row.project_name,
          description: row.description,
          hours: parseFloat(row.hours)
        });
        timesheetsMap[row.id].total_hours += parseFloat(row.hours);
      }
    });
    res.json(Object.values(timesheetsMap));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Timesheets Save Batch API
app.post('/api/timesheets/batch', async (req, res) => {
  const { employee_id, week_start_date, rows } = req.body;
  if (!employee_id || !week_start_date || !rows) {
    return res.status(400).json({ error: "Missing required parameters." });
  }

  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const daysOfWeek = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(week_start_date + 'T00:00:00');
      d.setDate(d.getDate() + i);
      daysOfWeek.push(d.toISOString().split('T')[0]);
    }

    // Delete existing timesheets for week
    await client.query(
      'DELETE FROM timesheets WHERE employee_id = $1 AND date = ANY($2::text[])',
      [employee_id, daysOfWeek]
    );

    for (let dayIndex = 0; dayIndex < daysOfWeek.length; dayIndex++) {
      const day = daysOfWeek[dayIndex];
      const tasksForDay = [];
      rows.forEach(row => {
        const hours = Number(row.hours[dayIndex] || 0);
        if (hours > 0) {
          tasksForDay.push({
            project_id: row.project_id,
            description: row.description,
            hours: hours
          });
        }
      });

      if (tasksForDay.length > 0) {
        const tsResult = await client.query(
          "INSERT INTO timesheets (employee_id, date, status, feedback) VALUES ($1, $2, 'pending', NULL) RETURNING id",
          [employee_id, day]
        );
        const timesheetId = tsResult.rows[0].id;

        for (const task of tasksForDay) {
          await client.query(
            "INSERT INTO timesheet_tasks (timesheet_id, project_id, description, hours) VALUES ($1, $2, $3, $4)",
            [timesheetId, task.project_id, task.description, task.hours]
          );
        }
      }
    }

    await client.query('COMMIT');
    res.json({ message: "Weekly timesheet saved successfully to PostgreSQL." });
  } catch (err) {
    await client.query('ROLLBACK');
    res.status(500).json({ error: err.message });
  } finally {
    client.release();
  }
});

// Timesheet Review Endpoint
app.post('/api/timesheets/:id/review', async (req, res) => {
  const { id } = req.params;
  const { status, feedback, reviewed_by, employee_id } = req.body;
  const reviewedAt = new Date().toISOString();

  try {
    const numericId = parseInt(id);
    if (!isNaN(numericId)) {
      await pool.query(
        "UPDATE timesheets SET status = $1, feedback = $2, reviewed_by = $3, reviewed_at = $4 WHERE id = $5",
        [status, feedback, reviewed_by || 'System Admin', reviewedAt, numericId]
      );
    } else if (employee_id) {
      await pool.query(
        "UPDATE timesheets SET status = $1, feedback = $2, reviewed_by = $3, reviewed_at = $4 WHERE employee_id = $5",
        [status, feedback, reviewed_by || 'System Admin', reviewedAt, employee_id]
      );
    } else {
      await pool.query(
        "UPDATE timesheets SET status = $1, feedback = $2, reviewed_by = $3, reviewed_at = $4 WHERE id IN (SELECT id FROM timesheets ORDER BY id DESC LIMIT 1)",
        [status, feedback, reviewed_by || 'System Admin', reviewedAt]
      );
    }
    res.json({ message: "Review recorded successfully.", status, feedback });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Fallback to React index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'client/dist/index.html'));
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running with PostgreSQL on http://localhost:${PORT}`);
});
