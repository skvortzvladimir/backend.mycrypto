import adminConfig from "../../../../../configs/admin-config.js";

export type AuthUser = {
  email: string;
  password: string;
  title: string;
};

export const AuthUsers: AuthUser[] = [
  {
    email: adminConfig.adminEmail,
    password: 'password',
    title: 'Admin',
  },
];