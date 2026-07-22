import * as userRepository from "../repositories/userRepository.js";

function createAuthError(message, statusCode) {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
}

function toSafeUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  };
}

export async function authenticateUser(email, password) {
  if (typeof email !== "string" || typeof password !== "string") {
    throw createAuthError("Invalid email or password", 401);
  }

  const normalizedEmail = email.trim().toLowerCase();

  if (!normalizedEmail || !password) {
    throw createAuthError("Invalid email or password", 401);
  }

  const user = await userRepository.findUserByEmail(normalizedEmail);

  /*
  Current Phase 2/3 behaviour:
  Compare the temporary plain-text password from users.js.

  Future MySQL behaviour:
  The repository will return password_hash and this comparison will be
  replaced with bcrypt.compare().
  */
  if (!user || user.password !== password) {
    throw createAuthError("Invalid email or password", 401);
  }

  /*
  Future MySQL comparison:

  import bcrypt from "bcrypt";

  const passwordMatches = await bcrypt.compare(
    password,
    user.password_hash
  );

  if (!user || !passwordMatches) {
    throw createAuthError("Invalid email or password", 401);
  }
  */

  return toSafeUser(user);
}
