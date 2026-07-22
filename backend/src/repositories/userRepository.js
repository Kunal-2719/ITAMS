import users from "../data/users.js";

export async function findUserByEmail(email) {
  if (typeof email !== "string") {
    return null;
  }

  const normalizedEmail = email.trim().toLowerCase();

  return (
    users.find((user) => user.email.toLowerCase() === normalizedEmail) || null
  );
}

export async function findUserById(id) {
  if (typeof id !== "number" && typeof id !== "string") {
    return null;
  }

  const numericId = Number(id);

  if (Number.isNaN(numericId)) {
    return null;
  }

  return users.find((user) => user.id === numericId) || null;
}

/*
Future MySQL implementation example:

import pool from "../config/database.js";

export async function findUserByEmail(email) {
  if (typeof email !== "string") {
    return null;
  }

  const normalizedEmail = email.trim().toLowerCase();

  const [rows] = await pool.execute(
    `SELECT id, name, email, password_hash, role
     FROM users
     WHERE email = ?
     LIMIT 1`,
    [normalizedEmail]
  );

  return rows[0] || null;
}

export async function findUserById(id) {
  const [rows] = await pool.execute(
    `SELECT id, name, email, password_hash, role
     FROM users
     WHERE id = ?
     LIMIT 1`,
    [id]
  );

  return rows[0] || null;
}
*/
