import { dark, light } from '@adminjs/themes'
import AdminJS, { type AdminJSOptions } from 'adminjs';
import { Database as TypeormDatabase, Resource as TypeormResource } from '@adminjs/typeorm';
import adminConfig from '../../../../../configs/admin-config.js';
import { CreateExchangerResource } from '../resources/exchanger-section/exchanger-resource.js';
import { CreateReviewResource } from '../resources/exchanger-section/review-resource.js';
import { CreateOauthAccessTokenResource } from '../resources/user-section/oauth-access-token-resource.js';
import { CreateOauthClientResource } from '../resources/user-section/oauth-client-resource.js';
import { CreateRoleResource } from '../resources/user-section/role-resource.js';
import { CreateUserConfirmationResource } from '../resources/user-section/user-confirmation-resource.js';
import { CreateUserResource } from '../resources/user-section/user-resource.js';
import { CreateUsersRolesResource } from '../resources/user-section/users-roles-resource.js';

AdminJS.registerAdapter({ Database: TypeormDatabase, Resource: TypeormResource });

export const generateAdminJSConfig: () => AdminJSOptions = () => ({
  rootPath: adminConfig.adminRootPath,
  branding: {
    companyName: adminConfig.adminBrandingCompanyName,
    favicon: adminConfig.adminBrandingFavicon,
    theme: {
      colors: { 'primary100': `#${ adminConfig.adminBrandingColor }` },
    },
  },
  defaultTheme: adminConfig.adminDefaultTheme === 'dark' ? dark.id : light.id,
  resources: [
    // Exchanger section
    CreateExchangerResource(),
    CreateReviewResource(),

    // User section
    CreateOauthAccessTokenResource(),
    CreateOauthClientResource(),
    CreateRoleResource(),
    CreateUserConfirmationResource(),
    CreateUserResource(),
    CreateUsersRolesResource(),
  ],
});