import { authenticateUser } from "../services/authService.js";

function isValidCredentials(email, password) {
  if (typeof email !== "string" || typeof password !== "string") {
    return false;
  }

  if (!email.trim() || !password) {
    return false;
  }

  return true;
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body;

    if (!isValidCredentials(email, password)) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    const user = await authenticateUser(email, password);

    return res.status(200).json({
      success: true,
      message: "Login successful",
      data: {
        user,
      },
    });
  } catch (error) {
    next(error);
  }
}
