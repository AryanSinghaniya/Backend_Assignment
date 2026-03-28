import dotenv from "dotenv";

dotenv.config();

export const env = {
  nodeEnv: process.env.NODE_ENV || "development",
  port: Number(process.env.PORT || 5000),
  jwtSecret: process.env.JWT_SECRET || "replace_with_a_long_random_secret",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "1d",
  adminInviteCode: process.env.ADMIN_INVITE_CODE || ""
};
