import type { RequestHandler } from "express";
import authMiddleware from "../../authentication/middlewares/auth-middleware.js";
import userConfirmationMiddleware from "../../authentication/middlewares/user-confirmation-middleware.js";

const userMiddleware: RequestHandler[] = [
  authMiddleware,
  userConfirmationMiddleware,
];

export default userMiddleware;