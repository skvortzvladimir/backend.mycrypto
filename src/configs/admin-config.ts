import dotenv from 'dotenv';

dotenv.config();

type AdminConfig = {
  adminRootPath: string,
  adminBrandingCompanyName: string,
  adminBrandingFavicon: string,
  adminBrandingColor: string,
  adminDefaultTheme: string,
  adminEmail: string,
  adminPassword: string,
};

const adminConfig: AdminConfig = {
  adminRootPath: process.env.ADMIN_ROOT_PATH as string,
  adminBrandingCompanyName: process.env.ADMIN_BRANDING_COMPANY_NAME as string,
  adminBrandingFavicon: process.env.ADMIN_BRANDING_FAVICON as string,
  adminBrandingColor: process.env.ADMIN_BRANDING_COLOR as string,
  adminDefaultTheme: process.env.ADMIN_DEFAULT_THEME as string,
  adminEmail: process.env.SUPER_ADMIN_EMAIL as string,
  adminPassword: process.env.SUPER_ADMIN_PASSWORD as string,
};

export default adminConfig;