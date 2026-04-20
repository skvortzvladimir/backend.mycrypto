import dotenv from 'dotenv';

dotenv.config();

type AuthConfig = {
  accessTokenLifetime: number,
  refreshTokenLifetime: number,
  clientId: number,
  clientSecret: string,
};

const authConfig: AuthConfig = {
  accessTokenLifetime: 1440,
  refreshTokenLifetime: 1440,
  clientId: parseInt(process.env.CLIENT_ID as string),
  clientSecret: process.env.CLIENT_SECRET as string,
};

export default authConfig;